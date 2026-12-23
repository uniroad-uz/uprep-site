/* Course app worker: who can read what. Run: node tests/app-worker.test.mjs */
import assert from "node:assert/strict";
import worker from "../deploy/app-worker.js";

const kv = new Map();
const env = {
  SESSION_SECRET: "test-secret-test-secret", ADMIN_KEY: "admin-key-for-tests", ALLOW_BROWSER: "1",
  CODES: {
    get: async (k, t) => (kv.has(k) ? (t === "json" ? JSON.parse(kv.get(k)) : kv.get(k)) : null),
    put: async (k, v) => { kv.set(k, v); }, delete: async k => { kv.delete(k); },
    list: async ({ prefix }) => ({ keys: [...kv.keys()].filter(k => k.startsWith(prefix)).map(name => ({ name })), list_complete: true }),
  },
  ASSETS: { fetch: async r => { const p = new URL(r.url).pathname; return /^\/(cal|content)\//.test(p) && !/missing/.test(p) ? new Response("FILE " + p) : new Response("no", { status: 404 }); } },
};
const call = (p, o = {}) => worker.fetch(new Request("https://app.example" + p, o), env);
const admin = (op, body) => call("/api/admin/" + op, { method: body ? "POST" : "GET", headers: { "X-Admin-Key": env.ADMIN_KEY }, body: body && JSON.stringify(body) }).then(r => r.json());
const { codes: [code] } = await admin("create", { count: 1 });
async function login() {
  const r = await call("/api/login", { method: "POST", body: JSON.stringify({ code }) });
  assert.equal(r.status, 200); return { "X-UR-Token": (await r.json()).token };
}
let auth = await login();

// content and calendars stay closed without a session, also through odd addresses
for (const p of ["/content/site.json", "/cal/italiya.ics", "/feed/x/italiya.ics", "/feed/" + "0".repeat(32) + "/italiya.ics"]) assert.notEqual((await call(p)).status, 200, p);
assert.equal((await call("/api/feed")).status, 401);
assert.equal((await call("/cal/italiya.ics", { headers: auth })).status, 200);

// the personal feed address works without a session and is the same every time
const { base } = await (await call("/api/feed", { headers: auth })).json();
assert.match(base, /^feed\/[a-f0-9]{32}\/$/);
assert.equal((await (await call("/api/feed", { headers: auth })).json()).base, base);
for (const f of ["italiya.ics", "ru/muhim.ics", "uni/germaniya-tum.ics", "tr/uni/polimi.ics"]) {
  const r = await call("/" + base + f); assert.equal(r.status, 200, f); assert.equal(await r.text(), "FILE /cal/" + f); assert.match(r.headers.get("Content-Type"), /text\/calendar/);
}
// ... and opens calendar files only
for (const f of ["../content/site.json", "..%2f..%2fcontent/site.json", "content/site.json", "uni/../../content/x.ics", "missing.ics", "", "de/italiya.ics"]) assert.notEqual((await call("/" + base + f)).status, 200, f);
const id = base.split("/")[1];
assert.equal((await call("/content/site.json", { headers: { "X-UR-Token": id } })).status, 401);

// the owner's list does not show the address; revoking stops the feed, restoring brings it back
assert.equal(JSON.stringify(await admin("codes")).includes(id), false);
await admin("revoke", { code }); assert.equal((await call("/" + base + "italiya.ics")).status, 404);
await admin("restore", { code }); assert.equal((await call("/" + base + "italiya.ics")).status, 200);

// unbinding a code from a person kills the old address; the next person gets a new one
await admin("unbind", { code }); assert.equal((await call("/" + base + "italiya.ics")).status, 404);
auth = await login();
const b2 = (await (await call("/api/feed", { headers: auth })).json()).base; assert.notEqual(b2, base);
assert.equal((await call("/" + b2 + "italiya.ics")).status, 200); assert.equal((await call("/" + base + "italiya.ics")).status, 404);
await admin("delete", { code }); assert.equal((await call("/" + b2 + "italiya.ics")).status, 404);
assert.equal([...kv.keys()].some(k => k.startsWith("feed:")), false);
console.log("app-worker: ok");
