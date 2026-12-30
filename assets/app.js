/* Uniroad platform. Texts live in content/*.json (edited in Pages CMS). Accounts and payment: Supabase + Stripe,
   switched on by assets/config.js. This file only draws pages; nothing here needs editing to add content. */
(function(){
  "use strict";

  /* ---------------- icons ---------------- */
  /*! Icons: Lucide, ISC License, Copyright (c) Lucide Icons and Contributors, https://lucide.dev. Fonts: SIL OFL 1.1. Full notices: THIRD_PARTY_LICENSES.txt */
  var ICONS = {
    "tgplane": "<path d=\"M21.5 4.2 2.9 11.4c-1.2.5-1.2 1.2-.2 1.5l4.8 1.5 1.8 5.6c.2.6.1.9.8.9.5 0 .7-.2 1-.5l2.4-2.3 4.9 3.6c.9.5 1.5.2 1.8-.8l3.3-15.4c.3-1.3-.5-1.9-1.4-1.3Z\" fill=\"currentColor\" stroke=\"none\" /> <path class=\"tg-fold\" d=\"m7.6 14.2 9.8-6.2c.5-.3.9-.1.5.2l-8.2 7.4\" stroke-width=\"1.2\" fill=\"none\" />",
    "send": "<path d=\"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z\" /> <path d=\"m21.854 2.147-10.94 10.939\" />",
    "stamp": "<path d=\"M5 22h14\" /> <path d=\"M19.27 13.73A2.5 2.5 0 0 0 17.5 13h-11A2.5 2.5 0 0 0 4 15.5V17a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-1.5c0-.66-.26-1.3-.73-1.77Z\" /> <path d=\"M14 13V8.5C14 7 15 7 15 5a3 3 0 0 0-3-3c-1.66 0-3 1-3 3s1 2 1 3.5V13\" />",
    "laptop": "<path d=\"M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0H4m16 0 1.28 2.55a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45L4 16\" />",
    "passport": "<path d=\"M15 13a3 3 0 1 0-6 0\" /> <path d=\"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20\" /> <circle cx=\"12\" cy=\"8\" r=\"2\" />",
    "coin": "<path d=\"M4 10h12\" /> <path d=\"M4 14h9\" /> <path d=\"M19 6a7.7 7.7 0 0 0-5.2-2A7.9 7.9 0 0 0 6 12c0 4.4 3.5 8 7.8 8 2 0 3.8-.8 5.2-2\" />",
    "plane": "<path d=\"M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z\" />",
    "cap": "<path d=\"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z\" /> <path d=\"M22 10v6\" /> <path d=\"M6 12.5V16a6 3 0 0 0 12 0v-3.5\" />",
    "home2": "<path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\" /> <path d=\"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\" />",
    "doc": "<path d=\"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z\" /> <path d=\"M14 2v4a2 2 0 0 0 2 2h4\" /> <path d=\"M10 9H8\" /> <path d=\"M16 13H8\" /> <path d=\"M16 17H8\" />",
    "home": "<path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\" /> <path d=\"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\" />",
    "cal": "<path d=\"M8 2v4\" /> <path d=\"M16 2v4\" /> <rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\" /> <path d=\"M3 10h18\" /> <path d=\"M8 14h.01\" /> <path d=\"M12 14h.01\" /> <path d=\"M16 14h.01\" /> <path d=\"M8 18h.01\" /> <path d=\"M12 18h.01\" /> <path d=\"M16 18h.01\" />",
    "chat": "<path d=\"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z\" /> <path d=\"m21.854 2.147-10.94 10.939\" />",
    "play": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <polygon points=\"10 8 16 12 10 16 10 8\" />",
    "image": "<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" ry=\"2\" /> <circle cx=\"9\" cy=\"9\" r=\"2\" /> <path d=\"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21\" />",
    "file": "<path d=\"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z\" /> <path d=\"M14 2v4a2 2 0 0 0 2 2h4\" /> <path d=\"M12 18v-6\" /> <path d=\"m9 15 3 3 3-3\" />",
    "link": "<path d=\"M15 3h6v6\" /> <path d=\"M10 14 21 3\" /> <path d=\"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6\" />",
    "list": "<path d=\"M3 12h.01\" /> <path d=\"M3 18h.01\" /> <path d=\"M3 6h.01\" /> <path d=\"M8 12h13\" /> <path d=\"M8 18h13\" /> <path d=\"M8 6h13\" />",
    "checklist": "<path d=\"m3 17 2 2 4-4\" /> <path d=\"m3 7 2 2 4-4\" /> <path d=\"M13 6h8\" /> <path d=\"M13 12h8\" /> <path d=\"M13 18h8\" />",
    "steps": "<path d=\"M10 12h11\" /> <path d=\"M10 18h11\" /> <path d=\"M10 6h11\" /> <path d=\"M4 10h2\" /> <path d=\"M4 6h1v4\" /> <path d=\"M6 18H4c0-1 2-2 2-3s-1-1.5-2-1\" />",
    "text": "<path d=\"M15 12H3\" /> <path d=\"M17 18H3\" /> <path d=\"M21 6H3\" />",
    "back": "<path d=\"m15 18-6-6 6-6\" />",
    "next": "<path d=\"m9 18 6-6-6-6\" />",
    "down": "<path d=\"m6 9 6 6 6-6\" />",
    "check": "<path d=\"M20 6 9 17l-5-5\" />",
    "bulb": "<path d=\"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5\" /> <path d=\"M9 18h6\" /> <path d=\"M10 22h4\" />",
    "stop": "<path d=\"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3\" /> <path d=\"M12 9v4\" /> <path d=\"M12 17h.01\" />",
    "info": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M12 16v-4\" /> <path d=\"M12 8h.01\" />",
    "route": "<circle cx=\"6\" cy=\"19\" r=\"3\" /> <path d=\"M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15\" /> <circle cx=\"18\" cy=\"5\" r=\"3\" />",
    "folder": "<path d=\"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2\" />",
    "user": "<path d=\"M18 20a6 6 0 0 0-12 0\" /> <circle cx=\"12\" cy=\"10\" r=\"4\" /> <circle cx=\"12\" cy=\"12\" r=\"10\" />",
    "lock": "<rect width=\"18\" height=\"11\" x=\"3\" y=\"11\" rx=\"2\" ry=\"2\" /> <path d=\"M7 11V7a5 5 0 0 1 10 0v4\" />",
    "pin": "<path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\" /> <circle cx=\"12\" cy=\"10\" r=\"3\" />",
    "globe": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20\" /> <path d=\"M2 12h20\" />",
    "star": "<path d=\"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526\" /> <circle cx=\"12\" cy=\"8\" r=\"6\" />",
    "out": "<path d=\"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4\" /> <polyline points=\"16 17 21 12 16 7\" /> <line x1=\"21\" x2=\"9\" y1=\"12\" y2=\"12\" />",
    "search": "<circle cx=\"11\" cy=\"11\" r=\"8\" /> <path d=\"m21 21-4.3-4.3\" />",
    "uni": "<circle cx=\"12\" cy=\"10\" r=\"1\" /> <path d=\"M22 20V8h-4l-6-4-6 4H2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2\" /> <path d=\"M6 17v.01\" /> <path d=\"M6 13v.01\" /> <path d=\"M18 17v.01\" /> <path d=\"M18 13v.01\" /> <path d=\"M14 22v-5a2 2 0 0 0-2-2a2 2 0 0 0-2 2v5\" />",
    "landmark": "<line x1=\"3\" x2=\"21\" y1=\"22\" y2=\"22\" /> <line x1=\"6\" x2=\"6\" y1=\"18\" y2=\"11\" /> <line x1=\"10\" x2=\"10\" y1=\"18\" y2=\"11\" /> <line x1=\"14\" x2=\"14\" y1=\"18\" y2=\"11\" /> <line x1=\"18\" x2=\"18\" y1=\"18\" y2=\"11\" /> <polygon points=\"12 2 20 7 4 7\" />",
    "map": "<path d=\"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z\" /> <path d=\"M15 5.764v15\" /> <path d=\"M9 3.236v15\" />",
    "book": "<path d=\"M12 7v14\" /> <path d=\"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z\" />",
    "clock": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <polyline points=\"12 6 12 12 16 14\" />",
    "wallet": "<path d=\"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1\" /> <path d=\"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4\" />",
    "shield": "<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\" /> <path d=\"m9 12 2 2 4-4\" />",
    "heart": "<path d=\"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z\" />",
    "briefcase": "<path d=\"M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16\" /> <rect width=\"20\" height=\"14\" x=\"2\" y=\"6\" rx=\"2\" />",
    "train": "<path d=\"M8 3.1V7a4 4 0 0 0 8 0V3.1\" /> <path d=\"m9 15-1-1\" /> <path d=\"m15 15 1-1\" /> <path d=\"M9 19c-2.8 0-5-2.2-5-5v-4a8 8 0 0 1 16 0v4c0 2.8-2.2 5-5 5Z\" /> <path d=\"m8 19-2 3\" /> <path d=\"m16 19 2 3\" />",
    "sun": "<circle cx=\"12\" cy=\"12\" r=\"4\" /> <path d=\"M12 2v2\" /> <path d=\"M12 20v2\" /> <path d=\"m4.93 4.93 1.41 1.41\" /> <path d=\"m17.66 17.66 1.41 1.41\" /> <path d=\"M2 12h2\" /> <path d=\"M20 12h2\" /> <path d=\"m6.34 17.66-1.41 1.41\" /> <path d=\"m19.07 4.93-1.41 1.41\" />",
    "plus": "<path d=\"M7 10v12\" /> <path d=\"M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z\" />",
    "minus": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <line x1=\"12\" x2=\"12\" y1=\"8\" y2=\"12\" /> <line x1=\"12\" x2=\"12.01\" y1=\"16\" y2=\"16\" />",
    "x": "<path d=\"M18 6 6 18\" /> <path d=\"m6 6 12 12\" />",
    "filter": "<line x1=\"21\" x2=\"14\" y1=\"4\" y2=\"4\" /> <line x1=\"10\" x2=\"3\" y1=\"4\" y2=\"4\" /> <line x1=\"21\" x2=\"12\" y1=\"12\" y2=\"12\" /> <line x1=\"8\" x2=\"3\" y1=\"12\" y2=\"12\" /> <line x1=\"21\" x2=\"16\" y1=\"20\" y2=\"20\" /> <line x1=\"12\" x2=\"3\" y1=\"20\" y2=\"20\" /> <line x1=\"14\" x2=\"14\" y1=\"2\" y2=\"6\" /> <line x1=\"8\" x2=\"8\" y1=\"10\" y2=\"14\" /> <line x1=\"16\" x2=\"16\" y1=\"18\" y2=\"22\" />",
    "bank": "<line x1=\"3\" x2=\"21\" y1=\"22\" y2=\"22\" /> <line x1=\"6\" x2=\"6\" y1=\"18\" y2=\"11\" /> <line x1=\"10\" x2=\"10\" y1=\"18\" y2=\"11\" /> <line x1=\"14\" x2=\"14\" y1=\"18\" y2=\"11\" /> <line x1=\"18\" x2=\"18\" y1=\"18\" y2=\"11\" /> <polygon points=\"12 2 20 7 4 7\" />",
    "languages": "<path d=\"m5 8 6 6\" /> <path d=\"m4 14 6-6 2-3\" /> <path d=\"M2 5h12\" /> <path d=\"M7 2h1\" /> <path d=\"m22 22-5-10-5 10\" /> <path d=\"M14 18h6\" />",
    "id": "<path d=\"M16 10h2\" /> <path d=\"M16 14h2\" /> <path d=\"M6.17 15a3 3 0 0 1 5.66 0\" /> <circle cx=\"9\" cy=\"11\" r=\"2\" /> <rect x=\"2\" y=\"5\" width=\"20\" height=\"14\" rx=\"2\" />",
    "gear": "<path d=\"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z\" /> <circle cx=\"12\" cy=\"12\" r=\"3\" />",
    "moon": "<path d=\"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z\" />",
    "type": "<polyline points=\"4 7 4 4 20 4 20 7\" /> <line x1=\"9\" x2=\"15\" y1=\"20\" y2=\"20\" /> <line x1=\"12\" x2=\"12\" y1=\"4\" y2=\"20\" />",
    "zap": "<path d=\"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z\" />",
    "download": "<path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\" /> <polyline points=\"7 10 12 15 17 10\" /> <line x1=\"12\" x2=\"12\" y1=\"15\" y2=\"3\" />",
    "upload": "<path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\" /> <polyline points=\"17 8 12 3 7 8\" /> <line x1=\"12\" x2=\"12\" y1=\"3\" y2=\"15\" />",
    "add": "<path d=\"M5 12h14\" /> <path d=\"M12 5v14\" />",
    "trash": "<path d=\"M3 6h18\" /> <path d=\"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6\" /> <path d=\"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2\" />",
    "phone": "<rect width=\"14\" height=\"20\" x=\"5\" y=\"2\" rx=\"2\" ry=\"2\" /> <path d=\"M12 18h.01\" />",
    "share": "<circle cx=\"18\" cy=\"5\" r=\"3\" /> <circle cx=\"6\" cy=\"12\" r=\"3\" /> <circle cx=\"18\" cy=\"19\" r=\"3\" /> <line x1=\"8.59\" x2=\"15.42\" y1=\"13.51\" y2=\"17.49\" /> <line x1=\"15.41\" x2=\"8.59\" y1=\"6.51\" y2=\"10.49\" />",
    "help": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3\" /> <path d=\"M12 17h.01\" />",
    "calplus": "<path d=\"M16 19h6\" /> <path d=\"M16 2v4\" /> <path d=\"M19 16v6\" /> <path d=\"M21 12.598V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8.5\" /> <path d=\"M3 10h18\" /> <path d=\"M8 2v4\" />",
    "bell": "<path d=\"M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9\" /> <path d=\"M10.3 21a1.94 1.94 0 0 0 3.4 0\" />",
    "talk": "<path d=\"M21 12a8 8 0 0 1-8 8H4l1.9-2.9A8 8 0 1 1 21 12Z\" /> <path d=\"M9 10.5h8\" /> <path d=\"M9 14h5\" />",
    "users": "<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\" /> <circle cx=\"9\" cy=\"7\" r=\"4\" /> <path d=\"M22 21v-2a4 4 0 0 0-3-3.87\" /> <path d=\"M16 3.13a4 4 0 0 1 0 7.75\" />",
    "building": "<path d=\"M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z\" /> <path d=\"M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2\" /> <path d=\"M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2\" /> <path d=\"M10 6h4\" /> <path d=\"M10 10h4\" /> <path d=\"M10 14h4\" /> <path d=\"M10 18h4\" />"
    };
  function ic(name, cls){
    var s = document.createElementNS("http://www.w3.org/2000/svg","svg");
    s.setAttribute("viewBox","0 0 24 24"); s.setAttribute("fill","none"); s.setAttribute("stroke","currentColor");
    s.setAttribute("stroke-width","1.8"); s.setAttribute("stroke-linecap","round"); s.setAttribute("stroke-linejoin","round"); s.setAttribute("aria-hidden","true");
    s.innerHTML = ICONS[name] || ICONS.doc; if(cls) s.setAttribute("class", cls); return s;
  }
  function el(tag, cls, text){ var e = document.createElement(tag); if(cls) e.className = cls; if(text != null && text !== "") e.textContent = nb(text); return e; }
  /* a number never breaks from its unit or thousands group: "1 500 €" stays on one line */
  function nb(s){ return typeof s === "string" ? s.replace(/(\d) (?=\d{3}(?!\d)|[€£₸₺%]|Ft(?![a-z]))/g, "$1\u00a0") : s; }
  function str(v){ return typeof v === "string" ? v.trim() : (v == null ? "" : String(v)); }
  function arr(v){ return Array.isArray(v) ? v : []; }
  function safeUrl(u){
    u = str(u); if(!u) return "";
    if(/^https:\/\//i.test(u)) return u;
    if(/^#[\w\/-]*$/.test(u)) return u;
    if(/^\/?media\//i.test(u)) return u.replace(/^\//, "");
    return "";
  }
  function host(u){ try{ return new URL(u).hostname.replace(/^www\./, ""); }catch(e){ return u; } }
  function videoEmbed(u){
    var m = u.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/|live\/)|youtu\.be\/)([\w-]{6,})/i);
    if(m) return "https://www.youtube-nocookie.com/embed/" + m[1];
    m = u.match(/vimeo\.com\/(?:video\/)?(\d+)/i);
    if(m) return "https://player.vimeo.com/video/" + m[1];
    return "";
  }
  function isVideoFile(u){ return /\.(mp4|webm|mov|m4v)(\?|$)/i.test(u); }
  function fileName(u){ return decodeURIComponent(str(u).split("/").pop() || ""); }

  var REDUCED = false; try{ REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches; }catch(e){}
  var CRUMBS = null, HZ = null;
  /* page head: a calm title block; only country pages (o.cover) carry a photo */
  function hero(o){
    var h = el("section", "hero" + (o.cls ? " " + o.cls : "") + (o.cover ? " cover" : ""));
    if(o.cover){
      var P = o.cover, im = el("img", "cover-img"); im.alt = ""; im.decoding = "async"; im.setAttribute("fetchpriority", "high"); im.sizes = "100vw"; im.srcset = P.img + "-800.webp 800w, " + P.img + "-1600.webp 1600w"; im.src = P.img + "-1600.webp"; h.appendChild(im);
    }
    var inn = el("div", "hero-in wrap" + (o.narrow ? " narrow" : "")); h.appendChild(inn);
    if(CRUMBS){ inn.appendChild(CRUMBS); CRUMBS = null; }
    HZ.appendChild(h); return inn;
  }
  function heroTitle(t, cls){ return el("h1", cls, str(t)); }
  function heroStats(list){ var g = el("div", "hero-stats"); list.forEach(function(x){ if(!x || !str(x[0])) return;
      var inf = x[2] && str(x[2].title) ? x[2] : null, d = el(inf ? "button" : "div", inf ? "hs-info" : null);
      if(inf){ d.type = "button"; d.setAttribute("aria-expanded", "false"); d.dataset.term = str(inf.title); d.dataset.lines = JSON.stringify(arr(inf.lines).map(str)); var ii = el("span", "hs-i"); ii.appendChild(ic("info")); d.appendChild(ii); }
      d.appendChild(el("b", null, String(x[0]))); d.appendChild(el("small", null, x[1])); g.appendChild(d); }); return g; }
  function btn(cls, icon, label, href, fn){ var b = el(href ? "a" : "button", "btn " + cls); if(href){ b.href = href; if(/^https:/.test(href)){ b.target = "_blank"; b.rel = "noopener"; } } else { b.type = "button"; b.onclick = fn; } b.appendChild(el("span", null, label)); if(icon) b.appendChild(ic(icon)); return b; }
  function kicker(icon, text, href){ if(!href) return document.createDocumentFragment(); var k = el("a", "kicker"); k.href = href; if(icon) k.appendChild(ic(icon)); k.appendChild(el("span", null, text)); return k; }

  /* ---------------- dates ---------------- */
  var TODAY = new Date(); TODAY.setHours(0,0,0,0);
  function deadline(text){
    var all = str(text).match(/\b(\d{1,2})\.(\d{1,2})\.(\d{4})\b/g); if(!all) return null;
    var p = all[all.length - 1].split("."), d = new Date(+p[2], +p[1] - 1, +p[0]);
    return isNaN(d) ? null : d;
  }
  /* the nearest date still ahead in a text with several of them; of a range "from – to" only the end counts */
  function nextDate(text){
    return (str(text).replace(/\d{1,2}\.\d{1,2}\.\d{4}\s*[–-]\s*(?=\d{1,2}\.\d{1,2}\.\d{4})/g, "").match(/\b\d{1,2}\.\d{1,2}\.\d{4}\b/g) || []).map(deadline).filter(function(d){ return d && d >= TODAY; }).sort(function(a, b){ return a - b; })[0] || null;
  }
  function daysLeft(d){ return Math.round((d - TODAY) / 86400000); }
  function leftLabel(n){ return n === 0 ? "Bugun" : n === 1 ? "Ertaga" : n + " kun qoldi"; }

  /* ---------------- one saved state (uniroad_state) ----------------
     Everything this visitor saves lives in ONE localStorage entry with a clear schema.
     LS keeps the old key names as an interface (backups and older code use them), maps each to a field,
     and on first run silently moves data saved under the site's former name into the new store. */
  var SKEY = "uniroad_state", OLDP = "uprep"; /* OLDP: former name, used only to migrate visitors' saved data */
  var SMAP = { "uniroad-profile":"profile", "uniroad-quiz":"quiz", "uniroad-me":"plan", "uniroad-fav":"favorites", "uniroad-track":"tracker",
    "uniroad-progress-v1":"guideProgress", "uniroad-docs-q":"docsAnswers", "uniroad-docs-meter":"docsChecklist", "uniroad-calc":"calc", "uniroad-cmp":"compare",
    "uniroad-xat":"letter", "uniroad-feedback-draft":"feedbackDraft", "uniroad-notif":"notif", "uniroad-theme":"prefs.theme", "uniroad-big":"prefs.big", "uniroad-calm":"prefs.calm", "uniroad-preview":"prefs.preview", "uniroad-country":"country", "uniroad-notes":"notes", "uniroad-person":"person", "uniroad-remind":"prefs.remind" };
  var STATE = { v:2, profile:null, quiz:null, plan:null, favorites:[], tracker:{}, guideProgress:{}, docsAnswers:null, docsChecklist:null, calc:null, compare:[], letter:{}, feedbackDraft:null, notif:null, country:"", notes:[], ownDocs:[], person:null, prefs:{} };
  var stOK = true;
  (function(){
    try{
      var raw = localStorage.getItem(SKEY), oldKey = OLDP + "_state_v2";
      if(!raw && localStorage.getItem(oldKey)){ raw = localStorage.getItem(oldKey); localStorage.setItem(SKEY, raw); localStorage.removeItem(oldKey); }
      if(raw){ var o = JSON.parse(raw); if(o && o.v === 2) for(var k in o) STATE[k] = o[k]; if(!STATE.prefs) STATE.prefs = {}; return; }
      var moved = [];
      Object.keys(SMAP).forEach(function(lk){ var ok = OLDP + lk.slice(7), v = localStorage.getItem(lk); if(v == null){ v = localStorage.getItem(ok); lk = ok; } if(v == null) return; stPut(SMAP[lk.replace(OLDP + "-", "uniroad-")], parseVal(v)); moved.push(lk); });
      localStorage.setItem(SKEY, JSON.stringify(STATE));
      moved.forEach(function(lk){ localStorage.removeItem(lk); });
    }catch(e){ stOK = false; }
  })();
  function parseVal(v){ try{ return JSON.parse(v); }catch(e){ return v; } }
  function stPut(path, val){ var p = path.split("."); if(p.length === 2){ if(!STATE[p[0]]) STATE[p[0]] = {}; if(val === "" || val == null) delete STATE[p[0]][p[1]]; else STATE[p[0]][p[1]] = val; } else STATE[path] = val; }
  function stGet(path){ var p = path.split("."); return p.length === 2 ? (STATE[p[0]] || {})[p[1]] : STATE[path]; }
  function stSave(){ if(!stOK) return; try{ localStorage.setItem(SKEY, JSON.stringify(STATE)); }catch(e){} syTouch(); }
  var LS = {
    getItem:function(k){ if(!SMAP[k]){ try{ return localStorage.getItem(k); }catch(e){ return null; } } var v = stGet(SMAP[k]); if(v == null || v === "") return null; return typeof v === "string" ? v : JSON.stringify(v); },
    setItem:function(k, v){ if(!SMAP[k]){ try{ localStorage.setItem(k, v); }catch(e){} return; } stPut(SMAP[k], parseVal(String(v))); stSave(); },
    removeItem:function(k){ if(!SMAP[k]){ try{ localStorage.removeItem(k); }catch(e){} return; } var p = SMAP[k]; if(p.indexOf(".") > 0) stPut(p, null); else STATE[p] = null; stSave(); },
    keys:function(){ return Object.keys(SMAP).filter(function(k){ return LS.getItem(k) != null; }); }
  };
  if(window.UniroadFeedback) window.UniroadFeedback.setStorage(LS);

  /* ---------------- per-visitor state ---------------- */
  var PKEY = "uniroad-progress-v1", prog = {};
  try{ prog = JSON.parse(LS.getItem(PKEY) || "{}") || {}; }catch(e){ prog = {}; }
  function tickKey(id, x){ /* ticks saved earlier under a translated text move to the uz key */
    var k = id + "|" + (UZS[id + "|" + x] || UZT[x] || x); [id + "|" + x, id + "|" + UZT[x]].forEach(function(old){ if(old !== k && prog[old]){ prog[k] = true; delete prog[old]; } }); return k;
  }
  function saveProg(){ try{ LS.setItem(PKEY, JSON.stringify(prog)); }catch(e){} }
  var open = {};
  try{ open = JSON.parse(sessionStorage.getItem("uniroad-open") || "{}") || {}; }catch(e){ open = {}; }
  function saveOpen(){ try{ sessionStorage.setItem("uniroad-open", JSON.stringify(open)); }catch(e){} }

  /* ---------------- accounts (Supabase) ---------------- */
  var CFG = window.UNIROAD_CONFIG || {};
  /* MODE: "" = the full site as one (GitHub Pages, today); "public" = the open site (general information + course advert,
     page texts trimmed by scripts/build_dist.mjs); "app" = the full course inside Telegram, served by the Cloudflare worker
     only to people with a personal code (deploy/app-worker.js). */
  var MODE = str(CFG.mode);
  var PUBLIC_FILES = ["site", "stages", "cities", "universities", "news", "guide", "about", "parents", "privacy", "italy", "countries", "dsu", "germany", "hungary", "uk", "turkey", "photos", "courses", "deprog", "htprog"];
  var PUBLIC_VIEWS = ["home", "guide", "stage", "italy", "unis", "parents", "about", "privacy", "news", "feedback", "settings", "notif", "locked", "notfound", "country", "cuni", "ccmp", "cquiz", "usearch", "photos", "steppick", "grantpick", "consult", "search"];
  var LIVE = !!(str(CFG.supabaseUrl) && str(CFG.supabaseAnonKey));
  var A = { sb:null, user:null, paid:false, ready:!LIVE };
  var PREVIEW = false; /* owner's design preview, only while accounts are not switched on */
  try{ PREVIEW = !LIVE && LS.getItem("uniroad-preview") === "1"; }catch(e){}
  function hasCourse(){ if(CFG.openAll) return true; return LIVE ? A.paid : PREVIEW; }

  function loadScript(src){ return new Promise(function(res, rej){ var s = document.createElement("script"); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s); }); }
  /* the library (assets/vendor, no other server) is fetched only for people who have an account or open the login page */
  var AKEY = "uniroad-auth", YKEY = "uniroad-sync", PRIVACY_V = "2026-12-25", SBP = null;
  function backFromLogin(){ return /[?&](code|error_description)=/.test(location.search); }
  function hasSession(){ try{ return !!localStorage.getItem(AKEY) || backFromLogin(); }catch(e){ return false; } }
  function needSb(){
    if(!LIVE) return Promise.reject(new Error("off"));
    if(!SBP) SBP = (window.supabase ? Promise.resolve() : loadScript("assets/vendor/supabase.js")).then(function(){
      A.sb = window.supabase.createClient(CFG.supabaseUrl, CFG.supabaseAnonKey, {auth:{flowType:"pkce", storageKey:AKEY, detectSessionInUrl:true}});
      A.sb.auth.onAuthStateChange(function(ev, session){
        var was = A.user && A.user.id; A.user = session ? session.user : null; if(ev === "PASSWORD_RECOVERY") A.reset = true;
        if(!A.ready || ((A.user && A.user.id) === was && ev !== "PASSWORD_RECOVERY")) return;
        SY.on = false; SY.need = false; setTimeout(function(){ refreshAccess().then(syPull).then(function(){ if(S.loaded) render(false); }); }, 0);
      });
      return A.sb.auth.getSession().then(function(x){ A.user = x.data.session ? x.data.session.user : null; });
    }).catch(function(e){ SBP = null; throw e; });
    return SBP;
  }
  function initAuth(){
    if(!LIVE || !hasSession()){ A.ready = true; return Promise.resolve(); }
    if(backFromLogin()){ var m = /[?&]error_description=([^&]*)/.exec(location.search); if(m) A.fail = decodeURIComponent(m[1].replace(/\+/g, " ")); }
    var slow = new Promise(function(res){ setTimeout(res, 5000); });
    return Promise.race([needSb().then(refreshAccess).catch(function(){}), slow]).then(function(){
      A.ready = true;
      if(backFromLogin()) history.replaceState(null, "", location.pathname + (A.user ? "#hisob" : "#kirish"));
      if(A.user) setTimeout(function(){ syPull().then(function(){ if(S.loaded && route().view === "account") render(false); }); }, 0);
    });
  }
  /* ---------------- the plan in the account ----------------
     Only the fields below leave the device, and only after the visitor accepted the policy. Family income, calculator figures,
     the income test and letter drafts never do. "at" is the server's time of the copy this device knows: when it differs, another
     device has written since, and the two copies are merged. */
  var SYF = ["country", "plan", "person", "quiz", "favorites", "tracker", "guideProgress", "docsAnswers", "docsChecklist", "compare", "notes", "ownDocs"];
  var SY = {on:false, need:false, busy:false, err:false, t:0, last:""};
  function syMeta(){ try{ return JSON.parse(localStorage.getItem(YKEY) || "null") || {}; }catch(e){ return {}; } }
  function sySet(o){ try{ if(o) localStorage.setItem(YKEY, JSON.stringify(o)); else localStorage.removeItem(YKEY); }catch(e){} }
  function sorted(v){ if(Array.isArray(v)) return v.map(sorted); if(v && typeof v === "object"){ var o = {}; Object.keys(v).sort().forEach(function(k){ if(v[k] != null && v[k] !== "") o[k] = sorted(v[k]); }); return o; } return v; }
  function syPack(){ var o = {}; SYF.forEach(function(k){ if(STATE[k] != null) o[k] = STATE[k]; }); return sorted(o); }
  function same(a, b){ return JSON.stringify(sorted(a)) === JSON.stringify(sorted(b)); }
  function syTouch(){ var m = syMeta(); if(!m.uid) return; if(!m.dirty){ m.dirty = true; sySet(m); } if(SY.on){ clearTimeout(SY.t); SY.t = setTimeout(syPush, 1500); } }
  function syShow(){ var n = document.querySelector(".me-sync"); if(n) syState(n); }
  function syState(n){ var m = syMeta(); n.textContent = SY.err ? "Hisobga saqlanmadi. Internet qaytgach o'zi qayta urinadi." : m.dirty || SY.busy ? "Hisobga saqlanmoqda…" : "Hammasi hisobingizda saqlangan"; n.classList.toggle("bad", SY.err); }
  function syMerge(r, l){
    var o = {}; function fill(a, b){ var x = Object.assign({}, a || {}); Object.keys(b || {}).forEach(function(k){ if(b[k] != null && b[k] !== "") x[k] = b[k]; }); return x; }
    function byId(a, b){ var have = {}; return arr(a).concat(arr(b)).filter(function(x){ var k = x && x.id; if(!k || have[k]) return false; have[k] = 1; return true; }); }
    SYF.forEach(function(k){ var a = r[k], b = l[k];
      if(k === "favorites") o[k] = arr(a).concat(arr(b)).filter(function(x, i, L){ return L.indexOf(x) === i; });
      else if(k === "notes" || k === "ownDocs") o[k] = byId(a, b);
      else if(k === "tracker"){ o[k] = Object.assign({}, a || {}); Object.keys(b || {}).forEach(function(u){ o[k][u] = fill(o[k][u], b[u]); }); }
      else if(k === "country" || k === "compare" || k === "quiz") o[k] = b && (typeof b !== "object" || (k === "quiz" ? Object.keys(b.a || {}).length : b.length)) ? b : a;
      else o[k] = (a && typeof a === "object") || (b && typeof b === "object") ? fill(a, b) : b || a;
    });
    return sorted(o);
  }
  /* puts a copy into this device; the page is drawn again from scratch, because every tool has read its part of the old copy */
  function syApply(d){ var F0 = {favorites:[], tracker:{}, guideProgress:{}, compare:[], notes:[], ownDocs:[], country:""}; SYF.forEach(function(k){ STATE[k] = d[k] != null ? d[k] : F0[k] != null ? F0[k] : null; }); try{ localStorage.setItem(SKEY, JSON.stringify(STATE)); }catch(e){} }
  function syPull(){
    if(!A.sb || !A.user) return Promise.resolve();
    var uid = A.user.id, was = syMeta();
    return A.sb.from("user_data").select("data,updated_at").eq("id", uid).maybeSingle().then(function(x){
      if(x.error) throw x.error; if(!A.user || A.user.id !== uid) return;
      if(!x.data){ if(was.uid && was.uid !== uid){ syApply({}); sySet(null); } SY.need = true; var ok = false; try{ ok = sessionStorage.getItem("uniroad-agree") === "1"; }catch(e){} return ok ? syAgree() : null; }
      var far = x.data.data || {}, mine = syPack(), mineToo = was.uid !== uid || was.dirty, take = was.uid && was.uid !== uid ? sorted(far) : was.uid === uid && was.at === x.data.updated_at ? mine : mineToo ? syMerge(far, mine) : sorted(far);
      SY.need = false; SY.err = false; SY.on = true; SY.last = JSON.stringify(sorted(far)); sySet({uid:uid, at:x.data.updated_at, dirty:!same(take, far)});
      if(!same(take, mine)){ syApply(take); location.reload(); return new Promise(function(){}); }
      if(!same(take, far)) return syPush();
    }).catch(function(){ SY.err = true; syShow(); });
  }
  function syPush(again){
    if(!SY.on || SY.busy || !A.user) return Promise.resolve();
    var m = syMeta(), d = syPack(), t = JSON.stringify(d); if(t === SY.last){ m.dirty = false; sySet(m); syShow(); return Promise.resolve(); }
    SY.busy = true; syShow();
    return A.sb.from("user_data").update({data:d}).eq("id", m.uid).eq("updated_at", m.at).select("updated_at").maybeSingle().then(function(x){
      SY.busy = false; if(x.error) throw x.error;
      if(!x.data) return again === true ? null : syPull(); /* another device was first */
      SY.err = false; SY.last = t; sySet({uid:m.uid, at:x.data.updated_at, dirty:JSON.stringify(syPack()) !== t}); if(syMeta().dirty) syTouch(); syShow();
    }).catch(function(){ SY.busy = false; SY.err = true; syShow(); clearTimeout(SY.t); SY.t = setTimeout(syPush, 30000); });
  }
  function syAgree(){
    var uid = A.user.id, d = syPack();
    return A.sb.from("user_data").insert({id:uid, data:d, consent_v:PRIVACY_V}).select("updated_at").single().then(function(x){
      if(x.error) throw x.error; try{ sessionStorage.removeItem("uniroad-agree"); }catch(e){}
      SY.need = false; SY.err = false; SY.on = true; SY.last = JSON.stringify(d); sySet({uid:uid, at:x.data.updated_at, dirty:false});
    });
  }
  window.addEventListener("online", function(){ if(A.user && syMeta().dirty) SY.on ? syPush() : syPull(); });
  document.addEventListener("visibilitychange", function(){ if(document.visibilityState === "hidden" && SY.on && syMeta().dirty) syPush(); });
  function refreshAccess(){
    if(!A.sb || !A.user){ A.paid = false; return Promise.resolve(); }
    return A.sb.from("profiles").select("paid").eq("id", A.user.id).maybeSingle().then(function(r){
      A.paid = !!(r.data && r.data.paid);
      if(!A.paid) return;
      return A.sb.from("course_stages").select("id,data").then(function(c){
        arr(c.data).forEach(function(row){ var st = S.stages.filter(function(s){ return s.id === row.id; })[0]; if(st && row.data && row.data.blocks) st.blocks = row.data.blocks; });
      });
    }).catch(function(){});
  }

  /* ---------------- data ---------------- */
  var root = document.getElementById("app");
  var S = { site:{}, stages:[], calendar:[], library:[], countries:[], italy:{}, cities:[], unis:[], guide:{}, dsu:{agencies:[]}, living:{}, news:[], reviews:[], foundation:{}, tests:{}, noldan:{}, about:{}, parents:{}, amb:[], out:[], ev:[], loaded:false };
  var firstPaint = true;
  /* if a data file cannot be loaded (no internet, server hiccup) the visitor sees why and can retry, instead of a silently empty page */
  function showLoadFail(){
    if(document.querySelector(".loadfail")) return;
    var b = el("div", "loadfail"); b.setAttribute("role", "alert");
    b.appendChild(el("span", null, navigator.onLine === false ? "Internet yo'q: ma'lumotlarning bir qismi yuklanmadi." : "Ma'lumotlarning bir qismi yuklanmadi. Sahifa to'liq ko'rinmasligi mumkin."));
    var r = el("button", "btn gold", "Qayta yuklash"); r.type = "button"; r.onclick = function(){ location.reload(); }; b.appendChild(r);
    document.body.appendChild(b);
  }
  window.addEventListener("online", function(){ if(LOADFAIL.length) location.reload(); });
  var LOADFAIL = [];
  /* ---------------- language: uz is the source; ru = content/ru/*.json overlays (texts only) + assets/i18n/ru.json for interface strings ---------------- */
  var LANG = (function(){ try{ var q = /[?&]lang=(uz|ru|en|kk|tg|tr)\b/.exec(location.search); if(q){ localStorage.setItem("uniroad-lang", q[1]); return q[1]; } var v = localStorage.getItem("uniroad-lang"); return /^(ru|en|kk|tg|tr)$/.test(v || "") ? v : "uz"; }catch(e){ return "uz"; } })();
  document.documentElement.lang = LANG;
  var LCUR = LANG === "kk" ? {c:"KZT", n:"Tenge (₸)", s:" ₸", r:[200, 2000], h:"500–700 ₸"} : LANG === "tg" ? {c:"TJS", n:"Somoni (TJS)", s:" сомонӣ", r:[5, 20], h:"10–12 сомонӣ"} : LANG === "tr" ? {c:"TRY", n:"Türk lirası (₺)", s:" ₺", r:[25, 120], h:"55–57 ₺"} : {c:"UZS", n:"So'm", s:" so'm", r:[3000, 50000], h:"14 000 so'm"};
  var LANGN = {uz:"O'zbekcha", ru:"Русский", en:"English", kk:"Қазақша", tg:"Тоҷикӣ", tr:"Türkçe"};
  function setLang(l){ try{ localStorage.setItem("uniroad-lang", l); }catch(e){} var u = location.href.replace(/([?&])lang=[a-z]{2}&?/, "$1").replace(/[?&](#|$)/, "$1"); if(u === location.href) location.reload(); else location.replace(u); }
  /* overlay keeps the uz structure: only strings that exist in both are replaced; arrays of objects match by id, otherwise by position */
  var UZT = {}; /* translated text -> uz text: ticks are saved under the uz text, so they survive a language change */
  var UZS = {}, SCOPE = []; /* the same inside one step ("de4|Pasaport"): two uz lines may share one translation, and files load in any order */
  function overlay(b, o){
    if(o == null) return b;
    if(typeof b === "string"){ if(typeof o !== "string" || !o.trim()) return b; if(o !== b){ UZT[o] = b; SCOPE.forEach(function(id){ UZS[id + "|" + o] = b; }); } return o; }
    if(Array.isArray(b)){
      if(!Array.isArray(o)) return b;
      var byId = null;
      if(b.some(function(x){ return x && typeof x === "object" && x.id != null; })){ byId = {}; o.forEach(function(x){ if(x && x.id != null) byId[x.id] = x; }); }
      return b.map(function(x, i){ return overlay(x, byId && x && typeof x === "object" && x.id != null ? byId[x.id] : o[i]); });
    }
    if(b && typeof b === "object"){
      if(!o || typeof o !== "object" || Array.isArray(o)) return b;
      var sc = typeof b.id === "string"; if(sc) SCOPE.push(b.id);
      for(var k in b) if(Object.prototype.hasOwnProperty.call(b, k) && Object.prototype.hasOwnProperty.call(o, k)) b[k] = overlay(b[k], o[k]);
      if(sc) SCOPE.pop();
    }
    return b;
  }
  function cfetch(url){ var o = {cache:"no-cache", credentials:"same-origin"}; if(MODE === "app"){ try{ var t = LS.getItem("uniroad-token"); if(t) o.headers = {"X-UR-Token": t}; }catch(e){} } return fetch(url, o); }
  var EARLY = {}; /* texts of the page being opened: asked for together with the common ones, not after them */
  function load(name, fallback){
    if(EARLY[name]){ var e0 = EARLY[name]; delete EARLY[name]; return e0; }
    if(MODE === "public" && PUBLIC_FILES.indexOf(name) < 0) return Promise.resolve(fallback);
    var base = cfetch("content/" + name + ".json").then(function(r){ if(!r.ok) throw 0; return r.json(); }).catch(function(){ LOADFAIL.push(name); showLoadFail(); return fallback; });
    if(LANG === "uz" || name === "photos" || name === "courses" || name === "deprog" || name === "htprog" || name === "itprog") return base;
    var tr = cfetch("content/" + LANG + "/" + name + ".json").then(function(r){ return r.ok ? r.json() : null; }).catch(function(){ return null; });
    return Promise.all([base, tr]).then(function(x){ return overlay(x[0], x[1]); });
  }
  /* interface strings: exact matches ("s") and patterns ("p": [regex, template]); template: $1 = group (translated too), {1|форма1|форма2|форма5} = Russian plural by group 1 */
  var I18N = null;
  function plural(n, a, b, c){ if(LANG === "kk" || LANG === "tg" || LANG === "tr") return a; if(LANG === "en") return Math.abs(n) === 1 ? a : c; n = Math.abs(n) % 100; var m = n % 10; return n > 10 && n < 20 ? c : m > 1 && m < 5 ? b : m === 1 ? a : c; }
  function T(s){
    if(!I18N || typeof s !== "string") return s;
    var t = s.trim().replace(/\u00a0/g, " "); if(!t) return s;
    var v = Object.prototype.hasOwnProperty.call(I18N.s, t) ? I18N.s[t] : null;
    if(v == null) for(var i = 0; i < I18N.p.length; i++){
      var m = I18N.p[i][0].exec(t);
      if(m){ v = I18N.p[i][1].replace(/\{(\d)\|([^|}]*)\|([^|}]*)\|([^}]*)\}/g, function(_, g, a, b, c){ return plural(parseInt(String(m[+g] || "").replace(/[^\d]/g, ""), 10) || 0, a, b, c); }).replace(/\$(\d)/g, function(_, g){ return m[+g] != null ? T(m[+g]) : ""; }); break; }
    }
    return v == null ? s : s.replace(s.trim(), function(){ return nb(v); });
  }
  var TR_ATTR = ["aria-label", "placeholder", "title", "alt"];
  function trTree(n){
    if(!I18N || !n) return;
    if(n.nodeType === 3){ var p = n.parentNode; if(p && !/^(SCRIPT|STYLE|TEXTAREA)$/.test(p.nodeName)){ var v = T(n.nodeValue); if(v !== n.nodeValue) n.nodeValue = v; } return; }
    if(n.nodeType !== 1 || n.hasAttribute("data-notr")) return;
    for(var i = 0; i < TR_ATTR.length; i++){ var a = n.getAttribute(TR_ATTR[i]); if(a){ var w = T(a); if(w !== a) n.setAttribute(TR_ATTR[i], w); } }
    if(n.nodeName === "INPUT" && /^(button|submit)$/.test(n.type) && n.value){ var x = T(n.value); if(x !== n.value) n.value = x; }
    for(var c = n.firstChild; c; c = c.nextSibling) trTree(c);
  }
  function startI18n(){
    if(LANG === "uz") return Promise.resolve();
    return fetch("assets/i18n/" + LANG + ".json", {cache:"no-cache"}).then(function(r){ return r.ok ? r.json() : null; }).then(function(d){
      if(!d) return;
      I18N = {s:d.s || {}, p:(d.p || []).map(function(x){ return [new RegExp(x[0]), x[1]]; })};
      trTree(document.body);
      new MutationObserver(function(ms){ ms.forEach(function(m){ if(m.type === "childList") m.addedNodes.forEach(trTree); else trTree(m.target); }); })
        .observe(document.body, {childList:true, subtree:true, characterData:true, attributes:true, attributeFilter:TR_ATTR});
    }).catch(function(){});
  }
  /* key figures live in ONE place: site.json "facts" (visa money, SSN) and dsu.json "national" (DSU limits).
     Texts write {{viza}}, {{isee}}, {{ispe}}, {{stip}}, {{ssn}} and get the current value, so a number is never out of sync. */
  var FX = {};
  function buildFX(){
    var f = S.site.facts || {}, N = (S.dsu || {}).national || {};
    FX = { viza:str(f.viza) || "10 179,85 €", vizaYil:str(f.vizaYil) || "2026/27", ssn:str(f.ssn) || "700 €",
      isee:str(N.isee) || "28 339,88 €", ispe:str(N.ispe) || "61 608,48 €", stip:str(N.fuoriSede) || "7 171,11 €", pend:str(N.pendolare) || "4 190,71 €", dsuYil:str(N.year) || "2026/27" };
  }
  function F(k){ return FX[k] || ""; }
  function fxv(o){
    if(typeof o === "string"){ if(o.indexOf("{{") < 0) return o; var v = o.replace(/\{\{(\w+)\}\}/g, function(m, k){ return FX.hasOwnProperty(k) ? FX[k] : m; }); if(UZT[o]) UZT[v] = fxv(UZT[o]); return v; }
    if(o && typeof o === "object") for(var k in o) if(Object.prototype.hasOwnProperty.call(o, k)) o[k] = fxv(o[k]);
    return o;
  }
  /* boot loads only what the shell, home page and the tools need; page-specific texts are fetched on demand (cached) */
  function appGate(){
    if(MODE !== "app") return Promise.resolve(true);
    var tg = window.Telegram && window.Telegram.WebApp; if(tg){ try{ tg.ready(); tg.expand(); }catch(e){} }
    return cfetch("api/me").then(function(r){ return r.ok; }).catch(function(){ return false; });
  }
  appGate().then(function(ok){ if(!ok){ codeGateView(); return; } bootData(); });
  function bootData(){
  try{ needsFor().forEach(function(n){ if(n !== "countries") EARLY[n] = load(n, LAZY[n]); }); }catch(e){ EARLY = {}; }
  Promise.all([load("site",{}), load("stages",[]), load("calendar",[]), load("cities",[]), load("universities",[]), load("dsu",{agencies:[]}), load("news",[]), load("reviews",[]), load("ambassadors",[]), load("outcomes",[]), load("events",[]), load("countries",[]), startI18n()]).then(function(r){
    S.site = r[0] || {}; S.stages = arr(r[1]); S.calendar = arr(r[2]); S.cities = arr(r[3]); S.unis = arr(r[4]);
    S.dsu = r[5] || {agencies:[]}; S.dsu.agencies = arr(S.dsu.agencies);
    S.news = arr(r[6]); S.reviews = arr(r[7]); S.amb = arr(r[8]); S.out = arr(r[9]); S.ev = arr(r[10]); S.countries = arr(r[11]); LZ.countries = Promise.resolve(); LZok.countries = true; tagUnis("italiya", S.unis);
    buildFX(); ["site", "stages", "calendar", "cities", "unis", "dsu", "reviews", "amb", "out", "ev", "countries"].forEach(function(k){ fxv(S[k]); });
    S.stages.forEach(function(s, i){ if(!str(s.id)) s.id = "b" + (i + 1); s.id = str(s.id).replace(/[^\w-]/g, "-"); });
    S.calendar.forEach(function(c){ c._d = deadline(c.date); });
    return initAuth();
  }).then(function(){ S.loaded = true; render(false); need(favFiles()).then(updateBell); var nc = navigator.connection || {}; if(!nc.saveData && !/2g/.test(str(nc.effectiveType))) setTimeout(function(){ need(Object.keys(LAZY).filter(function(n){ return n !== "courses" && (MODE !== "public" || PUBLIC_FILES.indexOf(n) >= 0); })); }, 2500); });
  }
  /* app mode, no session yet: the personal code screen (the worker binds a code to the first Telegram account that uses it) */
  function codeGateView(){
    startI18n().then(function(){
      var tg = window.Telegram && window.Telegram.WebApp, initData = tg ? str(tg.initData) : "";
      root.textContent = "";
      var m = el("main", "wrap narrow login-gate"); m.id = "app-main";
      var c = el("section", "auth gate");
      c.appendChild(logo(26));
      c.appendChild(el("h1", null, "Kirish kodi"));
      c.appendChild(el("p", null, "To'liq kurs faqat shaxsiy kod bilan ochiladi. Kodni sotib olganingizda @Uniroad_Admin beradi."));
      var f = el("form", "form"); var lb = el("label", "field"); lb.appendChild(el("span", null, "Kod"));
      var inp = el("input"); inp.type = "text"; inp.autocomplete = "one-time-code"; inp.autocapitalize = "characters"; inp.spellcheck = false; inp.placeholder = "UR-XXXX-XXXX"; inp.required = true; lb.appendChild(inp); f.appendChild(lb);
      var msg = el("p", "formmsg"); msg.setAttribute("role", "status");
      var go2 = el("button", "btn gold", "Kirish"); go2.type = "submit"; f.appendChild(go2); f.appendChild(msg);
      if(!initData) msg.textContent = "Ilovani Telegram ichida oching: kod birinchi kirgan Telegram akkauntingizga bog'lanadi.";
      f.onsubmit = function(e){
        e.preventDefault(); msg.className = "formmsg"; msg.textContent = "Tekshirilmoqda…"; go2.disabled = true;
        fetch("api/login", {method:"POST", credentials:"same-origin", headers:{"Content-Type":"application/json"}, body:JSON.stringify({code:inp.value, initData:initData})})
          .then(function(r){ return r.json().catch(function(){ return {}; }).then(function(d){ return {ok:r.ok, d:d}; }); })
          .then(function(x){
            if(x.ok && x.d.token){ try{ LS.setItem("uniroad-token", x.d.token); }catch(e){} location.reload(); return; }
            var er = x.d.error;
            msg.className = "formmsg err";
            msg.textContent = er === "bound" ? "Bu kod boshqa Telegram akkauntiga bog'langan. @Uniroad_Admin ga yozing." : er === "telegram" ? "Ilovani Telegram ichida oching: kod birinchi kirgan Telegram akkauntingizga bog'lanadi." : er === "rate" ? "Juda ko'p urinish. Bir necha daqiqadan keyin qayta urinib ko'ring." : "Kod noto'g'ri yoki bekor qilingan.";
            go2.disabled = false;
          }).catch(function(){ msg.className = "formmsg err"; msg.textContent = "Internet yo'q: keyinroq urinib ko'ring."; go2.disabled = false; });
      };
      c.appendChild(f);
      var hp = el("a", "res-link"); hp.href = tgUrl0(); hp.target = "_blank"; hp.rel = "noopener"; hp.appendChild(el("span", null, "Kod olish: @Uniroad_Admin")); hp.appendChild(ic("next")); c.appendChild(hp);
      m.appendChild(c); root.appendChild(m);
      setTimeout(function(){ try{ inp.focus(); }catch(e){} }, 100);
    });
  }
  function tgUrl0(){ return "https://t.me/" + str(CFG.admin || "Uniroad_Admin").replace(/^@/, ""); }
  var LAZY = { privacy:{}, guide:{}, living:{}, foundation:{}, tests:{}, noldan:{}, about:{}, parents:{}, library:[], countries:[], italy:{}, germany:{}, hungary:{}, uk:{}, turkey:{}, photos:{}, cost:{}, viza:{}, courses:{}, deprog:{}, htprog:{}, itprog:{} };
  var LZ = {}, LZok = {};
  function need(names){
    return Promise.all(names.map(function(n){
      if(!LZ[n]) LZ[n] = load(n, LAZY[n]).then(function(v){ S[n] = fxv(Array.isArray(LAZY[n]) ? arr(v) : (v || {})); COPEN.forEach(function(c){ if(CM[c].file === n) tagUnis(c, S[n].unis); }); LZok[n] = true; if(n === "uk" || n === "courses") ukCourses(); if(n === "germany" || n === "deprog") deProgs(); if(n === "hungary" || n === "turkey" || n === "htprog") htProgs(n); if(n === "itprog") itProgs(); });
      return LZ[n];
    }));
  }
  /* the course lists of the UK universities (content/courses.json, loaded only where they are needed): "name|awards|fp" (f: also with a foundation year, p: with a placement year) */
  function ukCourses(){
    if(!LZok.uk || !LZok.courses) return; var C = S.courses.unis || {};
    arr(S.uk.unis).forEach(function(u){
      var x = C[u.rid || u.id]; if(!x) return;
      function list(k, level){ return arr(x[k]).map(function(r){ r = r.split("|"); return {name:r[0], level:level, aw:str(r[1]).replace(/\//g, ", "), fl:str(r[2])}; }); }
      var B = list("b", "Bakalavr"), M = list("m", "Magistratura"); function nm(p){ return p.name; }
      /* the main courses with their price and terms: "b|name|fee for students from abroad|grades|IELTS, * = the general rule of the university|lowest part|page|its own last day (r: advised)"; without its own day the course
         takes the general one: bachelor's the two days of UCAS (after the first only while places are left; db: the university's own second day), master's "dm" of the university: "last day|kind",
         g general, r advised, n no fixed day, w not announced yet (~ the day of last year), a end of August */
      function due(o, own){
        var k = own ? (/r$/.test(own) ? "r" : "") : "", v = own.replace(/r$/, ""), q = str((S.courses._ || {}).ucas).split("|"), g = str(x.dm).split("|");
        if(own); else if(o.level === "Bakalavr"){ var on = q[0] && deadline(q[0]) >= TODAY; k = on ? "u" : "+"; v = on ? q[0] : str(x.db || q[1]); o.dl2 = on ? str(x.db || q[1]) : ""; } else { v = g[0]; k = str(g[1]); }
        if(v[0] === "~"){ o.old = v.slice(1); v = ""; } o.dl = v; o.dk = k; return o;
      }
      var t = arr(x.t).map(function(r){ r = r.split("|"); var o = {level:r[0] === "b" ? "Bakalavr" : "Magistratura", name:r[1], fee:r[2] ? +r[2] : null, req:str(r[3]), ie:str(r[4]), im:str(r[5]), url:str(r[6])}, p = (r[0] === "b" ? B : M).filter(function(p){ return p.name === o.name; })[0]; if(p){ p.t = o; o.aw = p.aw; } return due(o, str(r[7])); });
      u._due = function(level){ return due({level:level}, ""); };
      u._p = B.concat(M); u.enb = {n:B.length, list:B.map(nm)}; u.enm = {n:x.mp ? null : M.length, list:M.map(nm)}; u._cs = {b:x.bs, m:x.ms, mp:x.mp, t:t};
    });
  }
  /* the main English-taught courses of the German universities (content/deprog.json): "b|name|tuition per semester, * = the whole course|lowest German grade|English|page|last day for autumn 2027 (~ = of last year)|last day for a start in spring (dd.mm = every year)" */
  function deProgs(){
    if(!LZok.germany || !LZok.deprog) return; var C = S.deprog.unis || {};
    arr(S.germany.unis).forEach(function(u){
      var x = C[u.rid || u.id]; if(!x) return; var P = enProgs(u);
      u._cs = {t:arr(x).map(function(r){
        r = r.split("|"); var all = /\*$/.test(str(r[2])), n = r[2] ? parseInt(r[2], 10) : null, w = str(r[6]), s = str(r[7]), o = {level:r[0] === "b" ? "Bakalavr" : "Magistratura", name:r[1], sem:n, all:all, fee:all || n == null ? null : n * 2, eur:true, req:str(r[3]).replace(".", ","), ie:str(r[4]), url:str(r[5]), old:w[0] === "~" ? w.slice(1) : "", dl:w[0] === "~" ? "" : w, ap:""};
        if(s){ o.ap = s; if(s.length < 6){ var d = deadline(s + "." + TODAY.getFullYear()); o.ap = s + "." + (TODAY.getFullYear() + (d < TODAY ? 1 : 0)); } else if(deadline(s) < TODAY) o.ap = ""; }
        var p = P.filter(function(p){ return p.name === o.name && p.level === o.level; })[0]; if(p) p.t = o; return o;
      })};
    });
  }
  /* the last day of a course: "dd.mm.yyyy", "~dd.mm.yyyy" (of last year, the new one is not known), "dd.mm" (every year), "-" (not known) */
  function dayOf(w){
    w = str(w); if(w[0] === "~") return {dl:"", old:w.slice(1)}; if(w === "-") return {dl:"", old:""}; if(!w || w.length > 5) return {dl:w, old:""};
    var y = TODAY.getFullYear(); return {dl:w + "." + (deadline(w + "." + y) < TODAY ? y + 1 : y), old:"", yr:true};
  }
  /* Hungary and Turkey (content/htprog.json): every course on the lists with its yearly fee: "b|name|fee, USD|page|last day" (c: one long degree, like medicine) */
  function htProgs(n){
    if(!LZok.htprog) return; var C = S.htprog.unis || {};
    (n === "htprog" ? ["hungary", "turkey"] : [n]).forEach(function(f){ if(LZok[f]) arr(S[f].unis).forEach(function(u){
      var x = C[u.rid || u.id]; if(!x) return; var P = enProgs(u);
      u._cs = {h:x, t:arr(x.p).map(function(r){
        r = r.split("|"); var v = str(r[2]).split(" "), o = {level:r[0] === "m" ? "Magistratura" : r[0] === "c" ? "Yagona sikl" : "Bakalavr", name:r[1], fee:v[0] ? +v[0] : null, cur:v[1] || x.cur, url:str(r[3]), own:str(r[4])}, w = dayOf(o.own || x.dl); o.dl = w.dl; o.old = w.old; o.yr = w.yr;
        var p = P.filter(function(p){ return p.name === o.name && (p.level === "Magistratura") === (r[0] === "m"); })[0]; if(p){ p.t = o; p.level = o.level; } return o;
      })};
    }); });
  }
  /* Italy (content/itprog.json): when someone who lives abroad and needs a visa can apply to each programme: "b|name[@part of its address]|call|page with the date";
     "r": who can apply: "m|name|English above B2, or the IELTS score|fields of the bachelor's degree (after k: subjects with credits, ~: a related field)|mark, * = with it there is no interview|page";
     a call is "from-to;from-to|hour on the last day, Italian time|page": "~" expected, not final; "+" only if places are left */
  function itProgs(){
    var C = S.itprog.unis || {}, LV = {b:"Bakalavr", m:"Magistratura", c:"Yagona sikl"};
    S.unis.forEach(function(u){
      var x = C[u.id]; if(!x) return; u._cs = {i:x};
      arr(x.p).forEach(function(r){
        r = r.split("|"); var n = r[1].split("@"), k = str(x.w[r[2]]).split("|"), t = {hr:str(k[1]), src:str(r[3]) || str(k[2]) || x.src, w:k[0].split(";").map(function(s){ var m = /^([~+]?)(.*)-(.+)$/.exec(s); return {fl:m[1], from:m[2], to:m[3]}; })};
        arr(u.programmes).forEach(function(p){ if(p.level === LV[r[0]] && p.name === n[0] && (!n[1] || str(p.url).indexOf(n[1]) >= 0)) p.t = t; });
      });
      arr(x.r).forEach(function(r){
        r = r.split("|"); var n = r[1].split("@"), f = str(r[3]), i = f.indexOf("k"), q = {en:str(r[2]), near:f === "~", a:f === "~" ? [] : (i < 0 ? f : f.slice(0, i)).split(".").filter(Boolean), k:i < 0 ? [] : f.slice(i + 1).split("."), mk:str(r[4]), src:str(r[5])};
        arr(u.programmes).forEach(function(p){ if(p.level === LV[r[0]] && p.name === n[0] && (!n[1] || str(p.url).indexOf(n[1]) >= 0)) p.q = q; });
      });
    });
  }
  /* the Italian classes of bachelor's degrees (L-1 … L-43) by the name of the field; g: a whole group of fields */
  var DIP = {1:"Madaniy meros", 2:"Biotexnologiya", 3:"San'at, musiqa va kino", 4:"Dizayn", 5:"Falsafa", 6:"Geografiya", 7:"Qurilish va ekologiya muhandisligi", 8:"Axborot muhandisligi", 9:"Sanoat muhandisligi", 10:"Adabiyot va filologiya", 11:"Chet tillari", 12:"Tarjimonlik", 13:"Biologiya", 14:"Huquq", 15:"Turizm", 16:"Davlat boshqaruvi", 17:"Arxitektura", 18:"Biznes va menejment", 19:"Pedagogika", 20:"Kommunikatsiya", 21:"Shaharsozlik", 22:"Sport", 23:"Bino qurilishi", 24:"Psixologiya", 25:"Qishloq xo'jaligi", 26:"Oziq-ovqat texnologiyasi", 27:"Kimyo", 28:"Dengiz va havo navigatsiyasi", 29:"Farmatsevtika", 30:"Fizika", 31:"Informatika", 32:"Tabiat va ekologiya", 33:"Iqtisodiyot", 34:"Geologiya", 35:"Matematika", 36:"Siyosat va xalqaro munosabatlar", 37:"Xalqaro hamkorlik", 38:"Chorvachilik", 39:"Ijtimoiy ish", 40:"Sotsiologiya", 41:"Statistika", 42:"Tarix fani", 43:"Yodgorliklarni ta'mirlash", g1:"Gumanitar fanlar", g2:"Ijtimoiy fanlar", g3:"Tabiiy fanlar", g4:"Muhandislik", g6:"Tibbiyot va sog'liqni saqlash"},
    DIPG = {g1:[1, 3, 5, 10, 11, 12, 42], g2:[24, 36, 37, 39, 40], g3:[2, 13, 27, 30, 32, 34, 35], g4:[7, 8, 9]};
  /* is that field on the official list of the programme? */
  function takesDip(p, d){ return !!p.q && p.q.a.some(function(x){ return x === d || arr(DIPG[x]).indexOf(+d) >= 0; }); }
  function dipOpts(P){ return Object.keys(DIP).filter(function(k){ return k.charAt(0) !== "g" && P.some(function(p){ return takesDip(p, k); }); }).map(function(k){ return [k, DIP[k]]; }).sort(function(a, b){ return T(a[1]).localeCompare(T(b[1])); }); }
  /* which page texts a hash needs before it can be drawn */
  function needsFor(){
    var h = (location.hash || "").replace(/^#/, "").split("?")[0]; if(ALIAS.hasOwnProperty(h)) h = ALIAS[h];
    var m = { qollanma:["guide"], kurs:["guide"], yashash:["living"], foundation:["foundation"], testlar:["tests"], noldan:["noldan"], "biz-haqimizda":["about", "germany", "hungary", "uk", "turkey"], "ota-onalar":["parents"], maxfiylik:["privacy"], materiallar:["library"], italiya:["italy"], germaniya:["germany"], vengriya:["hungary"], "buyuk-britaniya":["uk"], turkiya:["turkey"], hisob:[].concat((CM[planC()] || {}).file || []), rejam:favFiles().concat((CM[planC()] || {}).file || []), taqqoslash:favFiles().concat((CM[curC()] || {}).file || []), konsultatsiya:favFiles().concat("about", (CM[str(hashQuery().uni).split("/")[0]] || {}).file || []), kalendar:favFiles(), bildirishnomalar:favFiles(), sozlamalar:favFiles(), qidiruv:["germany", "hungary", "uk", "turkey"], izlash:["germany", "hungary", "uk", "turkey", "courses"], stipendiyalar:["germany", "hungary", "uk", "turkey"], "mos-universitet":["germany", "hungary", "uk", "turkey", "courses", "deprog", "htprog", "itprog"], dasturlar:["germany", "hungary", "uk", "turkey", "courses", "deprog", "htprog", "itprog"], suratlar:["germany", "hungary", "uk", "turkey"] }[h.split("/")[0]] || (/^m-\d+$/.test(h) ? ["library"] : /^uni-/.test(h) ? ["italy"] : []);
    if(/^(rejam|taqqoslash|universitetlar|qidiruv|italiya|uni-|shahar-|suratlar|germaniya|vengriya|buyuk-britaniya|turkiya)/.test(h)) m = m.concat("photos");
    var kc = /^(kalkulyator|hujjatlarim)(?:\/([\w-]+))?/.exec(h); if(kc && MODE !== "public") m = (kc[1] === "kalkulyator" ? ["cost"] : favFiles()).concat((CM[CM[kc[2]] ? kc[2] : kc[1] === "kalkulyator" ? curC() || CV.c : planC()] || {}).file || []);
    var pc = /^ota-onalar(?:\/([\w-]+))?$/.exec(h); if(pc) m = ["parents"].concat((CM[CM[pc[1]] ? pc[1] : curC()] || {}).file || []);
    if(/^(italiya|germaniya|vengriya|buyuk-britaniya|turkiya)(\/viza)?$/.test(h) && MODE !== "public") m = m.concat("viza");
    if(/^germaniya\/universitetlar\/./.test(h)) m = m.concat("deprog"); else if(/^(vengriya|turkiya)\/universitetlar\/./.test(h)) m = m.concat("htprog"); else if(/^buyuk-britaniya\/universitetlar\/./.test(h) && hashQuery().dastur) m = m.concat("courses"); else if(/^uni-./.test(h) && MODE !== "public") m = m.concat("itprog");
    return m.filter(function(n){ return !LZok[n]; });
  }

  function tgUrl(){ var u = str(S.site.telegram || "Uniroad_Admin").replace(/^@/, ""); return "https://t.me/" + encodeURIComponent(u); }
  function tgName(){ return "@" + str(S.site.telegram || "Uniroad_Admin").replace(/^@/, ""); }
  function price(){ return str(S.site.price) || "Bepul"; }
  function doneCount(){ return S.stages.filter(function(s){ return prog[s.id]; }).length; }
  function upcoming(){ return S.calendar.filter(function(c){ return c._d && daysLeft(c._d) >= 0 && forMe(c); }).sort(function(a, b){ return a._d - b._d; }); }
  function isOpenStage(s){ return !!s.free || hasCourse(); }
  function cityById(id){ return S.cities.filter(function(c){ return c.id === id; })[0] || null; }
  function uniById(id){ id = str(id); var i = id.indexOf("/"); return (i < 0 ? S.unis : cUnis(id.slice(0, i))).filter(function(u){ return u.id === id; })[0] || null; }
  /* number of English-taught programmes: the listed programmes win over the summary figure, so a page never shows two different counts */
  function enN(u){ var n = arr(u && u.programmes).length; return n || (u && u.enCount) || 0; }
  function progTotal(){ return S.unis.reduce(function(s, u){ return s + arr(u.programmes).filter(function(p){ return !p.online; }).length; }, 0); }

  /* ---------------- routing ---------------- */
  var ALIAS = { "pul-kalkulyatori":"kalkulyator", "hujjatlar":"hujjatlarim", "taqvim":"kalendar", "muddatlar":"kalendar", "dsu":"stipendiya", "universitet":"universitetlar", "unis":"universitetlar", "settings":"sozlamalar", "profil-tahlili":"profil", "motivatsion-xat":"xat", "tarif":"tariflar", "narxlar":"tariflar", "haqimizda":"biz-haqimizda", "fikr-bildirish":"xabar", "muammo":"xabar", "feedback":"xabar", "eslatmalar":"bildirishnomalar", "notifications":"bildirishnomalar", "obuna":"bildirishnomalar", "privacy":"maxfiylik", "maxfiylik-siyosati":"maxfiylik", "home":"", "bosh-sahifa":"", "profilim":"hisob", "shaxsiy-profil":"hisob", "login":"kirish", "barcha-davlatlar":"", "search":"izlash" };
  function slug(x){ return norm(x).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }
  function hashQuery(){ var h = location.hash || "", i = h.indexOf("?"), o = {}; if(i < 0) return o; h.slice(i + 1).split("&").forEach(function(kv){ if(!kv) return; var p = kv.split("="); try{ o[decodeURIComponent(p[0])] = decodeURIComponent((p[1] || "").replace(/\+/g, " ")); }catch(e){} }); return o; }
  function route(){
    var h = (location.hash || "").replace(/^#/, "").split("?")[0], m;
    try{ h = decodeURIComponent(h); }catch(e){}
    if(ALIAS.hasOwnProperty(h)) h = ALIAS[h];
    if((m = h.match(/^italiya\/universitetlar\/([\w-]+(?:\/[a-z]+)?)$/))) h = "uni-" + m[1];
    else if((m = h.match(/^italiya\/(.+)$/))) h = {yol:"qollanma", universitetlar:"universitetlar", stipendiya:"stipendiya"}[m[1]] || h;
    if(h === "") return {view:"home"};
    if(h === "oldindan-korish"){ try{ LS.setItem("uniroad-preview", "1"); }catch(e){} PREVIEW = !LIVE; location.replace("#kurs"); return {view:"course"}; }
    if(h === "italiya") return {view:"italy"};
    if(h === "italiya/viza") return MODE === "public" ? {view:"italy"} : {view:"country", c:"italiya", tab:"viza"};
    if(h === "davlatlar") return {view:"ccmp"};
    if(h === "mos-davlat") return {view:"cquiz"};
    if((m = h.match(/^(germaniya|vengriya|buyuk-britaniya|turkiya)(?:\/([\w-]+)(?:\/([\w-]+))?)?$/))){
      if(m[2] === "universitetlar" && m[3]){ var fu = uniById(m[1] + "/" + m[3]); if(fu) return {view:"cuni", c:m[1], u:fu}; }
      if(m[2] === "yol" && m[3]){ var fs = cSteps(m[1]).filter(function(s){ return s.id === m[3]; })[0]; if(fs) return {view:"stage", st:fs, c:m[1]}; }
      return {view:"country", c:m[1], tab:m[2] || ""};
    }
    if(h === "qollanma") return {view:"guide"};
    if(h === "mos-universitet") return {view:"quiz"};
    if((m = h.match(/^kalkulyator(?:\/([\w-]+)(?:\/([\w-]+))?)?$/))) return {view:"calc", cc:m[1], uid:m[2]};
    if(h === "yashash") return {view:"living"};
    if(h === "yangiliklar") return {view:"news"};
    if(h === "dasturlar") return {view:"progs"};
    if(h === "rejam") return {view:"plan"};
    if(h === "taqqoslash") return {view:"cmp"};
    if(h === "fikrlar") return {view:"reviews"};
    if(h === "xabar") return {view:"feedback"};
    if(h === "konsultatsiya") return {view:"consult"};
    if(h === "bildirishnomalar") return {view:MODE === "public" ? "news" : "notif"}; // the open site has no calendar data or feeds
    if(h === "maxfiylik") return {view:"privacy"};
    if(h === "foundation") return {view:"foundation"};
    if(h === "noldan") return {view:"noldan"};
    if(h === "biz-haqimizda") return {view:"about"};
    if(h === "tariflar") return plansOn() ? {view:"plans"} : {view:"home"};
    if(h === "profil") return {view:"profile"};
    if((m = h.match(/^ota-onalar(?:\/([\w-]+))?$/))) return {view:"parents", cc:m[1]};
    if(h === "sozlamalar") return {view:"settings"};
    if(h === "qidiruv") return {view:"usearch"};
    if(h === "izlash") return {view:"search"};
    if(h === "suratlar") return {view:"photos"};
    if(h === "qadamlar") return {view:"steppick"};
    if(h === "stipendiyalar") return {view:"grantpick"};
    if(h === "shablonlar") return {view:"tpl"};
    if(h === "xat") return {view:"xat"};
    if(h === "elchilar") return {view:"amb"};
    if(h === "natijalar") return {view:"out"};
    if(h === "efirlar") return {view:"events"};
    if(h === "testlar") return {view:"tests"};
    if((m = h.match(/^hujjatlarim(?:\/([\w-]+))?$/))) return {view:"docs", cc:m[1]};
    if(h === "stipendiya") return {view:"dsu"};
    if(h === "universitetlar") return {view:"unis"};
    if(h === "shaharlar") return {view:"cities"};
    if(h === "kurs") return MODE === "public" ? {view:"locked", from:"course"} : {view:"guide"};
    if(h === "kalendar") return {view:"cal"};
    if(h === "materiallar") return {view:"lib"};
    if(h === "kirish") return {view:"login", mode:"in"};
    if(h === "royxat") return {view:"login", mode:"up"};
    if(h.indexOf("hisob") === 0) return {view:"account", paidReturn:/paid=1/.test(location.hash)};
    if((m = h.match(/^m-(\d+)$/)) && S.library[+m[1]]) return {view:"item", i:+m[1]};
    if((m = h.match(/^shahar-([\w-]+)$/))){ var cc = cityById(m[1]) || S.cities.filter(function(c){ return slug(c.name) === m[1] || slug(c.name).indexOf(m[1] + "-") === 0; })[0]; if(cc) return {view:"city", c:cc}; }
    if((m = h.match(/^uni-([\w-]+)(?:\/([\w-]+))?$/))){ var uu = uniById(m[1]) || S.unis.filter(function(u){ return slug(u.short || "") === m[1]; })[0]; if(uu) return {view:"uni", u:uu, tab:m[2] || ""}; }
    var st = S.stages.filter(function(s){ return s.id === h; })[0];
    if(st) return {view:"stage", st:st};
    return {view:"notfound", path:h};
  }
  function go(hash){ if(location.hash.replace(/^#/, "") === hash) render(true); else location.hash = hash; }
  var lastView = "";
  window.addEventListener("hashchange", function(){ if(S.loaded) render(true); });
  window.addEventListener("scroll", function(){ var b = document.querySelector(".appbar"); if(b) b.classList.toggle("scrolled", window.scrollY > 4); }, {passive:true});

  /* persistent app shell: header, footer and tab bar are built once; a route change swaps only <main> and the hero zone */
  var SH = null, HEROIM = null; /* the picture of the ready first screen (assets/shell.js) is kept: the same element, no flicker */
  function shell(r){
    if(SH) return SH;
    HEROIM = root.querySelector(".vista img"); root.textContent = "";
    SH = { bar:appbar(r), hz:el("section", "herozone"), main:el("main", "wrap"), foot:footerNode(), tab:tabbar(r) };
    SH.hz.setAttribute("aria-label", "Sahifa boshi");
    [SH.bar, SH.hz, SH.main, SH.foot, SH.tab].forEach(function(n){ root.appendChild(n); }); paintShell(); SH.c = curC();
    return SH;
  }
  function markNav(r){
    var sec = section(r);
    Array.prototype.forEach.call(document.querySelectorAll("[data-sec]"), function(a){
      var on = a.getAttribute("data-sec") === sec;
      a.classList.toggle("on", on);
      if(on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    var bl = document.querySelector(".bell"); if(bl) bl.classList.toggle("on", r.view === "notif");
    var ch = document.querySelector(".cchip"); if(ch){ paintChip(); ch.classList.toggle("on", sec === "country"); }
  }
  var SCROLLS = {};
  try{ SCROLLS = JSON.parse(sessionStorage.getItem("uniroad-scroll") || "{}") || {}; }catch(e){ SCROLLS = {}; }
  var curKey = "", popNav = false;
  window.addEventListener("popstate", function(){ popNav = true; });
  /* plain-language help: the first time a glossary term (DoV, CIMEA, ISEE…) appears on a page it becomes a dotted,
     tappable word that opens a one-line explanation from the glossary (content/guide.json). */
  var TERM_VIEWS = ["stage","noldan","dsu","calc","parents","uni","docs","living","foundation","tests","italy","guide","city","quiz","profile","cal","tpl","xat","country"];
  function termList(){
    var out = [];
    arr((S.guide || {}).glossary).forEach(function(g){
      var t = str(g.term), d = str(g.def); if(!t || !d) return;
      var inner = (t.match(/\(([^)]+)\)/) || [])[1], base = t.replace(/\s*\([^)]*\)/, "");
      var names = base.split(/\s*\/\s*/); if(inner) names.push(inner);
      names.forEach(function(n){ n = n.trim(); if(n.length >= 3) out.push({n:n, term:t, def:d, cs:/^[A-Z0-9-]+$/.test(n) || n.length <= 4}); });
    });
    return out.sort(function(a, b){ return b.n.length - a.n.length; });
  }
  function annotateTerms(main, view){
    if(TERM_VIEWS.indexOf(view) < 0 || !main) return;
    if(!LZok.guide){ need(["guide"]).then(function(){ if(main.isConnected) annotateTerms(main, view); }); return; }
    trTree(main); /* translate whole sentences first: a wrapped term splits its text node */
    var L = termList(); if(!L.length) return;
    var used = {}, SKIP = "a,button,input,textarea,select,label,h1,h2,code,.gloss,.term,.crumbs,.foot,.hero,.minimap,.sidesteps,.tabs,.chips,[data-notr],.res-more";
    var w = document.createTreeWalker(main, NodeFilter.SHOW_TEXT, {acceptNode:function(n){ var p = n.parentNode; return !n.nodeValue.trim() || !p || (p.closest && p.closest(SKIP)) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT; }});
    var nodes = []; while(w.nextNode()) nodes.push(w.currentNode);
    var BEFORE = "(^|[^\\p{L}\\p{N}])", AFTER = "(?![\\p{L}\\p{N}])";
    L.forEach(function(x){
      if(used[x.term]) return;
      var re; try{ re = new RegExp(BEFORE + "(" + x.n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")" + AFTER, x.cs ? "u" : "iu"); }catch(e){ return; }
      for(var i = 0; i < nodes.length; i++){
        var nd = nodes[i]; if(!nd.parentNode) continue;
        var m = re.exec(nd.nodeValue); if(!m) continue;
        var start = m.index + m[1].length, word = m[2];
        var after = nd.splitText(start); var rest = after.splitText(word.length);
        var b = el("button", "term", word); b.type = "button"; b.setAttribute("aria-expanded", "false"); b.dataset.term = x.term; b.dataset.def = x.def;
        after.parentNode.replaceChild(b, after);
        nodes.splice(i, 1, nd, rest); used[x.term] = 1; break;
      }
    });
  }
  var TERMPOP = null, TERMBTN = null;
  function closeTerm(){ if(TERMPOP){ TERMPOP.remove(); TERMPOP = null; } if(TERMBTN){ TERMBTN.setAttribute("aria-expanded", "false"); TERMBTN = null; } }
  function openTerm(b){
    var same = TERMBTN === b; closeTerm(); if(same) return;
    var pop = el("div", "termpop"); pop.id = "termpop"; pop.setAttribute("role", "tooltip");
    pop.appendChild(el("b", null, b.dataset.term));
    if(b.dataset.lines){ var ul = el("ul"); try{ JSON.parse(b.dataset.lines).forEach(function(t){ ul.appendChild(el("li", null, t)); }); }catch(e){} pop.appendChild(ul); pop.classList.add("wide"); }
    else pop.appendChild(el("p", null, b.dataset.def));
    document.body.appendChild(pop); b.setAttribute("aria-expanded", "true"); b.setAttribute("aria-describedby", "termpop"); TERMPOP = pop; TERMBTN = b;
    var r = b.getBoundingClientRect(), pw = pop.offsetWidth, ph = pop.offsetHeight, vw = document.documentElement.clientWidth;
    var left = Math.max(16, Math.min(r.left + r.width / 2 - pw / 2, vw - pw - 16)), top = r.bottom + 8;
    if(top + ph > window.innerHeight - 90) top = Math.max(12, r.top - ph - 8);
    pop.style.left = left + "px"; pop.style.top = top + "px";
  }
  document.addEventListener("click", function(e){ var b = e.target.closest && e.target.closest(".term, .hs-info"); if(b){ e.preventDefault(); openTerm(b); } else if(TERMPOP && !e.target.closest(".termpop")) closeTerm(); });
  document.addEventListener("keydown", function(e){ if(e.key === "Escape" && TERMPOP){ var b = TERMBTN; closeTerm(); if(b) b.focus(); } });
  window.addEventListener("scroll", function(){ if(TERMPOP) closeTerm(); }, {passive:true});
  window.addEventListener("hashchange", closeTerm);

  /* the title of the window (tab, history, bookmark): the heading of the page in the reader's language */
  var TITLE0 = document.title;
  function titleOf(r, h){ document.title = r.view === "home" || !h ? T(TITLE0) : T(h.textContent.trim()) + " | Uniroad"; }
  function render(top){
    closeTerm();
    var nd = needsFor();
    if(nd.length){
      var sh0 = shell({view:"home"}), hold = location.hash;
      if(!sh0.main.querySelector(".loading")){ var ld = el("main", "wrap narrow"); ld.appendChild(el("div", "loading", "Yuklanmoqda…")); root.replaceChild(ld, sh0.main); sh0.main = ld; sh0.hz.textContent = ""; }
      need(nd).then(function(){ if(location.hash === hold) render(top); });
      return;
    }
    var r = route();
    if(MODE === "public" && PUBLIC_VIEWS.indexOf(r.view) < 0) r = {view:"locked", from:r.view};
    var keepScroll = r.view === "uni" && lastView === "uni:" + r.u.id;
    lastView = r.view + (r.view === "uni" ? ":" + r.u.id : "");
    if(curKey){ SCROLLS[curKey] = window.scrollY; try{ sessionStorage.setItem("uniroad-scroll", JSON.stringify(SCROLLS)); }catch(e){} }
    var key = (location.hash || "#").split("?")[0];
    var restore = popNav && SCROLLS[key] != null && key !== curKey; popNav = false; curKey = key;
    var sh = shell(r);
    var cc = countryOf(r); if(cc) setCountry(cc);
    if(sh.c !== curC()){ sh.c = curC(); paintShell(); }
    var wide = ["home", "italy", "country", "cuni", "uni", "ccmp", "course", "stage", "guide", "dsu", "plans", "unis", "plan", "cal", "cmp", "calc", "docs", "notif", "xat", "settings", "account", "usearch", "steppick", "grantpick", "quiz", "progs", "consult", "about", "search"].indexOf(r.view) >= 0;
    sh.hz.textContent = ""; HZ = sh.hz;
    var main = el("main", "wrap" + (wide ? "" : " narrow")); main.id = "app-main";
    CRUMBS = crumbsFor(r);
    ({usearch:function(m){ unisView(m, {c:""}); }, search:searchView, photos:photosView, consult:consultView, steppick:function(m){ pickView(m, "Qadamlar", "Har bir davlatning o'z 8 qadami bor. Avval davlatni tanlang.", "steps"); }, grantpick:grantSearch, ccmp:ccmpView, cquiz:cquizView, cuni:function(m){ uniView(m, r.u); }, home:homeView, italy:italyView, guide:guideView, dsu:dsuView, quiz:quizView, calc:calcView, living:function(m){ livingView(m); }, news:newsView, progs:progSearchView, plan:planView, cmp:compareView, reviews:reviewsView, foundation:foundationView, noldan:noldanView, about:aboutView, plans:plansView, profile:profileView, parents:parentsView, amb:ambView, settings:settingsView, feedback:feedbackView, notif:notifView, privacy:privacyView, tpl:tplView, xat:xatView, out:outView, events:eventsView, tests:testsView, docs:docsView, unis:unisView, cities:citiesView, course:courseView, cal:calView, lib:libView, login:loginView, account:accountView, notfound:notFoundView,
      item:function(m){ itemView(m, r.i); }, locked:function(m){ lockedView(m, r.from); }, city:function(m){ cityView(m, r.c); }, uni:function(m){ uniView(m, r.u, r.tab); }, country:function(m){ countryView(m, r); }, stage:function(m){ stageView(m, r.st, r.c || "italiya"); }
    }[r.view] || homeView)(main, r);
    if(CRUMBS){ main.insertBefore(CRUMBS, main.firstChild); CRUMBS = null; }
    root.replaceChild(main, sh.main); sh.main = main;
    markNav(r); accLabel(); updateBell(); cmpBar(); titleOf(r, sh.hz.querySelector("h1") || main.querySelector("h1"));
    try{ annotateTerms(main, r.view); }catch(e){}
    if(!firstPaint && !REDUCED && !document.documentElement.classList.contains("calm")){ main.classList.add("enter"); setTimeout(function(){ main.classList.remove("enter"); }, 200); }
    if(restore){ var y = SCROLLS[key]; requestAnimationFrame(function(){ try{ window.scrollTo({top:y, left:0, behavior:"instant"}); }catch(e){ window.scrollTo(0, y); } }); }
    else if(top && !keepScroll){ try{ window.scrollTo({top:0, left:0, behavior:"instant"}); }catch(e){ window.scrollTo(0, 0); } }
    firstPaint = false;
  }
  /* ---------------- chrome ---------------- */
  /* Uniroad brand mark (brandbook v1.0): shield outline (trust), the letter U (university) and an academic cap.
     Drawn in currentColor, so it is Deep Navy on light backgrounds and white on dark ones; no gradient or shadow. */
  function markSVG(){
    return '<svg class="mark" viewBox="0 0 100 120" aria-hidden="true" focusable="false">' +
      '<path d="M50 5 L93 20.5 V58 C93 85 74 103 50 115 C26 103 7 85 7 58 V20.5 Z" fill="none" stroke="currentColor" stroke-width="6.5"/>' +
      '<path d="M50 35 L73 45.5 L50 55 L27 45.5 Z" fill="currentColor"/>' +
      '<path d="M29.5 51.5 L40.5 56 V75 A9.5 9.5 0 0 0 59.5 75 V56 L70.5 51.5 V75 A20.5 20.5 0 0 1 29.5 75 Z" fill="currentColor"/></svg>';
  }
  function logo(h){
    var c = el("span", "logo-b"); c.style.setProperty("--h", h + "px"); c.setAttribute("role", "img"); c.setAttribute("aria-label", "Uniroad");
    c.innerHTML = markSVG(); var w = el("span", "word", "Uni"); w.appendChild(el("i", null, "road")); c.appendChild(w); return c;
  }
  /* ================= COUNTRIES: one menu that follows the chosen country =================
     Italy keeps its historic addresses (#qollanma, #universitetlar, #stipendiya); the others live under #<country>/… */
  var CM = {
    italiya:{code:"IT", name:"Italiya", home:"italiya", vizaT:"Italiya: viza va keyin", t:"Italiyada o'qish", stepsT:"Italiyaga 8 qadam", unisT:"Italiya universitetlari", grantsT:"Italiyadagi stipendiyalar", steps:"qollanma", unis:"universitetlar", grants:"stipendiya"},
    germaniya:{code:"DE", name:"Germaniya", file:"germany", home:"germaniya", vizaT:"Germaniya: viza va keyin", t:"Germaniyada o'qish", stepsT:"Germaniyaga 8 qadam", unisT:"Germaniya universitetlari", grantsT:"Germaniyadagi stipendiyalar", steps:"germaniya/yol", unis:"germaniya/universitetlar", grants:"germaniya/stipendiya"},
    vengriya:{code:"HU", name:"Vengriya", file:"hungary", home:"vengriya", vizaT:"Vengriya: viza va keyin", t:"Vengriyada o'qish", stepsT:"Vengriyaga 8 qadam", unisT:"Vengriya universitetlari", grantsT:"Vengriyadagi stipendiyalar", steps:"vengriya/yol", unis:"vengriya/universitetlar", grants:"vengriya/stipendiya"},
    "buyuk-britaniya":{code:"GB", name:"Buyuk Britaniya", brief:"Britaniya", file:"uk", home:"buyuk-britaniya", vizaT:"Buyuk Britaniya: viza va keyin", t:"Buyuk Britaniyada o'qish", stepsT:"Buyuk Britaniyaga 8 qadam", unisT:"Buyuk Britaniya universitetlari", grantsT:"Buyuk Britaniyadagi stipendiyalar", steps:"buyuk-britaniya/yol", unis:"buyuk-britaniya/universitetlar", grants:"buyuk-britaniya/stipendiya"},
    turkiya:{code:"TR", name:"Turkiya", file:"turkey", home:"turkiya", vizaT:"Turkiya: viza va keyin", t:"Turkiyada o'qish", stepsT:"Turkiyaga 8 qadam", unisT:"Turkiya universitetlari", grantsT:"Turkiyadagi stipendiyalar", steps:"turkiya/yol", unis:"turkiya/universitetlar", grants:"turkiya/stipendiya"}
  };
  var COPEN = ["italiya", "germaniya", "vengriya", "buyuk-britaniya", "turkiya"];
  var FLAGS = {
    IT:'<path fill="#009246" d="M0 0h8v16H0z"/><path fill="#fff" d="M8 0h8v16H8z"/><path fill="#ce2b37" d="M16 0h8v16h-8z"/>',
    DE:'<path fill="#000" d="M0 0h24v5.34H0z"/><path fill="#d00" d="M0 5.33h24v5.34H0z"/><path fill="#ffce00" d="M0 10.66h24V16H0z"/>',
    HU:'<path fill="#ce2939" d="M0 0h24v5.34H0z"/><path fill="#fff" d="M0 5.33h24v5.34H0z"/><path fill="#477050" d="M0 10.66h24V16H0z"/>',
    GB:'<path fill="#012169" d="M0 0h24v16H0z"/><path stroke="#fff" stroke-width="3.2" d="M0 0l24 16M24 0L0 16"/><path stroke="#c8102e" stroke-width="1.3" d="M0 0l24 16M24 0L0 16"/><path stroke="#fff" stroke-width="5.4" d="M12 0v16M0 8h24"/><path stroke="#c8102e" stroke-width="3.2" d="M12 0v16M0 8h24"/>',
    TR:'<path fill="#e30a17" d="M0 0h24v16H0z"/><circle cx="9" cy="8" r="4" fill="#fff"/><circle cx="10" cy="8" r="3.2" fill="#e30a17"/><path fill="#fff" d="m12.2 8 1.8-.6v-1.9l1.1 1.5 1.8-.6L15.8 8l1.1 1.6-1.8-.6-1.1 1.5V8.6z"/>'
  };
  function flag(c){ var s = el("span", "flg"); s.setAttribute("aria-hidden", "true"); s.innerHTML = '<svg viewBox="0 0 24 16" focusable="false">' + (FLAGS[(CM[c] || {}).code] || "") + "</svg>"; return s; }
  function curC(){ return CM[STATE.country] ? STATE.country : ""; }
  /* "" = all countries: the menu then leads to the general pages */
  /* the country of this very page: a page about all countries has none, whatever was opened before */
  function pageC(){ if(!/^#(qidiruv|stipendiyalar|dasturlar|izlash|davlatlar)(\?|$)/.test(location.hash)) return curC(); var d = hashQuery().davlat; return CM[d] ? d : ""; }
  function paintChip(){
    var chip = SH && SH.bar.querySelector(".cchip"), c = curC(), p = pageC(); if(!chip) return;
    chip.textContent = ""; chip.hidden = !c; document.documentElement.classList.toggle("has-c", !!c); if(!c) return;
    chip.appendChild(p ? flag(p) : ic("globe")); var n = el("span", "nm"); n.appendChild(el("span", "full", p ? CM[p].name : "Barcha davlatlar")); n.appendChild(el("span", "brief", p ? CM[p].brief || CM[p].name : "Hammasi")); chip.appendChild(n); chip.appendChild(ic("down"));
  }
  function setCountry(id){ if((id && !CM[id]) || STATE.country === id) return; STATE.country = id; stSave(); }
  /* the country of the plan and the documents: the chosen one, otherwise the one with the most finished steps */
  function planC(){
    var n = {}, K = {s:"italiya", de:"germaniya", hu:"vengriya", uk:"buyuk-britaniya", tr:"turkiya"};
    Object.keys(prog).forEach(function(k){ var m = /^([a-z]{1,2})\d$/.exec(k); if(m && prog[k] && K[m[1]]) n[K[m[1]]] = (n[K[m[1]]] || 0) + 1; });
    return curC() || Object.keys(n).sort(function(a, b){ return n[b] - n[a]; })[0] || "";
  }
  var IT_VIEWS = ["italy", "guide", "stage", "unis", "uni", "dsu", "cities", "city", "living", "foundation", "tests", "noldan", "course"];
  function countryOf(r){ return typeof r.c === "string" && CM[r.c] ? r.c : IT_VIEWS.indexOf(r.view) >= 0 ? "italiya" : ""; }
  function cInfo(c){ return S.countries.filter(function(x){ return x.id === c; })[0] || {}; }

  /* one small dialog for country, language and similar choices (native <dialog>: focus stays inside, Esc closes) */
  var DLG = null;
  function closeDlg(){ if(DLG){ var d = DLG; DLG = null; try{ d.close(); }catch(e){} d.remove(); } }
  function openDlg(title, fill){
    closeDlg();
    var d = el("dialog", "dlg"), h = el("div", "dlg-h"), t = el("h2", null, title); t.id = "dlg-t"; d.setAttribute("aria-labelledby", "dlg-t");
    var x = el("button", "iconbtn"); x.type = "button"; x.setAttribute("aria-label", "Yopish"); x.appendChild(ic("x")); x.onclick = closeDlg;
    h.appendChild(t); h.appendChild(x); d.appendChild(h);
    var b = el("div", "dlg-b"); fill(b); d.appendChild(b);
    d.addEventListener("click", function(e){ if(e.target === d) closeDlg(); });
    d.addEventListener("close", function(){ if(DLG === d) DLG = null; d.remove(); });
    document.body.appendChild(d); DLG = d; if(d.showModal) d.showModal(); else d.setAttribute("open", "");
  }
  window.addEventListener("hashchange", closeDlg);
  function optRow(first, label, sub, on, fn){
    var b = el("button", "opt" + (on ? " on" : "")); b.type = "button"; if(first) b.appendChild(first);
    var t = el("span", "txt"); t.appendChild(el("b", null, label)); if(sub) t.appendChild(el("small", null, sub)); b.appendChild(t);
    if(on){ b.setAttribute("aria-current", "true"); b.appendChild(ic("check")); }
    b.onclick = fn; return b;
  }
  /* pick(id): where to go after the choice; by default the same section of the new country */
  function countryDialog(pick){
    openDlg("Davlatni tanlang", function(b){
      COPEN.forEach(function(c){ var me = c === curC(); b.appendChild(optRow(flag(c), CM[c].name, me && !pick ? "Davlat sahifasini ochish" : str(cInfo(c).blurb), me, function(){ closeDlg(); setCountry(c); if(pick) pick(c); else go(CM[c][me ? "home" : sameSection()]); })); });
      if(!pick){ var g = el("span", "flg none"); g.appendChild(ic("globe")); b.appendChild(optRow(g, "Barcha davlatlar", "Bosh sahifaga qaytish", false, function(){ closeDlg(); setCountry(""); if(location.hash.length > 1) go(""); else render(true); })); }
    });
  }
  function askDialog(){
    openDlg("Uniroad bilan bog'lanish", function(b){
      [["talk", "Tezkor savol", "1 daqiqa", "savol"], ["cal", "Konsultatsiya", "3 qadam", "suhbat"]].forEach(function(x){ b.appendChild(optRow(ic(x[0]), x[1], x[2], false, function(){ closeDlg(); go("konsultatsiya?tur=" + x[3]); })); });
    });
  }
  function sameSection(){ var s = section(route()); return s === "guide" ? "steps" : s === "unis" ? "unis" : s === "dsu" ? "grants" : "home"; }
  function langDialog(){
    openDlg("Til", function(b){
      ["uz"].concat(arr(S.site.langs).filter(function(l){ return l !== "uz"; })).forEach(function(l){ var o = optRow(null, LANGN[l], "", l === LANG, function(){ closeDlg(); if(l !== LANG) setLang(l); }); o.lang = l; o.setAttribute("data-notr", ""); b.appendChild(o); });
    });
  }
  function navItems(){
    var c = curC(), m = CM[c] || {};
    var L = [["home", "Bosh sahifa", "home", "", true], ["steps", "Qadamlar", "guide", m.steps || "qadamlar", "steps"], ["uni", "Universitetlar", "unis", m.unis || "qidiruv", "unis"]];
    return L.concat(MODE === "public" ? [["users", "Ota-onalar", "parents", "ota-onalar"], ["star", "To'liq kurs", "locked", "kurs"]] : [["coin", "Stipendiya", "dsu", m.grants || "stipendiyalar", "grants"], ["heart", "Rejam", "plan", "rejam"]]);
  }
  function navLink(x, cls){
    var a = el("a", cls); a.href = "#" + x[3]; a.setAttribute("data-sec", x[2]);
    a.appendChild(ic(x[0])); a.appendChild(el("span", null, x[1]));
    if(x[2] === "plan"){ var bd = el("span", "bdg"); bd.hidden = true; a.appendChild(bd); }
    a.onclick = function(e){
      if(location.hash.replace(/^#/, "").split("?")[0] === x[3]){ e.preventDefault(); render(true); }
    };
    return a;
  }
  function paintShell(){
    if(!SH) return;
    [[SH.bar.querySelector(".topnav"), ""], [SH.tab.querySelector(".in"), "tab"]].forEach(function(p){ p[0].textContent = ""; navItems().forEach(function(x){ p[0].appendChild(navLink(x, p[1])); }); });
    paintChip();
  }
  function section(r){
    var v = r.view, t = r.tab;
    if(v === "italy" || (v === "country" && !t)) return "country";
    if(["home", "ccmp", "cquiz"].indexOf(v) >= 0) return "home";
    if(MODE === "public"){ if(v === "locked") return "locked"; if(v === "parents") return "parents"; }
    if(v === "country") return t === "universitetlar" ? "unis" : t === "stipendiya" ? "dsu" : "guide";
    if(["guide", "steppick", "noldan", "foundation", "tests", "course", "stage", "lib", "item", "living"].indexOf(v) >= 0) return "guide";
    if(["unis", "usearch", "uni", "cuni", "progs", "cmp", "quiz", "cities", "city"].indexOf(v) >= 0) return "unis";
    if(v === "dsu" || v === "grantpick") return "dsu";
    if(v === "settings") return "settings";
    if(v === "account" || v === "login") return "account";
    if(["plan", "docs", "tpl", "xat", "profile", "cal", "calc", "notif"].indexOf(v) >= 0) return "plan";
    return "other";
  }

  function appbar(){
    var bar = el("header", "appbar"), w = el("div", "wrap");
    var hl = el("a", "brandlink"); hl.href = "#"; hl.setAttribute("aria-label", "Uniroad, bosh sahifa"); hl.appendChild(logo(20)); w.appendChild(hl);
    var nav = el("nav", "topnav"); nav.setAttribute("aria-label", "Asosiy bo'limlar"); w.appendChild(nav);
    var r = el("div", "bar-r");
    var ch = el("button", "barbtn cchip"); ch.type = "button"; ch.hidden = true; ch.setAttribute("aria-haspopup", "dialog"); ch.title = "Davlatni almashtirish"; ch.onclick = function(){ countryDialog(); }; r.appendChild(ch);
    var lb = el("button", "barbtn lang"); lb.type = "button"; lb.setAttribute("aria-haspopup", "dialog"); lb.setAttribute("aria-label", "Til: " + LANGN[LANG]); lb.setAttribute("data-notr", ""); lb.appendChild(el("span", null, LANG.toUpperCase())); lb.appendChild(ic("down")); lb.onclick = langDialog; r.appendChild(lb);
    if(MODE !== "public"){ var bl = el("a", "barbtn bell"), bb = el("span", "bdg"); bl.href = "#bildirishnomalar"; bl.title = "Eslatmalar"; bl.setAttribute("aria-label", "Eslatmalar"); bb.hidden = true; bl.appendChild(ic("bell")); bl.appendChild(bb); r.appendChild(bl); }
    var gs = el("a", "barbtn gear"); gs.href = "#sozlamalar"; gs.setAttribute("data-sec", "settings"); gs.setAttribute("aria-label", "Sozlamalar"); gs.title = "Sozlamalar"; gs.appendChild(ic("gear")); r.appendChild(gs);
    if(MODE !== "public"){ var acc = el("a", "barbtn me"); acc.href = "#hisob"; acc.setAttribute("data-sec", "account"); acc.setAttribute("aria-label", "Shaxsiy profil"); acc.title = "Shaxsiy profil"; acc.appendChild(ic("user")); acc.appendChild(el("i")); r.appendChild(acc); }
    var tg = el("a", "barbtn tg"), tl = el("span", null, "Konsultatsiya"); tg.href = "#konsultatsiya"; tg.setAttribute("aria-label", "Savol berish yoki konsultatsiya"); tg.title = "Savol berish yoki konsultatsiya"; tg.appendChild(ic("talk")); tg.appendChild(tl); r.appendChild(tg);
    /* where only the icon fits, a tap first says what it is for */
    tg.onclick = function(e){ if(tl.getClientRects().length || e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); askDialog(); };
    w.appendChild(r); bar.appendChild(w); return bar;
  }
  function accLabel(){ var a = document.querySelector(".appbar .me"); if(a) a.classList.toggle("in", !!A.user); }
  /* the way back: country > section > this page (the header already leads home) */
  function crumbsFor(r){
    var v = r.view, c = CM[countryOf(r)], C = c ? [[c.name, c.home]] : [], P = {
      stage:[["Qadamlar", c && c.steps], [plainTitle(r.st || {})]], unis:[["Universitetlar"]], guide:[["Qadamlar"]], dsu:[["Stipendiya"]],
      uni:[["Universitetlar", c && c.unis], [r.u ? uName(r.u) : ""]], cuni:[["Universitetlar", c && c.unis], [r.u ? uName(r.u) : ""]], cities:[["Shaharlar"]], city:[["Shaharlar", "shaharlar"], [r.c && r.c.name]], living:[["Yashash"]],
      foundation:[["Foundation"]], tests:[["Testlar"]], progs:[["Universitetlar", "qidiruv"], ["Dastur qidirish"]], quiz:[["Universitetlar", "qidiruv"], ["Menga mos universitet"]], noldan:[["Qadamlar", "qollanma"], ["Noldan: to'liq yo'riqnoma"]],
      calc:[["Rejam", "rejam"], ["Xarajatlar kalkulyatori"]], tpl:[["Rejam", "rejam"], ["Hujjatlarim", "hujjatlarim"], ["Hujjat shablonlari"]], xat:[["Rejam", "rejam"], ["Hujjatlarim", "hujjatlarim"], ["Motivatsion xat"]], lib:[["Italiya", "italiya"], ["Materiallar"]], item:[["Materiallar", "materiallar"], [str((S.library[r.i] || {}).title)]],
      profile:[["Rejam", "rejam"], ["Profil tahlili"]], docs:[["Rejam", "rejam"], ["Hujjatlarim"]], cal:[["Rejam", "rejam"], ["Kalendar"]], notif:[["Rejam", "rejam"], ["Eslatmalar"]], plans:[["Sozlamalar", "sozlamalar"], ["Tariflar"]], feedback:[["Sozlamalar", "sozlamalar"], ["Fikr bildirish"]],
      country:r.tab ? [[{yol:"Qadamlar", universitetlar:"Universitetlar", stipendiya:"Stipendiya", studienkolleg:"Studienkolleg", yashash:"Yashash", viza:"Viza va keyin"}[r.tab] || ""]] : null
    }[v];
    if(!P || (MODE === "public" && /^(cal|notif|settings|cmp|docs|profile)$/.test(v))) return null;
    P = C.concat(P); if(P.length < 2) return null;
    var nav = el("nav", "crumbs"), ol = el("ol"); nav.setAttribute("aria-label", "Siz turgan joy");
    P.forEach(function(x, i){ var li = el("li"); if(i < P.length - 1){ var a = el("a", null, x[0]); a.href = "#" + x[1]; li.appendChild(a); } else { var s = el("span", null, x[0]); s.setAttribute("aria-current", "page"); li.appendChild(s); } ol.appendChild(li); });
    nav.appendChild(ol); return nav;
  }
  function tabbar(){ var nav = el("nav", "tabbar"); nav.setAttribute("aria-label", "Asosiy menyu"); nav.appendChild(el("div", "in")); return nav; }
  function footer(){ /* the footer is part of the persistent shell (footerNode) */ }
  function footerNode(){
    var f = el("footer", "foot"), w = el("div", "wrap"), g = el("div", "foot-grid"); f.appendChild(w);
    var about = el("div", "foot-a"); about.appendChild(logo(16)); if(S.site.footer) about.appendChild(el("p", null, S.site.footer)); g.appendChild(about);
    function col(title, links){ var c = el("div"); c.appendChild(el("h2", "foot-h", title)); var ul = el("ul"); links.forEach(function(l){ var li = el("li"), a = el("a", null, l[0]); a.href = l[1]; if(/^https:/.test(l[1])){ a.target = "_blank"; a.rel = "noopener"; } li.appendChild(a); ul.appendChild(li); }); c.appendChild(ul); g.appendChild(c); }
    col("Davlatlar", COPEN.map(function(c){ return [CM[c].name, "#" + c]; }).concat([["Davlatlarni taqqoslash", "#davlatlar"]]));
    col("Vositalar", MODE === "public" ? [["Menga mos davlat", "#mos-davlat"], ["Ota-onalar uchun", "#ota-onalar"], ["To'liq kurs", "#kurs"]] : [["Menga mos universitet", "#mos-universitet"], ["Menga mos davlat", "#mos-davlat"], ["Mening rejam", "#rejam"], ["Kalendar", "#kalendar"], ["Universitetlarni taqqoslash", "#taqqoslash"], ["Ota-onalar uchun", "#ota-onalar"], ["Sozlamalar", "#sozlamalar"]]);
    col("Uniroad", [["Biz haqimizda", "#biz-haqimizda"]].concat(plansOn() ? [["Tariflar", "#tariflar"]] : []).concat(realAmb().length ? [["Talaba-elchilar", "#elchilar"]] : []).concat(realOut().length ? [["Natijalar", "#natijalar"]] : []).concat(evList().length ? [["Jonli efirlar", "#efirlar"]] : []).concat([["Yangiliklar", "#yangiliklar"], ["Konsultatsiya", "#konsultatsiya"], ["Fikr bildirish", "#xabar"], ["Maxfiylik siyosati", "#maxfiylik"], ["Litsenziyalar", "THIRD_PARTY_LICENSES.txt"], ["Telegram: " + tgName(), tgUrl()]]));
    w.appendChild(g);
    var p = el("p", "brand"); p.appendChild(el("span", null, "© " + new Date().getFullYear() + " Uniroad." + (S.site.updated ? " Ma'lumotlar oxirgi marta " + S.site.updated + " da yangilandi." : "")));
    var ph = el("span", "photo-by"); ph.appendChild(el("span", null, "Suratlar: Wikimedia Commons."));
    ph.appendChild(document.createTextNode(" ")); var pa = el("a", null, "Mualliflar va litsenziyalar"); pa.href = "#suratlar"; ph.appendChild(pa);
    ph.appendChild(document.createTextNode(" ")); ph.appendChild(el("span", null, "Bosh sahifadagi talabalar surati sun'iy intellekt yordamida yaratilgan."));
    p.appendChild(ph); w.appendChild(errBtn("Shu sahifada xato topdingizmi?")); w.appendChild(p); return f;
  }
  function secHead(title, linkText, hash, id, eyebrow, desc){ /* "eyebrow" is no longer drawn: the title says it */
    var h = el("div", "sec-head"); if(id) h.id = id;
    var l = el("div"); l.appendChild(el("h2", null, title)); if(desc) l.appendChild(el("p", null, desc)); h.appendChild(l);
    if(linkText){ var a = el("a", null, linkText); a.href = "#" + hash; a.appendChild(ic("next")); h.appendChild(a); }
    return h;
  }
  function sec(){ var s = el("section", "sec"); Array.prototype.forEach.call(arguments, function(n){ if(n) s.appendChild(n); }); return s; }
  function rowBtn(icon, title, sub, kind, href, fn){
    var ext = href && /^https:/.test(href);
    var b = el(href ? "a" : "button", "row" + (kind ? " " + kind : ""));
    if(href){ b.href = href; if(ext){ b.target = "_blank"; b.rel = "noopener"; } } else { b.type = "button"; b.onclick = fn; }
    var i = el("span", "ic" + (kind === "g" ? " g" : "")); i.appendChild(ic(icon)); b.appendChild(i);
    var t = el("span", "txt"); t.appendChild(el("b", null, title)); if(sub) t.appendChild(el("small", null, sub)); b.appendChild(t);
    b.appendChild(ic(ext ? "link" : "next", "chev")); return b;
  }
  function pageHead(main, title, lead){ var h = el("div", "pagehead"); h.appendChild(el("h1", null, title)); if(lead) h.appendChild(el("p", null, lead)); main.appendChild(h); }
  function norm(x){ return str(x).toLowerCase().replace(/[`'ʻʼ’"]/g, "").normalize("NFD").replace(/[̀-ͯ]/g, ""); }
  function searchBox(placeholder, value, onInput){
    var l = el("label", "search"); l.appendChild(ic("search"));
    var i = el("input"); i.type = "search"; i.placeholder = placeholder; i.value = value || ""; i.setAttribute("aria-label", placeholder); i.autocomplete = "off";
    i.addEventListener("input", function(){ onInput(i.value); });
    l.appendChild(i); return {node:l, input:i};
  }

  /* ---------------- payments ---------------- */
  function startPurchase(){
    if(!LIVE || !str(CFG.paymentLink)){ toast("To'lov tez orada ochiladi. Hozircha " + tgName() + " ga yozing."); return; }
    if(!A.user){ try{ sessionStorage.setItem("uniroad-after-login", "pay"); }catch(e){} go("royxat"); return; }
    var u = safeUrl(CFG.paymentLink); if(!u) return;
    location.href = u + (u.indexOf("?") < 0 ? "?" : "&") + "client_reference_id=" + encodeURIComponent(A.user.id) + "&prefilled_email=" + encodeURIComponent(A.user.email || "");
  }
  function toast(msg){
    var t = document.querySelector(".toast"); if(t) t.remove();
    t = el("div", "toast", msg); t.setAttribute("role", "status"); document.body.appendChild(t);
    setTimeout(function(){ t.classList.add("hide"); setTimeout(function(){ t.remove(); }, 400); }, 3600);
  }
  /* public site: what the full course (Telegram app) contains and how to get a code */
  var COURSE_IN = ["8 qadamning to'liq matni: har bir hujjat, muddat va rasmiy manba", "5 davlatdagi 145 ta asosiy universitet: qabul shartlari, muddatlar, yo'nalishlar va narxlar", "20 viloyat stipendiyasi: summa, muddat va kerakli oila hujjatlari", "Xarajatlar kalkulyatori, profil tahlili, «Mening rejam» va hujjatlar ro'yxati", "Shablonlar (CV, homiylik xati), motivatsion xat yordamchisi va PDF qo'llanma"];
  function courseAd(compact){
    var c = el("section", "price course-ad");
    var top = el("div", "price-top"); var l = el("div");
    l.appendChild(el("span", "price-k", "To'liq kurs · Telegram ilovasi"));
    l.appendChild(el("b", "price-v", "Shaxsiy kod bilan"));
    l.appendChild(el("small", null, "Kod faqat sizning Telegram akkauntingizda ishlaydi."));
    top.appendChild(l); c.appendChild(top);
    if(!compact){ var ul = el("ul", "ticks"); COURSE_IN.forEach(function(x){ var li = el("li"); li.appendChild(ic("check")); li.appendChild(el("span", null, x)); ul.appendChild(li); }); c.appendChild(ul); }
    var b = el("a", "go"); b.href = tgUrl(); b.target = "_blank"; b.rel = "noopener";
    var sp = el("span"); sp.appendChild(el("small", null, "Narx va to'lov bo'yicha")); sp.appendChild(el("span", "t", "Kod olish: " + tgName())); b.appendChild(sp); b.appendChild(ic("next")); c.appendChild(b);
    if(str(CFG.appLink)){ var o = el("a", "plan-more"); o.href = str(CFG.appLink); o.target = "_blank"; o.rel = "noopener"; o.appendChild(el("span", null, "Kodim bor: ilovani ochish")); o.appendChild(ic("next")); c.appendChild(o); }
    return c;
  }
  var LOCK_NAMES = {dsu:"Stipendiyalar", calc:"Xarajatlar kalkulyatori", cal:"Kalendar", uni:"Universitet sahifasi", quiz:"Menga mos universitet", profile:"Profil tahlili", plan:"Mening rejam", docs:"Hujjatlarim", tpl:"Shablonlar", xat:"Motivatsion xat", noldan:"Italiyada o'qish noldan", progs:"Dastur qidirish", cmp:"Taqqoslash", tests:"Testlar", foundation:"Foundation", living:"Italiyada yashash", cities:"Shaharlar", city:"Shaharlar", lib:"Materiallar", item:"Materiallar"};
  function lockedView(main, from){
    pageHead(main, LOCK_NAMES[from] || "To'liq kurs", "Bu bo'lim to'liq kursda: Telegram ichidagi Uniroad ilovasida, shaxsiy kod bilan ochiladi.");
    main.appendChild(courseAd(false));
    var free = el("div", "hub"); [["book", "8 qadam qisqacha", "Har qadam nima va nega kerak", "qollanma"], ["users", "Ota-onalar uchun", "Xarajatlar, viza puli, stipendiya va xavfsizlik", "ota-onalar"], ["globe", "Italiya haqida", "Ta'lim tizimi, talaba hayoti", "italiya"]].forEach(function(x){
      var a = el("a", "hubtile"); a.href = "#" + x[3]; var i = el("span", "ic"); i.appendChild(ic(x[0])); a.appendChild(i); var t = el("span", "txt"); t.appendChild(el("b", null, x[1])); t.appendChild(el("small", null, x[2])); a.appendChild(t); a.appendChild(ic("next", "chev")); free.appendChild(a); });
    main.appendChild(sec(secHead("Bepul ochiq bo'limlar", null, null, null, "Bepul"), free));
    footer(main);
  }
  function priceCard(compact){
    if(MODE === "public") return courseAd(compact);
    var c = el("section", "price");
    var top = el("div", "price-top");
    var l = el("div"); l.appendChild(el("span", "price-k", "Sayt: «" + (str(plans()[0].name) || "Free") + "» tarifi")); l.appendChild(el("b", "price-v", price())); l.appendChild(el("small", null, str(S.site.priceNote) || "Bir marta to'lov. Kurs umrbod ochiq.")); top.appendChild(l);
    c.appendChild(top);
    if(!compact){
      var ul = el("ul", "ticks"); arr(S.site.includes).forEach(function(x){ var li = el("li"); li.appendChild(ic("check")); li.appendChild(el("span", null, x)); ul.appendChild(li); }); c.appendChild(ul);
    }
    var b = el("button", "go"); b.type = "button";
    var sp = el("span"); sp.appendChild(el("small", null, A.user ? "Karta, Google Pay yoki Apple Pay" : "Avval ro'yxatdan o'ting"));
    sp.appendChild(el("span", "t", A.user ? "To'lash: " + price() : "Ro'yxatdan o'tish va to'lash")); b.appendChild(sp); b.appendChild(ic("next"));
    b.onclick = startPurchase; c.appendChild(b);
    if(!LIVE) c.appendChild(el("p", "soon-note", "Onlayn to'lov tez orada ishga tushadi."));
    if(plansOn() && plans().length > 1){ var oa = el("a", "plan-more"); oa.href = "#tariflar"; oa.appendChild(el("span", null, "Yordam kerakmi? " + plans().slice(1).map(function(p){ return p.name + " " + p.price; }).join(" · "))); oa.appendChild(ic("next")); c.appendChild(oa); }
    return c;
  }

  /* ================= SEND TO ADMIN =================
     With the relay configured (assets/relay-config.js -> Cloudflare Worker -> Telegram bot) messages reach the admin automatically.
     Without it, or if sending fails: a sheet shows the message, copies it, and opens the admin chat directly from the tap
     (window.open inside a promise is blocked by mobile browsers, so the link is a real <a> the user taps). */
  function relayOn(){ return !!(window.UniroadFeedback && window.UniroadFeedback.isConfigured()); }
  function leadSheet(text, title){
    var old = document.querySelector(".sheet-bg"); if(old) old.remove();
    var bg = el("div", "sheet-bg"), sh = el("div", "sheet"); sh.setAttribute("role", "dialog"); sh.setAttribute("aria-modal", "true");
    sh.appendChild(el("h3", null, title || "Xabaringiz tayyor"));
    var ol = el("ol", "sheet-steps");
    ["«Nusxalash» tugmasini bosing", "«Telegram'da ochish»ni bosing: " + tgName() + " chati ochiladi", "Xabar maydonini bosib turing, «Joylashtirish» (Вставить / Paste) ni tanlang va yuboring"].forEach(function(t){ ol.appendChild(el("li", null, t)); });
    sh.appendChild(ol);
    var ta = el("textarea", "sheet-ta"); ta.value = text; ta.rows = 7; ta.readOnly = true; sh.appendChild(ta);
    var row = el("div", "sheet-btns");
    var cp = el("button", "btn line"); cp.type = "button"; cp.appendChild(el("span", null, "Nusxalash")); cp.appendChild(ic("doc"));
    cp.onclick = function(){ copyText(text).then(function(){ cp.firstChild.textContent = "Nusxalandi ✓"; }); ta.select(); };
    var op = el("a", "btn gold"); op.href = tgUrl(); op.target = "_blank"; op.rel = "noopener"; op.appendChild(el("span", null, "Telegram'da ochish")); op.appendChild(ic("send"));
    op.onclick = function(){ copyText(text); };
    row.appendChild(cp); row.appendChild(op); sh.appendChild(row);
    var sh2 = el("a", "prevlink"); sh2.href = "https://t.me/share/url?url=" + encodeURIComponent(location.origin + location.pathname) + "&text=" + encodeURIComponent(text); sh2.target = "_blank"; sh2.rel = "noopener"; sh2.appendChild(el("span", null, "Yoki: Telegram «Ulashish» orqali " + tgName() + " ni tanlab yuborish")); sh.appendChild(sh2);
    var x = el("button", "sheet-x"); x.type = "button"; x.setAttribute("aria-label", "Yopish"); x.textContent = "×"; x.onclick = function(){ bg.remove(); }; sh.appendChild(x);
    bg.onclick = function(e){ if(e.target === bg) bg.remove(); };
    bg.appendChild(sh); document.body.appendChild(bg);
    copyText(text);
  }
  function sendLead(kind, text, contact, done){
    if(!relayOn()){ leadSheet(text); if(done) done(false); return; }
    window.UniroadFeedback.send({kind:kind, text:text, contact:str(contact)}).then(function(r){
      if(r.ok){ toast("Yuborildi! " + tgName() + " tez orada javob beradi."); if(done) done(true); return; }
      if(r.reason === "busy") return;
      leadSheet(text, r.reason === "offline" ? "Internet yo'q: keyinroq yoki qo'lda yuboring" : "Avtomatik yuborilmadi: qo'lda yuboring");
      if(done) done(false);
    });
  }
  function leadContactField(){
    if(!relayOn()) return null;
    var l = el("label", "fld"); l.appendChild(el("span", null, "Siz bilan qanday bog'lanamiz? (Telegram @username yoki telefon)"));
    var i = el("input"); i.type = "text"; i.placeholder = "@username yoki +998…"; i.autocomplete = "tel"; l.appendChild(i); l._input = i; return l;
  }

  /* ================= PLANS (3 tiers) ================= */
  function plansOn(){ return !S.site.plansHidden && arr(S.site.plans).filter(function(x){ return x && str(x.name) && str(x.price); }).length > 0; }
  function plans(){ var P = arr(S.site.plans).filter(function(x){ return x && str(x.name) && str(x.price); }); return P.length ? P : [{id:"app", name:"Free", price:price(), note:"Bir marta to'lov", items:arr(S.site.includes)}]; }
  function planAsk(p){
    var body = "Salom! Uniroad saytidan yozyapman. «" + str(p.name) + "» (" + str(p.price) + ") " + (p.id ? "tarifi" : "xizmati") + " bo'yicha ma'lumot olmoqchiman.";
    if(relayOn()){ var c = prompt(T("Siz bilan qanday bog'lanamiz? Telegram @username yoki telefon raqamingiz:")); if(!str(c)) return; sendLead("tarif", body, c); }
    else leadSheet(body);
  }
  function plansGrid(){
    var g = el("div", "plans");
    plans().forEach(function(p, i){
      var c = el("article", "plan" + (str(p.badge) ? " hot" : ""));
      if(str(p.badge)) c.appendChild(el("span", "plan-badge", p.badge));
      c.appendChild(el("span", "price-k", p.name));
      c.appendChild(el("b", "price-v", p.price));
      if(p.note) c.appendChild(el("small", "plan-note", p.note));
      if(p.tagline) c.appendChild(el("p", "plan-tag", p.tagline));
      var ul = el("ul", "ticks small"); arr(p.items).forEach(function(x){ var li = el("li"); li.appendChild(ic("check")); li.appendChild(el("span", null, x)); ul.appendChild(li); }); c.appendChild(ul);
      var self = i === 0 && str(p.id) !== "support" && str(p.id) !== "full";
      var b = el("button", self ? "go" : "go alt"); b.type = "button";
      var sp = el("span"); sp.appendChild(el("small", null, self ? (LIVE ? "Karta, Google Pay yoki Apple Pay" : "Onlayn to'lov tez orada") : "Telegram: " + tgName()));
      var free = self && CFG.openAll;
      if(free) sp.firstChild.textContent = "Hozircha barcha bosqichlar bepul ochiq";
      sp.appendChild(el("span", "t", free ? "Kursni ochish" : str(p.cta) || (self ? "To'lash" : "Yozish"))); b.appendChild(sp); b.appendChild(ic(self ? "next" : "send"));
      b.onclick = free ? function(){ go("kurs"); } : self ? (LIVE ? startPurchase : function(){ planAsk(p); }) : function(){ planAsk(p); };
      c.appendChild(b); g.appendChild(c);
    });
    return g;
  }
  function plansSection(title){
    var wrap = el("div");
    wrap.appendChild(plansGrid());
    var EX = arr(S.site.extras).filter(function(x){ return x && str(x.name) && str(x.price); });
    if(EX.length){ var xg = el("div", "extras"); xg.appendChild(el("h3", null, "Faqat bitta bosqichda yordam kerakmi?"));
      EX.forEach(function(x){ var b = el("button", "extra"); b.type = "button"; var t = el("span", "txt"); t.appendChild(el("b", null, x.name)); if(x.note) t.appendChild(el("small", null, x.note)); b.appendChild(t); b.appendChild(el("span", "extra-p", x.price)); b.onclick = function(){ planAsk(x); }; xg.appendChild(b); });
      wrap.appendChild(xg); }
    if(str(S.site.plansNote)) wrap.appendChild(el("p", "plans-note", S.site.plansNote));
    return sec(secHead(title || "Tariflar", null, null, "tariflar-box", "Narxlar", "O'zingizga mos yo'lni tanlang. Saytdagi ma'lumot va vositalar bepul, pullik qismi shaxsiy yordamimiz."), wrap);
  }
  function plansView(main){
    var H = hero({cls:"compact"});
    H.appendChild(kicker("wallet", "Uchta tarif"));
    H.appendChild(heroTitle("Tariflar va narxlar"));
    H.appendChild(el("p", "lead", "Saytdan o'zingiz foydalanasizmi, online yordam kerakmi yoki hammasini biz bilan birga qilasizmi: tanlov sizda."));
    main.appendChild(plansSection("Sizga qaysi biri mos?"));
    main.appendChild(contactCard("Qaysi tarif mosligini birga aniqlaylik", tgName() + " · savolingizni yozing, Telegram'da javob beramiz"));
    main.appendChild(rowBtn("book", "Avval bepul o'qing: Italiyada o'qish noldan", "10 bob, PDF bilan", "g", "#noldan"));
    footer(main);
  }

  /* ---------- one shape for every university, whichever country file it comes from ---------- */
  function tagUnis(c, list){ arr(list).forEach(function(u){ if(u.c) return; u.c = c; u.rid = u.id; if(c !== "italiya"){ u.id = c + "/" + u.id; u.deadlines = arr(u.due); } }); }
  function cUnis(c){ return c === "italiya" ? S.unis : arr((S[(CM[c] || {}).file] || {}).unis); }
  function cSteps(c){ return c === "italiya" ? S.stages : arr((S[(CM[c] || {}).file] || {}).steps); }
  function uHref(u){ return u.c && u.c !== "italiya" ? "#" + u.c + "/universitetlar/" + u.rid : "#uni-" + u.id; }
  /* the level, and the programme whose date was shown, go with the link: the page opens on the same date */
  function uHrefP(u, lvl, p){ var q = [lvl && "daraja=" + encodeURIComponent(lvl), p && "dastur=" + encodeURIComponent(p.name)].filter(Boolean); return uHref(u) + (p && u.c === "italiya" ? "/yonalishlar" : "") + (q.length ? "?" + q.join("&") : ""); }
  /* the city, and the land where it is not the same name (in any language) */
  function uWhere(u){ var c = uPlace(u), l = str(u.land); return l && l !== c && l !== T(c) ? c + ", " + l : c; }
  function uPlace(u){ var c = u.c && u.c !== "italiya" ? null : cityById(u.city); return c ? c.name : str(u.town || u.city); }
  function uName(u){ return str(u.short || u.official || u.name); }
  function uFull(u){ return str(u.official || u.name); }
  /* fs: [lowest, highest, sign] of one semester; two equal semesters make the year, so every page shows the same period */
  function perSem(u){ var a = u.fs; return a ? amt(a[0]) + (a[1] > a[0] ? "–" + amt(a[1]) : "") + " " + (a[2] || "€") : ""; }
  function uFee(u){ var f = str(u.feeShort), a = u.fs; if(a) return perSem({fs:[a[0] * 2, a[1] * 2, a[2]]}) + " / yil"; return !f ? "" : /[\/]|ISEE/.test(f) || /^0 /.test(f) || !/\d/.test(f) ? f : f + " / yil"; }
  function uFeed(u){ return "cal/uni/" + str(u.id).replace("/", "-") + ".ics"; }
  function uDue(u, lv){ var n = uniNext(u, lv); return n ? n.x.date.replace(/^.*[–-]\s*/, "") : lv === "ma" && u.c !== "italiya" ? "Dasturga qarab" : str(u.dueNote) || (MODE === "public" && u.c === "italiya" ? "To'liq kursda" : "Hali e'lon qilinmagan"); }
  /* country files that the saved or compared universities need */
  function favFiles(){ var o = []; FAV.concat(CMP).forEach(function(id){ var c = str(id).split("/"), f = c.length > 1 && (CM[c[0]] || {}).file; if(f && o.indexOf(f) < 0) o.push(f); }); return o; }
  function stepHash(c, s){ return c === "italiya" ? s.id : c + "/yol/" + s.id; }
  function stepOpen(c, s){ return c === "italiya" ? isOpenStage(s) : MODE !== "public" || !!s.free; }
  function doneSteps(c){ return cSteps(c).filter(function(s){ return prog[s.id]; }).length; }
  function nextStep(c){ return cSteps(c).filter(function(s){ return !prog[s.id]; })[0] || null; }
  function progBar(n, total){ var w = el("div", "pbar"); w.setAttribute("role", "progressbar"); w.setAttribute("aria-valuemin", "0"); w.setAttribute("aria-valuemax", String(total)); w.setAttribute("aria-valuenow", String(n)); w.setAttribute("aria-label", "Bajarilgan qadamlar"); var i = el("i"); i.style.width = (total ? n / total * 100 : 0) + "%"; w.appendChild(i); return w; }
  /* ================= HOME: choose a country ================= */
  function countryCards(to){
    var g = el("div", "ccards");
    COPEN.forEach(function(c){
      var K = cInfo(c), F = K.facts || {}, a = el("a", "ccard2"), pic = el("span", "cc-i"); a.href = "#" + (to ? to(c) : c);
      if(K.cover){ var im = el("img"); im.src = K.cover.img + "-800.webp"; im.alt = ""; im.width = 800; im.height = 470; im.loading = "lazy"; im.decoding = "async"; pic.appendChild(im); }
      pic.appendChild(flag(c)); a.appendChild(pic);
      var t = el("span", "cc-t"); t.appendChild(el("b", null, CM[c].name));
      if(F.grant){ var gr = el("span", "cc-g"); gr.appendChild(ic("wallet")); gr.appendChild(el("span", null, F.grant.v)); t.appendChild(gr); }
      var d = el("span", "cc-d"); [["fee", "Yillik kontrakt"], ["funds", "Viza uchun moliyaviy isbot"]].forEach(function(k){ if(!F[k[0]]) return; var f = el("span", "cc-f"); f.appendChild(el("small", null, k[1])); f.appendChild(el("span", null, F[k[0]].v)); d.appendChild(f); });
      t.appendChild(d); a.appendChild(t); g.appendChild(a);
    });
    return g;
  }
  /* ---------- finder on the home page: country + yearly fee + name, the facts every country has ---------- */
  var UQ = {c:"", max:"", q:""};
  /* ---------- course names are in English: words people type in the site's languages lead to them ---------- */
  var WORDS = [
    ["it ит айти ayti", "comput|informat|software|\\bit\\b"], ["ai ии жи зс yz", "artificial intelligence|\\bai\\b|machine learning"],
    ["kompyuter informatika informatik informatics dasturlash dasturchi programmalash компьютер компютер информат программ бағдарламалау барномасоз bilgisayar bilişim yazılım", "comput|informat|software"],
    ["suniy intellekt искусственн интеллект жасанды сунъӣ зеҳни yapay zeka", "artificial intelligence|\\bai\\b|machine learning"], ["kiber кибер siber", "cyber|security"], ["data данны malumotlar деректер veri", "data"], ["robot робот", "robot|mechatron|automat"],
    ["tibbiyot shifokor vrach meditsina medicine медицин врач тиб дәрігер tıp doktorluk", "\\bmedic|surgery|\\bmbb"], ["sogliq sogliqni saqlash здравоохр денсаулық тандурустӣ sağlık", "health"], ["davolash лечебн емдеу", "\\bmedic|surgery|\\bmbb"], ["tahlil анализ аналитик талдау таҳлил analiz", "analy|data"], ["fanlar fanlari ilmi ilmlari наук ғылым илм bilim", "scien|studies|engineer"], ["texnologiya технолог teknoloji", "technolog"], ["ijtimoiy социальн әлеуметтік иҷтимоӣ sosyal", "social|sociolog"], ["stomatolog стоматолог дандон diş", "dent"], ["farmats фармац фарматс eczacı", "pharm"], ["hamshira медсест мейіргер ҳамшира hemşire", "nurs"], ["veterinar ветеринар бейтар байтор", "veterin"],
    ["psixolog психолог равоншинос psikoloji", "psycholog"], ["biolog биолог biyoloji", "biolog|biotech|bioscien"], ["biotexnolog биотехнолог biyoteknoloji", "biotech"], ["kimyo хими kimya", "chemi"], ["fizika fizik физик", "physic"], ["matematika matematik математ", "mathemat"], ["statistika статист istatistik", "statist"],
    ["iqtisod эконом иқтисод ekonomi iktisat", "econom"], ["biznes бизнес тиҷорат işletme", "business|commerce"], ["menejment boshqaruv менеджмент управлен басқару идоракун yönetim", "manag|administration"], ["moliya финанс қаржы молия finans", "financ|bank"], ["buxgalter бухгалт бухгалтерия muhasebe", "account"], ["marketing маркетинг pazarlama", "marketing"], ["logistika логист lojistik", "logist|supply chain"], ["turizm туризм сайёҳ", "touris|hospitality"],
    ["laws huquq yurist yurid юрид право юрист құқық заң ҳуқуқ hukuk", "\\blaws?\\b|legal|\\bll\\.?m"], ["xalqaro международн халықаралық байналмилал uluslararası", "international|global"], ["munosabat отношен қатынас муносибат ilişkiler", "relation"], ["siyosat siyosiy полит саяс сиёс siyaset", "politic|governance"], ["diplomat дипломат", "diploma|international relation"], ["sotsiolog социолог жамиятшинос sosyoloji", "sociolog|social"],
    ["arxitektura arxitektor архитект сәулет меъмор mimar", "architect"], ["dizayn дизайн tasarım", "design"], ["shaharsoz градостро şehir", "urban|planning"], ["sanat искусств өнер санъат", "\\barts?\\b"], ["musiqa музык müzik мусиқ", "music"], ["kino animatsiya анимац кино sinema", "film|animation|cinema|motion picture"],
    ["muhandis injener инженер муҳандис mühendis", "engineer"], ["qurilish строител құрылыс сохтмон inşaat", "civil|construction|building|structur"], ["mashinasoz mexanik машиностр механик makine", "mechanic|automotive"], ["elektr электр", "electr"], ["elektronika электроник elektronik", "electronic"], ["energetika energiya энерг enerji", "energy"], ["aviatsiya samolyot kosmik авиац аэрокосм космос ғарыш кайҳон havacılık uzay", "aero|aviation|astro|space"], ["sanoat промышл өнеркәсіп саноат endüstri", "industrial"], ["neft gaz нефт мұнай petrol", "petrol|\\bgas\\b"], ["tekstil текстил toqimachilik", "textile"],
    ["tarix истори тарих tarih", "histor"], ["filolog lingvist tilshunos филолог лингвист забоншинос filoloji dilbilim", "language|linguist|philolog|literature"], ["ish работа жұмыс кор iş", "\\bwork\\b"], ["tarjima tarjimon перевод аударма тарҷума çeviri mütercim", "translat|interpret"], ["jurnalist media журналист медиа gazetecilik", "journal|media|communicat"], ["falsafa философ фалсафа felsefe", "philosoph"], ["arxeolog археолог бостоншинос arkeoloji", "archaeolog"],
    ["pedagog oqituvchi talim педагог образован мұғалім омӯзгор öğretmen eğitim", "educat|teach|pedagog"], ["sport спорт варзиш spor", "sport|human movement|exercise"], ["qishloq agro сельск агро ауыл кишоварз tarım ziraat", "agri|agro|horticult|crop"], ["oziq ovqat пищев питани тағам хӯрок gıda beslenme", "food|nutrition"], ["ekolog atrof эколог окружающ қоршаған экология çevre", "environment|ecolog|sustainab"], ["geolog геолог jeoloji", "geolog|geoscien|earth"], ["iqlim климат iklim", "climat"], ["nanotexnolog нанотехнолог", "nano"], ["material материал malzeme", "material"]
  ].map(function(x){ return [norm(x[0]).split(" "), new RegExp(x[1])]; });
  /* a test for a course name: every word of the query must be met, as typed or through the list above (3 = the name says nothing else: "Economics" for iqtisodiyot; 2 = it begins with it) */
  var NOISE = /\b(and|of|the|in|for|with|general|sciences?|studies|bsc|ba|msc|ma|hons|honours|mbchb|mbbs|english)\b|[^a-z]+/g;
  function wordTest(q){
    var W = norm(q).split(/[\s,.;:()«»"\/-]+/).filter(function(w){ return w.length > 1 && !/^(va|и|and|және|ва|ve|bo.?yicha|fani|fakulteti|ishi|дело|ісі|кори|hekimligi)$/.test(w); }).map(function(w){
      var re = WORDS.filter(function(x){ return x[0].some(function(k){ return starts(w, k); }); }).map(function(x){ return x[1]; }), l = w.replace(/[^\w\u0400-\u04ff]/g, "");
      if(w.length < 4) re.push(new RegExp("\\b" + l + (w.length < 3 ? "\\b" : "")));
      return {w:w, re:re, s:w.length < 4, all:new RegExp("\\b(?:" + (w.length < 4 ? [] : [l]).concat(re.map(function(x){ return x.source; })).join("|") + ")[a-z]*", "g")};
    });
    return function(name){
      var n = norm(name); if(!W.length || !W.every(function(x){ return !x.s && n.indexOf(x.w) >= 0 || x.re.some(function(r){ return r.test(n); }); })) return 0;
      if(!W.reduce(function(t, x){ return t.replace(x.all, " "); }, n.replace(/\(.*?\)/g, " ")).replace(NOISE, "")) return 3;
      return n.indexOf(W[0].w) === 0 || W[0].re.some(function(r){ return n.search(r) === 0; }) ? 2 : 1;
    };
  }
  /* the same for a course of a university: some of the words may name the university or its city ("London informatika"); used when hardly any course has the whole query in its name */
  function courseTest(q){
    var all = wordTest(q), W = norm(q).split(/[\s,.;:()«»\/-]+/).filter(function(w){ return w.length > 1; }), C = {}, n = 0;
    var few = W.length > 1 && !COPEN.some(function(c){ return cUnis(c).some(function(u){ return enProgs(u).some(function(p){ return all(p.name) && ++n > 4; }); }); });
    return function(u, p){
      var m = all(p.name); if(m || !few) return m;
      if(!(u.id in C)){
        var h = norm([u.short, uName(u), uPlace(u), T(uPlace(u))].join(" ")), N = parts(h + " " + alias(h)), R = W.filter(function(w){ return w.length < 3 || !named(N, w); });
        C[u.id] = R.length && R.length < W.length ? wordTest(R.join(" ")) : null;
      }
      return C[u.id] ? C[u.id](p.name) : 0;
    };
  }
  /* every English-taught course of a university in one shape */
  function enProgs(u){
    if(!u.c || u.c === "italiya") return arr(u.programmes).filter(function(p){ return !p.online; });
    if(u.c === "buyuk-britaniya") return arr(u._p); /* filled by ukCourses() */
    return u._p || (u._p = arr((u.enb || {}).list).map(function(n){ return {name:n, level:"Bakalavr"}; }).concat(arr((u.enm || {}).list).map(function(n){ return {name:n, level:"Magistratura"}; })));
  }
  var REST = ["germany", "hungary", "uk", "turkey"];
  /* the way people write the cities in the site's languages; the first word is how the data has it */
  var CITY = ("munchen myunxen munich мюнхен munih|koln kyoln cologne кельн|frankfurt франкфурт|berlin берлин|hamburg gamburg гамбург|stuttgart shtutgart штутгарт|dresden дрезден|leipzig leyptsig лейпциг|heidelberg xaydelberg geydelberg гейдельберг|freiburg frayburg фрайбург|bremen бремен|bonn бонн|mainz mayns майнц|mannheim mangeym manxaym мангейм маннгейм|hannover gannover ганновер|gottingen gyottingen геттинген|tubingen tyubingen тюбинген|karlsruhe karlsrue карлсруэ|jena yena йена|aachen axen аахен ахен|bochum boxum бохум|munster myunster мюнстер|magdeburg магдебург|braunschweig braunshveyg брауншвейг|darmstadt darmshtadt дармштадт|potsdam потсдам|kiel kil киль|wurzburg vyursburg вюрцбург|erlangen эрланген|saarbrucken saarbryukken саарбрюккен|" +
    "london лондон londra|manchester манчестер|birmingham birmingem бирмингем|liverpool liverpul ливерпуль|glasgow glazgo глазго|leeds lids лидс|sheffield sheffild шеффилд|nottingham nottingem ноттингем|southampton sautgempton саутгемптон|cardiff kardiff кардифф|belfast белфаст|leicester lester лестер|exeter ekseter эксетер|york йорк|reading reding рединг|coventry koventri ковентри|portsmouth portsmut портсмут|plymouth plimut плимут|newcastle nyukasl ньюкасл|swansea suonsi суонси|bradford брэдфорд брадфорд|lincoln linkoln линкольн|lancaster lankaster ланкастер|" +
    "budapesht budapest будапешт budapeste|debretsen debrecen дебрецен|seged szeged сегед|pech pecs печ|dyor gyor дьер|mishkolts miskolc мишкольц|shopron sopron шопрон|veszprem веспрем|kechkemet kecskemet кечкемет|istanbul istambul stambul стамбул истанбул|anqara ankara анкара|izmir измир|antalya antaliya анталья анталия|bursa бурса|kayseri кайсери|sakarya сакарья|" +
    "roma rim rome рим|milano milan милан|bologna bolonya болонья|firenze florensiya florence флоренция floransa|torino turin турин|napoli neapol naples неаполь|venezia venetsiya venice венеция venedik|padova padua падуя|pisa piza пиза|siena сиена|genova genuya genoa генуя cenova|palermo палермо|catania katanya катания|perugia peruja перуджа|trieste triyest триест|verona верона|trento тренто|parma парма|pavia paviya павия|messina мессина|cagliari kalyari кальяри|" +
    "sapienza сапиенца sapiyensa|oxford оксфорд oksford|cambridge кембридж kembrij|chevening чивнинг chivning|semmelweis земмельвайс|humboldt гумбольдт gumboldt").split("|").map(function(x){ return norm(x).split(" "); });
  function uniHay(u){ if(u._hay == null){ var h = norm([u.short, u.official, u.name, uPlace(u), T(uPlace(u)), u.city, u.land].join(" ")); u._hay = h + " " + alias(h); } return u._hay; }
  function uniHit(u, q){ return hasAll(uniHay(u), q); }
  /* "London" is a word of its own in some names and only a part of "Londonderry" in others: the first ones win */
  function wholeWord(L, hay, q){ if(q.length < 4 || q.indexOf(" ") > 0) return L; var E = L.filter(function(x){ return parts(hay(x)).indexOf(q) >= 0; }); return E.length ? E : L; }
  /* how the names in a text are written in the site's other languages */
  function alias(h){ var N = parts(h); return CITY.filter(function(x){ return N.some(function(n){ return n.indexOf(x[0]) === 0 && n.length - x[0].length < 3; }); }).map(function(x){ return x.slice(1).join(" "); }).join(" "); }
  /* a name in a text, as typed or with an ending: "london", "Londondagi", "Лондона" */
  function named(N, w){ return N.some(function(n){ return n.indexOf(w) === 0 || (n.length > 3 && w.indexOf(n) === 0 && CEND.test(w.slice(n.length))); }); }
  function parts(h){ return h.split(/[^a-z0-9\u0400-\u04ff]+/).filter(Boolean); }
  /* the whole phrase, or every longer word of it */
  function hasAll(h, q){
    if(q.length < 3) return parts(h).some(function(w){ return w.indexOf(q) === 0; });
    if(h.indexOf(q) >= 0) return true; var W = parts(q).filter(function(w){ return w.length > 2; }), N;
    return W.length > 0 && W.every(function(w){ return h.indexOf(w) >= 0 || named(N = N || parts(h), w); });
  }
  /* country names as people type them, with the usual endings: "Germaniyada", "университеты Германии" */
  var CNAME = {italiya:"italiya italy italia италия италии италию итолиё italya", germaniya:"germaniya germany deutschland германия германии германию олмон олмония almanya", vengriya:"vengriya hungary magyarorszag венгрия венгрии венгрию маҷористон macaristan", "buyuk-britaniya":"britaniya britain england uk angliya великобритания великобритании великобританию британия британии британияи англия англии англию ұлыбритания ingiltere", turkiya:"turkiya turkey turkiye турция турции турцию туркия түркия"}, CNW = null,
    CEND = /^(da|dagi|daki|de|deki|ga|ya|ye|ni|yi|ning|nin|dan|den|dagi|taki|nda|да|дағы|ға|ны|ның|дан|а|е|у|ы|и|ом|ой|ю|и|ро|дар)?$/, /* general words say what is looked for, not its name */
    ANYP = /^(dastur(lar\S*|i|ni|ga)?|программ(а|ы|у|е|ам|ах)?|programme?s?|program(lar\S*|i|s)?|бағдарлама(лар\S*)?|барнома(ҳо\S*)?|courses?|kurslar|курсы?)$/, LEVW = [["Bakalavr", /^(bakalavr|бакалавр|bachelor|undergraduate$|lisans$)/], ["Magistratura", /^(magistr|магистр|masters?$|postgraduate$)/]], CFILL = /^(в|во|на|из|и|in|at|of|the|to|va|ve|дар|аз|ва|oqish|oqishi|study|studying|учеба|учиться|обучение|оқу|таҳсил|okumak|egitim|для|uchun|for|үшін|барои|icin|eng|yaxshi|zor|best|top|лучш\S*|самы\S*|iyi|ең|жақсы|беҳтарин\S*|soha(si|sida)?|yonalish\S*|направлени\S*|специальност\S*)$/, FREEW = /^(bepul\S*|tekin\S*|free|бесплатн\S*|тегін|ро[йи]гон|ucretsiz|bedava|kontraktsiz)$/, CHEAPW = /^(arzon\S*|cheap\S*|affordable|недорог\S*|дешев\S*|арзан\S*|арзон\S*|ucuz\S*)$/, ANYU = /^(universit|университет|донишгоҳ|oliygoh|вуз|жоо$)/;
  /* a country named in the query becomes the country (c), a level the level (l); "universities" and "courses" are only noted (u, p); "free" and "cheap" the price (fee: "0", "low"); the other words stay as the query (q) */
  function splitQ(raw){
    if(!CNW) CNW = COPEN.map(function(c){ return [c, norm(CNAME[c] + " " + T(CM[c].name)).split(/\s+/).filter(function(n){ return !/^(buyuk|united|kingdom|кабир|birlesik|krallik)$/.test(n); })]; });
    var hit = "", L = str(raw).trim().replace(/great\s+britain|united\s+kingdom|buyuk\s+britaniya\S*|британияи\s+кабир|birle[sş]ik\s+krall[iı]k\S*/i, "UK").replace(/y[uü]ksek\s+lisans\S*/i, "magistratura").split(/[\s,;]+/).filter(function(w){
      var n = norm(w).replace(/[.:()«»-]/g, ""), x = n.length > 1 && CNW.filter(function(y){ return y[1].some(function(k){ return n.indexOf(k) === 0 && CEND.test(n.slice(k.length)); }); })[0];
      if(x && (!hit || hit === x[0])){ hit = x[0]; return false; } return true;
    }), R = {c:hit, l:"", u:false, p:false, fee:""};
    R.q = L.filter(function(w){
      var n = norm(w).replace(/[(),.:;«»]/g, ""), v = LEVW.filter(function(x){ return x[1].test(n); })[0];
      if(v){ R.l = v[0]; return false; } if(ANYU.test(n)){ R.u = true; return false; } if(ANYP.test(n)){ R.p = true; return false; } if(FREEW.test(n)){ R.fee = "0"; return false; } if(CHEAPW.test(n)){ R.fee = R.fee || "low"; return false; } return !CFILL.test(n);
    }).join(" "); if(!R.q && !hit && !R.l && !R.u && !R.p && !R.fee) R.q = L.join(" "); return R;
  }
  /* words that ask for a page and not for a university: "viza", "IELTS", "yotoqxona" */
  var NOCERT = /(ielts|toefl|а[йи]елтс|s?ertifi[ck]at\S*?|сертификат\S*?)[\s-]*(siz|сіз|сыз)\S*|(без|бе|without|no)\s+(ielts|toefl|а[йи]елтс|англи[йи]ск\S*|сертификат\S*|certificate)|(ielts|toefl|sertifika)\S*\s+(yoq|olmadan|shart emas|kerak emas|керек емес|жоқ|нет|не нужен)/;
  var TOPICS = [
    ["bepul tekin free бесплатн тегін ройгон ücretsiz bedava arzon cheap affordable недорог дешев арзан арзон ucuz", function(C, c){ return [c ? ["coin", CM[c].grantsT, "Kim oladi va qachon topshiriladi", CM[c].grants] : ["coin", "Stipendiyalar", "Kim oladi va qachon topshiriladi", "stipendiyalar"], ["wallet", "Xarajatlar kalkulyatori", "Bir yilga qancha pul kerak", "kalkulyator" + (c ? "/" + c : "")]].concat(c ? [] : [["list", "Davlatlarni taqqoslash", "", "davlatlar"]]); }],
    ["viza visa виза vize", function(C){ return C.map(function(x){ return ["shield", CM[x].vizaT, "Hujjatlar, to'lov va rad javobi", x + "/viza"]; }); }],
    ["stipendiya grant scholarship bursary стипенд грант шәкіртақы burslar bursu dsu isee", function(C, c){ return [c ? ["coin", CM[c].grantsT, "Kim oladi va qachon topshiriladi", CM[c].grants] : ["coin", "Stipendiyalar", "Kim oladi va qachon topshiriladi", "stipendiyalar"]]; }],
    ["ielts toefl duolingo sertifikat certificate til imtihon exam test sat tolc cent сертификат язык экзамен тест емтихан тіл имтиҳон забон sınav dil", function(){ return [["checklist", "Testlar", "IELTS, CEnT-S, TOLC, SAT", "testlar"]]; }],
    ["foundation fondeyshn foundeyshn faundeyshn fondation фаундейшн фондейшн studienkolleg tayyorlov подготовит дайындық тайёрӣ hazırlık", function(C){ return C.filter(function(x){ return x === "italiya" || x === "germaniya"; }).map(function(x){ return x === "italiya" ? ["cap", "Foundation", "11 yillik attestat bilan", "foundation"] : ["cap", "Studienkolleg", "Tayyorlov kurslari ro'yxati (" + arr((S.germany || {}).kollegs).length + ")", "germaniya/studienkolleg"]; }); }],
    ["xarajat narx pul byudjet kalkulyator kontrakt cost budget price money tuition расход стоимость цена деньги бюджет калькулятор контракт шығын ақша харҷ нарх maliyet masraf bütçe para ücret", function(C, c){ return [["wallet", "Xarajatlar kalkulyatori", "Bir yilga qancha pul kerak", "kalkulyator" + (c ? "/" + c : "")]]; }],
    ["yotoqxona turar uy kvartira ijara yashash housing dormitory accommodation rent общежит жилье аренд квартир жатақхана пәтер хобгоҳ хона yurt konut kira sugurta insurance страховк сақтандыру суғурта sigorta ish ishlash job работа жұмыс çalışma", function(C){ return C.map(function(x){ return ["home2", x === "italiya" ? "Italiyada yashash" : ((S[CM[x].file] || {}).living || {}).title || CM[x].name, "Uy, sug'urta, ish va kundalik to'lovlar", x === "italiya" ? "yashash" : x + "/yashash"]; }); }],
    ["muddat deadline kalendar calendar taqvim срок дедлайн календар мерзім күнтізбе мӯҳлат тақвим tarih takvim", function(){ return [["cal", "Kalendar", "Ariza, stipendiya va viza muddatlari", "kalendar"]]; }],
    ["hujjat document apostil документ апостил құжат ҳуҷҷат belge evrak", function(C, c){ return [["doc", "Hujjatlarim", "Sizga kerakli ro'yxat", "hujjatlarim" + (c ? "/" + c : "")], ["folder", "Hujjat shablonlari", "CV, homiylik xati", "shablonlar"]]; }],
    ["motivatsion motivatsiya motivation xat letter мотивац письмо хат мактуб niyet mektup", function(){ return [["text", "Motivatsion xat", "Savollarga javob bering, qoralama tayyor", "xat"]]; }],
    ["cv rezyume resume резюме özgeçmiş түйіндеме", function(){ return [["folder", "Hujjat shablonlari", "CV, homiylik xati", "shablonlar"]]; }],
    ["ota onalar parents родител ата волидайн ebeveyn veli", function(){ return [["users", "Ota-onalar uchun", "Xarajatlar, viza puli, stipendiya va xavfsizlik", "ota-onalar"]]; }],
    ["konsultatsiya maslahat consultation консультац кеңес маслиҳат danışmanlık", function(){ return [["send", "Konsultatsiya", "", "konsultatsiya"]]; }]
  ].map(function(x){ return [norm(x[0]).split(" "), x[1]]; });
  function starts(w, k){ return (k.length < 4 ? w === k : w.indexOf(k) === 0) || (w.length > 3 && k.indexOf(w) === 0); }
  /* a mistyped word: the nearest known word, one letter away (two in a long word); "" when it is known or nothing is near */
  var KNOWN = null;
  function near(a, b, max){
    if(Math.abs(a.length - b.length) > max) return 9; var p = [], c, i, j, m; for(j = 0; j <= b.length; j++) p[j] = j; var pp = p;
    for(i = 1; i <= a.length; i++){ c = [i]; m = i; for(j = 1; j <= b.length; j++){ c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); if(i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) c[j] = Math.min(c[j], pp[j - 2] + 1); if(c[j] < m) m = c[j]; } if(m > max) return 9; pp = p; p = c; }
    return p[b.length];
  }
  function respell(raw){
    if(!KNOWN){ var o = {}; WORDS.concat(TOPICS).forEach(function(x){ x[0].forEach(function(k){ o[k] = 1; }); }); CITY.forEach(function(x){ x.forEach(function(k){ o[k] = 1; }); }); COPEN.forEach(function(c){ norm(CNAME[c]).split(" ").forEach(function(k){ o[k] = 1; }); cUnis(c).forEach(function(u){ parts(norm(uName(u))).forEach(function(k){ o[k] = 1; }); }); }); KNOWN = Object.keys(o).filter(function(k){ return k.length > 3; }); }
    var hit = false, W = norm(raw).split(/\s+/).map(function(w){
      if(w.length < 5 || KNOWN.some(function(k){ return starts(w, k); })) return w; var best = "", d = w.length > 7 ? 3 : 2; KNOWN.forEach(function(k){ var n = near(w, k, d - 1); if(n < d){ d = n; best = k; } }); if(best) hit = true; return best || w;
    }); return hit ? W.join(" ") : "";
  }
  function topics(q, c){
    var W = norm(q).split(/[\s,.;:()«»\/-]+/).filter(function(w){ return w.length > 1; }), o = [];
    var N = splitQ(q).c || c, C = N ? [N] : COPEN;
    if(NOCERT.test(norm(q))) o = [["star", "Menga mos universitet", "Sertifikatsiz qayerga, qanday shart bilan kirish mumkin", "mos-universitet" + (N ? "?davlat=" + N : "")]].concat(C.indexOf("turkiya") < 0 ? [] : [["uni", "Turkiya universitetlari", "Ariza uchun IELTS odatda shart emas: ball yetmasa, 1 yil tayyorlov", "turkiya/universitetlar"]]);
    TOPICS.forEach(function(t){ if(W.some(function(w){ return t[0].some(function(k){ return starts(w, k); }); })) t[1](C, N).forEach(function(x){ if(!o.some(function(y){ return y[3] === x[3]; })) o.push(x); }); });
    if(MODE === "public"){ var n = o.length; o = o.filter(function(x){ return /^(stipendiyalar|ota-onalar|konsultatsiya)$/.test(x[3]); }); if(n && !o.length) o = [["users", "Ota-onalar uchun", "Xarajatlar, viza puli, stipendiya va xavfsizlik", "ota-onalar"], ["list", "Davlatlarni taqqoslash", "", "davlatlar"]]; }
    return o;
  }
  /* what the site knows about a query: ctry countries, U universities, P courses, G scholarships, Z pages; the same answer under the search field and after Enter */
  function lookup(raw, c0){
    var R = look1(raw, c0), S2, W;
    /* "Sapienza kontrakt", "London yotoqxona": the word that asks for a page is not a part of the name */
    if(R.q && !R.U.length && !R.P.length){
      W = R.q.split(/\s+/).filter(function(w){ var n = norm(w); return !TOPICS.some(function(t){ return t[0].some(function(k){ return starts(n, k); }); }); }).join(" ");
      if(W && W !== R.q){ S2 = look1(W, R.c); if(S2.U.length || S2.P.length){ S2.Z = topics(raw, R.c); if(!S2.ctry.length) S2.ctry = R.ctry; return S2; } }
    }
    if(R.q && !R.U.length && !R.P.length && !R.G.length && !R.Z.length && (W = respell(R.q))){ S2 = look1(W, R.c); if(S2.U.length || S2.P.length || S2.G.length || S2.Z.length || S2.ctry.length){ S2.bad = R.q; S2.fix = W; if(R.ctry.length) S2.ctry = R.ctry; return S2; } }
    return R;
  }
  function look1(raw, c0){
    var K = splitQ(raw), c = K.c || c0 || "", q = norm(K.q).trim(), pub = MODE === "public", R = {c:c, q:K.q, fee:K.fee, ctry:[], U:[], P:[], PU:0, G:[], Z:[]}, t = q.length > 1 ? courseTest(K.q) : null, abbr = q.length < 3 && WORDS.some(function(x){ return x[0].indexOf(q) >= 0; }), lv = K.l === "Magistratura" ? "ma" : "", seen = {}, full = norm(raw).trim(), only = K.c && !K.u && !K.p && !K.l && !K.fee, CS = c ? [c] : COPEN; R.l = K.l;
    if(full.length < 2) return R;
    R.ctry = K.c ? [K.c] : !q || abbr ? [] : COPEN.filter(function(x){ var a = norm(T(CM[x].name)), b = norm(CM[x].name); return [a, b].concat(a.split(" "), b.split(" ")).some(function(n){ return n.indexOf(q) === 0; }); });
    /* "bepul", "arzon universitet": the lowest yearly fee first; in Italy 0 € depends on the income of the family, so it comes after the others */
    function byFee(L){ return L.map(function(u, i){ return [feeLv(u, lv), (K.fee === "0" && u.c === "italiya" ? 1e3 : 0) + i, u]; }).filter(function(x){ return x[0] != null && (K.fee !== "0" || x[0] === 0); }).sort(function(a, b){ return a[0] - b[0] || a[1] - b[1]; }).map(function(x){ return x[2]; }); }
    if(!q && K.fee){ R.U = byFee([].concat.apply([], CS.map(function(x){ return topUnis(x, 999); }))); if(K.fee === "0") R.G = grantFind("", c, K.l); R.Z = topics(raw, c); return R; }
    if(!q){
      if(only || K.u || pub){ var T0 = CS.map(function(x){ return topUnis(x, 999); }); for(var i0 = 0, n0 = Math.max.apply(null, T0.map(function(l){ return l.length; })); i0 < n0; i0++) T0.forEach(function(l){ if(l[i0]) R.U.push(l[i0]); }); }
      if(only || K.p || K.l) CS.forEach(function(x){ cUnis(x).forEach(function(u){ R.all = (R.all || 0) + enProgs(u).filter(function(p){ return !K.l || p.level === K.l; }).length; }); });
      if(only || K.l){ var G = grantFind("", c, K.l); R.G = G.filter(function(g){ return !g.u; }).concat(G.filter(function(g){ return g.u; })); }
      if(!only) return R;
      R.Z = [["steps", CM[c].stepsT, "", CM[c].steps]].concat(pub ? [] : [["shield", CM[c].vizaT, "Hujjatlar, to'lov va rad javobi", c + "/viza"], ["checklist", "Hujjatlarim", "Sizga kerakli ro'yxat", "hujjatlarim/" + c], ["wallet", "Xarajatlar kalkulyatori", "Bir yilga qancha pul kerak", "kalkulyator/" + c]]); return R;
    }
    CS.forEach(function(x){ cUnis(x).forEach(function(u, k){
      var n = t ? enProgs(u).filter(function(p){ var m = (!K.l || p.level === K.l) && t(u, p); if(m) R.P.push([-m, 0, k, u, p]); return m; }).length : 0; if(n) R.PU++;
      if(!abbr && uniHit(u, q)) R.U.push(u); else if(n && pub) seen[u.id] = 1, R.U.push(u);
    }); });
    if(!pub) R.U = wholeWord(R.U, uniHay, q);
    /* names that begin with the query first; best course matches first, then one from each university in turn */
    R.U = R.U.map(function(u, i){ return [seen[u.id] ? 2 : norm(uName(u)).indexOf(q) === 0 ? 0 : 1, i, u]; }).sort(function(a, b){ return a[0] - b[0] || a[1] - b[1]; }).map(function(x){ return x[2]; });
    var nth = {}; R.P.forEach(function(x){ var k = x[3].id + x[0]; x[1] = nth[k] = (nth[k] || 0) + 1; }); R.P.sort(function(a, b){ return a[0] - b[0] || a[1] - b[1] || a[2] - b[2]; });
    R.G = grantFind(K.q, c, K.l); if(!R.P.length || q.indexOf(" ") < 0) R.Z = topics(raw, c); return R;
  }
  /* suggestions under the home search: countries, universities, courses, scholarships */
  function suggest(w, input, getC){
    var box = el("div", "sugg"), ready = false, timer = 0; box.hidden = true; w.appendChild(box); w.classList.add("has-sg"); input.setAttribute("aria-controls", "sugg"); box.id = "sugg"; box.setAttribute("aria-label", T("Takliflar"));
    function row(icon, t, s, href){ var a = el("a", "sg"); a.href = href; a.appendChild(typeof icon === "string" ? ic(icon) : icon); var x = el("span", "txt"); x.appendChild(el("b", null, t)); if(s) x.appendChild(el("small", null, s)); a.appendChild(x); a.appendChild(ic("next", "chev")); box.appendChild(a); }
    function draw(){
      var raw = str(input.value).trim(), e = encodeURIComponent; box.textContent = ""; if(norm(raw).length < 2){ box.hidden = true; return; } box.hidden = false;
      if(!ready){ box.appendChild(el("p", "sg-n", "Yuklanmoqda…")); return; }
      var R = lookup(raw, getC()), c = R.c;
      R.ctry.slice(0, 2).forEach(function(x){ row(flag(x), CM[x].name, CM[x].t, "#" + x); });
      if(R.fix) box.appendChild(el("p", "sg-n", "«" + R.bad + "» topilmadi. «" + R.fix + "» bo'yicha natijalar."));
      if(!R.q && R.fee && R.U.length) row("uni", R.fee === "0" ? "Kontrakti 0 € dan boshlanadigan universitetlar" : "Kontrakti eng arzon universitetlar", R.U.length + " ta universitet", "#" + unisHash(c, {narx:R.fee === "0" ? "0" : "", daraja:R.l, saralash:"arzon"}));
      else if(!R.q && R.U.length) row("uni", c ? CM[c].unisT : "Hamma universitetlar", R.U.length + " ta universitet", "#" + unisHash(c, {}));
      if(!R.q && R.all && MODE !== "public") row("cap", "Dasturlar", amt(R.all) + " ta dastur", "#" + progsHash(c, "", R.l));
      R.Z.slice(0, 5).forEach(function(x){ row(x[0], x[1], x[2], "#" + x[3]); });
      if(R.q) R.U.slice(0, 4).forEach(function(u){ row(flag(u.c || "italiya"), uName(u), uPlace(u), uHref(u)); });
      if(R.P.length && MODE !== "public") row("cap", "Dasturlar", R.P.length + " ta dastur, " + R.PU + " ta universitetda", "#" + progsHash(c, R.q, R.l));
      else if(R.P.length) row("cap", "Shu yo'nalishi bor universitetlar", R.PU + " ta universitet", "#" + unisHash(c, {q:R.q}));
      R.G.slice(0, 3).forEach(function(g){ row("coin", g.t, grantWhen(g), grantHref(g)); });
      if(box.querySelector("a")) row("search", "Hamma natijalar", "", "#izlash?q=" + e(raw) + (getC() ? "&davlat=" + getC() : ""));
      else box.appendChild(el("p", "sg-n", "Topilmadi. Boshqa so'z yozib ko'ring."));
    }
    function load(){ if(ready) return; need(REST.concat("courses")).then(function(){ ready = true; if(!box.hidden) draw(); }, function(){}); }
    input.setAttribute("role", "combobox"); input.setAttribute("aria-autocomplete", "list"); input.setAttribute("aria-expanded", "false");
    input.addEventListener("focus", function(){ load(); draw(); }); input.addEventListener("input", function(){ load(); clearTimeout(timer); timer = setTimeout(function(){ draw(); input.setAttribute("aria-expanded", box.hidden ? "false" : "true"); }, 90); });
    w.addEventListener("keydown", function(e){
      if(e.key === "Escape"){ input.focus(); box.hidden = true; input.setAttribute("aria-expanded", "false"); return; } if(e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
      var L = Array.prototype.slice.call(box.querySelectorAll("a")), i = L.indexOf(document.activeElement) + (e.key === "ArrowDown" ? 1 : -1); if(!L.length) return; e.preventDefault(); if(i < 0) input.focus(); else (L[i] || L[L.length - 1]).focus();
    });
    w.addEventListener("focusout", function(e){ if(!w.contains(e.relatedTarget)) setTimeout(function(){ if(!w.contains(document.activeElement)) box.hidden = true; }, 150); });
  }
  /* the same steps for universities and for courses, so the limit goes along from one list to the other; an older link may carry another round number */
  var FEES = [["", "Har qanday narx"], ["0", "Kontraktsiz (0 €)"], ["1000", "1 000 € gacha"], ["3000", "3 000 € gacha"], ["6000", "6 000 € gacha"], ["10000", "10 000 € gacha"], ["15000", "15 000 € gacha"], ["20000", "20 000 € gacha"]];
  function feeOpts(v){ v = str(v); if(!/^[1-9]\d{2,5}$/.test(v) || FEES.some(function(x){ return x[0] === v; })) return FEES; return FEES.concat([[v, amt(+v) + " € gacha"]]).sort(function(a, b){ return (a[0] === "" ? -1 : +a[0]) - (b[0] === "" ? -1 : +b[0]); }); }
  function inEur(n, cur){ var r = +(S.site.rates || {})[cur] || 0; return cur === "GBP" ? n * r : r ? n / r : n; } /* rates: euros per pound, dollars and liras per euro */
  function uCur(u){ return u.cur || (u.c === "buyuk-britaniya" ? "GBP" : "EUR"); }
  function feeEur(u){ return u.fy == null ? null : inEur(u.fy, uCur(u)); } /* u.fy: the lowest yearly fee in the university's own currency */
  /* the same for the chosen level: the lowest master's fee when the university has its own */
  function feeLv(u, lv){
    var t = lv === "ma" ? str((u.pg || {}).sum) : ""; if(!t) return feeEur(u); var m = /\d[\d\s]*/.exec(t);
    return m ? inEur(numv(m[0]), /£/.test(t) ? "GBP" : /\$/.test(t) ? "USD" : /TL/.test(t) ? "TRY" : "EUR") : null;
  }
  function uEuro(u){ var e = uCur(u) !== "EUR" && (S.site.rates || {})[uCur(u)] ? feeEur(u) : 0; return e ? "≈ " + String(Math.round(e / 10) * 10).replace(/\B(?=(\d{3})+$)/g, " ") + " € dan" : ""; }
  /* the European Central Bank's rates behind the figures shown in euros */
  function rateNote(L, lead){
    var R = S.site.rates || {}, f = function(n){ return String(n).replace(".", ","); }, x = ["GBP", "USD", "TRY"].filter(function(k){ return R[k] && L.some(function(u){ return uCur(u) === k; }); }).map(function(k){ return k === "GBP" ? "1 £ = " + f(R.GBP) + " €" : "1 € = " + f(R[k]) + (k === "USD" ? " $" : " TL"); });
    return x.length ? el("p", "note", lead + " " + x.join(", ") + " (Yevropa Markaziy banki, " + str(R.day) + ").") : null;
  }
  function unisHash(c, F){ var q = ["q", "narx", "joy", "tur", "daraja", "belgi", "saralash"].map(function(k){ var v = str(F[k]).trim(); return v ? k + "=" + encodeURIComponent(v) : ""; }).filter(Boolean); return (c ? CM[c].unis : "qidiruv") + (q.length ? "?" + q.join("&") : ""); }
  function progsHash(c, q, l, fee){ return "dasturlar?" + (c ? "davlat=" + c + "&" : "") + "daraja=" + (l || "") + "&soha=&q=" + encodeURIComponent(q) + (fee ? "&gacha=" + fee : ""); }
  function pickBox(icon, label, opts, val, fn){
    var w = el("span", "fi-f"), s = el("select"); w.appendChild(ic(icon)); s.setAttribute("aria-label", label);
    opts.forEach(function(o){ var op = el("option", null, o[1]); op.value = o[0]; if(val === o[0]) op.selected = true; s.appendChild(op); });
    s.onchange = function(){ fn(s.value); }; w.appendChild(s); w.appendChild(ic("down", "chev")); return w;
  }
  /* a filter in a panel: its name above, the answer below, so both fit on a phone in every language */
  function paneBox(icon, label, opts, val, fn){
    var w = pickBox(icon, label, opts.map(function(o){ return o[0] === "" ? ["", "Hammasi"] : o; }), val, fn), l = el("small", "fi-l", {"Yillik kontrakt":"Kontrakt", "Bir yillik kontrakt":"Kontrakt", "Kirish imtihoni":"Imtihon", "Bakalavr diplomingiz":"Diplomingiz"}[label] || label); l.setAttribute("aria-hidden", "true"); w.insertBefore(l, w.firstChild); return w;
  }
  /* on a phone the two main filters stay open, the others are one tap away; returns the function that keeps the button up to date */
  function foldRow(row, keep, extra){
    var L = Array.prototype.slice.call(row.querySelectorAll("select")), b = el("button", "btn line fp-more"), t = el("span"), k = keep || 2; if(keep ? L.length <= k && !extra : L.length < 5) return function(){};
    b.type = "button"; b.appendChild(ic("filter")); b.appendChild(t); row.classList.add("fp-fold"); if(keep){ row.classList.add("k3"); row.insertBefore(b, row.children[k] || null); } else row.parentNode.insertBefore(b, row.nextSibling);
    function paint(){ var open = row.classList.contains("open"), n = L.filter(function(x, i){ return i > k - 1 && x.value; }).length + (extra ? extra() : 0); t.textContent = open ? "Filtrlarni yig'ish" : "Barcha filtrlar" + (n ? " (" + n + ")" : ""); b.setAttribute("aria-expanded", open ? "true" : "false"); }
    b.onclick = function(){ row.classList.toggle("open"); paint(); }; paint(); return paint;
  }
  function narrow(){ return window.matchMedia("(max-width:599px)").matches; }
  function textBox(icon, label, val, fn){ var w = el("span", "fi-f"), i = el("input"); i.type = "search"; i.placeholder = label; i.setAttribute("aria-label", label); i.autocomplete = "off"; i.value = val; i.oninput = function(){ fn(i.value); }; w.appendChild(ic(icon)); w.appendChild(i); return w; }
  function countryOpts(){ return [["", "Barcha davlatlar"]].concat(COPEN.map(function(c){ return [c, narrow() && CM[c].brief || CM[c].name]; })); }
  function finder(){
    var f = el("form", "finder"); f.setAttribute("role", "search");
    f.appendChild(pickBox("globe", "Mamlakat", countryOpts(), UQ.c, function(v){ UQ.c = v; }));
    f.appendChild(pickBox("wallet", "Yillik kontrakt", FEES, UQ.max, function(v){ UQ.max = v; }));
    var tb = textBox("search", findHint(), UQ.q, function(v){ UQ.q = v; }); f.appendChild(tb); suggest(tb, tb.querySelector("input"), function(){ return UQ.c; });
    var b = el("button", "btn gold"); b.type = "submit"; b.appendChild(ic("search")); b.appendChild(el("span", null, "Qidirish")); f.appendChild(b);
    f.onsubmit = function(e){ e.preventDefault(); var q = str(UQ.q).trim(); go(q && !UQ.max ? "izlash?q=" + encodeURIComponent(q) + (UQ.c ? "&davlat=" + UQ.c : "") : unisHash(UQ.c, {q:q, narx:UQ.max})); }; return f;
  }
  /* ---------- search results: one query, everything in groups (#izlash?q=…) ---------- */
  function searchView(main){
    var Q = hashQuery(), q = str(Q.q), c0 = CM[Q.davlat] ? Q.davlat : "", pub = MODE === "public", wait = 0, H = hero({cls:"compact"}), f = el("form", "fpane"), box = el("div");
    H.appendChild(heroTitle("Qidiruv")); var tb = textBox("search", findHint(), q, function(v){ q = v; clearTimeout(wait); wait = setTimeout(draw, 160); }), n = el("p", "note fnd-n"); n.setAttribute("role", "status");
    f.setAttribute("role", "search"); f.appendChild(tb); f.onsubmit = function(e){ e.preventDefault(); clearTimeout(wait); draw(); tb.querySelector("input").blur(); }; main.appendChild(f); main.appendChild(n); main.appendChild(box);
    function grp(k, title, cnt, all, node, notes){ var s = sec(secHead(T(title) + (cnt ? " (" + amt(cnt) + ")" : ""), all ? "Hammasi" : "", all), node); s.classList.add("fnd"); s.dataset.k = k; var p = el("p", "note"); arr(notes).filter(Boolean).forEach(function(x){ if(p.firstChild) p.appendChild(document.createTextNode(" ")); p.appendChild(el("span", null, x)); }); if(p.firstChild) s.appendChild(p); box.appendChild(s); }
    function rows(L, fill){ var l = el("div", "list"); L.forEach(function(x){ var a = el("a", "lrow"), t = el("span", "txt"); fill(a, t, x); a.appendChild(t); a.appendChild(ic("next", "chev")); l.appendChild(a); }); return l; }
    function draw(){
      var raw = q.trim(), h = "#izlash" + (raw ? "?q=" + encodeURIComponent(raw) + (c0 ? "&davlat=" + c0 : "") : ""); if(location.hash !== h) try{ history.replaceState(history.state, "", h); }catch(e){} curKey = "#izlash"; paintChip();
      var R = lookup(raw, c0), c = R.c, some = R.ctry.length + R.U.length + R.P.length + R.G.length + R.Z.length + (R.all || 0); box.textContent = "";
      n.textContent = raw.length < 2 ? "Davlat, universitet, dastur yoki stipendiya nomini yozing." : R.fix ? "«" + R.bad + "» topilmadi. «" + R.fix + "» bo'yicha natijalar." : some ? "" : "Topilmadi. Boshqa so'z yozib ko'ring."; n.hidden = !n.textContent;
      if(R.ctry.length) grp("davlat", R.ctry.length > 1 ? "Davlatlar" : "Mamlakat", 0, "", rows(R.ctry, function(a, t, x){ a.href = "#" + x; a.appendChild(flag(x)); t.appendChild(el("b", null, CM[x].name)); t.appendChild(el("small", null, CM[x].t)); }));
      if(R.U.length) grp("uni", R.fee && !R.q ? R.fee === "0" ? "Kontrakti 0 € dan boshlanadigan universitetlar" : "Kontrakti eng arzon universitetlar" : R.U.length > 1 ? "Universitetlar" : "Universitet", R.U.length, R.U.length > 5 ? unisHash(c, R.fee ? {q:R.q, narx:R.fee === "0" ? "0" : "", daraja:R.l, saralash:"arzon"} : {q:R.q}) : "", rows(R.U.slice(0, 5), function(a, t, u){ var s = el("small"); a.href = uHref(u); a.appendChild(flag(u.c || "italiya")); t.appendChild(el("b", null, uName(u))); s.appendChild(el("span", null, uPlace(u))); s.appendChild(document.createTextNode(", ")); s.appendChild(el("span", null, CM[u.c || "italiya"].name)); t.appendChild(s); if(R.fee && uFee(u)) t.appendChild(el("small", "fnd-d", uFee(u))); }), R.fee && !R.q ? [!c || c === "germaniya" ? "Germaniyada 0 € o'qish puli yo'q degani: semestr to'lovi alohida." : "", !c || c === "italiya" ? "Italiyada 0 € faqat oila daromadi past bo'lsa." : ""] : null);
      if(R.P.length && !pub) grp("dastur", "Dasturlar", R.P.length, R.P.length > 5 ? progsHash(c, R.q, R.l) + (R.fee ? "&narx=1" : "") : "", rows(R.P.slice(0, 5), function(a, t, x){
        var u = x[3], p = x[4], s = el("small"), tg = el("span", "u-tags"); progLink(a, u, p); a.appendChild(flag(u.c || "italiya")); t.appendChild(el("b", null, p.name)); s.appendChild(el("span", null, uName(u))); if(uPlace(u) !== uName(u)){ s.appendChild(document.createTextNode(", ")); s.appendChild(el("span", null, uPlace(u))); } t.appendChild(s); tg.appendChild(el("span", "tag" + (p.level === "Bakalavr" ? "" : " alt"), p.level)); t.appendChild(tg);
      }));
      else if(R.all && !pub) grp("dastur", "Dasturlar", R.all, progsHash(c, "", R.l), rows([0], function(a, t){ a.href = "#" + progsHash(c, "", R.l); a.appendChild(ic("cap")); t.appendChild(el("b", null, "Ingliz tilidagi dasturlar")); t.appendChild(el("small", null, amt(R.all) + " ta dastur")); }));
      if(R.G.length) grp("grant", R.G.length > 1 ? "Stipendiyalar" : "Stipendiya", R.G.length, R.G.length > 4 ? "stipendiyalar?fuqarolik=" + (c ? "&davlat=" + c : "") + (R.l ? "&daraja=" + GLEV[R.l] : "") + (R.q ? "&q=" + encodeURIComponent(R.q) : "") : "", rows(R.G.slice(0, 4), function(a, t, g){ a.href = grantHref(g); a.appendChild(flag(g.c)); t.appendChild(el("b", null, g.t)); if(g.amount) t.appendChild(el("small", null, g.amount)); t.appendChild(el("small", "fnd-d", grantWhen(g))); }));
      var Z = some ? R.Z : [["uni", "Universitetlar", "", "qidiruv"]].concat(pub ? [] : [["cap", "Dasturlar", "", "dasturlar?daraja=&soha="]], [["coin", "Stipendiyalar", "", "stipendiyalar"], ["list", "Davlatlarni taqqoslash", "", "davlatlar"]]);
      if(Z.length) grp("sahifa", some ? "Sahifalar" : "Shu yerdan boshlang", 0, "", tiles(Z));
    }
    draw(); main.appendChild(askRow());
  }
  /* on a phone the hint is shorter: the whole of it must be readable */
  function findHint(){ return window.matchMedia("(max-width:359px)").matches ? "Dastur yoki grant" : narrow() ? "Universitet, dastur, grant" : "Universitet, yo'nalish yoki stipendiya"; }
  function dueList(list, withFlag){
    var ol = el("ol", "dues");
    list.forEach(function(x){
      var li = el("li"), a = el("a"); a.href = x.href || "#kalendar";
      a.appendChild(dateTile(x.d));
      var t = el("span", "txt"), own = !withFlag && x.c && (x.tag === CM[x.c].name || x.tag === T(CM[x.c].name)); t.appendChild(el("b", null, own ? x.text : x.tag)); if(!own) t.appendChild(el("small", null, x.text)); a.appendChild(t);
      if(withFlag && x.c) a.appendChild(flag(x.c));
      var n = daysLeft(x.d); a.appendChild(el("span", "left" + (n <= 14 ? " soon" : ""), leftLabel(n))); li.appendChild(a); ol.appendChild(li);
    });
    return ol;
  }
  /* the nearest general dates; at most "per" from one country so the home page shows all of them */
  function dueItems(c, max, per){
    var cnt = {}, o = [];
    upcoming().forEach(function(x){ var k = x.ctry || "italiya"; if(c && k !== c) return; cnt[k] = (cnt[k] || 0) + 1; if(o.length < max && (!per || cnt[k] <= per)) o.push({d:x._d, tag:x.tag, text:x.text, c:k}); });
    return o;
  }
  function tiles(list){
    var g = el("div", "tiles"); list.forEach(function(x){ if(!x) return; var a = el("a", "tile"); a.href = "#" + x[3]; a.appendChild(ic(x[0])); var t = el("span", "txt"); t.appendChild(el("b", null, x[1])); if(x[2]) t.appendChild(el("small", null, x[2])); a.appendChild(t); a.appendChild(ic("next", "chev")); g.appendChild(a); });
    return g;
  }
  function boxes(list){
    var g = el("div", "boxes"); list.forEach(function(x){ var a = el("a", "boxl"); a.href = "#" + x[3]; a.appendChild(ic(x[0])); var t = el("span", "txt"); t.appendChild(el("b", null, x[1])); if(x[2]) t.appendChild(el("small", null, x[2])); a.appendChild(t); if(x[4]) a.onclick = x[4]; g.appendChild(a); });
    return g;
  }
  function homeView(main){
    var pub = MODE === "public", H = hero({cls:"home"}), L = el("div", "launch"), w = el("div", "copy"), v = el("div", "vista"), im = HEROIM || el("img"); HEROIM = null;
    im.alt = ""; im.decoding = "async"; im.setAttribute("fetchpriority", "high"); im.width = 619; im.height = 410; if(!im.getAttribute("src")) im.src = "media/hero-students.webp"; v.appendChild(im); L.appendChild(v); L.appendChild(w);
    var h1 = el("h1"); h1.appendChild(el("span", null, S.site.title)); h1.appendChild(document.createTextNode(" ")); h1.appendChild(el("em", null, S.site.titleB)); w.appendChild(h1);
    /* a phone shows the first part only, so that the countries fit on the first screen */
    var ld = el("p", "lead"), lx = str(S.site.lead), li = lx.indexOf(":"); ld.appendChild(document.createTextNode(li > 0 ? lx.slice(0, li) : lx)); if(li > 0) ld.appendChild(el("span", "l-more", lx.slice(li))); w.appendChild(ld);
    var act = el("div", "l-act"); [].concat(pub ? [] : [["uni", "Menga mos universitet", "#mos-universitet"]], [["globe", "Menga mos davlat", "#mos-davlat"]], pub ? [["list", "Davlatlarni taqqoslash", "#davlatlar"]] : []).forEach(function(x){ var a = el("a"); a.href = x[2]; a.appendChild(ic(x[0])); a.appendChild(el("span", null, x[1])); act.appendChild(a); }); w.appendChild(act);
    H.appendChild(L); UQ.c = UQ.max = UQ.q = ""; H.appendChild(finder());
    var N = S.countries.reduce(function(t, k){ return t + (k.n || 0); }, 0); if(N) H.appendChild(el("p", "h-trust", COPEN.length + " ta davlat, " + N + " ta universitet. Har bir universitet sahifasida rasmiy manba va tekshirilgan sana bor."));

    var c = curC(), n = Object.keys(prog).filter(function(k){ return /^[a-z]{1,2}\d$/.test(k); }).length;
    if(!pub && (FAV.length || n)) main.appendChild(rowBtn("heart", ME_P.name ? ME_P.name + ", rejangizga qayting" : "Rejangizga qaytish", (c ? T(CM[c].name) + ": " : "") + T(FAV.length + " ta saqlangan universitet, " + n + " ta bajarilgan qadam"), "g", "#rejam"));
    var more = el("p", "sec-l"), au = el("a", null, "Hamma universitetlar"), dh = pub ? secHead("Davlatni tanlang") : secHead("Davlatni tanlang", "Taqqoslash", "davlatlar"); au.href = "#qidiruv"; au.appendChild(ic("next")); more.appendChild(au);
    if(!pub) dh.lastChild.setAttribute("aria-label", T("Davlatlarni taqqoslash"));
    main.appendChild(sec(dh, countryCards(), more));
    main.appendChild(pathSec());
    var D = dueItems("", COPEN.length, 1);
    if(D.length) main.appendChild(sec(secHead("Yaqin muddatlar", "Kalendar", "kalendar", null, null, "Har davlatdan eng yaqini."), dueList(D, true)));
    if(!pub){ var fb = boxes(Object.keys(FIELDS).map(function(k){ return [FIELDS[k].i, FIELDS[k].t, "", "dasturlar?daraja=&soha=" + k]; }).concat([["list", "Hamma dasturlar", "", "dasturlar?daraja=&soha="]])); fb.classList.add("slim"); main.appendChild(sec(secHead("Yo'nalish bo'yicha qidirish"), fb)); }
    main.appendChild(sec(secHead("Yana foydali"), tiles([pub ? ["star", "To'liq kurs", "Telegram ilovasida, shaxsiy kod bilan", "kurs"] : ["list", "Universitetlarni taqqoslash", "Uchtagacha yonma-yon", "taqqoslash"], ["users", "Ota-onalar uchun", "Xarajat, viza puli, xavfsizlik", "ota-onalar"], ["chat", "Yangiliklar", "Qabul va viza bo'yicha e'lonlar", "yangiliklar"], ["info", "Biz haqimizda", "Kimmiz, nimada yordam beramiz va qanday ishlaymiz", "biz-haqimizda"]])));
    main.appendChild(askRow());
  }
  /* the whole way in four stages for the country picked here; every fact is the sourced one from countries.json */
  var PATHC = "";
  function pathSec(){
    var pub = MODE === "public", sg = el("div", "seg path-c"), ol = el("ol", "path"), more = el("p", "path-m"); sg.setAttribute("role", "group"); sg.setAttribute("aria-label", "Mamlakat");
    if(!CM[PATHC]) PATHC = curC() || COPEN[0];
    function draw(){
      var c = PATHC, m = CM[c], F = cInfo(c).facts || {}; ol.textContent = ""; more.textContent = "";
      Array.prototype.forEach.call(sg.children, function(b){ var on = b.getAttribute("data-c") === c; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on ? "true" : "false"); });
      [["Universitet tanlang", "after", "Attestat bilan kirish", pub ? [["Menga mos davlat", "mos-davlat"], ["Universitetlar", m.unis]] : [["Menga mos universitet", "mos-universitet?davlat=" + c], ["Universitetlar", m.unis]]],
       ["Pulini hisoblang", "funds", "Viza uchun moliyaviy isbot", pub ? [["Davlatlarni taqqoslash", "davlatlar"]] : [["Stipendiyalar", m.grants], ["Xarajatlar kalkulyatori", "kalkulyator/" + c]]],
       ["Hujjat va ariza topshiring", "due", "Ariza muddati", pub ? [["Kalendar", "kalendar"]] : [["Hujjatlarim", "hujjatlarim/" + c], ["Motivatsion xat", "xat"]]],
       ["Vizaga ariza bering va joylashing", "stay", "O'qishdan keyin qolish", pub ? [["Ota-onalar uchun", "ota-onalar"]] : [["Viza va keyin", c + "/viza"], ["Yashash", c === "italiya" ? "yashash" : c + "/yashash"]]]
      ].forEach(function(x){
        var li = el("li"), f = mineOf(F[x[1]]), k = el("div", "path-l"); li.appendChild(el("h3", null, x[0]));
        if(f){ var p = el("p"); p.appendChild(el("small", null, x[2])); p.appendChild(el("b", null, f.v)); if(f.n) p.appendChild(el("small", "n", f.n)); li.appendChild(p); }
        x[3].forEach(function(l){ var a = el("a", null, l[0]); a.href = "#" + l[1]; a.appendChild(ic("next")); k.appendChild(a); }); li.appendChild(k); ol.appendChild(li);
      });
      more.appendChild(btn("line", "steps", m.stepsT, "#" + m.steps));
    }
    COPEN.forEach(function(c){ var b = el("button"); b.type = "button"; b.setAttribute("data-c", c); b.appendChild(flag(c)); b.appendChild(el("span", null, CM[c].brief || CM[c].name)); b.onclick = function(){ PATHC = c; draw(); }; sg.appendChild(b); });
    draw(); return sec(secHead("Noldan vizagacha", null, null, null, null, "Har bosqichda nima kerakligi tanlangan davlatga moslashadi."), sg, ol, more);
  }

  /* ================= COMPARE COUNTRIES ================= */
  var FKEYS = [["fee", "Yillik kontrakt"], ["live", "Yashash, oyiga"], ["tongue", "O'qish tili"], ["after", "Attestat bilan kirish"], ["grant", "Stipendiya"], ["due", "Ariza muddati"], ["funds", "Viza uchun moliyaviy isbot"], ["work", "O'qish vaqtida ishlash"], ["stay", "O'qishdan keyin qolish"]];
  function srcLink(u, label){
    u = str(u); if(!/^(https:\/\/|#)/.test(u)) return null;
    if(MODE === "public"){
      if(/^#(stipendiya|dasturlar|foundation|kalendar)$/.test(u)) return null;
      var sp = /^#([a-z-]+)\/yol\/(\w+)$/.exec(u), st = sp && CM[sp[1]] && cSteps(sp[1]).filter(function(x){ return x.id === sp[2]; })[0]; if(sp && !(st && stepOpen(sp[1], st))) return null; // part of the course
    }
    var a = el("a", "slink", u.charAt(0) === "#" ? "Batafsil" : (label || "Rasmiy manba")); a.href = u; if(u.charAt(0) !== "#"){ a.target = "_blank"; a.rel = "noopener"; } return a;
  }
  function factV(f){ return f.lon ? f.v + ", Londonda " + f.lon : f.v; }
  function factCell(f){ f = mineOf(f); var d = el("div", "fv"); if(!f) return d; d.appendChild(el("b", null, factV(f))); if(f.n) d.appendChild(el("small", null, f.n)); var l = srcLink(f.src); if(l) d.appendChild(l); return d; }
  /* ---------- side by side ---------- */
  /* one search, two lists: the words, the country, the level and the price go along */
  function catTabs(on){
    var n = el("nav", "cmp-tabs cat-t"); n.setAttribute("aria-label", "Nimani qidiryapsiz?");
    var A = [["unis", "Universitetlar"], ["progs", "Dasturlar"]].map(function(x){ var a = el("a", x[0] === on ? "on" : "", x[1]); if(x[0] === on) a.setAttribute("aria-current", "page"); n.appendChild(a); return a; });
    n._to = function(c, q, l, fee){ A[0].href = "#" + unisHash(c, {q:q, daraja:l, narx:fee}); A[1].href = "#" + progsHash(c, q, l, fee); }; return n;
  }
  function cmpTabs(on){
    var n = el("nav", "cmp-tabs"); n.setAttribute("aria-label", "Nimani taqqoslaysiz?");
    [["davlatlar", "Davlatlar"], ["taqqoslash", "Universitetlar"]].forEach(function(x){ var a = el("a", x[0] === on ? "on" : "", x[1]); a.href = "#" + x[0]; if(x[0] === on) a.setAttribute("aria-current", "page"); n.appendChild(a); });
    return n;
  }
  /* the names stay on top while the page scrolls; columns that do not fit scroll sideways, names included */
  function cmpTable(heads){
    var t = el("div", "cmp"), hd = el("div", "cmp-hd"), bd = el("div", "cmp-bd"); t.setAttribute("role", "table"); t.style.setProperty("--n", heads.length);
    [[hd, bd], [bd, hd]].forEach(function(x){ x[0].setAttribute("role", "rowgroup"); x[0].addEventListener("scroll", function(){ x[1].scrollLeft = x[0].scrollLeft; }, {passive:true}); t.appendChild(x[0]); });
    function line(to, label, cells, role, cls){
      var r = el("div", "cmp-row" + (cls ? " " + cls : "")), k = el("div", "cmp-k"); r.setAttribute("role", "row"); k.setAttribute("role", label ? "rowheader" : "cell"); if(label) k.appendChild(el("span", null, label)); else k.classList.add("none"); r.appendChild(k);
      cells.forEach(function(v){ var d = el("div", "cmp-v" + (v ? "" : " x")); d.setAttribute("role", role); arr(v).concat(Array.isArray(v) ? [] : v || []).forEach(function(q){ d.appendChild(q); }); r.appendChild(d); });
      to.appendChild(r);
    }
    line(hd, "", heads, "columnheader");
    return {node:t, row:function(label, cells, cls){ line(bd, label, cells, "cell", cls); }};
  }
  function cmpHead(c, name, href){ var a = el("a", "cmp-h"); a.href = href; a.appendChild(flag(c)); a.appendChild(el("b", null, name)); return a; }
  var CSEL = null; /* countries chosen for the comparison: all on a wide screen, two on a phone */
  function ccmpView(main){
    var H = hero({cls:"compact"}); H.appendChild(heroTitle("Davlatlarni taqqoslash"));
    H.appendChild(el("p", "lead", "Bir xil savollar bo'yicha beshta davlat yonma-yon. Har bir raqam rasmiy manbadan olingan."));
    if(MODE !== "public") main.appendChild(cmpTabs("davlatlar"));
    if(!CSEL){ var me = curC(), W = window.innerWidth; CSEL = (me ? [me] : []).concat(COPEN.filter(function(c){ return c !== me; })).slice(0, W < 620 ? 2 : W < 960 ? 3 : 5); }
    var pick = el("div", "chips cmp-c"), box = el("div"); pick.setAttribute("role", "group"); pick.setAttribute("aria-label", "Taqqoslanadigan davlatlar"); main.appendChild(pick); main.appendChild(box);
    function draw(){
      pick.textContent = ""; box.textContent = "";
      COPEN.forEach(function(c, i){
        var on = CSEL.indexOf(c) >= 0, b = el("button", "chipf tick" + (on ? " on" : "")); b.type = "button"; b.setAttribute("aria-pressed", on ? "true" : "false"); b.appendChild(flag(c)); b.appendChild(el("span", null, CM[c].name)); if(on) b.appendChild(ic("check"));
        b.onclick = function(){ if(!on) CSEL.push(c); else if(CSEL.length > 1) CSEL.splice(CSEL.indexOf(c), 1); else { toast("Kamida bitta davlat tanlangan bo'lsin"); return; } draw(); pick.children[i].focus({preventScroll:true}); }; pick.appendChild(b);
      });
      var L = COPEN.filter(function(c){ return CSEL.indexOf(c) >= 0; }), t = cmpTable(L.map(function(c){ return cmpHead(c, CM[c].name, "#" + c); }));
      FKEYS.forEach(function(k){ t.row(k[1], L.map(function(c){ return factCell((cInfo(c).facts || {})[k[0]]); })); });
      t.row("", L.map(function(c){ var b = btn("gold", null, "Tanlash", "#" + c); b.setAttribute("aria-label", T("Tanlash") + ": " + T(CM[c].name)); return b; }), "act");
      t.node.classList.add("ctry"); box.appendChild(t.node);
    }
    draw();
    main.appendChild(rowBtn("star", "Qaysi biri menga mos?", "4 ta savol, natija darhol chiqadi", "g", "#mos-davlat"));
  }

  /* ================= WHICH COUNTRY SUITS ME: four questions, reasons come from the sourced facts ================= */
  var CQZ = {lvl:"", pay:"", lang:"", edu:""};
  function cquizView(main){
    var H = hero({cls:"compact", narrow:true}); H.appendChild(heroTitle("Menga mos davlat"));
    H.appendChild(el("p", "lead", "To'rtta savolga javob bering. Natija qabul kafolati emas: qaysi davlatdan boshlash qulayroq ekanini ko'rsatadi."));
    var qs = el("div", "cq"), out = el("div", "cq-out"); out.setAttribute("aria-live", "polite"); main.appendChild(qs); main.appendChild(out);
    var Q = [["lvl", "Qaysi darajaga?", [["ba", "Bakalavr"], ["ma", "Magistratura"]]],
      ["pay", "Kontraktga yiliga qancha to'lay olasiz?", [["0", "To'lay olmayman"], ["3", "3 000 € gacha"], ["15", "15 000 € gacha"], ["x", "Undan ko'p"]]],
      ["lang", "Qaysi tilda o'qiysiz?", [["en", "Faqat ingliz tilida"], ["loc", "Yangi til o'rganishga tayyorman"]]],
      ["edu", "Hozirgi ma'lumotingiz?", [["s", "Maktab yoki kollej"], ["u", "Kamida 1 yil universitet"], ["b", "Bakalavr diplomi"]]]];
    Q.forEach(function(q){
      var f = el("fieldset"); f.appendChild(el("legend", null, q[1])); var r = el("div", "chips");
      q[2].forEach(function(o){ var b = el("button", "chipf" + (CQZ[q[0]] === o[0] ? " on" : ""), o[1]); b.type = "button"; b.setAttribute("aria-pressed", CQZ[q[0]] === o[0] ? "true" : "false");
        b.onclick = function(){ CQZ[q[0]] = o[0]; Array.prototype.forEach.call(r.children, function(x){ x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", x === b ? "true" : "false"); }); draw(); }; r.appendChild(b); });
      f.appendChild(r); qs.appendChild(f);
    });
    function rate(c){
      var p = 0, R = []; function add(v, k){ p += v; R.push([v > 0, k]); }
      var ma = CQZ.lvl === "ma", en = CQZ.lang === "en", low = CQZ.pay === "0" || CQZ.pay === "3";
      if(c === "italiya"){ if(CQZ.pay === "0") add(2, "grant"); add(low ? 2 : 1, "fee"); add(1, "tongue"); if(!ma && CQZ.edu === "s") add(-1, "after"); }
      if(c === "germaniya"){ add(low ? 3 : 2, "fee"); add(en ? (ma ? 1 : -3) : 2, "tongue"); if(!ma && CQZ.edu === "s") add(-1, "after"); add(low ? -1 : 0.5, "funds"); }
      if(c === "vengriya"){ if(CQZ.pay === "0") add(3, "grant"); add(CQZ.pay === "0" ? 0.5 : 1, "fee"); add(en ? 2 : 1, "tongue"); if(!ma && CQZ.edu === "s") add(1, "after"); }
      if(c === "buyuk-britaniya"){ add(low ? -4 : CQZ.pay === "15" ? -1 : 2, "fee"); add(en ? 2 : 0.5, "tongue"); if(!ma && CQZ.edu === "s") add(-1, "after"); if(ma) add(0.5, "grant"); }
      if(c === "turkiya"){ if(CQZ.pay === "0") add(1, "grant"); add(CQZ.pay === "0" ? -1 : 1.5, "fee"); add(en ? 1 : 0.5, "tongue"); if(!ma && CQZ.edu === "s") add(0.5, "after"); }
      return {c:c, p:p, R:R};
    }
    function draw(){
      out.textContent = ""; var left = Q.filter(function(q){ return !CQZ[q[0]]; }).length;
      if(left){ out.appendChild(el("p", "note", "Yana " + left + " ta savol qoldi.")); return; }
      out.appendChild(el("h2", null, "Natija"));
      if(MODE !== "public"){ var nx = el("div", "cq-next"), nt = el("div"); nt.appendChild(el("b", null, "Endi aniq universitet va dasturni toping")); nt.appendChild(el("p", null, "Yana bir necha savol: bahoingiz, ingliz tilingiz, yo'nalishingiz. Bu yerdagi javoblar qayta so'ralmaydi.")); nx.appendChild(nt); nx.appendChild(btn("gold", "next", "Universitetlarni topish", null, goOn)); out.appendChild(nx); }
      if(CQZ.lvl === "ma" && CQZ.edu !== "b") out.appendChild(callout({style:"warn", text:"Magistratura uchun bakalavr diplomi kerak bo'ladi."}));
      COPEN.map(rate).sort(function(a, b){ return b.p - a.p; }).forEach(function(x, i){
        var F = cInfo(x.c).facts || {}, a = el("section", "cq-r" + (i ? "" : " top")), h = el("h3"); h.appendChild(flag(x.c)); h.appendChild(el("span", null, CM[x.c].name)); if(!i) h.appendChild(el("span", "tag ok", "Shundan boshlang")); a.appendChild(h);
        var ul = el("ul"); x.R.forEach(function(r){ var f = F[r[1]]; if(!f) return; var li = el("li", r[0] ? "yes" : "no"); li.appendChild(ic(r[0] ? "check" : "info")); var s = el("span"); s.appendChild(el("b", null, FKEYS.filter(function(k){ return k[0] === r[1]; })[0][1])); s.appendChild(document.createTextNode(": ")); s.appendChild(el("span", null, f.v)); if(f.n) s.appendChild(el("small", null, f.n)); li.appendChild(s); ul.appendChild(li); }); a.appendChild(ul);
        a.appendChild(btn(i ? "line" : "gold", "next", "Davlat sahifasi", "#" + x.c)); out.appendChild(a);
      });
      out.appendChild(btn("line", null, "Hammasini taqqoslash", "#davlatlar"));
    }
    /* the answers given here are not asked again in the university quiz */
    function goOn(){
      var A = QZ.a; A.lvl = CQZ.lvl; A.lang = CQZ.lang === "en" ? "en" : A.lang === "de" ? "de" : "loc"; A.pay = {"0":"0", "3":"3000", "15":"15000", x:"x"}[CQZ.pay];
      if(CQZ.edu === "s" && !/^s/.test(str(A.edu))) delete A.edu; if(CQZ.edu !== "s" && /^s/.test(str(A.edu))) delete A.edu;
      var L = qzList(), i = L.map(function(q){ return !A[q.k]; }).indexOf(true); QZ.step = i < 0 ? 99 : i; QZ.skip = 1; QZ.back = 0; QT = {t:-1, c:"", n:12}; saveQZ(); go("mos-universitet");
    }
    draw();
  }

  /* ================= QO'LLANMA: one step-by-step guide (merges guide + course + noldan) ================= */
  var PLAIN = {s0:["Maqsadni aniqlang","Daraja, yo'nalish, universitet"], s1:["Universitetga ariza bering","Pre-acceptance"], s2:["Diplomingizni tan oldiring","DoV yoki CIMEA"], s3:["Vazirlik portalida ro'yxatdan o'ting","Universitaly pre-enrollment"], s4:["Talaba vizasini oling","D toifa viza"], s5:["Stipendiyaga ariza bering","DSU, yozda"], s6:["Italiyaga kelgach","Permesso, codice fiscale"], s7:["To'liq talaba bo'ling","Full enrollment"]};
  function plainTitle(s){ return (PLAIN[s.id] || [])[0] || str(s.title); }
  function plainTerm(s){ return (PLAIN[s.id] || [])[1] || str(s.sub); }
  function guideView(main){
    var G = S.guide || {}; stepsView(main, "italiya"); if(MODE === "public") return;
    var pdf = btn("line", "download", "Hammasi PDF'da", NOLDAN_PDF); pdf.setAttribute("download", "Uniroad - Italiyada o'qish noldan.pdf");
    pdf.classList.add("sb-pdf"); main.appendChild(pdf);
    var know = el("div", "faq");
    if(arr(G.timeline).length){ var tl = el("ol", "timeline"); arr(G.timeline).forEach(function(t, i){ var li = el("li"); li.appendChild(el("span", "tl-n", String(i + 1))); var b = el("div", "tl-b"); b.appendChild(el("span", "tl-when", t.when)); b.appendChild(el("h3", null, t.title)); b.appendChild(el("p", null, t.text)); li.appendChild(b); tl.appendChild(li); }); know.appendChild(fold("g:taqvim", "Qachon nima qilinadi? (oyma-oy taqvim)", tl, false)); }
    if(arr(G.levels).length){ var lv = el("div", "blocks flat"); arr(G.levels).forEach(function(l){ lv.appendChild(el("p", "prose", "")).innerHTML = ""; var p = lv.lastChild; p.appendChild(el("b", null, l.title + ". ")); p.appendChild(document.createTextNode(l.text)); }); know.appendChild(fold("g:lv", "Menga qaysi daraja mos? (11 yil, 12 yil, bakalavr)", lv, false)); }
    if(arr(G.budget).length){ var bd = el("div", "budget"); arr(G.budget).forEach(function(x){ var r = el("div", "bg-row"); var l = el("div"); l.appendChild(el("b", null, x.item)); if(x.note) l.appendChild(el("small", null, x.note)); r.appendChild(l); r.appendChild(el("span", "bg-cost", x.cost)); bd.appendChild(r); }); know.appendChild(fold("g:pul", "Qancha pul kerak?", bd, false)); }
    if(arr(G.mistakes).length){ var mk = el("ul", "mist"); arr(G.mistakes).forEach(function(x){ var li = el("li"); li.appendChild(ic("stop")); li.appendChild(el("span", null, x)); mk.appendChild(li); }); know.appendChild(fold("g:xato", "Ko'p uchraydigan xatolar", mk, false)); }
    if(arr(G.glossary).length){ var gl = el("div"), gq = "", gg = el("dl", "gloss");
      var gsb = searchBox("Atamani qidiring: ISEE, CIMEA, permesso…", "", function(v){ gq = norm(v); drawG(); });
      function drawG(){ gg.textContent = ""; var k = 0; arr(G.glossary).forEach(function(x){ if(gq && norm(x.term + " " + x.def).indexOf(gq) < 0) return; k++; var d = el("div"); d.appendChild(el("dt", null, x.term)); d.appendChild(el("dd", null, x.def)); gg.appendChild(d); }); if(!k) gg.appendChild(el("div", "empty", "Topilmadi.")); }
      drawG(); gl.appendChild(gsb.node); gl.appendChild(gg); know.appendChild(fold("g:lugat", "Lug'at: notanish so'zlar (" + arr(G.glossary).length + " ta)", gl, false)); }
    main.appendChild(sec(secHead("Boshlashdan oldin bilib oling", null, null, null, "Qisqa"), know));

    main.appendChild(sec(secHead("Batafsil"), tiles([["book", "Hammasini bitta sahifada o'qish", "10 bob, PDF bilan", "noldan"], ["doc", "Hujjat shablonlari", "CV, homiylik xati", "shablonlar"], ["text", "Motivatsion xat", "Savollarga javob bering, qoralama tayyor", "xat"], ["cap", "Foundation", "11 yillik attestat bilan", "foundation"], ["checklist", "Testlar", "IELTS, CEnT-S, TOLC, SAT", "testlar"], ["folder", "Materiallar", "Rasmiy hujjatlar va havolalar", "materiallar"]])));
    var srcs = el("div"); arr(G.sources).forEach(function(x){ var u = safeUrl(x.url); if(!u) return; var a = el("a", "src"); a.href = u; a.target = "_blank"; a.rel = "noopener"; a.appendChild(ic("link")); a.appendChild(el("span", null, x.label)); srcs.appendChild(a); });
    main.appendChild(sec(secHead("Manbalar", null, null, null, "Rasmiy"), srcs));
    footer(main);
  }

  /* ================= SCHOLARSHIPS BY REGION ================= */
  var DQ = "";
  /* scholarship dates of one country that are still ahead */
  function grantDues(c){
    var L = calEvents().filter(function(x){ return x.grant && x.c === c && x.d >= TODAY; });
    return L.length ? sec(secHead("Yaqin muddatlar", "Kalendar", "kalendar"), dueList(L.slice(0, 5))) : null;
  }
  function outLink(label, url){ var a = el("a", "res-link"); a.href = url; a.target = "_blank"; a.rel = "noopener"; a.appendChild(el("span", null, label)); a.appendChild(ic("next")); return a; }
  /* one line of a list that opens in place */
  function openRow(key, l, r, fill){
    var isOpen = key in open ? open[key] : false, box = el("section", "dsu-row"), bt = el("button", "dsu-sum"), bd = el("div", "dsu-body"); bt.type = "button"; bt.setAttribute("aria-expanded", isOpen ? "true" : "false");
    var a = el("span", "ds-l"); a.appendChild(el("b", null, l[0])); a.appendChild(el("small", null, l[1])); bt.appendChild(a);
    if(r){ var b = el("span", "ds-r"); b.appendChild(el("b", "num", r[0])); b.appendChild(el("small", null, r[1])); bt.appendChild(b); }
    bt.appendChild(ic("down", "chev")); bd.hidden = !isOpen; if(isOpen) fill(bd);
    bt.onclick = function(){ var o = bd.hidden; if(o && !bd.firstChild) fill(bd); bd.hidden = !o; bt.setAttribute("aria-expanded", o ? "true" : "false"); open[key] = o; saveOpen(); };
    box.appendChild(bt); box.appendChild(bd); return box;
  }
  function tickList(items, icon){ var ul = el("ul", "ticks small"); arr(items).forEach(function(t){ var li = el("li"); li.appendChild(ic(icon || "check")); li.appendChild(el("span", null, t)); ul.appendChild(li); }); return ul; }
  function noteList(items){ var ul = el("ul", "gnotes"); arr(items).forEach(function(t){ ul.appendChild(el("li", null, t)); }); return ul; }
  /* Italy: the regional scholarship, then every region and every university */
  function dsuView(main){
    var D = S.dsu || {}, N = D.national || {}, SI = D.statInfo || {}, GC = D.guidesCommon, GS = arr(D.guides), su = safeUrl(N.sourceUrl);
    var H = hero({cls:"compact"}); H.appendChild(heroTitle(CM.italiya.grantsT));
    H.appendChild(el("p", "lead", "Italiyada stipendiyani universitet emas, viloyatning idorasi beradi (ba'zi viloyatlarda universitetning o'zi). Universitetingiz qaysi viloyatda bo'lsa, ariza o'sha idoraga beriladi."));

    var top = el("section", "gcard gtop"), th = el("div", "g-h"); th.appendChild(el("h2", null, "Viloyat stipendiyasi (DSU)")); th.appendChild(el("span", "g-left", N.year || "2026/27")); top.appendChild(th);
    top.appendChild(heroStats([[N.fuoriSede, "fuori sede, minimal summa", SI.stip], [N.pendolare, "pendolare (qatnovchi)", SI.pend], [N.isee, "ISEE: davlat maksimumi (viloyatlarda pastroq)", SI.limit], ["0 €", "g'oliblar uchun o'qish to'lovi", SI.free]]));
    if(SI.stip) top.appendChild(el("p", "hs-hint", "Raqamni bosing: kim oladi, qanday shart bilan va nega summa farq qiladi."));
    var bx = el("div", "ic-btns"); bx.appendChild(btn("gold", "wallet", "Imkoniyatimni hisoblash", "#kalkulyator/italiya")); bx.appendChild(btn("line", "doc", "Kerakli oila hujjatlari", "#s5")); bx.appendChild(btn("line", "star", "Profil tahlili", "#profil")); top.appendChild(bx);
    if(su) top.appendChild(outLink("Rasmiy manba: " + N.source, su));
    main.appendChild(top);

    var dues = grantDues("italiya"); if(dues) main.appendChild(dues);
    var how = el("ol", "how one");
    [["Universitetni tanlang", "Universitet joylashgan viloyat stipendiya idorasini belgilaydi."], ["Yozda ariza bering", "Odatda iyun – sentyabr, siz hali O'zbekistondaligingizda. Muddat viloyatga qarab har xil."], ["Oila hujjatlari", "Oila tarkibi, daromad va mulk ma'lumotnomalari: apostil va italyancha tarjima bilan. Italiyada CAF ulardan ISEE parificato tuzadi."]].forEach(function(x){ var li = el("li"); li.appendChild(el("b", null, x[0])); li.appendChild(el("span", null, x[1])); how.appendChild(li); });
    var hs = sec(secHead("Qanday ishlaydi"), how); main.appendChild(hs);
    if(GC){ var cc = el("div", "blocks flat"); cc.appendChild(tickList(GC.items)); if(arr(GC.rules).length) cc.appendChild(noteList(GC.rules));
      var dw = el("div", "faq"); dw.appendChild(fold("dsu:common", (GC.title || "Hamma viloyatlarda so'raladigan hujjatlar") + " (" + arr(GC.items).length + ")", cc, false)); hs.appendChild(dw); }

    /* one searchable list of all regions: tap a line to see documents and rules */
    function guideFor(a){ return GS.filter(function(g){ return g.id === a.id || g.agency === a.name; })[0] || null; }
    function cityNames(a){ return arr(a.cities).map(function(id){ return cityById(id); }).filter(Boolean); }
    function regionRow(a){
      var cities = cityNames(a), nk = a.name.toLowerCase().replace(/[^a-z]/g, ""), more = cities.filter(function(x){ return nk.indexOf(x.id) < 0; });
      return openRow("dsur:" + a.id, [a.region, a.name + (more.length ? ": " + more.map(function(x){ return x.name; }).join(", ") : "")], [a.amount ? str(a.amount).replace(/ \(.*\)$/, "") : "min. " + str(N.fuoriSede), str(a.deadline).replace(/\.\s.*$/, "")], function(bd){
        var g = guideFor(a), u = safeUrl(a.url);
        bd.appendChild(factTable([["Muddat", a.deadline], ["Summa", a.amount || "kamida " + str(N.fuoriSede) + " (fuori sede, davlat minimumi)"], ["Chegara", a.isee ? "ISEE " + eur(a.isee) + " · ISPE " + eur(a.ispe) : "ISEE " + str(N.isee) + " gacha (davlat maksimumi; bandoda tekshiring)"]].concat(g ? [["Universitetlar", g.unis]] : [])));
        if(a.note) bd.appendChild(el("p", "ic-note", a.note));
        if(g){
          if(arr(g.docs).length){ bd.appendChild(el("b", "greg-h", "Hujjatlar")); bd.appendChild(tickList(g.docs, "doc")); }
          if(arr(g.rules).length){ bd.appendChild(el("b", "greg-h", "Muhim shartlar")); bd.appendChild(noteList(g.rules)); }
          var sr = arr(g.sources).filter(function(x){ return safeUrl(x.url); }); if(sr.length){ var sx = el("div", "greg-src"); sr.forEach(function(x){ var a2 = el("a", "src"); a2.href = safeUrl(x.url); a2.target = "_blank"; a2.rel = "noopener"; a2.appendChild(ic("link")); a2.appendChild(el("span", null, x.label)); sx.appendChild(a2); }); bd.appendChild(sx); }
        }
        if(cities.length){ var cl = el("div", "dc-cities"); cities.forEach(function(ct){ var lk = el("a", "tag", ct.name); lk.href = "#shahar-" + ct.id; cl.appendChild(lk); }); bd.appendChild(cl); }
        if(u) bd.appendChild(btn("line", "link", "Rasmiy sayt: " + host(u), u));
      });
    }
    var wrap = el("div", "dsu-list"), sb = searchBox("Shahar yoki viloyat: Rim, Milan, Toscana…", DQ, function(v){ DQ = v; draw(); }), cnt = el("p", "count-line"), rows = el("div", "dsu-rows"); cnt.setAttribute("aria-live", "polite");
    wrap.appendChild(sb.node); wrap.appendChild(cnt); wrap.appendChild(rows);
    function draw(){
      var q = norm(DQ), list = D.agencies.filter(function(a){ return !q || norm(a.name + " " + a.region + " " + cityNames(a).map(function(x){ return x.name; }).join(" ")).indexOf(q) >= 0; }); rows.textContent = "";
      list.sort(function(a, b){ return a.region.localeCompare(b.region) || a.name.localeCompare(b.name); });
      cnt.textContent = list.length + " ta idora" + (q ? " topildi" : "");
      if(!list.length){ rows.appendChild(el("div", "empty", "Topilmadi. Shahar yoki viloyat nomini boshqacha yozib ko'ring.")); return; }
      list.forEach(function(a){ rows.appendChild(regionRow(a)); });
    }
    draw();
    main.appendChild(sec(secHead("Viloyatlar va idoralar", null, null, "dsu-docs", null, "Sanalar " + (N.year || "2026/27") + " bandolaridan; keyingi yil sanalari odatda bahor–yozda e'lon qilinadi. Qatorni bosing: hujjatlar va shartlar ochiladi."), wrap));

    var US = arr(D.uniScholarships);
    if(US.length){ var ug = el("div", "dsu-rows"); US.forEach(function(x, i){ var u = uniById(x.uni), ct = u && cityById(u.city);
        ug.appendChild(openRow("dsuu:" + i, [x.title, u ? (u.short || u.name) + (ct ? ", " + ct.name : "") : ""], null, function(bd){
          bd.appendChild(el("p", "ic-note", x.text)); var bs = el("div", "ic-btns"), lu = safeUrl(x.url); if(lu) bs.appendChild(btn("line", "link", "Rasmiy sahifa", lu)); if(u) bs.appendChild(btn("line", "uni", u.short || u.name, "#uni-" + u.id)); bd.appendChild(bs); })); });
      main.appendChild(sec(secHead("Universitetlarning o'z stipendiyalari (" + US.length + ")", null, null, null, null, "Viloyat stipendiyasidan (DSU) tashqari, ba'zi universitetlar xalqaro talabalarga o'z stipendiyasini beradi."), ug)); main.appendChild(grantLink("italiya")); }
    main.appendChild(callout({style:"info", text:"Summalar davlat minimumi (" + (N.source || "MUR") + "). Viloyat bundan ko'p berishi mumkin. Eng katta summa oilasidan uzoqda yashaydigan (fuori sede) va oila daromadi eng past talabaga beriladi."}));
    footer(main);
  }

  /* ================= MATCH QUIZ: "Menga mos universitet" ================= */
  /* fields of study by the name of a programme: sure words, or a weaker word without any of the words after it; never: names that only look alike */
  function byWord(yes, weak, not, never){ return {test:function(n){ return !(never && never.test(n)) && (yes.test(n) || !!weak && weak.test(n) && !not.test(n)); }}; }
  var FIELDS = {
    it:   {t:"Muhandislik va IT", i:"laptop", re:byWord(/engineer|comput|informatic|information (and communication )?(tech|system|science|secur)|\bdata\b|artificial intell|machine learning|software|electronic(?! music)|telecom|cyber(?!psych)|robot|mechatron|automat|\bict\b|\bai\b|aerospace|aeronautic|\benergy|mechanic|electric|semiconductor|photonic|internet of things|digital technolog|games? (tech|dev|creation)|quantum|geoinformat|railway|manufactur/)},
    econ: {t:"Iqtisod va biznes", i:"coin", re:byWord(/\beconom|socioeconom|agroeconom|business|financ|fintech|marketing|advertis|account|\bbank|entrepreneur|\btrade|commerce|touris|hospitality|\bmba\b|logistic|supply chain|human resource|actuar|investment|insurance/, /\bmanag|leadership/, /engineer|environment|landscape|water|waste|built|construct|health|heritage|disaster|emergency|sport|natural|wildlife|information|\bcare\b|forest|agri|conservation|resource/)},
    med:  {t:"Tibbiyot va biologiya", i:"heart", re:byWord(/\bmedic|biomedic|nanomedic|paramedic|pharma|biotech|biolog|\bhealth|nursing|\bnurse\b|\bdent|dontic|dontolog|neuro|\bgenetic|genom|\bgene\b|nutrition|dietet|veterin|\bsport|midwif|clinic|therap|radiograph|immunolog|oncolog|embryolog|neonat|palliative|optometr|orthop|surgery|physiolog|patholog|toxicolog|cardiovas|anatom|psychiatr|biochem|bioscience|life science|prosthet|podiatr|chiropract|rehabilitat|physician/, /molecular/, /electronic|material/)},
    soc:  {t:"Xalqaro munosabatlar, huquq, ijtimoiy", i:"globe", re:byWord(/international relation|politic|\blaws?\b|\bllb\b|\bllm\b|legal|sociolog|social (work|polic|scien|anthrop|research|studies|change|justice|problem)|diplomacy|diplomatic|\bcommunications?\b(?! (engineer|tech|network|system|design|and info))|psycholog|psychother|counsel|philosoph|\bpublic (admin|polic|affairs|relations|govern|manage)|governance|peace|human rights|\bmedia\b(?! (eng|inform|tech|design))|journalis|crimino|\bcrime|international (development|studies|affairs|cooperation|polic)|development studies|global development|european (studies|union|affairs|politic|integration)|global (studies|affairs|politic|govern|justice|challenge|societ)|gender|queer|migration|demograph|anthropolog|arbitration|dispute|policing/, /security/, /cyber|food|information|computer|network|energy|water|data|systems/, /communications? engineer/)},
    hum:  {t:"Til, ta'lim va san'at", i:"book", re:byWord(/histor|\bcultur|languag|linguist|literatur|\benglish\b|\bfrench\b|\bspanish\b|\bgerman\b|\bitalian\b|\bchinese\b|hungarian|\barts?\b|music|theatre|theater|drama|\bfilm|photograph|illustrat|animation|creative|educat|teach|pedagog|childhood|tesol|translat|archaeo|classic|religio|theolog|heritage|museum|humanit|medieval|curat|\bdance|\bacting\b|performing|oriental|(american|british|irish|china|indian|asian|african|turkish|century) studies|middle east|aesthetic|library/)},
    arch: {t:"Arxitektura va dizayn", i:"building", re:byWord(/architectur|landscape|interior|fashion|restoration|built environment|real estate|surveying|urbanis/, /\bdesign|\burban|\bplanning/, /engineer|electronic|chip|\bdata|health|financ|psycholog|softw|language|education/, /naval arch|computer arch|marine restor/)},
    sci:  {t:"Tabiiy fanlar va matematika", i:"bulb", re:byWord(/\bphysics|astrophys|biophys|geophys|mathemat|chemi|geolog|geoscien|geograph|\bearth|environment|agri|\bfood|marine|astro|statistic|ecolog|climate|forest|\bmaterials?\b|nanotech|nanosc|\bcrop|\bplant\b|horticult|meteorolog|oceanograph|hydrograph|natural (science|resource)|animal|\bsoil|water sci|dairy|conservation (sci|bio)/, null, null, /material culture/)}
  };
  var NORTH = ["Piemonte","Valle d'Aosta","Lombardia","Trentino-Alto Adige","Veneto","Friuli-Venezia Giulia","Liguria","Emilia-Romagna"], CENTER = ["Toscana","Umbria","Marche","Lazio"];
  var BIG = ["roma","milano","torino","napoli","bologna","firenze","genova","palermo","bari","venezia","padova","catania"];
  var QS = [
    {k:"lvl", q:"Qaysi darajaga topshirmoqchisiz?", o:[["ba","Bakalavr","Maktab, litsey yoki kollejdan keyin"],["ma","Magistratura","Bakalavr diplomingiz bor yoki oxirgi kursdasiz"]]},
    {k:"dip", q:"Attestat yoki diplomingiz qaysi davlatdan?", o:[["UZ","O'zbekiston",""],["KZ","Qozog'iston",""],["TJ","Tojikiston",""],["TR","Turkiya",""],["XX","Boshqa davlat",""]]},
    {k:"edu", q:"Hozirgi ma'lumotingiz?", on:function(a){ return a.lvl !== "ma"; }, o:[["s11","11 yillik maktab attestati","Bitirgansiz yoki shu yil bitirasiz"],["s12","Akademik litsey, kollej yoki 12 yillik maktab","Jami 12 yil o'qigansiz"],["u1","Universitetda 1 yil tugatganman",""],["u2","Universitetda 2 yil yoki ko'proq",""]]},
    {k:"gr", q:"O'rtacha bahoingiz qancha?", o:[["90","90% va yuqori","5 ballikda taxminan 4.5 dan"],["80","80–89%","5 ballikda taxminan 4.0–4.4"],["70","70–79%","5 ballikda taxminan 3.5–3.9"],["60","60–69%","5 ballikda taxminan 3.0–3.4"],["0","Bilmayman",""]]},
    {k:"field", q:"Qaysi yo'nalish sizni qiziqtiradi?", o:Object.keys(FIELDS).map(function(k){ return [k, FIELDS[k].t, ""]; }).concat([["any","Hali bilmayman","Hamma yo'nalishlarni ko'rsat"]])},
    {k:"eng", q:"Ingliz tilingiz qanday?", o:[["0","Hali sertifikat yo'q","Tayyorlanyapman"],["5.5","IELTS 5.5",""],["6","IELTS 6.0",""],["6.5","IELTS 6.5",""],["7","IELTS 7.0 va yuqori",""]]},
    {k:"lang", q:"Qaysi tilda o'qiysiz?", o:[["en","Faqat ingliz tilida",""],["loc","Nemis tilini o'rganishga tayyorman","Germaniyada tanlov ancha ko'payadi"],["de","Nemis tilim C1","DSH-2, TestDaF yoki Goethe C1"]]},
    {k:"test", q:"Kirish imtihoni topshirasizmi?", on:function(a){ return a.lvl !== "ma"; }, o:[["no","Imtihonsiz bo'lsin","Faqat hujjatlar asosida qabul"],["will","Ha, topshiraman","SAT, TR-YÖS, CEnT-S, TOLC"],["sat","SAT natijam bor: 1200+",""],["yos","TR-YÖS natijam bor: 400+",""]]},
    {k:"pay", q:"Kontraktga yiliga qancha to'lay olasiz?", o:[["0","To'lay olmayman","Stipendiya kerak"],["1000","1 000 € gacha",""],["3000","3 000 € gacha",""],["6000","6 000 € gacha",""],["15000","15 000 € gacha",""],["x","Undan ko'p",""]]}
  ];
  var QZ = {step:0, a:{}};
  try{ var qs0 = JSON.parse(LS.getItem("uniroad-quiz") || "null"); if(qs0 && qs0.a){ QZ = qs0; if(QZ.a.level || QZ.a.area){ QZ = {step:0, a:{lvl:QZ.a.level === "Magistratura" ? "ma" : "ba", field:QZ.a.field || ""}}; } } }catch(e){}
  function qzList(){ return QS.filter(function(q){ return !q.on || q.on(QZ.a); }); }
  function saveQZ(){ try{ LS.setItem("uniroad-quiz", JSON.stringify(QZ)); }catch(e){} }
  function quizMatch(a0){
    var a = a0 || QZ.a, out = [];
    S.unis.forEach(function(u){
      if(a.money === "dsu" && u.type !== "Davlat") return;
      var c = cityById(u.city), reg = c ? c.region : "";
      if(a.area === "north" && NORTH.indexOf(reg) < 0) return;
      if(a.area === "center" && CENTER.indexOf(reg) < 0) return;
      if(a.area === "south" && (NORTH.indexOf(reg) >= 0 || CENTER.indexOf(reg) >= 0)) return;
      if(a.area === "big" && BIG.indexOf(u.city) < 0) return;
      var F = FIELDS[a.field];
      var ps = arr(u.programmes).filter(function(p){
        if(p.online) return false;
        if(a.level && p.level !== a.level) return false;
        if(F && !F.re.test(String(p.name).toLowerCase())) return false;
        if(a.test === "no" && p.access && p.access !== "Erkin qabul") return false;
        return true;
      });
      if(!ps.length) return;
      var nx = uniNext(u), score = Math.min(ps.length, 12) * 3 + (u.detailed ? 4 : 0) + (u.admUpdated ? 3 : 0) + (nx ? 2 : 0) + (ps.filter(function(p){ return p.lang === "Ingliz"; }).length ? 2 : 0);
      out.push({u:u, ps:ps, score:score, city:c, nx:nx});
    });
    return out.sort(function(x, y){ return y.score - x.score; });
  }
  /* ---------- match for all 5 countries ----------
     Every reason is one line with a state: ok = met, need = can still be done, no = blocks, ask = a deciding fact the official page does not say, info = only good to know.
     Every course gets its own answer and the university stands where its best course stands: any "no" = does not fit, then "need" = with a condition, then "ask" = has to be checked.
     No percentages: nobody can know the chance.
     u._m holds the requirement in numbers (see the same facts in words on the university page): i IELTS, g diploma grade %, a school grade %,
     u years at a home university, l lyceum or college diploma, h only Magistr / Specialist named, y / s TR-YÖS and SAT, k Kazakh UBT, x own entrance exam. */
  function ielts(L){ return (L[0] === 5.5 ? "B2 (IELTS 5.5" : "IELTS " + L[0].toFixed(1)) + (L[1] ? "–" + L[1].toFixed(1) : "") + (L[0] === 5.5 ? ")" : ""); }
  function gradeWhy(min, gr){ return gr >= min ? ["ok", "Baho yetadi: kamida " + min + "%"] : !gr ? ["ask", "Bahongiz yetishini tekshiring: kamida " + min + "% kerak"] : gr + 9 >= min ? ["need", "Baho chegarada: kamida " + min + "% kerak"] : ["no", "Baho yetmaydi: kamida " + min + "% kerak"]; }
  /* English a single course asks for: "IELTS 6.5", "6.5*", "B2", "C1"; null when its page does not say */
  function courseEng(p){
    var e = str((p.q || {}).en || (p.t || {}).ie), m = /\d(?:\.\d)?/.exec(e.replace(/[BC]\d/g, "")); return m ? [+m[0]] : /C2/.test(e) ? [8, 9] : /C1/.test(e) ? [7, 8] : /B2/.test(e) ? [5.5, 6.5] : /B1/.test(e) ? [5] : null;
  }
  function tierOf(R){ function has(k){ return R.some(function(x){ return x[0] === k; }); } return has("no") ? 3 : has("need") ? 1 : has("ask") ? 2 : 0; }
  function maFee(u){ var n = u.pg && /(\d[\d\s]*)/.exec(str(u.pg.sum)); return u.pg ? (n ? inEur(numv(n[1]), u.pg.cur || uCur(u)) : null) : feeEur(u); }
  /* does this certificate open the first year here? c: the university's country, d: where it was issued, edu: s11 school of 11 years, s12 lyceum, college or 12 years, u1 / u2 years at a home university */
  function eduWhy(u, d, edu, gr){
    var c = u.c || "italiya", M = u._m || {}, sch = edu === "s11" || edu === "s12", yrs = edu === "u1" ? 1 : edu === "u2" ? 2 : 0, YES = ["ok", "Ma'lumotingiz to'g'ri keladi", ""], ASK = ["ask", "Davlatingiz hujjatlari bo'yicha shartni qabul bo'limidan so'rang", ""];
    if(c === "italiya"){
      if(d === "TR" && sch) return u.id === "unive" ? ["ask", "Universitet YKS so'ramaydi, lekin konsullik viza uchun so'rashi mumkin", ""] : ["need", "Diplom bilan birga YKS natijasi (TYT va AYT) kerak", ""];
      return edu === "s11" ? ["need", "12 yillik ta'lim kerak: avval Foundation yoki 1 yil universitet", ""] : YES;
    }
    if(c === "germaniya"){
      if(d === "TR" && sch) return ["need", "YKS natijasi va 4 yillik bakalavrga joylashganingiz so'raladi", ""];
      if(d === "TR" || d === "XX") return ASK;
      if(d === "TJ" && sch) return ["no", "Tojikiston attestatining o'zi bilan kirib bo'lmaydi: avval 1–2 yil universitet kerak", ""];
      if(sch || (d === "TJ" && yrs < 2)) return ["need", "Avval Studienkolleg: 1 yillik tayyorlov kursi", ""];
      return ["ok", "Ma'lumotingiz to'g'ri keladi: yaqin yo'nalishga topshirasiz", ""];
    }
    if(c === "buyuk-britaniya"){
      var uy = (M.u || {})[d], lg = (M.l || {})[d], fn = str((u.fnd || {}).sum);
      if(uy && yrs >= uy) return ["ok", "Universitetda o'qigan yilingiz 1-kursga topshirishga yetadi", ""];
      if(edu === "s12" && d === "UZ" && lg != null && (!lg || gr >= lg)) return ["ok", "Akademik litsey diplomi bilan 1-kursga topshirish mumkin", ""];
      if(yrs) return ["need", "Universitetda o'qiganingiz foundation o'rnini bosadimi: qabul bo'limidan so'rang", ""];
      return ["need", /oundation/.test(str(u.req)) || d !== "UZ" ? "Avval foundation yili kerak" : "Attestat bilan odatda avval foundation kerak: universitetdan so'rang", /^£/.test(fn) ? fn : ""];
    }
    return YES;
  }
  function matchUni(u, a){
    var c = u.c || "italiya", IT = c === "italiya", ma = a.lvl === "ma", M = u._m || {}, U = [], d = a.dip, gr = +a.gr || 0, eng = +a.eng || 0, pay = a.pay === "x" ? Infinity : +a.pay, F = FIELDS[a.field], ps = [], de = c === "germaniya", viaDe = false;
    function add(st, t, x){ U.push([st, t, x || ""]); }
    /* 1. the courses of this field */
    if(IT){
      ps = arr(u.programmes).filter(function(p){ return !p.online && (ma ? p.level === "Magistratura" : p.level !== "Magistratura") && (!F || F.re.test(str(p.name).toLowerCase())); });
      if(!ps.length) return null;
    } else {
      var E = (ma ? u.enm : u.enb) || {}, L = enProgs(u).filter(function(p){ return (p.level === "Magistratura") === ma; }), full = E.n != null && arr(E.list).length >= E.n; ps = L.filter(function(p){ return !F || F.re.test(p.name.toLowerCase()); });
      viaDe = de && a.lang !== "en" && !ps.length;
      if(!ps.length && !viaDe){
        if(de && !ma && !L.length) add("no", "Ingliz tilidagi bakalavr dasturini topmadik");
        else if(full) return null;
        else add("ask", "Yo'nalish borligini universitet saytidan tekshiring");
      }
      if(viaDe && F) add("ask", "Yo'nalish borligini universitet saytidan tekshiring");
    }
    /* 2. what the university asks from everybody: education, grade, entrance exam */
    if(!ma && c !== "turkiya") U.push(eduWhy(u, d, a.edu, gr));
    if(ma){ var g = (M.g || {})[d]; if(g) U.push(gradeWhy(g, gr)); else if(c === "buyuk-britaniya") add("need", "Diplomingizdan qanday baho kerakligi yozilmagan: oldin qabul bo'limidan so'rang"); if(M.h && d === "UZ") add("need", "4 yillik bakalavr diplomi sahifada tilga olinmagan: oldin yozib so'rang"); add("info", "Bakalavr yo'nalishingiz mos bo'lishi kerak: universitet fanlaringizni solishtiradi"); }
    if(!ma && c === "turkiya"){
      var ex = str((u.exam || {}).v) + (d === "KZ" && M.k ? " / UBT " + M.k : ""), at = (M.a || {})[d], y = M.y || [];
      if(d === "TR") add("no", "Turkiya attestati bilan YKS orqali kiriladi, chet elliklar kvotasi orqali emas");
      else if(at && a.field !== "med" && (gr >= at || !gr)) add(gr ? "ok" : "ask", "Attestat bilan ham qabul qiladi: kamida " + at + "%");
      else if((a.test === "sat" && M.s && M.s <= 1200) || (a.test === "yos" && y.length && y[y.length - 1] <= 400)) add("ok", "Imtihon natijangiz yetadi:", ex);
      else if((a.test === "yos" && (!y.length || y[0] <= 400)) || (a.test === "sat" && u.rid === "sakarya")) add("ask", "Imtihon balli dasturga qarab:", ex);
      else add(a.test === "no" ? "no" : "need", a.test === "no" ? "Kirish imtihonisiz qabul yo'q:" : "Kirish imtihoni kerak:", ex);
    }
    if(!ma && c === "vengriya" && M.x === 2){ if(a.field === "med" || a.field === "any") add(a.field === "med" ? "ask" : "info", "Tibbiyot, stomatologiya va farmatsiyaga kirish imtihoni bor"); }
    else if(!ma && c === "vengriya" && M.x) add(a.test === "no" ? "no" : "need", a.test === "no" ? "Kirish imtihonisiz qabul yo'q:" : "Universitetning o'z kirish imtihoni bor");
    if(viaDe) add(a.lang === "de" ? "ok" : "need", a.lang === "de" ? "Nemis tili yetadi:" : "Nemis tili kerak:", /^(th-deg|hochschule-rhein-waal)$/.test(u.rid) ? "B2" : str(u.req));
    /* 3. what one course asks for */
    var fee0 = ma ? maFee(u) : feeEur(u), fr0 = feeRange(u), sum0 = ma && u.pg ? str(u.pg.sum) : str(u.feeShort), n0 = (sum0.match(/\d[\d\s]*/g) || []).map(numv).filter(Boolean), open0 = /dan\b|ISEE/.test(UZT[sum0] || sum0); /* the words are read in the source text: a translation says "from" its own way */
    var hi0 = fee0 == null ? null : open0 ? Infinity : IT && fr0 ? Math.max(fr0[1], fr0[0]) : n0.length > 1 && n0[0] ? fee0 * n0[1] / n0[0] : fee0, paid = ps.some(function(p){ return tEur(p.t) > 0; });
    function exam(p, W){
      var t = str(p.test); if(!IT) return;
      if(ma){ if(t) W.push(["info", "Test yoki suhbat:", t]); return; }
      if(/e'lon qilinmagan/.test(t) || (!t && !p.access)) W.push(["ask", "Kirish imtihoni bor-yo'qligini dastur sahifasidan tekshiring", ""]);
      else if(!t && p.access === "Erkin qabul") W.push(["ok", "Kirish imtihonisiz, hujjatlar asosida", ""]);
      else if(a.test === "sat" && /SAT/.test(t)) W.push(/SAT \((9|1[01])\d\d\+?\)|SAT \(1200/.test(t) ? ["ok", "Imtihon natijangiz yetadi:", t] : ["ask", "Imtihon balli dasturga qarab:", t]);
      else W.push([a.test === "no" ? "no" : "need", a.test === "no" ? "Kirish imtihonisiz qabul yo'q:" : "Kirish imtihoni kerak:", t || "CEnT-S, TOLC, SAT, IMAT"]);
    }
    function lang(p, W){
      if(viaDe) return; if(c === "turkiya"){ W.push([ma ? "ask" : "info", ma ? "Ingliz tili talabi dastur sahifasida" : "Inglizcha dasturda ingliz tili balingiz yetmasa, avval 1 yil tayyorlov kursi o'qiysiz", ""]); return; }
      var I = courseEng(p) || (de ? [6, 7] : (M.i || {})[ma ? "m" : "b"]);
      if(!I) W.push([eng ? "ask" : "need", "Ingliz tili talabi dastur sahifasida", ""]);
      else if(eng >= I[I.length - 1]) W.push(["ok", "Ingliz tili yetadi: " + ielts(I), ""]);
      else if(eng >= I[0]) W.push(["ask", "Ingliz tili dasturga qarab: " + ielts(I), ""]);
      else W.push(["need", "Ingliz tili sertifikati kerak: " + ielts(I), ""]);
    }
    function grade(p, W){
      if(+p.gpa) W.push(gradeWhy(+p.gpa, gr)); if(!ma) return; var m = str((p.q || {}).mk), q = de ? str((p.t || {}).req) : "";
      if(m && m.charAt(0) !== "*") W.push(["ask", "Diplomda kamida shu bahoga teng natija kerak:", m]); if(q) W.push(["ask", "Diplom bahosi, nemis shkalasida:", q]);
    }
    function money(p, W){
      var e = tEur(p.t), lo = e, hi = e, b = IT && (u.by || {})[d], own = b ? str(Array.isArray(b) ? b[ma ? 1 : 0] : b) : "", nb = (own.match(/\d[\d\s]*/g) || []).map(numv);
      if(e == null){ lo = fee0; hi = hi0; if(nb.length){ lo = nb[0]; hi = nb[nb.length - 1]; } }
      if(lo == null || (e == null && !IT && !lo && paid)) W.push(["ask", "Kontrakt narxini dastur sahifasidan tekshiring", ""]);
      else if(!IT && !hi) W.push(["ok", "Kontrakt yo'q, faqat semestr to'lovi", ""]);
      else if(pay >= hi) W.push(["ok", "Kontrakt byudjetingizga to'g'ri keladi", ""]);
      else if(pay >= lo) W.push(IT ? ["need", "Kontrakt oila daromadi yoki dasturga qarab, sizniki hali aniq emas:", own || sum0] : ["ask", "Kontrakt narxini dastur sahifasidan tekshiring", ""]);
      else if(!pay){
        var gn = {italiya:"DSU", vengriya:d === "XX" ? "" : "Stipendium Hungaricum", "buyuk-britaniya":ma && d !== "XX" ? "Chevening" : "", turkiya:d === "TR" || d === "XX" ? "" : "Türkiye Bursları"}[c];
        W.push(gn ? ["need", "Kontraktsiz o'qish uchun stipendiya yutish kerak:", gn] : ["no", "Kontraktni yopadigan stipendiya yo'lini topmadik", ""]);
      }
      else W.push(lo <= pay * 1.25 ? ["need", "Kontrakt byudjetingizdan biroz baland", ""] : ["no", "Kontrakt byudjetingizdan baland", ""]);
    }
    /* 4. every course with its own answer; those that stand as well as the best one are shown, the others are named with their reason */
    var ORD = {no:0, need:1, ask:2, info:3, ok:4}, C = (ps.length ? ps : [{}]).map(function(p, i){
      var W = [], e = tEur(p.t), s = soonest(p.t); exam(p, W); grade(p, W); lang(p, W); money(p, W); W.sort(function(x, y){ return ORD[x[0]] - ORD[y[0]]; });
      return {p:p, W:W, t:tierOf(U.concat(W)), o:[e == null ? 1 : e <= pay ? 0 : 2, s ? +s.d : 9e15, i]};
    }).sort(function(x, y){ return x.t - y.t || x.o[0] - y.o[0] || x.o[1] - y.o[1] || x.o[2] - y.o[2]; });
    var t = C[0].t, keep = C.filter(function(x){ return x.t === t; }), rest = C.filter(function(x){ return x.t !== t; });
    function key(x){ return x.join("|"); }
    var both = keep[0].W.filter(function(x){ return keep.every(function(k){ return k.W.some(function(z){ return key(z) === key(x); }); }); }), bk = both.map(key), R = U.concat(both), n = {no:0, need:0, ask:0, info:0, ok:0};
    keep.forEach(function(k){ k.own = k.W.filter(function(x){ return bk.indexOf(key(x)) < 0; }); }); R.concat(keep[0].own).forEach(function(x){ n[x[0]]++; });
    R = R.map(function(x, i){ return [x, i]; }).sort(function(p, q){ return ORD[p[0][0]] - ORD[q[0][0]] || p[1] - q[1]; }).map(function(x){ return x[0]; });
    if(ps.length) R.push(["ok", t ? "Shu yo'nalishdagi dasturlar:" : "Mos dasturlar:", String(keep.length)]);
    return {u:u, c:c, t:t, n:n, k:ps.length ? keep.length : 0, ps:ps.length ? keep : [], rest:rest, K:ps.length ? keep.map(function(k){ return k.p; }).filter(function(p){ return tEur(p.t) != null; }) : [], fee:fee0, R:R};
  }
  function matchAll(a){
    var L = [], out = 0; COPEN.forEach(function(c){ cUnis(c).forEach(function(u){ var m = matchUni(u, a); if(m) L.push(m); else out++; }); });
    L.sort(function(x, y){ return x.t - y.t || x.n.no - y.n.no || x.n.need - y.n.need || x.n.ask - y.n.ask || Math.min(y.k, 6) - Math.min(x.k, 6) || (x.fee == null ? 1e9 : x.fee) - (y.fee == null ? 1e9 : y.fee); });
    return {L:L, out:out};
  }
  var TIERS = [["Mos", "Siz aytgan ma'lumotlar tekshirgan shartlarimizga to'g'ri keladi."], ["Shart bilan", "Kirish mumkin, lekin avval bitta yoki bir nechta shartni bajarish kerak: ular kartada yozilgan."], ["Tekshirish kerak", "Hal qiluvchi bitta shart rasmiy sahifada yozilmagan yoki dasturga bog'liq: avval shuni aniqlang."], ["Mos kelmaydi", "Hozirgi ma'lumotlaringiz bilan to'siq bor: sababi kartada yozilgan."]], QT = {t:-1, c:"", n:12};
  /* the yearly price of a programme in euros, if its page says it */
  function tEur(t){ return !t || t.fee == null ? null : t.eur ? t.fee : inEur(t.fee, t.cur || "GBP"); }
  /* lowest and highest price of these programmes; in euros when their pages use different currencies */
  function feeSpan(K){
    var T0 = K.map(function(p){ return p.t; }), c0 = T0[0] && (T0[0].eur ? "EUR" : T0[0].cur || "GBP"); if(!T0.length || T0.some(function(t){ return (t.eur ? "EUR" : t.cur || "GBP") !== c0; })){ if(!T0.length) return null; var V = T0.map(function(t){ return Math.round(tEur(t) / 10) * 10; }), x = el("span", "gbp", "≈ " + amt(Math.min.apply(null, V)) + "–" + amt(Math.max.apply(null, V)) + " €"); x.dataset.notr = "1"; return x; }
    T0 = T0.slice().sort(function(x, y){ return x.fee - y.fee; }); var a = T0[0], b = T0[T0.length - 1], w = feeTag(b); if(a.fee !== b.fee) w.insertBefore(document.createTextNode(amt(a.fee) + "–"), w.firstChild); if(c0 === "GBP" && a.fee !== b.fee) w.firstChild.textContent = "£" + amt(a.fee) + "–"; var e = w.querySelector("i"); if(e && a.fee !== b.fee) e.textContent = "≈ " + [a, b].map(function(t){ return amt(Math.round(tEur(t) / 10) * 10); }).join("–") + " €"; return w;
  }
  function matchCard(m, a){
    var u = m.u, k = el("article", "gcard mq"), w = el("p", "gs-w"), h = el("div", "g-h"), t = el("h3"), l = el("a", null, uName(u)), ul = el("ul", "mq-r"), f = a.lvl === "ma" && u.pg ? str(u.pg.sum) : uFee(u);
    w.appendChild(flag(m.c)); w.appendChild(el("span", null, CM[m.c].name)); w.appendChild(document.createTextNode(", ")); w.appendChild(el("span", null, uPlace(u)));
    l.href = uHref(u); t.appendChild(l); h.appendChild(t); h.appendChild(heartBtn(u)); k.appendChild(w); k.appendChild(h);
    function ln(t, v){ var fp = el("p", "mq-f"); fp.appendChild(el("span", null, t)); fp.appendChild(document.createTextNode(": ")); fp.appendChild(typeof v === "string" ? el("b", null, v) : v); k.appendChild(fp); }
    var sp = m.K.length ? feeSpan(m.K) : null, vf = (cInfo(m.c).facts || {}).funds || {}; if(sp) ln("Mos dasturlar kontrakti, yiliga", sp); else if(f) ln("Kontrakt", f); if(/\d/.test(vf.v)) ln("Viza uchun ko'rsatiladigan pul", vf.v);
    function why(x, to){ var li = el("li", x[0]), s = el("span"); li.appendChild(ic({ok:"check", need:"clock", no:"x", ask:"help", info:"info"}[x[0]])); s.appendChild(el("span", null, x[1])); if(x[2]){ s.appendChild(document.createTextNode(" ")); s.appendChild(el("b", null, x[2])); } li.appendChild(s); to.appendChild(li); }
    m.R.forEach(function(x){ why(x, ul); }); k.appendChild(ul);
    function name(p){ var x = el("a", null, p.name); x.dataset.notr = "1"; progLink(x, u, p); return x; }
    if(m.ps.length){
      var pl = el("ul", "mq-p"); m.ps.filter(function(z, i, A){ return A.map(function(x){ return x.p.name; }).indexOf(z.p.name) === i; }).slice(0, 3).forEach(function(z){ var li = el("li"), s = el("small"), t = z.p.t || {}, o = z.own.filter(function(x){ return x[0] !== "ok"; }); li.appendChild(name(z.p)); if(t.fee != null) s.appendChild(feeTag(t, true)); dueTag(s, t); if(s.firstChild) li.appendChild(s); if(o.length){ var ol = el("ul", "mq-r"); o.forEach(function(x){ why(x, ol); }); li.appendChild(ol); } pl.appendChild(li); }); k.appendChild(pl); }
    if(m.rest.length){ /* the other courses of the field and what stands in their way */
      var dt = el("details", "mq-o"), rl = el("ul", "mq-p"), bad = m.rest.every(function(x){ return x.t === 3; }); dt.appendChild(el("summary", null, (bad ? "Mos kelmaydigan dasturlar: " : "Boshqa dasturlar: ") + m.rest.length));
      m.rest.slice(0, 8).forEach(function(z){ var li = el("li"), ol = el("ul", "mq-r"); li.appendChild(name(z.p)); z.W.filter(function(x){ return /no|need|ask/.test(x[0]); }).slice(0, 3).forEach(function(x){ why(x, ol); }); if(ol.firstChild) li.appendChild(ol); rl.appendChild(li); }); dt.appendChild(rl); k.appendChild(dt); }
    k.appendChild(outLinkIn("Universitet sahifasi", uHref(u))); return k;
  }
  function outLinkIn(label, href){ var a = el("a", "res-link"); a.href = href; a.appendChild(el("span", null, label)); a.appendChild(ic("next")); return a; }
  function quizView(main){
    var H = hero({cls:"compact"}), N = COPEN.reduce(function(s, c){ return s + cUnis(c).length; }, 0); H.appendChild(heroTitle("Menga mos universitet"));
    H.appendChild(el("p", "lead", "Bir necha savolga javob bering: 5 davlatdagi " + N + " ta universitetning rasmiy talablari bilan solishtiramiz va nega mos yoki mos emasligini yozamiz."));
    var box = el("div", "quiz"), qc = hashQuery().davlat; main.appendChild(box); if(CM[qc]) QT.c = qc;
    if(!QZ.a.dip) QZ.pre = originSet("diploma") || "";
    function to(n){ QZ.step = n; saveQZ(); draw(); box.scrollIntoView({behavior: REDUCED ? "auto" : "smooth", block:"start"}); }
    function draw(){
      box.textContent = ""; var L = qzList(), miss = L.map(function(q){ return !QZ.a[q.k]; }).indexOf(true);
      if(QZ.step >= L.length && miss >= 0) QZ.step = miss;
      if(QZ.step >= L.length){ box.className = "quiz done"; results(L); return; } box.className = "quiz";
      var Q = L[QZ.step], top = el("div", "qz-top"), bar = el("div", "qz-bar"), fill = el("i"), cur = QZ.a[Q.k] || (Q.k === "dip" ? QZ.pre : ""); fill.style.width = (QZ.step / L.length * 100) + "%"; bar.appendChild(fill); top.appendChild(bar);
      top.appendChild(el("span", "qz-n", (QZ.step + 1) + " / " + L.length)); box.appendChild(top); box.appendChild(el("h2", "qz-q", Q.q));
      var g = el("div", "qz-opts");
      Q.o.forEach(function(o){
        var b = el("button", "qz-opt" + (cur === o[0] ? " on" : "")); b.type = "button"; b.setAttribute("aria-pressed", cur === o[0] ? "true" : "false");
        if(Q.k === "field" && FIELDS[o[0]]){ var ii = el("span", "ic"); ii.appendChild(ic(FIELDS[o[0]].i)); b.appendChild(ii); }
        var t = el("span", "txt"); t.appendChild(el("b", null, o[1])); if(o[2]) t.appendChild(el("small", null, o[2])); b.appendChild(t); b.appendChild(ic("next", "chev"));
        b.onclick = function(){ QZ.a[Q.k] = o[0]; QT.t = -1; QT.n = 12; var n = QZ.step + 1, N = qzList(); if(QZ.skip) while(n < N.length && QZ.a[N[n].k]) n++; to(QZ.back ? 99 : n); };
        g.appendChild(b);
      });
      box.appendChild(g);
      if(QZ.step > 0){ var bk = el("button", "prevlink"); bk.type = "button"; bk.appendChild(ic("back")); bk.appendChild(el("span", null, "Orqaga")); bk.onclick = function(){ to(QZ.step - 1); }; box.appendChild(bk); }
    }
    function results(L){
      QZ.back = 1; saveQZ();
      var a = QZ.a, M = matchAll(a), sum = el("details", "qz-sum"), sh = el("summary"), st = el("span", "qs-t"), cw = el("div", "chips"), nA = 0;
      L.forEach(function(Q, i){ var o = Q.o.filter(function(x){ return x[0] === a[Q.k]; })[0]; if(!o) return; nA++; if(/^(lvl|field|pay)$/.test(Q.k)) st.appendChild(el("b", null, o[1])); var c = el("button", "chipf", o[1]); c.type = "button"; c.title = "O'zgartirish"; c.onclick = function(){ to(i); }; cw.appendChild(c); });
      st.appendChild(el("small", null, nA + " ta javobni ko'rish yoki o'zgartirish")); sh.appendChild(st); sh.appendChild(ic("down", "chev")); sum.appendChild(sh); sum.appendChild(cw); box.appendChild(sum);
      var tabs = el("div", "mq-t"), cs = el("div", "chips one"), out = el("div"), more = btn("line more-b", "down", "Yana ko'rsatish", null, function(){ QT.n += 12; list(); });
      tabs.setAttribute("role", "group"); tabs.setAttribute("aria-label", "Natija"); out.setAttribute("aria-live", "polite"); box.appendChild(tabs); if(M.out) box.appendChild(el("p", "note mq-out", M.out + " ta universitet ko'rsatilmadi: dasturlar ro'yxatida siz tanlagan yo'nalish ingliz tilida yo'q.")); [cs, out, more].forEach(function(x){ box.appendChild(x); });
      function inC(m){ return !QT.c || m.c === QT.c; }
      function cnt(t){ return M.L.filter(function(m){ return m.t === t && inC(m); }).length; }
      if(QT.t < 0) QT.t = cnt(0) ? 0 : cnt(1) ? 1 : cnt(2) ? 2 : 3;
      function list(){
        tabs.textContent = cs.textContent = out.textContent = "";
        TIERS.forEach(function(x, i){ var b = el("button", "mq-tb t" + i + (QT.t === i ? " on" : "")); b.type = "button"; b.setAttribute("aria-pressed", QT.t === i ? "true" : "false"); b.appendChild(el("b", "num", String(cnt(i)))); b.appendChild(el("span", null, x[0])); b.onclick = function(){ QT.t = i; QT.n = 12; list(); }; tabs.appendChild(b); });
        [""].concat(COPEN).forEach(function(c){ var b = el("button", "chipf" + (QT.c === c ? " on" : "")); b.type = "button"; b.setAttribute("aria-pressed", QT.c === c ? "true" : "false"); if(c) b.appendChild(flag(c)); b.appendChild(el("span", null, c ? CM[c].name : "Barcha davlatlar")); b.onclick = function(){ QT.c = c; QT.n = 12; list(); }; cs.appendChild(b); });
        var R = M.L.filter(function(m){ return m.t === QT.t && inC(m); }); out.appendChild(el("p", "mq-x", TIERS[QT.t][1]));
        if(!R.length) out.appendChild(el("div", "empty", "Bu guruhda universitet yo'q. Boshqa guruhni yoki boshqa davlatni tanlang."));
        else { var g = el("div", "gcards"); R.slice(0, QT.n).forEach(function(m){ g.appendChild(matchCard(m, a)); }); out.appendChild(g); }
        more.hidden = R.length <= QT.n;
      }
      list();
      box.appendChild(callout({style:"info", text:"Bu qabul kafolati emas. Biz faqat rasmiy sahifalarda yozilgan talablarni solishtiramiz: dastur sahifasida yana boshqa shart bo'lishi mumkin. Yashash puli va viza uchun kerakli summa bu yerda hisobga olinmagan."}));
      box.appendChild(askRow("mavzu=uni"));
      box.appendChild(tiles([["cap", "Shu javoblar bo'yicha hamma dasturlar", "Yo'nalish, daraja va narx tanlangan holda", "dasturlar?daraja=" + (a.lvl === "ma" ? "Magistratura" : "Bakalavr") + "&soha=" + (FIELDS[a.field] ? a.field : "") + (a.pay !== "x" ? "&gacha=" + a.pay : "")], ["wallet", "Xarajatlar kalkulyatori", "Bir yilga qancha pul kerak", "kalkulyator"], ["coin", "Stipendiya qidirish", "Daraja, fuqarolik va muddat bo'yicha", "stipendiyalar"], ["globe", "Menga mos davlat", "4 ta savol, natija darhol chiqadi", "mos-davlat"]]));
      box.appendChild(shareBtn("Menga mos universitet testi", "line"));
      var again = el("button", "markdone"); again.type = "button"; again.appendChild(ic("route")); again.appendChild(el("span", null, "Testni qaytadan boshlash")); again.onclick = function(){ QZ = {step:0, a:{}}; QT = {t:-1, c:"", n:12}; saveQZ(); draw(); }; box.appendChild(again);
    }
    draw();
    footer(main);
  }

  /* ================= PROFILE ANALYSIS (lead form) ================= */
  var PRQ = [
    {k:"edu", q:"Hozir qanday ma'lumotingiz bor?", o:[["s11","11 yillik maktab attestati","Maktabni bitirgan yoki bitiryapman"],["s12","12 yillik ta'lim yoki OTMning 1-kursi","Litsey, kollej yoki universitetda o'qiyapman"],["ba","Bakalavr diplomi","Magistraturaga topshirmoqchiman"]]},
    {k:"field", q:"Qaysi yo'nalish sizni qiziqtiradi?", o:Object.keys(FIELDS).map(function(k){ return [k, FIELDS[k].t, ""]; }).concat([["any","Hali bilmayman",""]])},
    {k:"eng", q:"Ingliz tilingiz qanday?", o:[["none","Hali sertifikat yo'q","Tayyorlanyapman"],["b2","IELTS 5.5 – 6.5 (B2)",""],["c1","IELTS 7+ (C1)",""]]},
    {k:"gpa", q:"O'rtacha bahoingiz qanday?", o:[["hi","A'lo","5 ballik tizimda 4.5 dan yuqori yoki 85%+"],["mid","Yaxshi","4 – 4.5 yoki 70–85%"],["lo","O'rtacha","4 dan past yoki 70% dan kam"]]},
    {k:"area", q:"Italiyaning qaysi qismida o'qimoqchisiz?", o:[["any","Farqi yo'q",""],["north","Shimol","Milan, Turin, Bolonya, Padova…"],["center","Markaz","Rim, Florensiya, Piza, Siena…"],["south","Janub va orollar","Neapol, Bari, Sitsiliya…"]]},
    {k:"visa", q:"Viza uchun yiliga {{viza}} ko'rsata olasizmi?", o:[["yes","Ha, oilamda bor","O'zimning yoki oilamning hisobida"],["part","Qisman, yig'yapmiz",""],["no","Hozircha yo'q",""]]},
    {k:"fam", q:"Oilangiz haqida (stipendiya uchun, taxminan)", form:true},
    {k:"help", q:"Sizga qancha yordam kerak?", o:[["app","O'zim qilaman, yo'l-yo'riq yetadi","Free"],["support","Savollarimga javob berib turilsa bo'ldi","Plus"],["full","Hammasini siz bilan birga qilmoqchiman","Premium"]]}
  ];
  var PRF = {step:0, a:{members:"4", income:""}};
  try{ var pf0 = JSON.parse(LS.getItem("uniroad-profile") || "null"); if(pf0 && pf0.a) PRF = pf0; }catch(e){}
  function savePRF(){ try{ LS.setItem("uniroad-profile", JSON.stringify(PRF)); }catch(e){} }
  var INC = [["5000","5 000 € dan kam"],["10000","5 000 – 15 000 €"],["20000","15 000 – 25 000 €"],["32000","25 000 – 40 000 €"],["50000","40 000 € dan ko'p"]];
  function pfLabel(k, v){ var Q = PRQ.filter(function(q){ return q.k === k; })[0]; var o = Q && Q.o ? Q.o.filter(function(x){ return x[0] === v; })[0] : null; return o ? o[1] : ""; }
  function profileView(main){
    var H = hero({cls:"compact", narrow:true});
    H.appendChild(kicker("star", "Bepul · 2 daqiqa"));
    H.appendChild(heroTitle("Profilingizni tahlil qilamiz"));
    H.appendChild(el("p", "lead", "8 ta savolga javob bering: qaysi yo'l sizga mos, qaysi universitetlar, stipendiya imkoniyati va viza bo'yicha holatingizni ko'rsatamiz."));
    var box = el("div", "quiz"); main.appendChild(box);
    function next(){ PRF.step++; savePRF(); draw(); box.scrollIntoView({behavior: REDUCED ? "auto" : "smooth", block:"start"}); }
    function draw(){
      box.textContent = "";
      if(PRF.step >= PRQ.length){ result(); return; }
      var Q = PRQ[PRF.step];
      var top = el("div", "qz-top"); var bar = el("div", "qz-bar"), fill = el("i"); fill.style.width = (PRF.step / PRQ.length * 100) + "%"; bar.appendChild(fill); top.appendChild(bar);
      top.appendChild(el("span", "qz-n", (PRF.step + 1) + " / " + PRQ.length)); box.appendChild(top);
      box.appendChild(el("h2", "qz-q", fxv(Q.q)));
      if(Q.form){
        var f = el("div", "form");
        var m = el("select", "cityselect"); ["1","2","3","4","5","6","7","8"].forEach(function(n){ var op = el("option", null, n); op.value = n; if(PRF.a.members === n) op.selected = true; m.appendChild(op); });
        var l1 = el("label", "fld"); l1.appendChild(el("span", null, "Oila a'zolari soni (siz bilan)")); l1.appendChild(m); f.appendChild(l1);
        var inc = el("select", "cityselect"); var op0 = el("option", null, "Tanlang"); op0.value = ""; inc.appendChild(op0);
        INC.forEach(function(x){ var op = el("option", null, x[1]); op.value = x[0]; if(PRF.a.income === x[0]) op.selected = true; inc.appendChild(op); });
        var l2 = el("label", "fld"); l2.appendChild(el("span", null, "Butun oilaning yillik daromadi (taxminan, evroda)")); l2.appendChild(inc); f.appendChild(l2);
        f.appendChild(el("p", "note", "Bu ma'lumot hech qayerga yuborilmaydi: faqat sizning brauzeringizda hisoblanadi."));
        var go2 = el("button", "btn gold"); go2.type = "button"; go2.appendChild(el("span", null, "Davom etish")); go2.appendChild(ic("next"));
        go2.onclick = function(){ PRF.a.members = m.value; PRF.a.income = inc.value; next(); };
        var sk = el("button", "prevlink"); sk.type = "button"; sk.appendChild(el("span", null, "Bilmayman, o'tkazib yuborish")); sk.onclick = function(){ PRF.a.members = m.value; PRF.a.income = ""; next(); };
        f.appendChild(go2); f.appendChild(sk); box.appendChild(f);
      } else {
        var g = el("div", "qz-opts");
        Q.o.forEach(function(o){
          var b = el("button", "qz-opt" + (PRF.a[Q.k] === o[0] ? " on" : "")); b.type = "button";
          if(Q.k === "field" && FIELDS[o[0]]){ var ii = el("span", "ic"); ii.appendChild(ic(FIELDS[o[0]].i)); b.appendChild(ii); }
          var t = el("span", "txt"); t.appendChild(el("b", null, o[1])); if(o[2]) t.appendChild(el("small", null, o[2])); b.appendChild(t); b.appendChild(ic("next", "chev"));
          b.onclick = function(){ PRF.a[Q.k] = o[0]; next(); };
          g.appendChild(b);
        });
        box.appendChild(g);
      }
      if(PRF.step > 0){ var bk = el("button", "prevlink"); bk.type = "button"; bk.appendChild(ic("back")); bk.appendChild(el("span", null, "Orqaga")); bk.onclick = function(){ PRF.step--; savePRF(); draw(); }; box.appendChild(bk); }
    }
    function card(title, status, cls, lines, link){
      var c = el("section", "pf-card " + (cls || "")); var h = el("div", "pf-h"); h.appendChild(el("b", null, title)); if(status) h.appendChild(el("span", "tag " + (cls === "ok" ? "ok" : cls === "no" ? "hot" : "lang"), status)); c.appendChild(h);
      lines.forEach(function(l){ if(l) c.appendChild(el("p", null, l)); });
      if(link) c.appendChild(btn("line", "next", link[0], link[1]));
      return c;
    }
    function result(){
      var a = PRF.a, out = [], summary = [];
      var level = a.edu === "ba" ? "Magistratura" : "Bakalavr";
      /* 1. path */
      if(a.edu === "s11") box.appendChild(card("Sizning yo'lingiz: Foundation", null, "mid", ["Italiyada bakalavrga odatda 12 yillik ta'lim kerak. 11 yillik attestat bilan ikki yo'l bor: 1 yillik Foundation (Sapienza, Pavia, Padova, Messina va boshqalarda) yoki O'zbekistondagi OTMda 1 yil o'qib, keyin topshirish."], ["Foundation bor universitetlar", "#foundation"]));
      else box.appendChild(card("Sizning yo'lingiz: " + level, null, "ok", [a.edu === "ba" ? "Bakalavr diplomingiz bilan magistraturaga (2 yil) topshirasiz. Bakalavrda o'qigan fanlaringiz tanlagan dasturga mos bo'lishi kerak." : "Bakalavrga (3 yil) to'g'ridan-to'g'ri topshira olasiz. Ko'p dasturlar SAT yoki CEnT-S natijasini so'raydi."], ["Testlar haqida", "#testlar"]));
      summary.push("Ma'lumot: " + pfLabel("edu", a.edu));
      /* 2. English + grades */
      var eng = a.eng === "none" ? ["no", "Sertifikat kerak", "Deyarli hamma ingliz tilidagi dasturlar B2 (IELTS 5.5–6.5) so'raydi. IELTS'ni ariza ochilishidan oldin topshiring."] : a.eng === "b2" ? ["ok", "Yetarli", "B2 ko'p dasturlar uchun yetadi. Ba'zi kuchli dasturlar yuqoriroq ball so'rashi mumkin: dastur sahifasini tekshiring."] : ["ok", "Kuchli", "C1 bilan eng talabchan dasturlarga ham topshira olasiz."];
      var gp = a.gpa === "lo" ? "O'rtacha baho bilan ham imkoniyat bor, lekin ba'zi dasturlarda minimal baho talabi bor. Ko'proq universitetga (5 ta va undan ko'p) topshiring va motivatsion xatga alohida e'tibor bering." : a.gpa === "mid" ? "Yaxshi baho ko'p dasturlarga yetadi. 3–5 ta universitetga topshiring." : "A'lo baholar kuchli dasturlar va universitetlarning o'z stipendiyalari uchun ham imkoniyat ochadi.";
      box.appendChild(card("Til va baholar", eng[1], eng[0], [eng[2], gp]));
      summary.push("Ingliz tili: " + pfLabel("eng", a.eng)); summary.push("Baho: " + pfLabel("gpa", a.gpa));
      /* 3. universities */
      var N0 = S.dsu.national || {}, m0 = Math.max(1, numv(a.members)), sc0 = [0, 1, 1.57, 2.04, 2.46, 2.85][m0] || (2.85 + (m0 - 5) * 0.35);
      var rich = a.visa === "yes" && a.income && numv(a.income) / sc0 > (numv(N0.isee) || 28339.88);
      var R = quizMatch({level:level, field:a.field, area:a.area, money: rich ? "self" : "dsu"}).slice(0, 3);
      if(a.edu !== "s11" && R.length){
        var uc = el("section", "pf-card"); var uh = el("div", "pf-h"); uh.appendChild(el("b", null, "Sizga mos 3 ta universitet")); uc.appendChild(uh);
        R.forEach(function(r){ var row = el("a", "lrow"); row.href = "#uni-" + r.u.id + "/yonalishlar"; row.appendChild(el("span", "u-mono", mono(r.u))); var t = el("span", "txt"); t.appendChild(el("b", null, r.u.short || r.u.name)); t.appendChild(el("small", null, (r.city ? r.city.name + " · " : "") + r.ps.length + " ta mos dastur" + (r.nx ? " · " + r.nx.x.label + ": " + r.nx.x.date : ""))); row.appendChild(t); row.appendChild(ic("next", "chev")); uc.appendChild(row); });
        uc.appendChild(btn("line", "star", "Batafsil tanlash", "#mos-universitet")); box.appendChild(uc);
        summary.push("Mos universitetlar: " + R.map(function(r){ return r.u.short || r.u.name; }).join(", "));
      }
      summary.push("Yo'nalish: " + pfLabel("field", a.field) + "; hudud: " + pfLabel("area", a.area));
      /* the analysis feeds "Mening rejam" and the home panel straight away */
      ME = ME || {lvl:"", year:""}; ME.lvl = a.edu === "s11" ? "fy" : a.edu === "ba" ? "ma" : "ba"; ME.src = "profil"; if(FIELDS[a.field]){ ME_P.field = a.field; savePerson(); } applyPerson();
      ME.recs = a.edu === "s11" ? [] : R.map(function(r){ return r.u.id; }); saveME();
      var syn = el("a", "pf-sync"); syn.href = "#rejam"; syn.appendChild(ic("heart")); syn.appendChild(el("span", null, "Natija «Mening rejam»ga yozildi: maqsad " + lvlName(ME.lvl) + (ME.recs.length ? ", " + ME.recs.length + " ta tavsiya qilingan universitet" : "") + ".")); syn.appendChild(ic("next")); box.appendChild(syn);
      /* 4. scholarship */
      var N = S.dsu.national || {}, LIM = numv(N.isee) || 28339.88, m = Math.max(1, numv(a.members)), scale = [0, 1, 1.57, 2.04, 2.46, 2.85][m] || (2.85 + (m - 5) * 0.35);
      if(a.income){ var isee = numv(a.income) / scale, st = isee <= LIM * 2 / 3 ? ["ok", "Yuqori imkoniyat"] : isee <= LIM ? ["mid", "Mos kelishingiz mumkin"] : ["no", "Chegaradan oshishi mumkin"];
        box.appendChild(card("Davlat stipendiyasi (DSU)", st[1], st[0], ["Taxminiy hisob: faqat daromad va oila soni bo'yicha. Haqiqiy natija (ISEE parificato) oila mulki va jamg'armasini ham hisobga oladi. 2026/27 da davlat maksimumi ISEE " + (N.isee || "28 339,88 €") + ", lekin ko'p viloyatlarda pastroq (22 500 € dan boshlab). Kalkulyatorda viloyatni tanlab aniq hisoblang.", "Oila hujjatlarini O'zbekistonda, jo'nab ketishdan oldin tayyorlash kerak."], ["Aniqroq hisoblash", "#kalkulyator"]));
        summary.push("Stipendiya: " + st[1] + " (" + m + " kishi, daromad ~" + (INC.filter(function(x){ return x[0] === a.income; })[0] || ["",""])[1] + ")"); }
      else box.appendChild(card("Davlat stipendiyasi (DSU)", "Hisoblanmadi", "mid", ["Oila daromadini kiritmadingiz. Kalkulyatorda aniqroq hisoblab ko'ring."], ["Kalkulyator", "#kalkulyator/italiya"]));
      /* 5. visa money */
      var vz = a.visa === "yes" ? ["ok", "Tayyor", "Yaxshi. Pul qonuniy va kuzatiladigan manbadan bo'lishi, so'nggi 3 oylik ko'chirmada ko'rinishi kerak."] : a.visa === "part" ? ["mid", "Tayyorlash kerak", "Pulni oldindan, tushuntirsa bo'ladigan tarzda yig'ing: oxirgi kunlarda birdan tushgan katta summa elchixonada savol tug'diradi."] : ["no", "Muhim to'siq", "Bu viza uchun majburiy talab. Stipendiyaga ariza berganingiz uning o'rnini bosmaydi. Oila bilan oldindan reja qiling."];
      box.appendChild(card("Viza uchun pul: " + F("viza") + " / yil", vz[1], vz[0], [vz[2]], ["Viza qoidalari (5-qadam)", "#s4"]));
      summary.push("Viza puli: " + pfLabel("visa", a.visa));
      /* 6. plan */
      if(plansOn()){
        var P = plans(), want = P.filter(function(p){ return p.id === a.help; })[0] || P[0];
        var pc = el("section", "pf-card plan-pick"); var ph = el("div", "pf-h"); ph.appendChild(el("b", null, "Sizga mos tarif: " + want.name)); ph.appendChild(el("span", "tag ok", want.price)); pc.appendChild(ph);
        if(want.tagline) pc.appendChild(el("p", null, want.tagline));
        pc.appendChild(btn("line", "wallet", "Barcha tariflar", "#tariflar")); box.appendChild(pc);
      } else {
        var HT = {app:["Mustaqil yo'l", "Saytdagi 8 qadam, «Mening rejam» paneli va «Noldan» yo'riqnomasi sizga yetadi."], support:["Savollaringizga javob", "Natijangizni yuboring: savollaringizga Telegram'da javob beramiz."], full:["Har bir qadamda yordam", "Natijangizni yuboring: vaziyatingizni ko'rib, qanday yordam bera olishimizni aytamiz."]}[a.help] || ["Keyingi qadam", ""];
        var pc2 = el("section", "pf-card plan-pick"); var ph2 = el("div", "pf-h"); ph2.appendChild(el("b", null, HT[0])); pc2.appendChild(ph2); if(HT[1]) pc2.appendChild(el("p", null, HT[1])); box.appendChild(pc2);
      }
      summary.push("Kerakli yordam: " + pfLabel("help", a.help));
      box.appendChild(el("p", "muted-note", "Bu tahlil taxminiy va kafolat emas. Aniq talablar har bir universitet va viloyat sahifasida."));
      /* send */
      var sb = el("button", "go"); sb.type = "button"; var sp = el("span"); sp.appendChild(el("small", null, relayOn() ? "Natija to'g'ridan-to'g'ri adminga boradi" : "Natija va yuborish yo'riqnomasi chiqadi")); sp.appendChild(el("span", "t", "Natijani " + tgName() + " ga yuborish")); sb.appendChild(sp); sb.appendChild(ic("send"));
      var cf = leadContactField(); if(cf) box.appendChild(cf);
      sb.onclick = function(){
        var msg = "Salom! Uniroad saytida profil tahlilidan o'tdim:\n- " + summary.join("\n- ") + "\n\nMaslahat olmoqchiman.";
        if(cf && !str(cf._input.value)){ toast("Telegram username yoki telefon raqamingizni yozing"); cf._input.focus(); return; }
        if(sb.disabled) return; sb.disabled = true; sb.setAttribute("aria-busy", "true"); var t0 = sp.lastChild.textContent; sp.lastChild.textContent = "Yuborilmoqda…";
        sendLead("profil", msg, cf ? cf._input.value : "", function(ok){ sb.removeAttribute("aria-busy"); if(ok) sp.lastChild.textContent = "Yuborildi ✓"; else { sb.disabled = false; sp.lastChild.textContent = t0; } });
      };
      box.appendChild(sb);
      var again = el("button", "markdone"); again.type = "button"; again.appendChild(ic("route")); again.appendChild(el("span", null, "Qaytadan boshlash")); again.onclick = function(){ PRF = {step:0, a:{members:"4", income:""}}; savePRF(); draw(); }; box.appendChild(again);
      box.appendChild(rowBtn("book", "Keyingi qadam: Italiyada o'qish noldan", "To'liq yo'riqnoma va PDF", "g", "#noldan"));
    }
    draw();
    footer(main);
  }

  /* ================= PARENTS ================= */
  function parentsView(main, r){
    var P = S.parents || {}, c = CM[(r || {}).cc] ? r.cc : curC() || "italiya";
    var H = hero({cls:"compact", narrow:true});
    H.appendChild(heroTitle(P.title || "Ota-onalar uchun"));
    if(P.lead) H.appendChild(el("p", "lead", P.lead));
    var pick = el("div", "chips cmp-c"), box = el("div"); pick.setAttribute("role", "group"); pick.setAttribute("aria-label", "Davlatni tanlang"); main.appendChild(pick); main.appendChild(box);
    function paint(focus){
      pick.textContent = "";
      COPEN.forEach(function(x){
        var on = x === c, b = el("button", "chipf tick" + (on ? " on" : "")); b.type = "button"; b.setAttribute("aria-pressed", on ? "true" : "false"); b.appendChild(flag(x)); b.appendChild(el("span", null, CM[x].name)); if(on) b.appendChild(ic("check"));
        b.onclick = function(){ if(x === c) return; c = x; need(CM[x].file ? [CM[x].file] : []).then(function(){ if(main.isConnected && c === x) paint(true); }); }; pick.appendChild(b);
      });
      var h = "#ota-onalar/" + c; if(location.hash !== h && main.isConnected){ try{ history.replaceState(history.state, "", h); curKey = h; }catch(e){} }
      box.textContent = ""; parentsBody(box, P, c); if(focus) annotateTerms(box, "parents");
      if(focus){ var f = pick.querySelector(".on"); if(f) f.focus({preventScroll:true}); }
    }
    paint(); footer(main);
  }
  /* Italy has its own questions in parents.json; for the other countries the answers are the country's checked facts and its "living" page */
  function parentsBody(main, P, c){
    var IT = c === "italiya", pub = MODE === "public", m = CM[c], D = (IT ? S.italy : S[m.file]) || {}, V = arr((D.living || {}).sections), W = (P.by || {})[c] || {};
    main.appendChild(factRows(c, D, [["fee", "Yillik kontrakt"], ["live", "Yashash, oyiga"], ["funds", "Viza uchun moliyaviy isbot"], ["grant", "Stipendiya"], ["work", "O'qish vaqtida ishlash"], ["stay", "O'qishdan keyin qolish"]]));
    var box = el("div", "faq");
    function ask(q, body, lk){
      var b = el("div", "blocks flat"); b.appendChild(body); lk = lk || {};
      if(str(lk.url) && (/^#/.test(lk.url) || safeUrl(lk.url))){ var la = el("a", "res-link"); la.href = /^#/.test(lk.url) ? lk.url : safeUrl(lk.url); la.appendChild(el("span", null, str(lk.label) || "Batafsil")); la.appendChild(ic("next")); b.appendChild(la); }
      box.appendChild(fold("par:" + c + box.childNodes.length, q, b, !box.firstChild));
    }
    var all = arr(P.faq).filter(function(x){ return str(x.q); });
    if(!IT) [["sogliq", "Kasal bo'lsa, nima qiladi?"], ["uy", "Qayerda yashaydi?"], ["qiyin", "Birinchi yil nimasi qiyin?"]].forEach(function(k){
      var x = V.filter(function(y){ return y.id === k[0]; })[0]; if(!x) return;
      var w = el("div"); if(x.intro) w.appendChild(el("p", null, x.intro)); w.appendChild(bulletList(x.items)); ask(k[1], w, pub || k[0] !== "uy" ? null : {label:"Yashash sahifasi", url:"#" + c + "/yashash"});
    });
    all.forEach(function(x){ if(IT || x.all) ask(str(x.q), paras(x.a), x.link); });
    if(box.firstChild) main.appendChild(sec(secHead("Eng ko'p beriladigan savollar"), box));
    var docs = IT ? arr(P.docs).concat(arr(W.docs)) : arr(W.docs);
    if(docs.length){
      var ul = el("ul", "ticks"); docs.forEach(function(t){ var li = el("li"); li.appendChild(ic("check")); li.appendChild(el("span", null, t)); ul.appendChild(li); });
      var dl = el("div", "links");
      if(IT){ dl.appendChild(rowBtn("coin", "Stipendiya hujjatlari", "Viloyatlar bo'yicha aniq ro'yxat", null, "#stipendiya")); dl.appendChild(rowBtn("passport", "Viza hujjatlari", "Elchixona ro'yxati (5-qadam)", null, "#s4")); }
      else if(!pub) dl.appendChild(rowBtn("passport", "Viza hujjatlari", "Qayerga topshiriladi, to'lovi va to'liq ro'yxat", null, "#" + c + "/viza"));
      main.appendChild(sec(secHead("Sizdan qaysi hujjatlar kerak bo'ladi"), ul, dl));
    }
    var safe = (V.filter(function(y){ return y.id === "firib"; })[0] || {}).items, warn = IT ? arr(P.warnings) : arr(P.warnAll).concat(arr(safe));
    if(warn.length){ var mk = el("ul", "mist"); warn.forEach(function(x){ var li = el("li"); li.appendChild(ic("shield")); li.appendChild(el("span", null, x)); mk.appendChild(li); }); main.appendChild(sec(secHead("Ehtiyot bo'ling"), mk)); }
    var cta = el("div", "links");
    cta.appendChild(contactCard("Ota-ona sifatida to'g'ridan-to'g'ri yozing", tgName() + " · farzandingiz hujjatlari, xarajat va xavfsizlik bo'yicha savollar"));
    var bq = el("button", "go"); bq.type = "button"; var sp = el("span"); sp.appendChild(el("small", null, "Telegram'siz, shu saytning o'zida")); sp.appendChild(el("span", "t", "Saytdan savol yuborish")); bq.appendChild(sp); bq.appendChild(ic("send"));
    bq.onclick = function(){ go("xabar?tur=savol"); };
    cta.appendChild(bq);
    if(!pub) cta.appendChild(rowBtn("wallet", "Xarajatlar kalkulyatori", "Bir yilga qancha pul kerak", "g", "#kalkulyator/" + c));
    if(plansOn()) cta.appendChild(rowBtn("wallet", "Tariflar", plans().map(function(p){ return p.name + " " + p.price; }).join(" · "), null, "#tariflar"));
    cta.appendChild(IT && !pub ? rowBtn("book", "Italiyada o'qish noldan (PDF)", "Butun yo'l, oddiy tilda", null, "#noldan") : rowBtn("list", m.stepsT || "Qadamlar", "8 qadam: hujjatdan birinchi haftagacha", null, "#" + m.steps));
    main.appendChild(sec(secHead("Keyingi qadam"), cta));
    var so = el("div"); srcList(so, "", (IT ? arr(P.sources) : arr(D.sources).concat(arr((D.living || {}).sources))));
    if(so.firstChild) main.appendChild(fold("par:src" + c, "Rasmiy manbalar", so, false));
    if(!IT && D.updated) main.appendChild(el("p", "upd", "Ma'lumot yangilangan sana: " + D.updated));
  }

  /* ================= COST CALCULATOR =================
     content/cost.json: official figures per country (monthly living, yearly and one-time fees, money to show for the visa).
     CV keeps only what the student changed, so a corrected figure reaches everybody. */
  var CK = "uniroad-calc", CV = {cur:"EUR", rate:"", reg:"", members:"4", income:"", m2:"", savings:"", apps:"3", fee:"30", cimea:"300", c:"", by:{}};
  try{ var cv0 = JSON.parse(LS.getItem(CK) || "null"); if(cv0) for(var k0 in CV) if(cv0[k0] != null) CV[k0] = cv0[k0]; }catch(e){}
  if(CV.cur !== "EUR" && CV.cur !== "USD" && CV.cur !== LCUR.c){ CV.cur = "EUR"; CV.rate = ""; }
  if(!CV.by || typeof CV.by !== "object" || Array.isArray(CV.by)) CV.by = {};
  function saveCV(){ try{ LS.setItem(CK, JSON.stringify(CV)); }catch(e){} }
  function amt(n){ n = Math.round(n * 100) / 100; return n.toLocaleString("ru-RU", {minimumFractionDigits:n % 1 ? 2 : 0, maximumFractionDigits:2}).replace(/ /g, " "); }
  function eur(n){ return amt(n) + " €"; }
  function numv(x){ var n = parseFloat(String(x || "").replace(/\s/g, "").replace(",", ".")); return isNaN(n) ? 0 : n; }
  /* money inputs: only digits and one decimal separator (no minus, no letters); never negative in calculations */
  function cleanNum(v){ var t = String(v || "").replace(/[^\d.,\s]/g, "").replace(/\s+/g, " ").replace(/^\s+/, ""); var i = t.search(/[.,]/); if(i >= 0) t = t.slice(0, i + 1) + t.slice(i + 1).replace(/[.,]/g, ""); return t; }
  function posv(x){ return Math.max(0, numv(cleanNum(x))); }
  function groupNum(v, d){ var t = cleanNum(v).replace(/\s/g, ""); if(!t) return ""; var p = t.split(/[.,]/), w = p[0].replace(/^0+(?=\d)/, "").replace(/\B(?=(\d{3})+(?!\d))/g, " "); return p.length > 1 ? w + "," + p[1].slice(0, d || 2) : w; }
  for(var kc in CV) if(["cur","reg","members","apps","cimea","c","by"].indexOf(kc) < 0) CV[kc] = cleanNum(CV[kc]);
  /* how many of the chosen currency one euro buys: the student's own rate, else the European Central Bank's where it has one */
  function ecbRate(){ return CV.cur === "EUR" ? 1 : +(S.site.rates || {})[CV.cur] || 0; }
  function curRate(){ return CV.cur === "EUR" ? 1 : posv(CV.rate) || ecbRate(); }
  function curSign(){ return CV.cur === "EUR" ? " €" : CV.cur === "USD" ? " $" : LCUR.s; }
  function local(e){ var r = curRate(); return CV.cur === "EUR" || !r ? "" : "≈ " + Math.round(e * r).toLocaleString("ru-RU").replace(/ /g, " ") + curSign(); }
  /* the yearly fee of a university: [lowest, highest, is the lowest only a starting point]. u.fy is the lowest in euros (or pounds) for a year; the text gives the range, per year or per semester */
  function feeRange(u){
    var n = (str(u.feeShort).replace(/\(.*?\)/g, "").match(/\d[\d\s]*(?:,\d+)?/g) || []).map(numv); if(!n.length || u.fy == null) return null;
    var lo = u.fy < 3 ? 0 : u.fy, hi = n.length > 1 && n[1] > n[0] ? n[0] ? Math.round(lo * n[1] / n[0]) : n[1] : lo; return [lo, hi, hi > lo || !!str(u.feeShort).replace(/\(.*?\)|\/.*$|Ft|TL|[\d\s€£$–,.≈]/g, "")];
  }
  function calcHref(u){ return "#kalkulyator/" + u.c + "/" + u.rid; }
  /* one labelled input or select; check(n) returns a warning text. The hint sits outside the label so that a screen reader reads it as a description */
  function calcFld(grid, o){
    var w = el("div", "fld" + (o.wide ? " wide" : "")), l = el("label", null, o.label), inp, hint = el("small", "fld-h", o.hint || ""), err = el("small", "fld-err"), id = "cf-" + o.n;
    if(o.opts){ inp = el("select", "cityselect"); o.opts.forEach(function(x){ var op = el("option", null, x[1]); op.value = x[0]; if(String(o.val) === x[0]) op.selected = true; inp.appendChild(op); }); }
    else { inp = el("input"); inp.type = "text"; inp.inputMode = "decimal"; inp.autocomplete = "off"; inp.value = groupNum(o.val, o.dec); if(o.ph) inp.placeholder = o.ph; }
    inp.id = id; inp.name = o.n; l.htmlFor = id; hint.id = id + "-h"; err.id = id + "-e"; err.setAttribute("aria-live", "polite"); inp.setAttribute("aria-describedby", hint.id + " " + err.id);
    function check(){ var m = o.check ? o.check(posv(inp.value)) : ""; err.textContent = m; inp.classList.toggle("bad", !!m); inp.setAttribute("aria-invalid", m ? "true" : "false"); }
    inp.addEventListener("input", function(){
      if(!o.opts){ var c = cleanNum(inp.value); if(c !== inp.value){ var pos = inp.selectionStart - (inp.value.length - c.length); inp.value = c; try{ inp.setSelectionRange(pos, pos); }catch(e){} } check(); }
      o.on(inp.value); saveCV();
    });
    if(!o.opts){ inp.addEventListener("blur", function(){ inp.value = groupNum(inp.value, o.dec); }); check(); }
    w.appendChild(l); w.appendChild(inp); if(o.after) w.appendChild(o.after); w.appendChild(hint); w.appendChild(err); grid.appendChild(w);
    return {inp:inp, node:w, hint:hint, check:check, set:function(v){ inp.value = groupNum(v); check(); }};
  }
  function resRow(ul, a, b, n, cls){ var li = el("li", cls || null), s = el("span", null, a); if(n) s.appendChild(el("small", null, n)); li.appendChild(s); li.appendChild(el("b", null, b)); ul.appendChild(li); }
  function calcView(main, r){
    r = r || {};
    var CO = S.cost || {}, c = CM[r.cc] ? r.cc : curC() || (CM[CV.c] ? CV.c : "italiya");
    var H = hero({cls:"compact"});
    H.appendChild(heroTitle("Xarajatlar kalkulyatori"));
    H.appendChild(el("p", "lead", "Bir yilda va boshlanishda qancha pul kerakligini hisoblang. Rasmiy raqamlar tayyor qo'yilgan, xohlaganingizni o'zgartiring."));
    var pick = el("div", "chips cmp-c"); pick.setAttribute("role", "group"); pick.setAttribute("aria-label", "Davlatni tanlang"); main.appendChild(pick);
    var box = el("div", "cost"); main.appendChild(box);
    if(r.uid){ var f0 = cell(c); if(f0.uni !== r.uid && uniOf(c, r.uid)) CV.by[c] = keepOwn(f0, r.uid); }
    function cell(x){ return CV.by[x] || (CV.by[x] = {}); }
    function uniOf(x, id){ return cUnis(x).filter(function(u){ return u.rid === id; })[0] || null; }
    /* a new university brings its own fee and living costs; what the student typed elsewhere stays */
    function keepOwn(o, id){ var n = {}; ["lvl", "grant", "apps", "each", "other", "off"].forEach(function(k){ if(o[k] != null) n[k] = o[k]; }); n.uni = id || ""; return n; }
    function saved(x){ return cUnis(x).filter(function(u){ return isFav(u.id); })[0]; }
    function paint(focus){
      if(cell(c).uni == null && saved(c)) CV.by[c] = keepOwn(cell(c), saved(c).rid);
      CV.c = c; saveCV();
      pick.textContent = "";
      COPEN.forEach(function(x){
        var on = x === c, b = el("button", "chipf tick" + (on ? " on" : "")); b.type = "button"; b.setAttribute("aria-pressed", on ? "true" : "false"); b.appendChild(flag(x)); b.appendChild(el("span", null, CM[x].name)); if(on) b.appendChild(ic("check"));
        b.onclick = function(){ if(x === c) return; c = x; need(CM[x].file ? [CM[x].file] : []).then(function(){ if(main.isConnected && c === x) paint("chip"); }); }; pick.appendChild(b);
      });
      var U = cell(c).uni, h = "#kalkulyator/" + c + (U ? "/" + U : "");
      if(location.hash !== h && main.isConnected){ try{ history.replaceState(history.state, "", h); curKey = h; }catch(e){} }
      var dsu = null; box.textContent = ""; costCalc(box, c, CO[c] || {}, paint, cell, uniOf, keepOwn, function(){ if(dsu) dsu(); });
      if(c === "italiya") dsu = dsuCalc(box, U ? uniOf(c, U) : null);
      else box.appendChild(sec(tiles([["coin", CM[c].grantsT, "Kim oladi va qachon topshiriladi", CM[c].grants], ["uni", CM[c].unisT, "Narxi, talabi va muddati", CM[c].unis]])));
      var so = el("div"); srcList(so, "", (CO[c] || {}).sources); if(so.firstChild) box.appendChild(fold("calc:src", "Raqamlar manbasi (" + str((CO[c] || {}).checked) + " da tekshirildi)", so, false));
      if(focus){ var f = focus === "chip" ? pick.querySelector(".on") : box.querySelector("[name=" + focus + "]"); if(f) f.focus({preventScroll:true}); }
    }
    paint();
    footer(main);
  }
  function costCalc(box, c, D, paint, cell, uniOf, keepOwn, onRate){
    var P = cell(c), CUR = D.cur || "EUR", G = CUR !== "EUR", sign = {GBP:"£", TRY:"TL"}[CUR] || "€", IT = c === "italiya", u = P.uni ? uniOf(c, P.uni) : null, ct = u && IT ? cityById(u.city) : null, LIV = arr(D.live).slice(), A = D.apply || null, K = CUR === "TRY" ? 50 : 1, MAX = {fee:200000 * K, grant:200000 * K, live:10000 * K, sem:3000 * K, each:1000 * K, other:50000 * K};
    if(!A) A = {};
    function mon(n){ return CUR === "GBP" ? "£" + amt(n) : CUR === "TRY" ? amt(n) + " TL" : eur(n); }
    function toEur(n){ return inEur(n, CUR); }
    function both(n){ var e = toEur(n), l = local(e); return [G ? "≈ " + eur(Math.round(e)) : "", l].filter(Boolean).join(" · "); }
    /* the city's own budget (upper end) comes first when the university's city has one */
    var tot = str(ct && (ct.living || {}).total), tn = tot.match(/\d[\d\s]*(?:,\d+)?/g);
    if(tn) LIV.unshift({v:numv(tn[tn.length - 1]), t:ct.name, n:ct.name + ": oyiga " + tot + ". Hisobga yuqorisi olindi."});
    var li0 = tn ? 0 : CUR === "GBP" && u && u.city === "London" ? 1 : D.def || 0, sem = arr(D.year).filter(function(y){ return y.edit; })[0];
    /* the UK also has the master's and the foundation price: the student picks the level */
    var LV = u && u.pg ? P.lvl || (ME && ME.lvl) || "ba" : "", pu = u; if(LV === "fy" && !(u.fnd || {}).sum) LV = "ba";
    if(LV === "ma" || LV === "fy"){ var q0 = LV === "ma" ? u.pg : u.fnd, n0 = str(q0.sum).match(/\d[\d\s]*/); pu = {c:u.c, cur:q0.cur || u.cur, feeShort:q0.sum, fee:q0.fee, fy:q0.fy || (n0 ? numv(n0[0]) : null)}; }
    var FR = pu ? feeRange(pu) : null, FC = pu ? uCur(pu) : CUR;
    if(FR && FC !== CUR) FR = [0, 1].map(function(i){ return Math.round(inEur(FR[i], FC) * ((S.site.rates || {})[CUR] || 0)); }).concat(FR[2]); /* a fee in dollars, counted in liras */
    var DEF = {fee:FR ? FR[0] : "", live:(LIV[li0] || {}).v, sem:u && u.sem ? u.sem : (sem || {}).v, grant:"", each:IT ? CV.fee : A.each, other:"", apps:IT ? CV.apps : "3"};
    function get(k){ return P[k] != null ? P[k] : DEF[k] == null ? "" : String(DEF[k]).replace(".", ","); }
    function val(k){ return Math.min(posv(get(k)), MAX[k] || 1e9); }
    function put(k, v){ P[k] = v; draw(); }
    function big(k){ return function(n){ return n > MAX[k] ? "Odatdagidan ancha katta. Raqamni tekshiring, hisobga " + mon(MAX[k]) + " olindi." : ""; }; }

    var lay = el("div", "split calc-split"), colA = el("div", "split-main"), colB = el("aside", "split-side"), out = el("div", "calc-out"); colB.setAttribute("aria-label", "Natija"); lay.appendChild(colA); lay.appendChild(colB); colB.appendChild(out); box.appendChild(lay);
    /* on a phone the answer is far below the form: its total stays on top while the student types */
    var bar = el("button", "cost-bar"), barB = el("b"), barT = el("span"); bar.type = "button"; bar.appendChild(barT); bar.appendChild(barB); bar.appendChild(ic("down")); bar.onclick = function(){ out.scrollIntoView({behavior: REDUCED ? "auto" : "smooth"}); }; colA.appendChild(bar);

    /* 1. every year */
    var c1 = el("section", "card calc-form"), h1 = el("div", "calc-h"), g1 = el("div", "calc-grid"); h1.appendChild(el("h2", "card-h", "Har yili")); c1.appendChild(h1); c1.appendChild(g1); colA.appendChild(c1);
    var rs = el("button", "textbtn", "Boshidan"); rs.type = "button"; rs.title = "Rasmiy raqamlarga qaytarish"; h1.appendChild(rs);
    rs.onclick = function(){ delete CV.by[c]; if(IT){ CV.apps = "3"; CV.fee = "30"; CV.cimea = "300"; } paint("uni"); toast("Rasmiy raqamlar qaytarildi"); };
    var us = cUnis(c).slice().sort(function(a, b){ return uName(a).localeCompare(uName(b)); });
    calcFld(g1, {n:"uni", wide:true, label:"Universitet", val:P.uni || "", opts:[["", "Hali tanlamadim"]].concat(us.map(function(x){ var p = uPlace(x), n = uName(x); return [x.rid, n + (p && n.indexOf(p) < 0 ? ", " + p : "")]; })), hint:"Tanlasangiz, kontrakt va shahar narxi o'zi qo'yiladi.", on:function(v){ CV.by[c] = keepOwn(P, v); paint("uni"); }});
    if(LV) calcFld(g1, {n:"lvl", wide:true, label:"Ta'lim darajasi", val:LV, opts:[["ba", "Bakalavr"], ["ma", "Magistratura"]].concat((u.fnd || {}).sum ? [["fy", "Foundation yili"]] : []), on:function(v){ var o = CV.by[c] = keepOwn(P, P.uni); o.lvl = v; paint("lvl"); }});
    /* ready amounts under a field: one tap fills it in */
    function preset(list){ var w = el("div", "calc-pre"); w._l = list; return w; }
    function presetOn(w, f, k){ w._l.forEach(function(x){ var b = el("button", null, x.t + ": " + mon(x.v)); b.type = "button"; b.onclick = function(){ f.set(String(x.v).replace(".", ",")); put(k, f.inp.value); saveCV(); }; w.appendChild(b); }); }
    function presetPaint(w, now){ var at = null; w._l.forEach(function(x, i){ var on = !at && now !== null && Math.abs(x.v - now) < 0.005; if(on) at = x; var b = w.children[i]; if(b){ b.classList.toggle("on", on); b.setAttribute("aria-pressed", on ? "true" : "false"); } }); return at; }
    var fp = FR && FR[1] > FR[0] ? preset([{v:FR[0], t:"Eng pasti"}, {v:FR[1], t:"Eng yuqorisi"}]) : null, lp = preset(LIV);
    var ff = calcFld(g1, {n:"fee", label:"Kontrakt, bir yilga (" + sign + ")", val:get("fee"), ph:D.ph ? "masalan, " + amt(D.ph) : "", check:big("fee"), after:fp, on:function(v){ put("fee", v); }}); if(fp) presetOn(fp, ff, "fee");
    ff.hint.textContent = !u ? "Odatda: " + str(((cInfo(c).facts || {}).fee || {}).v) + ". Aniq narx dastur sahifasida yoziladi." : FR ? "Universitet narxi: " + uFee(pu) + ". O'z dasturingiz narxini rasmiy saytdan aniqlang." : str(pu.fee) || "Narx dasturga qarab farq qiladi.";
    if(FR && /[$]|Ft/.test(u.feeShort)) ff.hint.textContent += " Yevroga Yevropa Markaziy banki kursida o'girildi (" + str((S.site.rates || {}).day) + ").";
    var lf = calcFld(g1, {n:"live", label:"Yashash, bir oyga (" + sign + ")", val:get("live"), check:big("live"), after:LIV.length > 1 ? lp : null, on:function(v){ put("live", v); }}); if(LIV.length > 1) presetOn(lp, lf, "live");
    if(sem) calcFld(g1, {n:"sem", label:sem.t + ", bir semestrga (" + sign + ")", val:get("sem"), check:big("sem"), hint:u && u.sem ? str(u.semfee) : sem.n, on:function(v){ put("sem", v); }});
    calcFld(g1, {n:"grant", label:"Tasdiqlangan stipendiya, bir yilga (" + sign + ")", val:get("grant"), ph:"0", check:big("grant"), hint:"Faqat rasmiy xat bilan tasdiqlangan stipendiyani yozing.", on:function(v){ put("grant", v); }});
    arr(D.year).filter(function(y){ return y.opt; }).forEach(function(y){
      var l = el("label", "calc-ck"), i = el("input"), t = el("span"); i.type = "checkbox"; i.name = y.k; i.checked = !(P.off || {})[y.k]; t.appendChild(el("b", null, y.t + ": " + mon(y.v))); t.appendChild(el("small", null, y.n)); l.appendChild(i); l.appendChild(t); c1.appendChild(l);
      i.onchange = function(){ var o = P.off || (P.off = {}); if(i.checked) delete o[y.k]; else o[y.k] = 1; if(!Object.keys(o).length) delete P.off; draw(); saveCV(); };
    });

    /* 2. once, at the start */
    var c2 = el("section", "card calc-form"), g2 = el("div", "calc-grid"); c2.appendChild(el("h2", "card-h", "Boshlanishda, bir marta")); c2.appendChild(g2); colA.appendChild(c2);
    if(D.apply) calcFld(g2, {n:"apps", label:"Nechta universitetga topshirasiz?", val:get("apps"), opts:["1", "2", "3", "4", "5", "6"].map(function(x){ return [x, x]; }), hint:A.edit ? "" : A.n, on:function(v){ if(IT) CV.apps = v; put("apps", v); }});
    if(A.edit) calcFld(g2, {n:"each", label:"Bitta ariza to'lovi (" + sign + ")", val:get("each"), check:big("each"), hint:IT && u && str(u.fee) ? uName(u) + ": " + str(u.fee) : A.n, on:function(v){ if(IT) CV.fee = v; put("each", v); }});
    if(IT) calcFld(g2, {n:"cimea", label:"Diplomni tasdiqlash", val:CV.cimea, opts:[["0", "DoV (elchixona orqali)"], ["150", "CIMEA, 150 €"], ["300", "CIMEA, 300 €"], ["400", "CIMEA tezkor, 400 €"]], on:function(v){ CV.cimea = v; draw(); }});
    calcFld(g2, {n:"other", label:"Boshqa xarajatlar (" + sign + ")", val:get("other"), ph:"0", check:big("other"), hint:"Masalan: " + str(D.out) + ".", on:function(v){ put("other", v); }});

    /* 3. the currency of the answer */
    var c3 = el("section", "card calc-form"), g3 = el("div", "calc-grid"); c3.appendChild(g3); colA.appendChild(c3);
    calcFld(g3, {n:"cur", label:"Natija valyutasi", val:CV.cur, opts:[["EUR", "Yevro (€)"], ["USD", "AQSh dollari ($)"], [LCUR.c, LCUR.n]], on:function(v){ CV.cur = v; CV.rate = ""; paint("cur"); }});
    if(CV.cur !== "EUR") calcFld(g3, {n:"rate", dec:4, label:"1 € necha" + curSign() + "?", val:CV.rate || (ecbRate() ? String(ecbRate()).replace(".", ",") : ""), ph:LCUR.c === CV.cur ? "masalan, " + LCUR.h.replace(/[^\d–\s].*$/, "").trim() : "", hint:ecbRate() ? "Yevropa Markaziy banki kursi, " + str((S.site.rates || {}).day) + ". Bank kursingizni yozsangiz, aniqroq bo'ladi." : "Bugungi bank kursini yozing.", check:function(n){ var R = CV.cur === "USD" ? [0.5, 3] : LCUR.r; return n && (n < R[0] || n > R[1]) ? "Kurs odatiy emas: 1 € ≈ " + (CV.cur === "USD" ? "1,1 $" : LCUR.h) + " atrofida. Bank kursini tekshiring." : ""; }, on:function(v){ CV.rate = v; draw(); onRate(); }});

    function draw(){
      var at = presetPaint(lp, val("live")), low = FR && FR[2] && get("fee") !== "" && Math.abs(val("fee") - FR[0]) < 0.005; if(fp) presetPaint(fp, get("fee") === "" ? null : val("fee")); lf.hint.textContent = at ? at.n : "O'zingiz yozgan summa: ijara, ovqat, transport va boshqa xarajatlar."; out.textContent = ""; rs.hidden = !Object.keys(P).length;
      var fee = val("fee"), live = val("live"), grant = val("grant"), n = Math.max(1, posv(get("apps"))), other = val("other"), year = fee + live * 12, once = other;
      var s = el("section", "res-card visa cost-out"), ul = el("ul", "res-list"); s.setAttribute("aria-live", "polite");
      resRow(ul, "Kontrakt", fee || get("fee") !== "" ? mon(fee) : "Yozilmagan");
      resRow(ul, "Yashash", mon(live * 12), mon(live) + " × 12 oy");
      arr(D.year).forEach(function(y){ if(y.opt && (P.off || {})[y.k]) return; var one = y.edit ? val("sem") : y.v, x = one * (y.x || 1); year += x; resRow(ul, y.t, mon(x), y.x ? mon(one) + " × " + y.x : y.opt ? "" : LV === "ma" && y.nm || y.n); });
      if(D.apply){ var a = A.first ? A.first + A.next * (n - 1) : n * val("each"); once += a; resRow(ul, "Arizalar", mon(a), A.first ? A.t + ", " + n + " ta" : n + " × " + mon(val("each"))); }
      if(IT){ var cm = posv(CV.cimea); once += cm; resRow(ul, cm ? "CIMEA" : "DoV", cm ? mon(cm) : "Hisobga olinmagan", cm ? "" : "Elchixona tartibi bo'yicha"); }
      arr(D.once).forEach(function(o){ if(LV === "ma" && o.k === "ucas") return; once += o.v; resRow(ul, o.t, mon(o.v), o.n); });
      if(other) resRow(ul, "Boshqa xarajatlar", mon(other));
      if(grant) resRow(ul, "Stipendiya", "−" + mon(grant), "", "minus");
      var first = Math.max(0, year + once - grant), next = Math.max(0, year - grant);
      /* without the tuition fee it is only a part, and the words beside the number say so */
      var part = get("fee") === "", ttl = part ? "Hozircha hisoblangan xarajat" : "Birinchi yil jami"; barT.textContent = ""; barT.appendChild(el("span", null, ttl)); if(part) barT.appendChild(el("small", null, "Kontrakt kiritilmagan"));
      s.appendChild(el("small", null, ttl)); s.appendChild(el("b", null, mon(first))); if(part) s.appendChild(el("p", "cost-part", "Kontrakt kiritilmagan")); barB.textContent = mon(first);
      if(both(first)) s.appendChild(el("p", "cost-loc", both(first)));
      if(grant){ var tw = el("div", "cost-two"); [["Stipendiyasiz", year + once], ["Stipendiya bilan", first]].forEach(function(x){ var d = el("div"); d.appendChild(el("small", null, x[0])); d.appendChild(el("b", null, mon(x[1]))); tw.appendChild(d); }); s.appendChild(tw); }
      s.appendChild(ul);
      var nx = el("p", "cost-next"); nx.appendChild(el("span", null, part ? "Keyingi har bir yil, kontraktsiz" : "Keyingi har bir yil")); nx.appendChild(el("b", null, mon(next))); if(LV !== "ma") s.appendChild(nx); /* a UK master's takes one year */
      if(get("fee") === "") s.appendChild(el("p", null, "Kontraktni yozmaguningizcha jami to'liq emas."));
      else if(low) s.appendChild(el("p", null, "Kontraktning eng past narxi olindi, dasturingiz qimmatroq bo'lishi mumkin."));
      if(!other) s.appendChild(el("p", null, "Hisobga kirmagan: " + str(D.out) + "."));
      out.appendChild(s);

      var fi = arr(D.funds).length > 1 && (u ? li0 : Math.abs(live - 1570) < 0.005 ? 1 : 0) ? 1 : 0, F1 = arr(D.funds)[fi] || {}, v = el("section", "res-card");
      v.appendChild(el("small", null, "Viza uchun ko'rsatiladigan pul")); v.appendChild(el("b", null, F1.v ? mon(F1.v) : "Aniq summa yo'q"));
      if(F1.v && both(F1.v)) v.appendChild(el("p", "cost-loc", both(F1.v)));
      v.appendChild(el("p", null, F1.n)); var vl = el("a", "res-link"); vl.href = "#" + (IT ? "s4" : CM[c].steps); vl.appendChild(el("span", null, IT ? "Viza qoidalari va hujjatlar (5-qadam)" : CM[c].stepsT)); vl.appendChild(ic("next")); v.appendChild(vl); out.appendChild(v);
    }
    draw();
  }
  /* Italy only: does the family's income fit the state scholarship (DSU)? */
  function dsuCalc(box, u){
    var N = (S.dsu || {}).national || {};
    var LIM0 = numv(N.isee) || 28339.88, LIMP0 = numv(N.ispe) || 61608.48, MIN = numv(N.fuoriSede) || 7171.11, VISA = numv(F("viza")) || 10179.85;
    /* each regional office has its own (often lower) limits: the student picks where they will study */
    var REGS = arr((S.dsu || {}).agencies).filter(function(a){ return a.isee; }).sort(function(x, y){ return x.region.localeCompare(y.region) || x.name.localeCompare(y.name); });
    /* the office of the chosen university, until the student picks another */
    var ag = u ? dsuFor(u.city) : null, REG = CV.reg || (ag && ag.isee ? ag.id : "");
    var M = {income:2000000, savings:5000000, m2:3000}, sg = curSign().trim(), chk = [];
    function capped(key, v){ return Math.min(v, M[key]); }
    /* realistic ranges; a value outside them is flagged next to the field and capped in the result */
    function lim(key){ return function(n){
      var e = curRate() ? n / curRate() : 0;
      if(key === "income" && e > M.income) return "Juda katta summa (2 mln € dan ortiq). Raqamni tekshiring: ortiqcha nol yozilgan bo'lishi mumkin.";
      if(key === "savings" && e > M.savings) return "Juda katta summa (5 mln € dan ortiq). Raqamni tekshiring.";
      if(key === "m2" && n > M.m2) return "3 000 m² dan katta maydon odatiy emas. Raqamni tekshiring.";
      return "";
    }; }
    var form = el("section", "card calc-form"), grid = el("div", "calc-grid"), out = el("div", "calc-out");
    function field(key, label, hint, opts){ chk.push(calcFld(grid, {n:key, label:label, hint:hint, opts:opts, val:key === "reg" ? REG : CV[key], wide:key === "reg", check:opts ? null : lim(key), on:function(v){ CV[key] = v; if(key === "reg") REG = v; draw(); }})); }
    field("reg", "Qayerda o'qimoqchisiz?", "Har bir viloyat idorasining chegarasi boshqacha", [["", "Hali bilmayman (davlat maksimumi)"]].concat(REGS.map(function(a){ return [a.id, a.region + " · " + (a.own ? "universitetlar" : a.name) + " · ISEE " + eur(a.isee)]; })));
    field("members", "Oila a'zolari soni (siz bilan)", "", [["1","1"],["2","2"],["3","3"],["4","4"],["5","5"],["6","6"],["7","7"],["8","8"]]);
    field("income", "Oilaning bir yillik umumiy daromadi (" + sg + ")", "barcha ishlaydiganlar, soliqdan oldin");
    field("m2", "Oilaga tegishli uy-joylar maydoni (m²)", "barcha kvartira va uylar, jami");
    field("savings", "Bankdagi jamg'arma va depozitlar (" + sg + ")", "31-dekabr holatiga");
    form.appendChild(grid);
    var lay = el("div", "split calc-split"), colA = el("div", "split-main"), colB = el("aside", "split-side"); colB.setAttribute("aria-label", "Natija"); colA.appendChild(form); colB.appendChild(out); lay.appendChild(colA); lay.appendChild(colB);
    box.appendChild(sec(secHead("Davlat stipendiyasiga mos kelasizmi?", null, null, null, null, "DSU stipendiyasi oila daromadi va mulkiga qarab beriladi (ISEE parificato). Taxminiy raqamlarni kiriting."), lay));
    function draw(){
      out.textContent = "";
      var rate = curRate();
      function toE(v){ return rate ? posv(v) / rate : 0; }
      /* ISEE */
      var m = Math.max(1, numv(CV.members)), scale = [0, 1, 1.57, 2.04, 2.46, 2.85][m] || (2.85 + (m - 5) * 0.35);
      var inc = capped("income", toE(CV.income)), sav = capped("savings", toE(CV.savings)), prop = capped("m2", posv(CV.m2)) * 500;
      var s = el("section", "res-card dsu");
      s.appendChild(el("small", null, "Davlat stipendiyasi (DSU) imkoniyati"));
      if(!rate){ s.appendChild(el("p", null, "Hisoblash uchun valyuta kursini kiriting.")); out.appendChild(s); return; }
      if(!numv(CV.income) && !numv(CV.m2) && !numv(CV.savings)){ s.appendChild(el("p", null, "Oila daromadi, uy-joy maydoni va jamg'armani kiriting.")); out.appendChild(s); return; }
      var RG = REGS.filter(function(a){ return a.id === REG; })[0] || null, LIM = RG ? RG.isee : LIM0, LIMP = RG ? RG.ispe : LIMP0, who = RG ? (RG.own ? RG.region + " universitetlari" : RG.name) : "davlat maksimumi";
      var isp = prop + sav, isee = (inc + 0.2 * isp) / scale, ispe = isp / scale;
      var lvl, cls;
      if(isee <= LIM * 2 / 3 && ispe <= LIMP){ lvl = "Yuqori imkoniyat"; cls = "ok"; }
      else if(isee <= LIM && ispe <= LIMP){ lvl = "Mos kelasiz"; cls = "mid"; }
      else { lvl = "Chegaradan yuqori"; cls = "no"; }
      s.classList.add(cls);
      s.appendChild(el("b", null, lvl));
      s.appendChild(el("p", "plain", cls === "ok" ? "Oddiy qilib aytganda: oilangiz daromadi bo'yicha davlat stipendiyasini olish ehtimolingiz yuqori." : cls === "mid" ? "Oddiy qilib aytganda: stipendiyaga ariza bera olasiz, summa viloyat va daromadga qarab belgilanadi." : "Oddiy qilib aytganda: oilangiz daromadi davlat stipendiyasi chegarasidan yuqori, universitetlarning o'z stipendiyalarini ko'ring."));
      var ul2 = el("ul", "res-list");
      [["Taxminiy ISEE", eur(isee) + " (chegara " + eur(LIM) + ", " + who + ")"], ["Taxminiy ISPE", eur(ispe) + " (chegara " + eur(LIMP) + ")"], ["Uy-joy bahosi", groupNum(String(capped("m2", posv(CV.m2)))) + " m² × 500 € = " + eur(prop)], ["Oila koeffitsienti", m + " kishi → " + scale]].forEach(function(r){ var li = el("li"); li.appendChild(el("span", null, r[0])); li.appendChild(el("b", null, r[1])); ul2.appendChild(li); });
      var more = el("details", "res-more"); more.appendChild(el("summary", null, "Hisob qanday qilindi (ISEE, ISPE)")); more.appendChild(ul2); s.appendChild(more);
      s.appendChild(el("p", null, cls === "ok" ? "ISEE chegaraning 2/3 qismidan past: eng katta summa va qonun bo'yicha +15% qo'shimcha. Fuori sede talaba uchun kamida " + eur(MIN) + " / yil, bepul ovqat va o'qish to'lovidan ozodlik." :
        cls === "mid" ? "Chegaradan past: stipendiyaga ariza bera olasiz. Summa viloyat va daromadga qarab belgilanadi (fuori sede uchun davlat minimumi " + eur(MIN) + ")." :
        "Davlat stipendiyasi chegarasidan yuqori. Universitetlarning o'z stipendiyalari va o'qish to'lovi chegirmalariga qarang."));
      if(!RG && cls !== "no") s.appendChild(el("p", "ic-note", "Bu davlat maksimumi bilan hisoblandi. Ko'p viloyatlarda chegara pastroq (masalan Messina 22 500 €, Bolonya 25 000 €): yuqorida o'qimoqchi bo'lgan joyni tanlang."));
      if(inc < VISA) s.appendChild(callout({style:"warn", text:"Oila daromadi juda past ko'rsatilgan (" + eur(inc) + "). Ba'zi idoralar uni viza uchun talab qilinadigan summadan (" + eur(VISA) + ") kam deb qabul qilmaydi (masalan PoliMi, Paviya), Lazio'da esa umumiy daromad nol bo'lmasligi kerak. Daromad hujjatlari haqiqiy va to'liq bo'lsin."}));
      if(RG && RG.minNote) s.appendChild(el("p", "ic-note", RG.minNote + "."));
      out.appendChild(s);
      out.appendChild(callout({style:"info", text:"Bu taxminiy hisob. Haqiqiy ISEE parificato'ni Italiyada CAF hisoblaydi: u ba'zi chegirmalarni ham qo'llaydi, shuning uchun haqiqiy natija odatda shu yerdagidan past yoki unga teng chiqadi. Chet eldagi uy-joy har m² uchun 500 € deb baholanadi, yer hisobga olinmaydi."}));
      var bx = el("div", "ic-btns"); bx.appendChild(btn("navy", "coin", "Viloyatlar stipendiyasi", "#stipendiya")); bx.appendChild(btn("line", "book", "0 dan qo'llanma", "#qollanma")); out.appendChild(bx);
    }
    draw();
    return function(){ chk.forEach(function(f){ if(f.inp.tagName === "INPUT") f.check(); }); draw(); };
  }

  /* ================= LIVING IN A COUNTRY ================= */
  function livingView(main, c){
    var L = (c ? (S[CM[c].file] || {}).living : S.living) || {}, here = "#" + (c ? c + "/" : "") + "yashash";
    var H = hero({cls:"compact"});
    H.appendChild(kicker("home2", "Amaliy maslahatlar"));
    H.appendChild(heroTitle(L.title || "Italiyada yashash"));
    if(L.lead) H.appendChild(el("p", "lead", L.lead));
    var toc = el("nav", "toc"); arr(L.sections).forEach(function(x){ var a = el("a", null, x.title); a.href = here; a.onclick = function(e){ e.preventDefault(); var t = document.getElementById("y-" + x.id); if(t) t.scrollIntoView({behavior: REDUCED ? "auto" : "smooth"}); }; toc.appendChild(a); }); main.appendChild(toc);
    arr(L.sections).forEach(function(x, i){
      var c = el("section", "live-card" + (x.id === "firib" || x.id === "qiyin" ? " warn" : "")); c.id = "y-" + x.id;
      var h = el("div", "ic-h"); var ii = el("span", "ic"); ii.appendChild(ic(x.icon || "info")); h.appendChild(ii); var t = el("div"); t.appendChild(el("small", null, (i + 1) + "-bo'lim")); t.appendChild(el("b", null, x.title)); h.appendChild(t); c.appendChild(h);
      if(x.intro) c.appendChild(el("p", "live-intro", x.intro));
      var ul = el("ul", "ticks"); arr(x.items).forEach(function(it){ var li = el("li"); li.appendChild(ic(x.id === "firib" ? "stop" : "check")); li.appendChild(el("span", null, it)); ul.appendChild(li); }); c.appendChild(ul);
      main.appendChild(c);
    });
    var srcs = el("div"); arr(L.sources).forEach(function(x){ var u = safeUrl(x.url); if(!u) return; var a = el("a", "src"); a.href = u; a.target = "_blank"; a.rel = "noopener"; a.appendChild(ic("link")); a.appendChild(el("span", null, x.label)); srcs.appendChild(a); });
    main.appendChild(sec(secHead("Manbalar", null, null, null, "Rasmiy"), srcs));
    if(L.updated) main.appendChild(el("p", "upd", "Tekshirilgan sana: " + L.updated));
    footer(main);
  }

  /* ================= NEWS ================= */
  function newsCard(n){
    var u = safeUrl(n.link), a = el(u ? "a" : "div", "news-card"); if(u){ a.href = u; if(/^https:/.test(u)){ a.target = "_blank"; a.rel = "noopener"; } }
    var top = el("div", "nw-top"); if(n.tag) top.appendChild(el("span", "tag alt", n.tag)); top.appendChild(el("span", "nw-date", n.date)); a.appendChild(top);
    a.appendChild(el("b", null, n.title)); if(n.text) a.appendChild(el("p", null, n.text)); return a;
  }
  function newsView(main){
    pageHead(main, "Yangiliklar", "Muddatlar, qoidalar va stipendiyalar bo'yicha eng so'nggi o'zgarishlar.");
    var g = el("div", "news-grid"); S.news.forEach(function(n){ g.appendChild(newsCard(n)); });
    if(!S.news.length) g.appendChild(el("div", "empty", "Hozircha yangilik yo'q."));
    main.appendChild(g); footer(main);
  }

  /* ================= PROGRAMME SEARCH (all universities) ================= */
  var PQ = {q:"", level:"", field:"", free:false};
  function progSearchView(main){
    var Q = hashQuery(), ALL = [], KEYS = ["q", "davlat", "daraja", "soha", "gacha", "imtihon", "diplom", "narx", "muddat"], F = {gacha:str(Q.gacha), diplom:str(Q.diplom), q:str(Q.q), davlat:str(Q.davlat), daraja:"daraja" in Q ? str(Q.daraja) : PQ.level, soha:"soha" in Q ? str(Q.soha) : PQ.field, imtihon:str(Q.imtihon), narx:str(Q.narx), muddat:str(Q.muddat)}, shown = 40, sel = {};
    COPEN.forEach(function(c){ cUnis(c).forEach(function(u, i){ enProgs(u).forEach(function(p){ ALL.push({p:p, u:u, c:c, k:i}); }); }); });
    ALL.sort(function(x, y){ return x.k - y.k; }); /* one university from each country in turn */
    var H = hero({cls:"compact cat"}), ct = catTabs("progs"); H.appendChild(heroTitle("Dastur qidirish")); H.appendChild(el("p", "lead", "5 davlatdagi " + amt(ALL.length) + " ta ingliz tilidagi dastur. O'zbekcha yozsangiz ham bo'ladi: «tibbiyot», «kompyuter», «huquq»."));
    var pane = el("div", "fpane"), row = el("div", "fp-row"), tb = textBox("search", narrow() ? "Masalan, Data Science" : "Yo'nalish: masalan, Data Science yoki iqtisod", F.q, function(v){ F.q = v; draw(); }); pane.setAttribute("role", "search"); pane.appendChild(tb); pane.appendChild(row);
    function put(k, v){ F[k] = v; if(sel[k]) sel[k].value = v; }
    function pick(icon, label, k, opts){ if(!opts.some(function(o){ return o[0] === F[k]; })) F[k] = ""; var w = paneBox(icon, label, opts, F[k], function(v){ F[k] = v; if(k === "diplom" && v){ put("davlat", "italiya"); put("daraja", "Magistratura"); } else if(k === "davlat" && v && v !== "italiya" || k === "daraja" && v && v !== "Magistratura") put("diplom", ""); draw(); }); sel[k] = w.querySelector("select"); row.appendChild(w); }
    pick("globe", "Mamlakat", "davlat", countryOpts());
    pick("cap", "Ta'lim darajasi", "daraja", [["", "Har qanday daraja"], ["Bakalavr", "Bakalavr"], ["Magistratura", "Magistratura"], ["Yagona sikl", "Yagona sikl (5–6 yil)"]]);
    pick("book", "Yo'nalish", "soha", [["", "Hamma yo'nalishlar"]].concat(Object.keys(FIELDS).map(function(k){ return [k, FIELDS[k].t]; })));
    pick("wallet", "Bir yillik kontrakt", "gacha", feeOpts(F.gacha));
    pick("checklist", "Kirish imtihoni", "imtihon", [["", "Farqi yo'q"], ["yoq", "Imtihonsiz (Italiya)"]]);
    pick("star", "Bakalavr diplomingiz", "diplom", [["", "Farqi yo'q"]].concat(dipOpts(ALL.map(function(x){ return x.p; }))));
    pane.classList.add("cat"); main.appendChild(ct); main.appendChild(pane); var folded = foldRow(row);
    var head = el("div", "res-head"), hl = el("div", "rh-l"), count = el("h2"), clear = el("button", "textbtn", "Tozalash"); count.setAttribute("aria-live", "polite"); clear.type = "button"; hl.appendChild(count); hl.appendChild(clear); head.appendChild(hl); main.appendChild(head);
    clear.onclick = function(){ KEYS.forEach(function(k){ F[k] = ""; if(sel[k]) sel[k].value = ""; }); tb.querySelector("input").value = ""; draw(); };
    /* the price and the last day of single courses are known for the main courses of the UK and Germany, for most of Hungary and Turkey, and the last day for much of Italy: cheapest or nearest first */
    var rt = el("div", "rh-t"), pr = el("button", "chipf", "Narxi bor, arzonidan"), dd = el("button", "chipf", "Muddati yaqinidan"), hint = el("p", "note"); pr.type = dd.type = "button"; pr.onclick = function(){ F.narx = F.narx ? "" : "1"; F.muddat = ""; draw(); }; dd.onclick = function(){ F.muddat = F.muddat ? "" : "1"; F.narx = ""; draw(); }; rt.appendChild(pr); rt.appendChild(dd); head.appendChild(rt);
    /* in Italy the price belongs to the university, not to the programme: its lowest one */
    function fits(x){ var e = x.c === "italiya" ? feeEur(x.u) : tEur(x.p.t); return e != null && e <= +F.gacha; }
    var list = el("div", "list"), more = btn("line more-b", "down", "Yana ko'rsatish", null, function(){ shown += 40; draw(true); }); main.appendChild(hint); main.appendChild(list); main.appendChild(more);
    function draw(keep){
      if(!keep) shown = 40; var h = "#dasturlar?" + KEYS.filter(function(k){ return F[k].trim() || k === "daraja" || k === "soha"; }).map(function(k){ return k + "=" + encodeURIComponent(F[k].trim()); }).join("&"); if(location.hash !== h) try{ history.replaceState(history.state, "", h); }catch(e){} curKey = "#dasturlar"; paintChip(); ct._to(F.davlat, F.q, F.daraja, F.gacha);
      PQ.level = F.daraja; PQ.field = F.soha;
      var K = splitQ(F.q), NX = F.narx || (K.fee && !F.muddat ? "1" : ""), q = norm(K.q).trim(), test = q ? courseTest(K.q) : null, UH = {}, G = FIELDS[F.soha], R = ALL.filter(function(x){
        var p = x.p; if((K.c && x.c !== K.c) || (K.l && p.level !== K.l) || (F.davlat && x.c !== F.davlat) || (F.daraja && p.level !== F.daraja) || (F.imtihon && p.access !== "Erkin qabul") || (F.diplom && !takesDip(p, F.diplom)) || (NX && (p.t || {}).fee == null) || (K.fee === "0" && p.t && p.t.fee !== 0) || (F.muddat && !soonest(p.t)) || (F.gacha && !fits(x))) return false;
        return (!G || G.re.test(str(p.name).toLowerCase())) && (!q || test(x.u, p) || (q.length > 2 && (x.u.id in UH ? UH[x.u.id] : (UH[x.u.id] = hasAll(norm(uName(x.u) + " " + uPlace(x.u) + " " + T(uPlace(x.u))), q)))));
      });
      /* best matches first, then one course from each university in turn */
      var seen = {}; R = R.map(function(x, i){ var s = q ? -test(x.u, x.p) : 0, k = x.u.id + s; seen[k] = (seen[k] || 0) + 1; return [s, seen[k], i, x]; }).sort(function(a, b){ return a[0] - b[0] || a[1] - b[1] || a[2] - b[2]; }).map(function(x){ return x[3]; });
      if(NX) R.sort(function(a, b){ return tEur(a.p.t) - tEur(b.p.t); }); else if(F.muddat) R.sort(function(a, b){ return soonest(a.p.t).d - soonest(b.p.t).d; });
      [[pr, NX], [dd, F.muddat]].forEach(function(x){ x[0].classList.toggle("on", !!x[1]); x[0].setAttribute("aria-pressed", x[1] ? "true" : "false"); });
      hint.hidden = !NX && !F.muddat && !F.diplom && !F.gacha; hint.textContent = ""; (F.gacha && !NX ? ["Faqat narxi ma'lum dasturlar ko'rsatiladi. Italiyada universitetning eng past kontrakti olingan: aniq summa oila daromadiga bog'liq."] : []).concat(NX ? ["Bir yillik o'qish puli, evro kursi bo'yicha saralangan. Britaniya va Germaniyaning asosiy dasturlari, Vengriya va Turkiyaning deyarli hamma dasturlari. Italiyada narx oila daromadiga bog'liq: universitet sahifasida.", "Germaniyada 0 € o'qish puli yo'q degani: semestr to'lovi alohida."] : F.muddat ? ["Oxirgi kuni hali kelmagan dasturlar: Britaniya va Germaniyaning asosiy dasturlari, Italiya va Vengriyaning sanasi e'lon qilingan dasturlari. Qolganlarida muddat universitet sahifasida.", "Italiya va Germaniya sanalari Yevropa Ittifoqidan tashqaridan viza bilan keladigan talabalar uchun."] : []).concat(F.diplom ? ["Italiya magistraturasi: rasmiy ro'yxatida shu diplom yo'nalishi yozilgan dasturlar. Boshqa dasturlar ham kerakli fanlardan kredit bo'lsa qabul qilishi mumkin."] : []).forEach(function(t){ hint.appendChild(el("span", null, t)); });
      folded(); count.textContent = amt(R.length) + " ta dastur"; clear.hidden = !KEYS.some(function(k){ return F[k]; }); list.textContent = "";
      R.slice(0, shown).forEach(function(x){
        var a = el("a", "lrow"), t = el("span", "txt"), s = el("small"), tg = el("span", "u-tags"); progLink(a, x.u, x.p); a.appendChild(flag(x.c)); t.appendChild(el("b", null, x.p.name));
        s.appendChild(el("span", null, uName(x.u))); if(uPlace(x.u) !== uName(x.u)){ s.appendChild(document.createTextNode(", ")); s.appendChild(el("span", null, uPlace(x.u))); } t.appendChild(s);
        tg.appendChild(el("span", "tag" + (x.p.level === "Bakalavr" ? "" : " alt"), x.p.level)); if(x.p.aw) tg.appendChild(award(x.p)); if((x.p.t || {}).fee != null) tg.appendChild(feeTag(x.p.t, true)); else if(F.gacha && uFee(x.u)) tg.appendChild(el("span", "gbp", uFee(x.u))); if(F.muddat) dueTags(tg, x.p.t); else dueTag(tg, x.p.t); if(x.p.access) tg.appendChild(el("span", "tag" + (x.p.access === "Erkin qabul" ? " ok" : " hot"), x.p.access)); if(x.p.lang && x.p.lang !== "Ingliz") tg.appendChild(el("span", "tag lang", x.p.lang)); t.appendChild(tg);
        a.appendChild(t); a.appendChild(ic("next", "chev")); list.appendChild(a);
      });
      if(!R.length) list.appendChild(el("div", "empty", "Topilmadi. Boshqa so'z bilan izlang yoki filtrni olib tashlang."));
      more.hidden = R.length <= shown;
    }
    draw(true);
    main.appendChild(callout({style:"info", text:"Manbalar: Italiya uchun Universitaly 2026/27 bazasi, Britaniya bakalavr kurslari uchun Discover Uni davlat bazasi (HESA/Jisc, CC BY 4.0, 2026-yil oktabr), qolganlari uchun universitetlarning o'z sahifalari. Ba'zi universitetlarda ro'yxat to'liq emas, dasturlar har yili o'zgaradi: topshirishdan oldin rasmiy sahifani oching."}));
  }

  /* ================= FAVOURITES + MY PLAN ================= */
  var FAV = [];
  try{ FAV = JSON.parse(LS.getItem("uniroad-fav") || "[]") || []; }catch(e){ FAV = []; }
  function isFav(id){ return FAV.indexOf(id) >= 0; }
  function toggleFav(id){ if(isFav(id)) FAV.splice(FAV.indexOf(id), 1); else FAV.push(id); try{ LS.setItem("uniroad-fav", JSON.stringify(FAV)); }catch(e){} }
  function favBtn(u, cls){
    var b = el("button", "btn " + (cls || "glass") + " fav" + (isFav(u.id) ? " on" : "")); b.type = "button";
    function paint(){ b.textContent = ""; b.appendChild(el("span", null, isFav(u.id) ? "Saqlangan" : "Saqlash")); b.appendChild(ic("heart")); b.classList.toggle("on", isFav(u.id)); b.setAttribute("aria-pressed", isFav(u.id) ? "true" : "false"); }
    b.onclick = function(){ toggleFav(u.id); paint(); toast(isFav(u.id) ? "«Mening rejam»ga qo'shildi" : "Rejadan olib tashlandi"); };
    b.paint = paint; paint(); return b;
  }
  /* a heart on a programme: the university is saved, the programme and its last day go to its card in "Mening rejam" */
  var PLN = "Dastur yonidagi yurakchani bossangiz, u va muddati «Mening rejam»ga tushadi.";
  function planHeart(u, p, all){
    var b = el("button", "heart pl"); b.type = "button";
    function on(){ return isFav(u.id) && plOf(trOf(u.id)).some(function(x){ return samePl(x, p.name, p.level); }); }
    b.paint = function(){ var o = on(); b.classList.toggle("on", o); b.setAttribute("aria-pressed", o ? "true" : "false"); b.setAttribute("aria-label", T(o ? "Rejadan olib tashlash" : "Rejaga qo'shish") + ": " + p.name); b.title = T(o ? "Rejadan olib tashlash" : "Rejaga qo'shish"); var l = b.querySelector("span"); if(l) l.textContent = T(o ? "Rejada bor" : "Rejaga qo'shish"); };
    b.appendChild(ic("heart")); all.push(b);
    b.onclick = function(){
      var x = trOf(u.id), s = soonest(courseT(u, p)), v = s ? s.v : "", y0 = {n:p.name, l:p.level, d:v}; if(s && s.ap) y0.ap = 1;
      if(on()){ plSet(u.id, plOf(x).filter(function(y){ return !samePl(y, p.name, p.level); })); toast("Dastur rejadan olib tashlandi"); }
      else { if(!isFav(u.id)) toggleFav(u.id); plSet(u.id, plOf(x).concat([y0])); toast(v ? "Dastur va muddati «Mening rejam»ga qo'shildi" : "Dastur «Mening rejam»ga qo'shildi"); }
      all.forEach(function(h){ h.paint(); }); Array.prototype.forEach.call(document.querySelectorAll(".btn.fav"), function(f){ if(f.paint) f.paint(); });
    };
    b.paint(); return b;
  }
  /* ================= CALENDAR EXPORT (Google / .ics) ================= */
  function ymd(x){ return x.getFullYear() + String(x.getMonth() + 1).padStart(2, "0") + String(x.getDate()).padStart(2, "0"); }
  function utcStamp(x){ return x.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, ""); }
  /* ev: {title, d (Date, all-day) | start (Date, exact), details} */
  function gcalUrl(ev){
    var dates = ev.start ? utcStamp(ev.start) + "/" + utcStamp(new Date(ev.start.getTime() + 3600000)) : ymd(ev.d) + "/" + ymd(new Date(ev.d.getFullYear(), ev.d.getMonth(), ev.d.getDate() + 1));
    return "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" + encodeURIComponent(ev.title) + "&dates=" + dates + "&details=" + encodeURIComponent(str(ev.details) + "\n\nUniroad: " + location.origin + location.pathname);
  }
  function icsEsc(t){ return str(t).replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n"); }
  /* the same date keeps its id, so importing a newer file updates it instead of doubling it */
  function icsId(ev, i){ var s = str(ev.title) + "|" + (ev.start ? +ev.start : ymd(ev.d)), h = 5381; for(var k = 0; k < s.length; k++) h = (h * 33 ^ s.charCodeAt(k)) >>> 0; return "uniroad-" + (ev.d ? ymd(ev.d) : i) + "-" + h.toString(36); }
  /* n days before an all-day date, at 9:00 (a plain "-P1D" would ring at midnight) */
  function alarmAt(n){ return "-P" + (n > 1 ? (n - 1) + "D" : "") + "T15H"; }
  function icsDownload(list, name){
    var L = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Uniroad//UZ", "CALSCALE:GREGORIAN"];
    list.forEach(function(ev, i){
      L.push("BEGIN:VEVENT", "UID:" + icsId(ev, i) + "@uniroad", "DTSTAMP:" + utcStamp(new Date()));
      if(ev.start){ L.push("DTSTART:" + utcStamp(ev.start), "DTEND:" + utcStamp(new Date(ev.start.getTime() + 3600000))); }
      else { L.push("DTSTART;VALUE=DATE:" + ymd(ev.d), "DTEND;VALUE=DATE:" + ymd(new Date(ev.d.getFullYear(), ev.d.getMonth(), ev.d.getDate() + 1))); }
      L.push("SUMMARY:" + icsEsc(ev.title), "DESCRIPTION:" + icsEsc(ev.details));
      (ev.start ? ["-PT1H"] : remindDays().map(alarmAt)).forEach(function(tr){ L.push("BEGIN:VALARM", "ACTION:DISPLAY", "DESCRIPTION:" + icsEsc(ev.title), "TRIGGER:" + tr, "END:VALARM"); });
      L.push("END:VEVENT");
    });
    L.push("END:VCALENDAR");
    var blob = new Blob([L.join("\r\n")], {type:"text/calendar;charset=utf-8"}), a = el("a"); a.href = URL.createObjectURL(blob); a.download = (name || "uniroad") + ".ics"; document.body.appendChild(a); a.click(); setTimeout(function(){ URL.revokeObjectURL(a.href); a.remove(); }, 800);
    toast("Kalendar fayli yuklandi: uni oching va «Qo'shish»ni bosing.");
  }
  function calAdd(ev){
    var w = el("span", "caladd no-print");
    var g = el("a", null); g.href = gcalUrl(ev); g.target = "_blank"; g.rel = "noopener"; g.appendChild(ic("cal")); g.appendChild(el("span", null, "Google")); w.appendChild(g);
    var i = el("button", null); i.type = "button"; i.appendChild(ic("cal")); i.appendChild(el("span", null, "iPhone / .ics")); i.onclick = function(){ icsDownload([ev], "uniroad-muddat"); }; w.appendChild(i);
    return w;
  }

  /* ================= APPLICATION TRACKER ================= */
  var TSTEPS = [
    ["Tayyorlanmoqda", "Hujjatlarni yig'ing va ariza portalida ro'yxatdan o'ting.", "#hujjatlarim/italiya"],
    ["Ariza topshirildi", "Javobni kuting, emailni kuzating. Shu vaqtda apostil va tarjimani boshlang.", "#s2"],
    ["Pre-acceptance keldi", "Darhol DoV yoki CIMEA'ni boshlang: CIMEA 3 oygacha oladi.", "#s2"],
    ["DoV / CIMEA tayyor", "Universitaly'da pre-enrollment qiling.", "#s3"],
    ["Universitaly tasdiqlandi", "Viza hujjatlarini yig'ing; bank ko'chirmasini eng oxirida oling.", "#s4"],
    ["Viza olindi", "Yo'lga tayyorlaning. Kelgach 8 kun ichida permesso.", "#s6"],
    ["Full enrollment", "Tabriklaymiz! Stipendiya idorasining muddatlarini kuzating.", "#stipendiya"]
  ];
  /* outside Italy the order of steps is shared: application, offer, visa, start */
  function tsteps(u){ if(u.c === "italiya") return TSTEPS; var m = CM[u.c]; return [
    ["Tayyorlanmoqda", "Hujjatlarni yig'ing va ariza muddatini belgilab qo'ying.", "#" + m.steps],
    ["Ariza topshirildi", "Javobni kuting, emailni kuzating.", "#" + m.steps],
    ["Taklif keldi", "Taklifni muddatida tasdiqlang va viza hujjatlarini boshlang.", "#" + m.steps],
    ["Viza olindi", "Yo'lga tayyorlaning: turar joy, sug'urta, chipta.", "#" + m.steps],
    ["O'qish boshlandi", "Tabriklaymiz! Yashash ruxsatnomasi muddatini kuzating.", "#" + m.steps]]; }
  var TR = {};
  try{ TR = JSON.parse(LS.getItem("uniroad-track") || "{}") || {}; }catch(e){ TR = {}; }
  function saveTR(){ try{ LS.setItem("uniroad-track", JSON.stringify(TR)); }catch(e){} }
  function todayStr(){ var t = new Date(); return String(t.getDate()).padStart(2, "0") + "." + String(t.getMonth() + 1).padStart(2, "0") + "." + t.getFullYear(); }
  function trOf(id){ return TR[id] || {s:0, d:{}}; }
  /* The courses saved at one university: ps = [{n:name, l:level, d:last day, ap:1 for a start in spring, own:1 the student typed the day,
     s, rej, sd: status of this application and the day it changed}]. With one course the status stands on the university itself (x.s, x.rej, x.d),
     with several each has its own and x.s is the least advanced. p keeps the names as text; due is a day typed while no course was chosen. */
  function plOf(x){
    var own = str(x.due) && x.due !== x.auto, L = arr(x.ps).filter(function(y){ return y && str(y.n); }).map(function(y){ return Object.assign({}, y); });
    if(!L.length && str(x.p)) L = [{n:str(x.p), d:""}];
    if(L.length === 1 && own){ L[0].d = x.due; L[0].own = 1; } return L;
  }
  function samePl(y, n, l){ return y.n === n && (!y.l || !l || (y.l === "Magistratura") === (l === "Magistratura")); }
  function plSet(id, L){
    var x = trOf(id), P = plOf(x), st = {s:x.s || 0, rej:!!x.rej, sd:(x.d || {})[x.rej ? "rej" : x.s] || ""}; x.d = x.d || {};
    if(L.length > 1){
      L.forEach(function(y){ if(y.s == null){ var o = P.some(function(z){ return samePl(z, y.n, y.l); }); y.s = o ? st.s : 0; y.rej = o && st.rej; y.sd = o ? st.sd : ""; } });
      var A = L.filter(function(y){ return !y.rej; }); x.rej = !A.length; x.s = (A.length ? A : L).reduce(function(m, y){ return Math.min(m, y.s); }, 99);
    } else if(L.length){
      if(P.length > 1){ x.s = L[0].s || 0; x.rej = !!L[0].rej; x.d = {}; if(L[0].sd) x.d[x.rej ? "rej" : x.s] = L[0].sd; }
      delete L[0].s; delete L[0].rej; delete L[0].sd;
    }
    if(L.length){ x.ps = L; x.p = L.map(function(y){ return y.n; }).join(", "); } else { delete x.ps; delete x.p; }
    if(x.due === x.auto || (L.length === 1 && (L[0].own || P.length))) delete x.due; delete x.auto; TR[id] = x; saveTR();
  }
  function plStat(x, y, L){ return L.length > 1 && y.s != null ? {s:y.s, rej:!!y.rej} : {s:x.s || 0, rej:!!x.rej}; }
  /* what the official page of a saved course says today; a day of another course or a general one never stands in for it */
  var CFILE = {italiya:"itprog", germaniya:"deprog", vengriya:"htprog", turkiya:"htprog", "buyuk-britaniya":"courses"};
  function findP(u, y){ return enProgs(u).filter(function(p){ return samePl(y, p.name, p.level); })[0] || null; }
  /* a UK course outside our table follows the general day of its level; medicine and the like close earlier, so nothing is said about them */
  function courseT(u, p){ return p.t || (u._due && !/medic|dentist|dental|veterin/i.test(p.name) ? u._due(p.level) : null); }
  function planDue(u, y){
    var p = findP(u, y); if(y.own) return {v:str(y.d), own:1, p:p}; if(!p || !LZok[CFILE[u.c]]) return {v:str(y.d), ap:y.ap, p:p};
    var t = courseT(u, p), s = soonest(t); return s ? {v:s.v, ap:s.ap, t:t, p:p} : {v:"", p:p, old:t && t.old, shut:!!t && (!!t.w || !!t.dl && deadline(t.dl) < TODAY)};
  }
  /* the days kept with the saved courses follow the data once it is there */
  function planFresh(){
    FAV.forEach(function(id){
      var u = uniById(id), L = TR[id] && u ? plOf(TR[id]) : [], ch = false; if(!L.length || !LZok[CFILE[u.c]]) return;
      L.forEach(function(y){ var D = planDue(u, y); if(!D.p || D.own) return; if(D.v !== str(y.d) || !!D.ap !== !!y.ap || !y.l){ y.d = D.v; y.l = D.p.level; if(D.ap) y.ap = 1; else delete y.ap; ch = true; } }); if(ch) plSet(id, L);
    });
  }
  /* the nearest day an application of this university has to be sent by, null when none is known */
  function planNext(u){
    var x = trOf(u.id), L = plOf(x), D; if(!L.length) return myDue(u) || uniNext(u);
    D = L.filter(function(y){ var s = plStat(x, y, L); return !s.s && !s.rej; }).map(function(y){ var v = planDue(u, y).v, d = v && deadline(v); return d && {d:d, date:v}; }).filter(function(o){ return o && daysLeft(o.d) >= 0; }); return D.sort(function(a, b){ return a.d - b.d; })[0] || null;
  }
  function myDue(u){ var x = str(trOf(u.id).due), d = x && deadline(x); return d ? {d:d, date:x} : null; }
  /* which papers matter at each status: ids of the step checklists of that country */
  var PHASE = { italiya:[["s1"], ["s2"], ["s2"], ["s3"], ["s4"], ["s5", "s6"]], germaniya:[["de4"], ["de7"], ["de7"], ["de8"]], vengriya:[["hu3"], ["hu7"], ["hu6", "hu7"], ["hu8"]], "buyuk-britaniya":[["uk3"], ["uk7"], ["uk7"]], turkiya:[["tr3"], ["tr6"], ["tr6"], ["tr7"]] };
  function appDocs(u){
    var t = trOf(u.id), ids = t.rej ? [] : (PHASE[u.c] || [])[t.s] || [], G = docGroups(u.c).filter(function(g){ return ids.indexOf(g.id) >= 0 && g.items.length; });
    var own = arr(STATE.ownDocs).filter(function(d){ return d.u === u.id; }).map(function(d){ return {key:"own|" + d.id, text:d.text, own:d.id}; });
    if(own.length) G.push({id:"own", title:"Shu universitet so'ragan hujjatlar", items:own});
    var L = G.reduce(function(a, g){ return a.concat(g.items); }, []); return {G:G, all:docsAll(L).length, left:docsLeft(L).length};
  }
  var TOPEN = {}, PLORD = null; /* PLORD: the order of the cards stays as it is while the student edits them */
  /* one application: what is still missing now, the course, the student's own date */
  function appFold(u, paints, again){
    var w = el("details", "mu-f"), sm = el("summary"), st = el("span", "mf-t"), num = el("span", "mf-n"), bd = el("div", "mf-b"), t = trOf(u.id), D = appDocs(u); w.open = !!TOPEN[u.id]; w.addEventListener("toggle", function(){ TOPEN[u.id] = w.open; });
    sm.appendChild(st); sm.appendChild(num); sm.appendChild(ic("down", "chev")); w.appendChild(sm); w.appendChild(bd);
    paints.push(function(){
      var A = appDocs(u); w.classList.toggle("ok", A.all > 0 && !A.left); num.textContent = A.all ? (A.all - A.left) + " / " + A.all : "";
      st.textContent = !A.all ? "Dastur, muddat va hujjatlar" : A.left ? "Hozir " + A.left + " ta hujjat yetishmayapti" : "Bu bosqich hujjatlari tayyor";
    });
    D.G.forEach(function(g){
      bd.appendChild(el("h4", null, g.sub || g.title)); var opt = false, last = null;
      g.items.forEach(function(x){
        if(x.opt && !opt){ opt = true; bd.appendChild(el("div", "grp", OPTH.slice(2))); } else if(!x.opt && x.head && x.head !== last) bd.appendChild(el("div", "grp", x.head)); last = x.head;
        var row = el("div", "docs-r"), d = el("button", "doc"), bx = el("span", "box"), lb = el("span", "lbl", x.text); d.type = "button"; d.setAttribute("data-k", x.key); bx.appendChild(ic("check")); d.appendChild(bx); d.appendChild(lb); row.appendChild(d);
        paints.push(function(){ d.setAttribute("aria-pressed", prog[x.key] ? "true" : "false"); });
        d.onclick = function(){ if(prog[x.key]) delete prog[x.key]; else prog[x.key] = true; saveProg(); paints.forEach(function(f){ f(); }); };
        if(x.own){ lb.setAttribute("data-notr", ""); var del = el("button", "iconbtn"); del.type = "button"; del.title = T("O'chirish"); del.setAttribute("aria-label", T("O'chirish") + ": " + x.text); del.appendChild(ic("trash")); del.onclick = function(){ STATE.ownDocs = arr(STATE.ownDocs).filter(function(y){ return y.id !== x.own; }); delete prog[x.key]; saveProg(); stSave(); again(); }; row.appendChild(del); }
        bd.appendChild(row);
      });
    });
    var f = el("form", "docs-own"), i = el("input"), b = el("button", "btn line", "Qo'shish"); i.type = "text"; i.maxLength = 120; i.name = "own"; i.autocomplete = "off"; i.placeholder = "Universitet so'ragan yana bir hujjat"; i.setAttribute("aria-label", T("Universitet so'ragan yana bir hujjat") + ": " + uName(u)); b.type = "submit"; f.appendChild(i); f.appendChild(b); bd.appendChild(f);
    f.onsubmit = function(e){ e.preventDefault(); var v = str(i.value); if(!v){ i.focus(); return; } STATE.ownDocs = arr(STATE.ownDocs).concat([{id:String(Date.now()), c:u.c, u:u.id, text:v}]); stSave(); TOPEN[u.id] = true; again(); };
    var g = el("div", "mf-x"), PL = plOf(t), dl = el("datalist"), id = "pl-" + u.id.replace(/\W/g, "-"); bd.appendChild(g);
    function iso(v){ return str(v).split(".").reverse().join("-"); }
    /* a day is typed for one course; emptied, the day of the official page is back */
    function day(title, name, v, done){
      var l = el("label", "fld"), s = el("span"), q = el("input"); if(name){ var b = el("b", null, name); b.dataset.notr = "1"; s.appendChild(b); s.appendChild(document.createTextNode(": ")); } s.appendChild(el("span", null, title)); q.type = "date"; q.name = "due"; q.value = iso(v); l.appendChild(s); l.appendChild(q); g.appendChild(l);
      q.onchange = function(){ var x = q.value.split("-"); if(q.value && (x.length !== 3 || +x[0] < 2025 || +x[0] > 2100)) return; done(q.value ? x.reverse().join(".") : ""); toast("Saqlandi"); again(); };
    }
    var l1 = el("label", "fld"), p = el("input"); l1.appendChild(el("span", null, PL.length ? "Yana dastur qo'shish" : "Tanlagan dasturim")); p.type = "text"; p.maxLength = 160; p.name = "course"; p.autocomplete = "off"; p.placeholder = "Masalan: Computer Science"; dl.id = id; enProgs(u).slice(0, 200).forEach(function(x){ var o = el("option"); o.value = x.name; dl.appendChild(o); }); p.setAttribute("list", id); l1.appendChild(p); l1.appendChild(dl);
    PL.forEach(function(y){ day("oxirgi kun", y.n, planDue(u, y).v, function(v){ var L = plOf(trOf(u.id)), z = L.filter(function(o){ return samePl(o, y.n, y.l); })[0]; if(!z) return; z.d = v; if(v) z.own = 1; else { delete z.own; z.d = planDue(u, z).v; } if(TR[u.id]) delete TR[u.id].due; plSet(u.id, L); }); });
    g.appendChild(l1); if(!PL.length) day("Shu dasturning oxirgi kuni", "", t.due, function(v){ var x = trOf(u.id); x.d = x.d || {}; if(v) x.due = v; else delete x.due; delete x.auto; TR[u.id] = x; saveTR(); });
    p.onchange = function(){ var v = str(p.value).trim(), L = plOf(trOf(u.id)); if(!v || L.some(function(y){ return y.n === v; })) return; var y = {n:v, d:""}, f = findP(u, y); if(f){ y.l = f.level; y.d = planDue(u, y).v; } plSet(u.id, L.concat([y])); toast("Saqlandi"); again(); };
    var n = el("p", "muted-note", "Ro'yxat umumiy: universitet yana hujjat so'rashi mumkin. Belgilar shu davlatdagi hamma universitetlaringiz uchun umumiy."), lk = el("div", "mf-l"); bd.appendChild(n);
    [["Hujjatlar ro'yxati", "#hujjatlarim/" + u.c], ["Universitet sahifasi", uHref(u)]].forEach(function(x){ var a = el("a", "textbtn", x[0]); a.href = x[1]; lk.appendChild(a); }); bd.appendChild(lk);
    return w;
  }
  function plList(u, again){
    var x0 = trOf(u.id), L = plOf(x0), w = el("ul", "mu-pl");
    L.forEach(function(y, i){
      var li = el("li"), D = planDue(u, y), st = plStat(x0, y, L), b = el(D.p ? "a" : "b", "mu-c", y.n), x = el("button", "iconbtn"), dl = el("p", "mu-dl"), d = D.v && deadline(D.v), url = D.p && safeUrl(D.p.url || (D.p.t || {}).url) || safeUrl(u.web); b.setAttribute("data-notr", ""); if(D.p) progLink(b, u, D.p); li.appendChild(b);
      x.type = "button"; x.title = T("Rejadan olib tashlash"); x.setAttribute("aria-label", T("Rejadan olib tashlash") + ": " + y.n); x.appendChild(ic("trash")); x.onclick = function(){ plSet(u.id, plOf(trOf(u.id)).filter(function(z, k){ return k !== i; })); toast("Dastur rejadan olib tashlandi"); again(); }; li.appendChild(x);
      if(!st.s && !st.rej){
        if(d && d >= TODAY){ if(D.t) dueTags(dl, D.t); else { dl.appendChild(el("span", "pd", "Oxirgi kun: " + D.v)); if(D.own) dl.appendChild(el("span", "pd-a", "o'zingiz yozgan sana")); if(D.ap) dl.appendChild(el("span", "pd-a", "bahorda boshlash uchun")); } dl.appendChild(el("span", "left" + (daysLeft(d) <= 14 ? " soon" : ""), leftLabel(daysLeft(d)))); }
        else {
          dl.classList.add("no"); dl.appendChild(el("span", null, d ? "Muddat o'tgan: " + D.v : D.shut ? "Qabul yopilgan" : "Ariza muddati tasdiqlanmagan")); if(D.old) dl.appendChild(el("span", "pd-a", "O'tgan yili: " + D.old));
          if(url){ var a = el("a", "mu-of"); a.href = url; a.target = "_blank"; a.rel = "noopener"; a.appendChild(el("span", null, "Rasmiy sahifadan tekshirish")); a.appendChild(ic("link")); dl.appendChild(a); }
        }
        li.appendChild(dl);
      }
      if(L.length > 1) li.appendChild(statusPick(u, again, i)); w.appendChild(li);
    });
    return w;
  }
  /* application status: one select, the date it changed and the next thing to do; i: which of several courses */
  function statusPick(u, onChange, i){
    var x0 = trOf(u.id), y0 = i == null ? null : plOf(x0)[i], t = y0 ? plStat(x0, y0, [1, 2]) : {s:x0.s || 0, rej:!!x0.rej}, TS = tsteps(u), w = el("div", "mu-s" + (t.rej ? " rej" : "")), sl = el("select", "cityselect"); sl.setAttribute("aria-label", T("Ariza holati") + ": " + (y0 ? y0.n : uName(u)));
    TS.forEach(function(x, k){ var o = el("option", null, (k + 1) + ". " + T(x[0])); o.value = String(k); o.selected = !t.rej && t.s === k; sl.appendChild(o); });
    var no = el("option", null, "Rad etildi"); no.value = "rej"; no.selected = !!t.rej; sl.appendChild(no);
    sl.onchange = function(){
      var rej = sl.value === "rej", x = trOf(u.id);
      if(y0){ var L = plOf(x), was = plStat(x, L[i], L); L.forEach(function(y){ if(y.s == null){ y.s = x.s || 0; y.rej = !!x.rej; y.sd = ""; } }); L[i].rej = rej; L[i].s = rej ? was.s : +sl.value; L[i].sd = todayStr(); plSet(u.id, L); }
      else { x.d = x.d || {}; x.rej = rej; if(!rej) x.s = +sl.value; x.d[rej ? "rej" : x.s] = todayStr(); TR[u.id] = x; saveTR(); }
      toast("Holat yangilandi"); onChange();
    };
    w.appendChild(sl); var d = y0 ? y0.sd : (x0.d || {})[t.rej ? "rej" : t.s]; if(d) w.appendChild(el("small", null, d + " dan beri")); return w;
  }
  function statusNext(u){
    var t = trOf(u.id), TS = tsteps(u), x = TS[t.s];
    if(t.rej) return el("p", "mu-n", "Boshqa universitetlaringizga e'tibor bering. Keyingi bosqich ochilsa, qayta topshirish mumkin.");
    if(t.s >= TS.length - 1) return el("p", "mu-n", x[1]);
    var a = el("a", "mu-n", "Keyingi ish: " + x[1]); a.href = x[2]; return a;
  }

  /* ================= "MENING REJAM" ================= */
  var ME = null;
  try{ ME = JSON.parse(LS.getItem("uniroad-me") || "null"); }catch(e){ ME = null; }
  function saveME(){ if(STATE.prefs) delete STATE.prefs.lvl; try{ LS.setItem("uniroad-me", JSON.stringify(ME)); }catch(e){} }
  /* who the visitor is (Settings): citizenship and the country of the school certificate decide which checked rule
     (content/*.json rules[], partners[]) and which visa line come first; level and field pre-fill the search and quizzes */
  function noPerson(){ return {name:"", citizen:"", diploma:"", field:"", eng:"", gr:"", pay:"", grant:"", year:"", goal:""}; }
  var ME_P = noPerson();
  try{ var p0 = JSON.parse(LS.getItem("uniroad-person") || "null"); if(p0) for(var kp in ME_P) ME_P[kp] = str(p0[kp]); }catch(e){}
  var ORIGINS = {UZ:"O'zbekiston", KZ:"Qozog'iston", TJ:"Tojikiston", TR:"Turkiya", XX:"Boshqa davlat"};
  function savePerson(){ if(STATE.prefs) delete STATE.prefs.from; try{ LS.setItem("uniroad-person", JSON.stringify(ME_P)); }catch(e){} } /* a new answer here wins over the country picked on a country page */
  /* the country chosen in Settings; in the Kazakh, Tajik and Turkish versions the version itself says it */
  /* a guess for what stands first (a diploma is not a citizenship); lists are filtered only by the citizenship that was chosen */
  function originSet(k){ return ME_P[k] || (k === "diploma" && ME_P.citizen) || (/^(kk|tg|tr)$/.test(LANG) ? MYCTRY[LANG] : ""); }
  function myCit(){ return ME_P.citizen && ME_P.citizen !== "XX" ? ME_P.citizen : ""; }
  function originOf(k){ return originSet(k) || "UZ"; }
  /* a date or fact that is different for the citizens of one country: "by" holds their version, "cit" names the only ones it is for */
  function mineOf(f){ var o = f && f.by && f.by[originSet("citizen")]; return o ? Object.assign({}, f, o) : f; }
  function forMe(x){ var o = ME_P.citizen; return !x.cit || !o || x.cit.split(" ").indexOf(o) >= 0; }
  /* "O'zbekiston: ..." lines inside steps: the visitor's own country is marked */
  function isMine(x){
    var h = /^([^:]{3,80}):/.exec(x), o = originSet("citizen"), d = originSet("diploma"); if(!h) return false;
    return [o, d].some(function(c){ return c && c !== "XX" && h[1].indexOf(T(ORIGINS[c])) >= 0; });
  }
  function applyPerson(){
    var L = ME ? ME.lvl : "", full = {ba:"Bakalavr", ma:"Magistratura", fy:"Foundation"}[L] || "", f = FIELDS[ME_P.field] ? ME_P.field : "";
    PQ.level = L === "fy" ? "" : full; PQ.field = f; CQZ.lvl = L === "fy" ? "ba" : L;
    return {full:full, f:f};
  }
  applyPerson();
  /* called when the visitor changes level or field by hand: saved answers of the quizzes and the document list follow */
  function syncPerson(){
    var a = applyPerson();
    if(a.full) QZ.a.lvl = a.full === "Magistratura" ? "ma" : "ba"; if(a.f){ QZ.a.field = a.f; PRF.a.field = a.f; } saveQZ(); savePRF();
    if(a.full){ DQ2.level = a.full; try{ LS.setItem("uniroad-docs-q", JSON.stringify(DQ2)); }catch(e){} }
  }
  function personLine(){
    var w = el("p", "me-line"), o = ME_P.citizen, L = [ME && ME.lvl ? lvlName(ME.lvl) : "", FIELDS[ME_P.field] ? FIELDS[ME_P.field].t : "", o ? ORIGINS[o] : ""].filter(Boolean);
    if(ME_P.name){ var n = el("b", null, ME_P.name); n.setAttribute("data-notr", ""); w.appendChild(n); }
    L.forEach(function(x){ w.appendChild(el("span", null, x)); });
    var a = el("a", null, L.length || ME_P.name ? "O'zgartirish" : "Profilni to'ldirish"); a.href = "#hisob"; w.appendChild(a); return w;
  }
  function remindDays(){ var v = str(STATE.prefs.remind).split(/[^0-9]+/).map(Number).filter(function(n){ return n > 0; }); return v.length ? v : [7, 1]; }
  /* documents of one country: ready, all and the first one still missing */
  function docsMeter(c){
    c = CM[c] ? c : planC() || "italiya"; var L = docGroups(c).reduce(function(a, g){ return a.concat(g.items); }, []), all = docsAll(L).length, left = docsLeft(L);
    return {all:all, done:all - left.length, next:left[0] || null, href:"hujjatlarim/" + c};
  }
  /* the dates of the saved universities. Once a course is chosen, only the days of the chosen courses count: a general day can be for other courses.
     An application that has been sent needs no last day any more */
  function favDeadlines(){
    var L = [], w = T("Ariza muddati"), sp = ", " + T("bahorda boshlash uchun"); w = " (" + w.charAt(0).toLowerCase() + w.slice(1) + ")";
    function add(u, v, label, crs){ var d = v && deadline(v); if(d && daysLeft(d) >= 0) L.push({u:u, d:d, x:{date:v, label:label}, crs:crs}); }
    FAV.map(uniById).filter(Boolean).forEach(function(u){
      var t = trOf(u.id), ps = plOf(t), m = myDue(u), by = {}, sent = t.s || t.rej;
      if(!ps.length){ if(!m) arr(u.deadlines).forEach(function(d){ if(!d.open) add(u, d.date, d.label); }); else if(!sent) add(u, m.date, "Tanlagan dasturimning oxirgi kuni", 1); return; }
      ps.forEach(function(y){ var s = plStat(t, y, ps), D = planDue(u, y); if(!s.s && !s.rej && D.v) (by[D.v] = by[D.v] || []).push(y.n + (D.ap ? sp : "")); });
      Object.keys(by).forEach(function(v){ add(u, v, by[v].join(", ") + w, 1); });
      if(ps.length > 1 && m && !sent && t.due !== t.auto && !by[m.date]) add(u, m.date, "Tanlagan dasturimning oxirgi kuni", 1);
    });
    return L.sort(function(a, b){ return a.d - b.d; });
  }
  function lvlName(v){ return v === "fy" ? "Foundation" : v === "ma" ? "Magistratura" : "Bakalavr"; }
  function planView(main){
    planFresh(); var c = planC(), favs = FAV.map(uniById).filter(Boolean), H = hero({cls:"compact"}), kept = PLORD, again = function(){ PLORD = favs.map(function(u){ return u.id; }); render(false); }; PLORD = null; H.appendChild(heroTitle("Mening rejam"));
    H.appendChild(el("p", "lead", SY.on ? "Saqlangan universitetlar, qadamlar va muddatlar. Hammasi hisobingizda ham saqlanadi." : "Saqlangan universitetlar, qadamlar va muddatlar. Hammasi shu qurilmada saqlanadi."));
    H.appendChild(personLine());

    /* own and saved dates; with nothing saved yet, the dates of the chosen country: the nearest one stands on top */
    var E = calEvents().filter(function(x){ return x.d >= TODAY; }), L = E.filter(function(x){ return x.fav || x.own; }), mine = L.length > 0; if(!mine) L = E.filter(function(x){ return c && x.c === c && !(favs.length && x.uni) && (!x.cit || x.cit.split(" ").indexOf(originSet("citizen")) >= 0); });
    if(L[0]){
      var pd = el("a", "pc-due"), dn = daysLeft(L[0].d), dt = el("span", "pd-t"), dw = el("b"); pd.href = L[0].href || "#kalendar"; pd.appendChild(ic("cal")); dt.appendChild(el("small", null, mine ? "Eng yaqin muddat" : "Davlat bo'yicha umumiy muddat"));
      dw.appendChild(el("span", null, dmy(L[0].d))); dw.appendChild(el("span", "left" + (dn <= 14 ? " soon" : ""), leftLabel(dn))); dt.appendChild(dw);
      var dx = el("span"); var du = L[0].fav && L[0].uni && uniById(L[0].uni); if(!L[0].own){ dx.appendChild(el("span", null, du ? uName(du) : L[0].tag)); dx.appendChild(document.createTextNode(": ")); } dx.appendChild(el("span", null, L[0].text)); dt.appendChild(dx); pd.appendChild(dt); pd.appendChild(ic("next", "pd-go")); main.appendChild(pd);
    }

    var two = el("div", "gcards"), A = el("section", "gcard pcard"), ha = el("div", "sb-h"), ta = el("h2"), ba = el("div", "ic-btns");
    if(!c){
      ta.textContent = "Avval davlatni tanlang"; ha.appendChild(ta); A.appendChild(ha); A.appendChild(el("p", "pc-n", "Shunda qadamlar, hujjatlar va muddatlar shu davlatga moslashadi."));
      ba.appendChild(btn("gold", "next", "Davlatni tanlash", null, function(){ countryDialog(function(){ render(true); }); })); ba.appendChild(btn("line", "star", "Menga mos davlat", "#mos-davlat")); two.classList.add("solo");
    } else {
      var n = doneSteps(c), all = cSteps(c).length, nx = nextStep(c);
      ta.appendChild(flag(c)); ta.appendChild(el("span", null, CM[c].stepsT)); ha.appendChild(ta); ha.appendChild(el("span", "sb-n", n + " / " + all + " qadam bajarildi")); A.appendChild(ha); A.appendChild(progBar(n, all));
      A.appendChild(el("p", "pc-n", nx ? (n ? "Keyingi qadam: " : "Birinchi qadam: ") + plainTitle(nx) : "Hamma qadamlar bajarildi"));
      ba.appendChild(btn("gold", "next", nx ? "Qadamni ochish" : "Hamma qadamlar", "#" + (nx ? stepHash(c, nx) : CM[c].steps))); if(nx) ba.appendChild(btn("line", null, "Hamma qadamlar", "#" + CM[c].steps));
    }
    A.appendChild(ba); two.appendChild(A);
    var dm = c && docsMeter(c), paints = [];
    if(dm && dm.all){
      var B = el("section", "gcard pcard"), hb = el("div", "sb-h"), bb = el("div", "ic-btns"), bn = el("span", "sb-n"), bp = el("div"), bx = el("p", "pc-n"); hb.appendChild(el("h2", null, "Hujjatlar")); hb.appendChild(bn); B.appendChild(hb); B.appendChild(bp); B.appendChild(bx);
      paints.push(function(){ var d = docsMeter(c), pb = progBar(d.done, d.all); pb.setAttribute("aria-label", "Tayyor hujjatlar"); bn.textContent = d.done + " / " + d.all + " tayyor"; bp.textContent = ""; bp.appendChild(pb); bx.textContent = d.next ? "Keyingi hujjat: " + d.next.text : "Hamma hujjatlar tayyor"; });
      bb.appendChild(btn("line", "doc", "Hujjatlar ro'yxati", "#" + dm.href)); B.appendChild(bb); two.appendChild(B);
    }
    main.appendChild(two);

    if(!favs.length){
      var e0 = el("div", "empty"); e0.appendChild(el("p", null, "Hali universitet saqlamadingiz. Ro'yxatda yurakchani bosing: universitet va uning muddati shu yerga tushadi.")); e0.appendChild(btn("line", "uni", "Universitetlarni ko'rish", "#" + (c ? CM[c].unis : "qidiruv"))); main.appendChild(sec(secHead("Universitetlarim"), e0));
    } else {
      var g = el("ul", "mylist"), cnt = {}, sum = el("p", "mu-sum");
      /* the applications still being prepared come first, the nearest date on top */
      if(kept) favs.sort(function(a, b){ return kept.indexOf(a.id) - kept.indexOf(b.id); });
      else favs = favs.map(function(u, i){ var t = trOf(u.id), q = planNext(u); return [t.rej ? 2 : t.s ? 1 : 0, !t.rej && !t.s && q && daysLeft(q.d) >= 0 ? +q.d : 9e15, i, u]; }).sort(function(a, b){ return a[0] - b[0] || a[1] - b[1] || a[2] - b[2]; }).map(function(x){ return x[3]; });
      favs.forEach(function(u){ var t = trOf(u.id), P = plOf(t); (P.length ? P : [{}]).forEach(function(y){ var s = plStat(t, y, P), k = s.rej ? "Rad etildi" : (tsteps(u)[s.s] || [""])[0]; cnt[k] = (cnt[k] || 0) + 1; }); });
      Object.keys(cnt).forEach(function(k){ var x = el("span"); x.appendChild(el("span", null, k)); x.appendChild(el("b", null, String(cnt[k]))); sum.appendChild(x); });
      favs.forEach(function(u){
        var k = el("li", "mine-u"), pic = el("div", "mu-i"), t = el("div", "txt"), h3 = el("h3"), a = el("a", null, uName(u)), q = uniNext(u), my = myDue(u), np = plOf(trOf(u.id)).length; if(my) q = daysLeft(my.d) >= 0 ? my : null; a.href = uHref(u); h3.appendChild(a); pic.appendChild(uniPic(u)); pic.appendChild(flag(u.c)); k.appendChild(pic);
        t.appendChild(h3); t.appendChild(el("small", null, uPlace(u))); var st = trOf(u.id), du = el("p", "mu-d"); du.appendChild(el("span", null, "Ariza muddati")); du.appendChild(el("b", null, my ? my.date : uDue(u))); if(my && !q) du.appendChild(el("span", "left soon", "Muddat o'tgan")); if(q) du.appendChild(el("span", "left" + (daysLeft(q.d) <= 14 ? " soon" : ""), leftLabel(daysLeft(q.d)))); if(!np && !st.s && !st.rej) t.appendChild(du); k.appendChild(t); if(np) k.appendChild(plList(u, again)); k.appendChild(statusNext(u));
        if(np < 2) k.appendChild(statusPick(u, again)); else k.classList.add("many"); var hb2 = heartBtn(u); hb2.addEventListener("click", again); k.appendChild(hb2); k.appendChild(appFold(u, paints, again)); g.appendChild(k);
      });
      var s = sec(secHead("Universitetlarim (" + favs.length + ")", "Universitet qo'shish", c ? CM[c].unis : "qidiruv"), g); if(sum.children.length > 1 || favs.length > 1) s.insertBefore(sum, g); if(favs.length > 1){ s.appendChild(btn("line below", "list", "Saqlanganlarni taqqoslash", null, function(){ CMP = FAV.slice(0, 3); saveCmp(); go("taqqoslash"); })); } main.appendChild(s);
    }
    paints.forEach(function(f){ f(); });
    /* the days of the courses come from the lists of the courses: once those are here the plan is drawn with them */
    var lack = MODE === "public" ? [] : favs.filter(function(u){ return plOf(trOf(u.id)).length; }).map(function(u){ return CFILE[u.c]; }).filter(function(n, i, A){ return !LZok[n] && A.indexOf(n) === i; });
    if(lack.length) need(lack).then(function(){ if(main.isConnected && lack.every(function(n){ return LZok[n]; })) again(); });
    var recs = arr(ME && ME.recs).map(uniById).filter(function(u){ return u && !isFav(u.id); });
    if(recs.length){ var rw = el("div", "chips"); recs.forEach(function(u){ var b = el("button", "chipf", "+ " + uName(u)); b.type = "button"; b.onclick = function(){ toggleFav(u.id); render(false); }; rw.appendChild(b); }); main.appendChild(sec(secHead("Profil tahlili tavsiyasi", "Qayta tahlil", "profil"), rw)); }

    if(L.length){
      var DS = sec(secHead("Yaqin muddatlar", "Kalendar", "kalendar"), dueList(L.slice(0, 6), mine));
      if(mine) DS.appendChild(btn("line below", "cal", "Hammasini kalendarga qo'shish", null, function(){ icsDownload(L.map(function(x){ return {title:(x.own ? "" : x.tag + ": ") + x.text, d:x.d, details:x.text + " (" + x.date + ")"}; }), "uniroad-muddatlar"); }));
      main.appendChild(DS);
    }
    var un = 0; try{ un = unreadCount(); }catch(e){ un = 0; }
    main.appendChild(sec(secHead("Vositalar"), boxes([["cal", "Kalendar", "Muddatlar va o'z sanalaringiz", "kalendar"], ["bell", "Eslatmalar", un ? un + " ta yangi eslatma" : "Muddatlarni telefoningiz kalendariga ulash", "bildirishnomalar"], ["list", "Universitetlarni taqqoslash", "Uchtagacha yonma-yon", "taqqoslash"], ["wallet", "Xarajatlar kalkulyatori", "Bir yilga qancha pul kerak", "kalkulyator"]].concat(!c || c === "italiya" ? [["star", "Profil tahlili", "Italiya bo'yicha imkoniyatingiz", "profil"], ["gear", "Sozlamalar", "Til, mavzu, zaxira nusxa", "sozlamalar"]] : []))));
    main.appendChild(askRow(c ? "davlat=" + c : ""));
  }

  /* ================= AMBASSADORS / OUTCOMES / EVENTS (owner fills via CMS) ================= */
  function tgHandle(v){ var m = str(v).replace(/^https?:\/\/t\.me\//i, "").replace(/^@/, "").match(/^[A-Za-z0-9_]{4,32}$/); return m ? m[0] : ""; }
  function realAmb(uid){ return arr(S.amb).filter(function(a){ return a && a.consent && str(a.name) && tgHandle(a.telegram) && (!uid || a.uni === uid); }); }
  function ambCard(a){
    var c = el("article", "amb"); var top = el("div", "amb-top"); var ph = safeUrl(a.photo);
    if(ph){ var im = el("img"); im.src = ph; im.alt = ""; im.loading = "lazy"; top.appendChild(im); } else top.appendChild(el("span", "rev-av", str(a.name).charAt(0).toUpperCase()));
    var t = el("div"); t.appendChild(el("b", null, a.name)); var u = uniById(a.uni); t.appendChild(el("small", null, [u ? (u.short || u.name) : "", a.program, a.year ? a.year + "-kurs" : ""].filter(Boolean).join(" · "))); top.appendChild(t); c.appendChild(top);
    if(a.text) c.appendChild(el("p", null, a.text));
    var b = el("a", "btn navy"); b.href = "https://t.me/" + tgHandle(a.telegram); b.target = "_blank"; b.rel = "noopener"; b.appendChild(el("span", null, "Telegram'da yozish")); b.appendChild(ic("send")); c.appendChild(b);
    return c;
  }
  function ambView(main){
    var H = hero({cls:"compact", narrow:true});
    H.appendChild(kicker("users", "Talaba-elchilar"));
    H.appendChild(heroTitle("Italiyada o'qiyotgan talabalarga yozing"));
    H.appendChild(el("p", "lead", "Universitet, shahar, uy va hayot haqida hozir o'sha yerda o'qiyotgan o'zbek talabalardan so'rang. Har bir elchi roziligi bilan ko'rsatilgan."));
    var A0 = realAmb();
    if(!A0.length) main.appendChild(callout({style:"info", text:"Elchilar ro'yxati tez orada shu yerda chiqadi. Hozircha savollaringizni " + tgName() + " ga yozing."}));
    else { var by = {}; A0.forEach(function(a){ (by[a.uni] = by[a.uni] || []).push(a); });
      Object.keys(by).forEach(function(k){ var u = uniById(k), g = el("div", "amb-grid"); by[k].forEach(function(a){ g.appendChild(ambCard(a)); }); main.appendChild(sec(secHead(u ? (u.short || u.name) : "Boshqa", u ? "Universitet" : null, u ? "uni-" + u.id : null, null, u ? ((cityById(u.city) || {}).name || "") : ""), g)); }); }
    main.appendChild(rowBtn("send", "Italiyada o'qiysizmi? Elchi bo'ling", "Yangi kelayotgan talabalarga yordam bering: " + tgName() + " ga yozing", null, tgUrl()));
    footer(main);
  }
  var RES = {qabul:["Qabul qilindi","ok"], rad:["Rad etildi","hot"], kutish:["Kutilmoqda","lang"]};
  function realOut(uid){ return arr(S.out).filter(function(o){ return o && o.consent && str(o.uni) && RES[o.result] && (!uid || o.uni === uid); }); }
  function outCard(o){
    var u = uniById(o.uni), c = el("article", "outc");
    var h = el("div", "pf-h"); h.appendChild(el("b", null, u ? (u.short || u.name) : o.uni)); h.appendChild(el("span", "tag " + RES[o.result][1], RES[o.result][0])); c.appendChild(h);
    c.appendChild(el("p", null, [o.level, o.program, o.year].filter(function(x){ return str(x); }).join(" · ")));
    var dl = el("dl", "ic-rows"); [["IELTS", o.ielts], ["Baho", o.gpa], ["Stipendiya", o.scholarship]].forEach(function(r){ if(!str(r[1])) return; var d = el("div"); d.appendChild(el("dt", null, r[0])); d.appendChild(el("dd", null, r[1])); dl.appendChild(d); }); c.appendChild(dl);
    if(o.note) c.appendChild(el("p", "ic-note", o.note));
    return c;
  }
  function outView(main){
    var H = hero({cls:"compact", narrow:true});
    H.appendChild(kicker("check", "Haqiqiy natijalar"));
    H.appendChild(heroTitle("Uniroad talabalari natijalari"));
    H.appendChild(el("p", "lead", "Talabalarimiz qayerga, qanday baho va IELTS bilan topshirgani va natijasi. Ismlar ko'rsatilmaydi, har bir natija talabaning roziligi bilan qo'shiladi."));
    var O = realOut();
    if(!O.length){ main.appendChild(callout({style:"info", text:"Natijalar to'planmoqda. Bu yerda faqat haqiqiy natijalar chiqadi: biror raqam o'ylab topilmaydi."})); footer(main); return; }
    var acc = O.filter(function(o){ return o.result === "qabul"; }).length, sch = O.filter(function(o){ return str(o.scholarship) && !/^yo'?q$/i.test(str(o.scholarship)); }).length, dec = O.filter(function(o){ return o.result !== "kutish"; }).length;
    var sg = el("div", "about-stats"); [[O.length, "ariza natijasi"], [acc, "qabul qilindi"], [dec ? Math.round(acc / dec * 100) + "%" : "—", "qabul ulushi (javob kelganlardan)"], [sch, "stipendiya bilan"]].forEach(function(x){ var d = el("div"); d.appendChild(el("b", null, String(x[0]))); d.appendChild(el("small", null, x[1])); sg.appendChild(d); }); main.appendChild(sg);
    var lv = "", fl = el("div", "onb-opts"), g = el("div", "outc-grid");
    function draw(){ g.textContent = ""; O.filter(function(o){ return !lv || o.level === lv; }).forEach(function(o){ g.appendChild(outCard(o)); }); }
    [["","Hammasi"],["Foundation","Foundation"],["Bakalavr","Bakalavr"],["Magistratura","Magistratura"]].forEach(function(x){ var b = el("button", "chipf" + (x[0] === lv ? " on" : ""), x[1]); b.type = "button"; b.onclick = function(){ lv = x[0]; Array.prototype.forEach.call(fl.children, function(y){ y.classList.remove("on"); }); b.classList.add("on"); draw(); }; fl.appendChild(b); });
    draw(); main.appendChild(fl); main.appendChild(g);
    main.appendChild(el("p", "muted-note", "O'tgan natijalar kelajakdagi qabulga kafolat emas: talablar har yili o'zgaradi."));
    main.appendChild(rowBtn("star", "O'z imkoniyatingizni ko'ring", "Bepul profil tahlili", "g", "#profil"));
    footer(main);
  }
  function evStart(e){ var d = deadline(e.date); if(!d) return null; var m = str(e.time).match(/^(\d{1,2}):(\d{2})/); /* Tashkent = UTC+5 */ return new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate(), m ? +m[1] - 5 : 9, m ? +m[2] : 0)); }
  function evList(){ return arr(S.ev).filter(function(e){ return e && str(e.title) && evStart(e); }).map(function(e){ return {e:e, s:evStart(e)}; }).sort(function(a, b){ return a.s - b.s; }); }
  function evCard(x, past){
    var e = x.e, c = el("article", "evc" + (past ? " past" : ""));
    var w = el("div", "ev-when"); w.appendChild(el("b", null, e.date)); w.appendChild(el("small", null, (str(e.time) || "") + " (Toshkent)")); c.appendChild(w);
    var t = el("div", "ev-tx"); t.appendChild(el("b", null, e.title)); if(e.where) t.appendChild(el("small", null, e.where)); if(e.desc) t.appendChild(el("p", null, e.desc));
    var bx = el("div", "ic-btns");
    if(past){ var r = safeUrl(e.recording); if(r) bx.appendChild(btn("line", "play", "Yozuvni ko'rish", r)); }
    else { var l = safeUrl(e.link); if(l) bx.appendChild(btn("gold", "link", "Qatnashish", l)); t.appendChild(calAdd({title:"Uniroad efiri: " + e.title, start:x.s, details:str(e.desc) + (l ? "\n" + l : "")})); }
    t.appendChild(bx); c.appendChild(t); return c;
  }
  function eventsView(main){
    var H = hero({cls:"compact", narrow:true});
    H.appendChild(kicker("chat", "Jonli savol-javob"));
    H.appendChild(heroTitle("Jonli efirlar"));
    H.appendChild(el("p", "lead", "Ariza, viza va stipendiya bo'yicha jonli efirlar: savolingizni bevosita bering."));
    var L = evList(), now = new Date(), up = L.filter(function(x){ return x.s.getTime() + 3600000 >= now.getTime(); }), past = L.filter(function(x){ return x.s.getTime() + 3600000 < now.getTime(); }).reverse();
    if(up.length){ var g = el("div", "ev-list"); up.forEach(function(x){ g.appendChild(evCard(x, false)); }); main.appendChild(sec(secHead("Keyingi efirlar", null, null, null, "Rejada"), g)); }
    else main.appendChild(callout({style:"info", text:"Yangi efir e'lon qilinganda shu yerda chiqadi. E'lonlarni Telegram'da kuzating: " + tgName() + "."}));
    var pr = past.filter(function(x){ return safeUrl(x.e.recording); });
    if(pr.length){ var g2 = el("div", "ev-list"); pr.forEach(function(x){ g2.appendChild(evCard(x, true)); }); main.appendChild(sec(secHead("O'tgan efirlar yozuvlari", null, null, null, "Arxiv"), g2)); }
    footer(main);
  }

  /* ================= SETTINGS (grouped list, like native apps) ================= */
  function applyTheme(t){ var r = document.documentElement; if(t === "light" || t === "dark") r.setAttribute("data-theme", t); else r.removeAttribute("data-theme"); }
  function lsGet(k){ try{ return LS.getItem(k) || ""; }catch(e){ return ""; } }
  function lsSet(k, v){ try{ if(v) LS.setItem(k, v); else LS.removeItem(k); }catch(e){} }
  /* unknown address: say so plainly and offer the main doors */
  function notFoundView(main, r){
    pageHead(main, "Sahifa topilmadi", "«#" + str(r.path).slice(0, 60) + "» manzilida sahifa yo'q. Havola eskirgan yoki xato yozilgan bo'lishi mumkin. Quyidagi bo'limlardan birini tanlang:");
    var l = el("div", "links");
    l.appendChild(rowBtn("home", "Bosh sahifa", "Qayerdan boshlashni ko'rsatadi", null, "#"));
    l.appendChild(rowBtn("book", "Qo'llanma", "Italiyada o'qish 8 qadamda", null, "#qollanma"));
    l.appendChild(rowBtn("uni", "Universitetlar", S.unis.length + " ta universitet, muddatlar va ariza havolalari", null, "#universitetlar"));
    l.appendChild(rowBtn("coin", "Stipendiya", "Viloyatlar bo'yicha DSU stipendiyalari", null, "#stipendiya"));
    main.appendChild(l);
  }
  function setZoom(v){ var d = document.documentElement; if(v === "110" || v === "120") d.setAttribute("data-zoom", v); else d.removeAttribute("data-zoom"); }
  function settingsView(main){
    var pub = MODE === "public", grid = el("div", "set-grid");
    pageHead(main, "Sozlamalar", "O'zgarishlar darhol saqlanadi va faqat shu brauzerda turadi.");
    main.appendChild(grid);
    function card(title){ var c = el("section", "set-card"); c.appendChild(el("h2", null, title)); grid.appendChild(c); return c; }
    function field(c, label, ctl){ var l = el("label", "set-f"); l.appendChild(el("span", null, label)); l.appendChild(ctl); c.appendChild(l); return l; }
    function select(c, label, opts, val, fn, notr){
      var s = el("select", "cityselect"); opts.forEach(function(o){ var op = el("option", null, o[1]); op.value = o[0]; if(o[0] === val) op.selected = true; s.appendChild(op); });
      if(notr) s.setAttribute("data-notr", ""); s.onchange = function(){ fn(s.value); }; field(c, label, s); return s;
    }
    function seg(c, label, opts, isOn, fn){
      var f = el("fieldset", "set-f"), g = el("div", "st-seg"); f.appendChild(el("legend", null, label));
      opts.forEach(function(o){ var b = el("button", null, o[1]); b.type = "button"; b._v = o[0]; b.onclick = function(){ fn(o[0]); paint(); }; g.appendChild(b); });
      function paint(){ Array.prototype.forEach.call(g.children, function(b){ var on = isOn(b._v); b.classList.toggle("on", on); b.setAttribute("aria-pressed", on ? "true" : "false"); }); }
      paint(); f.appendChild(g); c.appendChild(f); return f;
    }
    function row(c, icon, label, o){
      var r = el(o.href ? "a" : "button", "set-row" + (o.danger ? " danger" : ""));
      if(o.href){ r.href = o.href; if(/^https:/.test(o.href)){ r.target = "_blank"; r.rel = "noopener"; } } else { r.type = "button"; r.onclick = o.onclick; }
      r.appendChild(ic(icon)); var t = el("span", "txt"); t.appendChild(el("b", null, label)); if(o.sub) t.appendChild(el("small", null, o.sub)); r.appendChild(t);
      r.appendChild(ic(o.href && /^https:/.test(o.href) ? "link" : "next", "chev")); c.appendChild(r); return r;
    }

    /* 1. Who you are: every answer changes something on the site */
    var c1 = card("Profil"), OR = [["", "Tanlanmagan"]].concat(Object.keys(ORIGINS).map(function(k){ return [k, ORIGINS[k]]; }));
    if(!pub){
      var nm = el("input"); nm.type = "text"; nm.maxLength = 40; nm.autocomplete = "given-name"; nm.value = ME_P.name; nm.oninput = function(){ ME_P.name = nm.value.trim(); savePerson(); }; field(c1, "Ism", nm);
    }
    var two = el("div", "set-two"), eff = el("div", "set-eff"); eff.setAttribute("aria-live", "polite"); c1.appendChild(two);
    var sc = select(two, "Fuqarolik", OR, ME_P.citizen, function(v){ if(!ME_P.diploma || ME_P.diploma === ME_P.citizen){ ME_P.diploma = v; sd.value = v; } ME_P.citizen = v; savePerson(); effect(); });
    var sd = select(two, "Attestat yoki diplom berilgan davlat", OR, ME_P.diploma, function(v){ ME_P.diploma = v; savePerson(); effect(); });
    c1.appendChild(eff);
    function effect(){
      eff.textContent = ""; var o = ME_P.citizen, d = ME_P.diploma, x = {KZ:"kk", TJ:"tg", TR:"tr"}[o];
      eff.appendChild(el("p", null, !o && !d ? "Davlatni tanlasangiz, davlat sahifalarida unga tegishli kirish qoidasi va viza tartibi chiqadi." : o === "XX" || d === "XX" ? OTHER_NOTE : "Har bir davlat sahifasida shu davlatga tegishli kirish qoidasi va viza tartibi chiqadi."));
      if(x && x !== LANG || o === "UZ" && /^(kk|tg|tr)$/.test(LANG)){
        eff.appendChild(el("p", null, {KZ:"Italiya bo'limida Qozog'iston uchun viza va hujjatlar qismi qozoqcha versiyada.", TJ:"Italiya bo'limida Tojikiston uchun viza va hujjatlar qismi tojikcha versiyada.", TR:"Italiya bo'limida Turkiya uchun viza va hujjatlar qismi turkcha versiyada.", UZ:"Italiya bo'limida O'zbekiston uchun viza va hujjatlar qismi o'zbekcha, ruscha va inglizcha versiyalarda."}[o]));
        var lb = el("button", "textbtn", LANGN[x || "uz"]); lb.type = "button"; lb.setAttribute("data-notr", ""); lb.lang = x || "uz"; lb.onclick = function(){ setLang(x || "uz"); }; eff.appendChild(lb);
      }
    }
    effect();
    seg(c1, "Ta'lim darajasi", pub ? [["ba", "Bakalavr"], ["ma", "Magistratura"]] : [["fy", "Foundation"], ["ba", "Bakalavr"], ["ma", "Magistratura"]], function(v){ return !!ME && ME.lvl === v; }, function(v){ ME = ME || {lvl:"", year:""}; ME.lvl = v; saveME(); syncPerson(); });
    if(!pub) select(c1, "Yo'nalish", [["", "Tanlanmagan"]].concat(Object.keys(FIELDS).map(function(k){ return [k, FIELDS[k].t]; })), FIELDS[ME_P.field] ? ME_P.field : "", function(v){ ME_P.field = v; savePerson(); syncPerson(); });
    c1.appendChild(el("p", "set-n", pub ? "Daraja «Menga mos davlat» savollariga o'zi qo'yiladi." : "Daraja va yo'nalish Italiyadagi dastur qidiruvi, testlar va hujjatlar ro'yxatiga o'zi qo'yiladi."));
    var act = el("div", "set-act"); act.appendChild(btn("line", "next", "Menga mosini topish", "#mos-davlat"));
    var clr = el("button", "textbtn", "Profilni tozalash"); clr.type = "button"; clr.onclick = function(){ ME_P = noPerson(); LS.removeItem("uniroad-person"); if(ME){ ME.lvl = ""; saveME(); } applyPerson(); render(false); toast("Profil tozalandi. Saqlangan universitetlar joyida."); }; act.appendChild(clr); c1.appendChild(act);

    /* 2. Display. Language names are written in their own language (data-notr) */
    var c2 = card("Ekran"), LANGS = ["uz", "ru", "en", "kk", "tg", "tr"].filter(function(l){ return l === LANG || l === "uz" || arr(S.site.langs).indexOf(l) >= 0; });
    if(LANGS.length > 1){
      select(c2, "Til", LANGS.map(function(l){ return [l, LANGN[l]]; }), LANG, setLang, true);
      c2.appendChild(el("p", "set-n", "Qozoqcha, tojikcha va turkcha versiyalarda Italiya vizasi va hujjatlari o'sha davlat talabalariga moslangan. Tarjimalar sun'iy intellekt yordamida qilingan."));
    }
    seg(c2, "Mavzu", [["", "Avto"], ["light", "Yorug'"], ["dark", "Qorong'i"]], function(v){ return lsGet("uniroad-theme") === v; }, function(v){ lsSet("uniroad-theme", v); applyTheme(v); });
    seg(c2, "Matn o'lchami", [["", "100%"], ["110", "110%"], ["120", "120%"]], function(v){ var z = lsGet("uniroad-big"); return (z === "1" ? "110" : z) === v; }, function(v){ lsSet("uniroad-big", v); setZoom(v); });
    if(!pub) select(c2, "Kalkulyator valyutasi", [["EUR", "Yevro (€)"], ["USD", "AQSh dollari ($)"], [LCUR.c, LCUR.n]], CV.cur, function(v){ CV.cur = v; CV.rate = ""; try{ LS.setItem(CK, JSON.stringify(CV)); }catch(e){} });
    var calm = el("button", "set-sw", null), cs = el("span", "st-sw"); calm.type = "button"; calm.setAttribute("role", "switch"); calm.appendChild(el("span", null, "Animatsiyalarni kamaytirish")); calm.appendChild(cs);
    function paintCalm(){ var on = document.documentElement.classList.contains("calm"); cs.classList.toggle("on", on); calm.setAttribute("aria-checked", on ? "true" : "false"); }
    calm.onclick = function(){ var on = document.documentElement.classList.toggle("calm"); lsSet("uniroad-calm", on ? "1" : ""); paintCalm(); }; paintCalm(); c2.appendChild(calm);

    /* 3. Reminders */
    var BELL = {sub:"Muddatlar kalendaringizga o'zi tushadi va yangilanadi", href:"#bildirishnomalar"};
    if(!pub){
      var c3 = card("Eslatmalar"), FD = favDeadlines();
      remindSeg(c3);
      c3.appendChild(el("p", "set-n", "Bir nechtasini tanlash mumkin. Yuklab olinadigan kalendar fayliga tegishli. Obuna kalendarida eslatma 7 kun va 1 kun oldin, soat 9:00 ga qo'yilgan."));
      row(c3, "download", "Muddatlarni kalendarga qo'shish", {sub: FD.length ? FD.length + " ta muddat" : "Avval universitet saqlang", onclick:function(){ if(!FD.length){ go("davlatlar"); return; } icsDownload(FD.map(function(x){ return {title:uName(x.u) + ": " + x.x.label, d:x.d, details:x.x.label + " (" + x.x.date + ")"}; }), "uniroad-muddatlar"); }});
      row(c3, "bell", "Kalendarga obuna va bildirishnomalar", BELL);
      if(evList().length) row(c3, "chat", "Jonli efirlar", {href:"#efirlar"});
    }

    /* 4. Saved data: backup, restore, delete */
    var c4 = card("Ma'lumotlarim"), dm = docsMeter();
    if(pub) c4.classList.add("wide"); else c4.appendChild(el("p", "set-n", FAV.length + " universitet · " + Object.keys(TR).length + " ariza kuzatuvda · " + (dm ? dm.done + "/" + dm.all : "0") + " hujjat belgilangan"));
    c4.appendChild(el("p", "set-n", "Telefon almashtirsangiz, zaxira faylini yuklab oling va yangi qurilmada shu yerdan tiklang."));
    row(c4, "download", "Zaxira nusxasini yuklab olish", {onclick:function(){ var o = {app:"uniroad", v:1, saved:new Date().toISOString(), data:{}}; LS.keys().forEach(function(k){ o.data[k] = LS.getItem(k); });
      var a = el("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(o)], {type:"application/json"})); a.download = "uniroad-zaxira-" + todayStr().replace(/\./g, "-") + ".json"; document.body.appendChild(a); a.click(); setTimeout(function(){ a.remove(); }, 500); toast("Zaxira fayli yuklandi. Uni xavfsiz joyda saqlang."); }});
    var fi = el("input"); fi.type = "file"; fi.accept = ".json,application/json"; fi.hidden = true; main.appendChild(fi);
    fi.onchange = function(){ var f = fi.files && fi.files[0]; if(!f) return; var r = new FileReader(); r.onload = function(){ try{ var o = JSON.parse(r.result); if(!o || (o.app !== "uniroad" && o.app !== OLDP) || typeof o.data !== "object") throw 0; var n = 0; Object.keys(o.data).forEach(function(k){ var nk = k.indexOf(OLDP + "-") === 0 ? "uniroad-" + k.slice(OLDP.length + 1) : k; if(/^uniroad-/.test(nk) && typeof o.data[k] === "string"){ LS.setItem(nk, o.data[k]); n++; } }); toast(n + " ta yozuv tiklandi. Sahifa yangilanmoqda…"); setTimeout(function(){ location.reload(); }, 1200); }catch(e){ toast("Bu fayl Uniroad zaxirasi emas."); } }; r.readAsText(f); };
    row(c4, "upload", "Zaxiradan tiklash", {onclick:function(){ fi.click(); }});
    row(c4, "trash", "Barcha ma'lumotlarimni o'chirish", {danger:true, onclick:function(){ if(!confirm(T("Rejangiz, ariza holatlari, belgilangan hujjatlar va test javoblari shu qurilmadan o'chiriladi. Davom etasizmi?"))) return; SY.on = false; sySet(null); LS.keys().forEach(function(k){ LS.removeItem(k); }); try{ Object.keys(localStorage).forEach(function(k){ if(k.indexOf("uniroad") === 0 || k.indexOf(OLDP) === 0) localStorage.removeItem(k); }); }catch(e){} toast("Ma'lumotlar o'chirildi."); setTimeout(function(){ location.hash = ""; location.reload(); }, 900); }});

    /* 5. Help and privacy */
    var c5 = card("Yordam"); c5.classList.add("wide"); var hl = el("div", "set-rows"); c5.appendChild(hl);
    if(pub) row(hl, "bell", "Yangiliklar", {href:"#yangiliklar"});
    row(hl, "send", "Telegram'da yozish", {sub:tgName(), href:tgUrl()});
    row(hl, "help", "Muammo haqida xabar berish", {sub:"Xato yoki ishlamayotgan joy", href:"#xabar?tur=xato"});
    row(hl, "chat", "Fikr yoki taklif bildirish", {href:"#xabar?tur=taklif"});
    row(hl, "share", "Do'stlarga ulashish", {onclick:function(){ var u = location.origin + location.pathname, t = "Uniroad: chet elda o'qish, o'zbek tilida"; if(navigator.share) navigator.share({title:t, url:u}).catch(function(){}); else window.open("https://t.me/share/url?url=" + encodeURIComponent(u) + "&text=" + encodeURIComponent(t), "_blank", "noopener"); }});
    if(plansOn() && !pub) row(hl, "wallet", "To'lov", {sub: plans().map(function(p){ return p.name; }).join(" · "), href: "#tariflar"});
    if(!pub) row(hl, "user", "Shaxsiy profil", {href:"#hisob"});
    row(hl, "users", "Biz haqimizda", {href:"#biz-haqimizda"});
    row(hl, "shield", "Maxfiylik siyosati", {sub:"Reklama va kuzatuv kodi yo'q", href:"#maxfiylik"});
    main.appendChild(el("p", "st-ver", "Uniroad · ma'lumotlar " + (S.site.updated || "") + " holatiga"));
    footer(main);
  }

  /* ================= TEMPLATES (PDF + Word) ================= */
  var TPL = [
    ["cv-shablon", "doc", "CV shabloni", "Ingliz tilida, Europass uslubida. 1-qadam: universitetga ariza", "s1"],
    ["motivatsion-xat-tuzilmasi", "text", "Motivatsion xat: tuzilma va namunalar", "5 bo'lim, namuna jumlalar va ko'p xatolar", "s1"],
    ["homiy-xati", "wallet", "Homiylik va e'tirozsizlik xati", "Viza uchun: ota-ona yoki homiy imzolaydi. 5-qadam", "s4"],
    ["oila-hujjatlari-royxati", "checklist", "Stipendiya uchun oila hujjatlari ro'yxati", "Tarjimonga berish va belgilab borish uchun. 6-qadam", "s5"]
  ];
  var TSFX = LANG === "kk" || LANG === "tg" || LANG === "tr" ? "-" + LANG : ""; // Kazakh templates are adapted to Kazakhstan (scripts/build_templates.py)
  function tplView(main){
    var H = hero({cls:"compact", narrow:true});
    H.appendChild(kicker("doc", "Bepul · Word va PDF"));
    H.appendChild(heroTitle("Hujjat shablonlari"));
    H.appendChild(el("p", "lead", "Yuklab oling, [ ] ichidagilarni o'zingiznikiga almashtiring. Word faylini tahrirlaysiz, PDF esa ko'rish va chop etish uchun."));
    var g = el("div", "tpl-grid");
    TPL.forEach(function(t){
      var c = el("article", "tpl");
      var hd = el("div", "tpl-h"); var i = el("span", "ic"); i.appendChild(ic(t[1])); hd.appendChild(i); var tx = el("div"); tx.appendChild(el("b", null, t[2])); tx.appendChild(el("small", null, t[3])); hd.appendChild(tx); c.appendChild(hd);
      var bx = el("div", "ic-btns");
      var w = btn("navy", "download", "Word", "media/shablonlar/" + t[0] + TSFX + ".docx"); w.setAttribute("download", ""); bx.appendChild(w);
      var pd = btn("line", "download", "PDF", "media/shablonlar/" + t[0] + TSFX + ".pdf"); pd.setAttribute("download", ""); bx.appendChild(pd);
      c.appendChild(bx); g.appendChild(c);
    });
    main.appendChild(g);
    main.appendChild(rowBtn("text", "Motivatsion xatni shu yerda yozing", "8 ta savol: sayt xat qoralamasini tuzib beradi", "g", "#xat"));
    main.appendChild(callout({style:"info", text:"Shablonlar namunadir. Har bir universitet va elchixonaning amaldagi talabini tekshiring: masalan, homiylik xati uchun tarjima yoki notarial tasdiq kerakligi."}));
    footer(main);
  }

  /* ================= MOTIVATION LETTER BUILDER ================= */
  var XQ = [
    ["name", "Ismingiz va familiyangiz", "Aziz Karimov", false],
    ["prog", "Dastur nomi", "Economics and Management", false],
    ["uni", "Universitet", "University of Turin", false],
    ["story", "Bu yo'nalishga qanday qiziqib qoldingiz? Haqiqiy voqea yozing", "When I helped my father plan the budget of his small shop, I realised…", true],
    ["prep", "Nimalar qilgansiz: fanlar, loyiha, olimpiada, ish", "I took part in the regional economics olympiad and built a simple sales tracker in Excel…", true],
    ["result", "Bundan nima natija yoki ko'nikma oldingiz", "I learned to work with data and present results clearly…", true],
    ["whyuni", "Nega aynan shu universitet? 2 ta aniq sabab", "its course in development economics and the chance to join the …", true],
    ["whyit", "Nega aynan shu davlat?", "Italy combines strong public universities with…", true],
    ["goal", "O'qishdan keyingi maqsadingiz", "work in a bank's risk department and later help small businesses in Uzbekistan…", true]
  ];
  var XA = {};
  try{ XA = JSON.parse(LS.getItem("uniroad-xat") || "{}") || {}; }catch(e){ XA = {}; }
  function xatText(){
    function v(k, d){ return str(XA[k]) || "[" + d + "]"; }
    function s(t){ t = str(t); return t && !/[.!?]$/.test(t) ? t + "." : t; }
    return "Dear Admissions Committee,\n\n" +
      "I am writing to apply for the " + v("prog", "Programme") + (/programme|program|degree|course/i.test(str(XA.prog)) ? "" : " programme") + " at " + v("uni", "University") + ". " + s(v("story", "A real moment that brought you to this field")) + "\n\n" +
      "Since then, I have worked to build a solid foundation for this path. " + s(v("prep", "Subjects, projects, olympiads, work")) + " " + s(v("result", "What you learned or achieved")) + "\n\n" +
      "I am applying to " + v("uni", "University") + " because of " + s(v("whyuni", "Two concrete reasons")) + " " + s(v("whyit", "Why this country")) + "\n\n" +
      "After graduating, I plan to " + s(v("goal", "Your goal")) + " I believe this programme is the right next step towards that goal, and I would be proud to contribute to the academic community at " + v("uni", "University") + ".\n\n" +
      "Thank you for considering my application.\n\nSincerely,\n" + v("name", "Full name");
  }
  function xatView(main){
    var H = hero({cls:"compact"});
    H.appendChild(kicker("text", "Bepul · 10 daqiqa"));
    H.appendChild(heroTitle("Motivatsion xat konstruktori"));
    H.appendChild(el("p", "lead", "Savollarga ingliz tilida javob bering: sayt ularni to'g'ri tuzilmadagi xatga yig'adi. Keyin xatni o'zingiz tahrirlaysiz va boyitasiz."));
    var lay = el("div", "split xat-split"), colA = el("div", "split-main"), colB = el("aside", "split-side"); lay.appendChild(colA); lay.appendChild(colB); main.appendChild(lay);
    var f = el("section", "card"); f.appendChild(el("h2", "card-t", "Savollar")); f.appendChild(el("p", "note", "Javoblar faqat shu qurilmada saqlanadi. O'zbekcha yozsangiz ham bo'ladi, keyin tarjima qilasiz."));
    var form = el("div", "form");
    var out = el("textarea", "xat-out"); out.rows = 22; out.setAttribute("aria-label", "Xat qoralamasi");
    var wc = el("p", "note");
    function upd(){ out.value = xatText(); var n = out.value.split(/\s+/).filter(Boolean).length; wc.textContent = n + " so'z · odatda 400–700 so'z (universitet chegarasini tekshiring)"; try{ LS.setItem("uniroad-xat", JSON.stringify(XA)); }catch(e){} }
    XQ.forEach(function(q){
      var l = el("label", "fld"); l.appendChild(el("span", null, q[1]));
      var i = q[3] ? el("textarea") : el("input"); if(q[3]) i.rows = 3; else i.type = "text";
      i.placeholder = q[2]; i.value = str(XA[q[0]]); i.oninput = function(){ XA[q[0]] = i.value; upd(); };
      l.appendChild(i); form.appendChild(l);
    });
    f.appendChild(form); colA.appendChild(f);
    var o = el("section", "card"); o.appendChild(el("h2", "card-t", "Xat qoralamasi")); o.appendChild(out); o.appendChild(wc);
    var bx = el("div", "ic-btns");
    var cp = btn("navy", "doc", "Nusxalash", null, function(){ copyText(out.value).then(function(){ toast("Xat nusxalandi."); }); }); bx.appendChild(cp);
    var dl = btn("line", "download", "Word'da yuklab olish", null, function(){
      var h = "<html><head><meta charset='utf-8'></head><body style=\"font-family:Calibri;font-size:11pt\">" + out.value.split("\n").map(function(l){ return "<p>" + l.replace(/&/g, "&amp;").replace(/</g, "&lt;") + "</p>"; }).join("") + "</body></html>";
      var a = el("a"); a.href = URL.createObjectURL(new Blob(["﻿" + h], {type:"application/msword"})); a.download = "motivatsion-xat.doc"; document.body.appendChild(a); a.click(); setTimeout(function(){ a.remove(); }, 400); });
    bx.appendChild(dl); o.appendChild(bx);
    o.appendChild(callout({style:"warn", text:"Bu faqat qoralama. Xatni o'z so'zlaringiz bilan boyiting, aniq misollar qo'shing va universitet nomini tekshiring: komissiya umumiy shablonni darhol sezadi."}));
    if(plansOn()) o.appendChild(rowBtn("star", "Xatingizni biz tekshirib beraylikmi?", "Plus tarifida yoki alohida xizmat sifatida", null, "#tariflar"));
    colB.appendChild(o);
    upd();
    main.appendChild(rowBtn("doc", "Boshqa shablonlar", "CV, homiylik xati, oila hujjatlari ro'yxati", null, "#shablonlar"));
    footer(main);
  }

  /* ================= COMPARE universities ================= */
  var CMP = [];
  try{ CMP = JSON.parse(LS.getItem("uniroad-cmp") || "[]") || []; }catch(e){ CMP = []; }
  function saveCmp(){ try{ LS.setItem("uniroad-cmp", JSON.stringify(CMP)); }catch(e){} }
  /* two or more chosen during this visit: a bar with the names and the way to the comparison, on the pages where universities are chosen */
  var CMPB = false;
  function cmpBar(){
    var o = document.querySelector(".cmp-bar"), v = lastView.split(":")[0], L = CMP.map(uniById).filter(Boolean); if(o) o.remove();
    var show = CMPB && L.length > 1 && /^(unis|usearch|uni|cuni|country)$/.test(v) && MODE !== "public"; document.documentElement.classList.toggle("has-cmpb", show); if(!show) return;
    var b = el("div", "cmp-bar no-print"), w = el("div", "cb-l"), g = el("a", "btn gold go-cmp"); b.setAttribute("role", "region"); b.setAttribute("aria-label", "Taqqoslash"); g.href = "#taqqoslash"; g.appendChild(el("span", null, L.length + " ta universitetni taqqoslash"));
    L.forEach(function(u){ var c = el("span", "cb-u"), x = el("button", "iconbtn"); c.appendChild(el("span", null, uName(u))); x.type = "button"; x.setAttribute("aria-label", T("Olib tashlash") + ": " + uName(u)); x.appendChild(ic("x")); x.onclick = function(){ CMP.splice(CMP.indexOf(u.id), 1); saveCmp(); cmpPaint(); }; c.appendChild(x); w.appendChild(c); });
    b.appendChild(w); b.appendChild(g); document.body.appendChild(b);
  }
  function cmpPaint(){ Array.prototype.forEach.call(document.querySelectorAll(".btn[data-cmp]"), function(b){ if(b.paint) b.paint(); }); var n = document.querySelector("a[data-cmpn]"); if(n){ n.hidden = !CMP.length; n.lastChild.textContent = "Taqqoslash (" + CMP.length + "/3)"; } cmpBar(); }
  function cmpBtn(u, cls){
    var b = el("button", "btn " + (cls || "glass")); b.type = "button";
    function paint(){ var on = CMP.indexOf(u.id) >= 0; b.textContent = ""; b.appendChild(el("span", null, on ? "Taqqoslashda" : "Taqqoslash")); b.appendChild(ic(on ? "check" : "list")); b.setAttribute("aria-pressed", on ? "true" : "false"); }
    b.dataset.cmp = u.id; b.paint = paint;
    b.onclick = function(){ var i = CMP.indexOf(u.id), out = null; if(i >= 0) CMP.splice(i, 1); else { if(CMP.length >= 3) out = uniById(CMP.shift()); CMP.push(u.id); CMPB = true; } saveCmp(); cmpPaint(); if(!out && i < 0 && CMP.length > 1) return; toast(out ? "3 tadan ko'p bo'lmaydi: " + uName(out) + " o'rniga qo'shildi" : i < 0 ? "Taqqoslashga qo'shildi (" + CMP.length + "/3)" : "Taqqoslashdan olindi"); };
    paint(); return b;
  }
  /* add a university from any country; the visitor's own country does not change */
  function uniPick(done){
    openDlg("Universitet qo'shish", function(b){
      var favs = FAV.map(uniById).filter(function(u){ return u && CMP.indexOf(u.id) < 0; }), cur = favs.length ? "me" : curC() || "italiya", q = "";
      var ch = el("div", "chips one"), sb = searchBox("Universitet nomi", "", function(v){ q = norm(v).trim(); list(); }), box = el("div", "pk-l"); [ch, sb.node, box].forEach(function(x){ b.appendChild(x); });
      function chips(){
        ch.textContent = ""; (favs.length ? ["me"] : []).concat(COPEN).forEach(function(c){ var on = c === cur, x = el("button", "chipf" + (on ? " on" : "")); x.type = "button"; x.setAttribute("aria-pressed", on ? "true" : "false"); x.appendChild(c === "me" ? ic("heart") : flag(c)); x.appendChild(el("span", null, c === "me" ? "Saqlangan" : CM[c].name)); x.onclick = function(){ cur = c; chips(); ch.querySelector(".on").focus({preventScroll:true}); list(); }; ch.appendChild(x); if(on) setTimeout(function(){ ch.scrollLeft = x.offsetLeft - ch.offsetLeft - 40; }, 0); });
      }
      function list(){
        var hold = cur, miss = ["photos"].concat(cur === "italiya" || cur === "me" ? [] : CM[cur].file).filter(function(n){ return !LZok[n]; }); box.textContent = "";
        if(miss.length){ box.appendChild(el("p", "pc-n", "Yuklanmoqda…")); need(miss).then(function(){ if(cur === hold) list(); }); return; }
        var L = (cur === "me" ? favs : cUnis(cur)).filter(function(u){ return CMP.indexOf(u.id) < 0 && (!q || norm([u.short, u.official, u.name, uPlace(u), T(uPlace(u))].join(" ")).indexOf(q) >= 0); });
        L.forEach(function(u){ var p = el("span", "opt-i"); p.appendChild(uniPic(u)); box.appendChild(optRow(p, uName(u), uPlace(u), false, function(){ closeDlg(); done(u.id); })); });
        if(!L.length) box.appendChild(el("p", "pc-n", "Bunday universitet topilmadi."));
      }
      chips(); list();
    });
  }
  function compareView(main){
    var H = hero({cls:"compact"}); H.appendChild(heroTitle("Universitetlarni taqqoslash"));
    H.appendChild(el("p", "lead", "Uchtagacha universitetni yonma-yon ko'ring. Turli davlatlardan ham tanlash mumkin."));
    main.appendChild(cmpTabs("taqqoslash"));
    var lv = lvlPref(), lvb = el("div", "seg cmp-lv"); lvb.setAttribute("role", "group"); lvb.setAttribute("aria-label", "Ta'lim darajasi");
    [["ba", "Bakalavr"], ["ma", "Magistratura"]].forEach(function(x){ var b = el("button", null, x[1]); b.type = "button"; b.dataset.v = x[0]; b.onclick = function(){ lv = x[0]; draw(); }; lvb.appendChild(b); }); main.appendChild(lvb);
    var slots = el("div", "cmp-slots"), quick = el("div", "cmp-q"), box = el("div"); [slots, quick, box].forEach(function(x){ main.appendChild(x); });
    function add(id){ if(CMP.indexOf(id) < 0 && CMP.length < 3) CMP.push(id); saveCmp(); draw(true); }
    function cell(v, small, extra){ var d = el("div", "fv"); if(str(v)) d.appendChild(el("b", null, v)); if(str(small)) d.appendChild(el("small", null, small)); arr(extra).forEach(function(x){ if(x) d.appendChild(x); }); return d; }
    function more(href){ var a = el("a", "slink", "Batafsil"); a.href = href; return a; }
    var ROWS = [
      ["Kontrakt", function(u){ var e = uCur(u) !== "EUR" ? feeEur(u) : 0; return cell(uFee(u) || "Oila daromadiga qarab", u.fs ? "2 × " + perSem(u) + " / semestr" : e ? "≈ " + String(Math.round(e / 100) * 100).replace(/\B(?=(\d{3})+$)/g, " ") + " €" + (/[–-]|dan/.test(str(u.feeShort)) ? " dan" : "") : ""); }],
      ["Magistratura kontrakti", function(u){ return cell((u.pg || {}).sum); }, function(u){ return u.pg; }],
      ["Foundation yili", function(u){ return cell(u.fnd && (u.fnd.sum || "Topmadik")); }, function(u){ return (u.fnd || {}).sum; }],
      ["Ariza muddati", function(u){ var n = uniNext(u, lv), l = n && el("span", "left" + (daysLeft(n.d) <= 14 ? " soon" : ""), leftLabel(daysLeft(n.d))); return cell(uDue(u, lv), n && n.x.label, [l]); }],
      ["Kirish talabi", function(u){ var IT = u.c === "italiya", r = str(u.req) || (IT ? str(u.english) : ""), d = cell(r || "Rasmiy saytda", r && u.reqNote, [more(IT ? "#uni-" + u.id + "/qabul" : uHref(u))]), n = d.querySelector("small"); if(n) n.className = "n"; return d; }],
      ["Qayerga topshiriladi", function(u){
        if(u.c !== "italiya") return cell("", "", [el("p", null, u.apply || "Rasmiy saytda")]);
        var f = el("small"); f.appendChild(el("span", null, "Ariza to'lovi")); f.appendChild(document.createTextNode(": ")); f.appendChild(el("span", null, u.fee || "Rasmiy saytda")); return cell(u.portalLabel || host(safeUrl(u.applyUrl)), "", [f]);
      }],
      ["Ingliz tilidagi dasturlar", function(u){ return cell(u.c === "italiya" ? (enN(u) ? enN(u) + " ta" : "Rasmiy saytda") : u.c === "buyuk-britaniya" ? u.cn ? (u.cn[2] ? "Kamida " : "") + (u.cn[0] + u.cn[1]) + " ta kurs" : "Hammasi" : u.en ? "Bor" : "Rasmiy saytda"); }],
      ["Stipendiya", function(u){
        if(u.c === "italiya"){ var a = dsuFor(u.city); return cell(a ? (a.own ? "Universitetning o'zi" : a.name) : "", "", [more("#stipendiya")]); }
        var own = arr((S[CM[u.c].file] || {}).scholarships).filter(function(x){ return str(x.name).indexOf(uName(u)) >= 0; }).map(function(x){ return x.name; }), l = el("a", "slink", "Davlatdagi stipendiyalar"); l.href = "#" + CM[u.c].grants;
        return cell(u.sh ? "Stipendium Hungaricum" : own[0], (u.sch || {}).text, [l]);
      }],
      ["Turi", function(u){ return cell(u.category || "Universitet", u.rg ? "Russell Group" : u.carrier || u.type); }],
      ["Oxirgi tekshiruv", function(u){ return cell(u.checked || u.admUpdated, "", [srcLink([].concat(u.src || [])[0] || (arr(u.sources)[0] || {}).url || u.web)]); }]
    ];
    function draw(focus){
      var L = CMP.map(uniById).filter(Boolean); if(L.length !== CMP.length && !LOADFAIL.length){ CMP = L.map(function(u){ return u.id; }); saveCmp(); }
      slots.textContent = quick.textContent = box.textContent = ""; lvb.hidden = !L.length; Array.prototype.forEach.call(lvb.children, function(b){ var on = b.dataset.v === lv; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on ? "true" : "false"); });
      slots.appendChild(el("span", "cmp-n", "Tanlandi: " + L.length + " / 3"));
      L.forEach(function(u){
        var k = el("div", "cmp-s"), pic = el("div", "cs-i"), t = el("div", "txt"), a = el("a", null, uName(u)), p = el("small"), x = el("button", "iconbtn"); a.href = uHref(u); pic.appendChild(uniPic(u)); pic.appendChild(flag(u.c)); t.appendChild(a);
        p.appendChild(el("span", null, uPlace(u))); p.appendChild(document.createTextNode(", ")); p.appendChild(el("span", null, CM[u.c].name)); t.appendChild(p);
        x.type = "button"; x.setAttribute("aria-label", T("Olib tashlash") + ": " + uName(u)); x.title = T("Olib tashlash"); x.appendChild(ic("x")); x.onclick = function(){ CMP.splice(CMP.indexOf(u.id), 1); saveCmp(); draw(true); }; [pic, t, x].forEach(function(y){ k.appendChild(y); }); slots.appendChild(k);
      });
      for(var i = L.length; i < 3; i++){ var ad = el("button", "cmp-add"); ad.type = "button"; ad.appendChild(ic("add")); ad.appendChild(el("span", null, "Universitet qo'shish")); ad.onclick = function(){ uniPick(add); }; slots.appendChild(ad); }
      var fv = L.length < 3 ? FAV.map(uniById).filter(function(u){ return u && CMP.indexOf(u.id) < 0; }) : [];
      function offer(title, us){ quick.appendChild(el("p", null, title)); var cs = el("div", "chips"); us.forEach(function(u){ var b = el("button", "chipf"); b.type = "button"; b.appendChild(flag(u.c)); b.appendChild(el("span", null, uName(u))); b.appendChild(ic("add")); b.onclick = function(){ add(u.id); }; cs.appendChild(b); }); quick.appendChild(cs); }
      if(fv.length) offer("Saqlanganlardan qo'shing", fv.slice(0, 8));
      if(L.length){
        var pad = [null, null].slice(0, 3 - L.length), t = cmpTable(L.map(function(u){ return cmpHead(u.c, uName(u), uHref(u)); }).concat(pad)); t.node.classList.add("un"); t.node.style.setProperty("--n", L.length);
        ROWS.forEach(function(r){ if(r[2] && !L.some(r[2])) return; t.row(r[0] === "Kontrakt" && L.every(function(u){ return u.pg; }) ? "Bakalavr kontrakti" : r[0], L.map(r[1]).concat(pad)); });
        t.row("", L.map(function(u){ var h = uniApplyUrl(u); return h ? btn("gold", "link", "Ariza sahifasi", h) : null; }).concat(pad), "act"); box.appendChild(t.node);
        box.appendChild(el("p", "note", "Muddat: tanlangan darajaning eng yaqin sanasi. Qaysi dasturga tegishli bo'lsa, ostida yozilgan. Boshqa dasturning sanasi boshqacha bo'lishi mumkin."));
        var rn = rateNote(L, "Narxlar yevroga o'girilgan:"); if(rn) box.appendChild(rn);
      }
      if(!fv.length && L.length < 2) need(REST).then(function(){
        if(!main.isConnected || CMP.length > 1 || quick.firstChild) return;
        offer("Har davlatdan bittadan: shulardan boshlashingiz mumkin", COPEN.map(function(x){ return topUnis(x, 1)[0]; }).filter(function(u){ return u && CMP.indexOf(u.id) < 0; }));
        quick.appendChild(el("p", "muted-note", "QS 2027 reytingida yuqori turganlari. Reyting yagona mezon emas: kontrakt, til va talabni ham solishtiring.")); quick.appendChild(el("p", "muted-note", "Universitet kartasidagi «Taqqoslash» tugmasi ham shu yerga qo'shadi."));
      }, function(){});
      if(focus){ var f = slots.querySelector(".cmp-add") || slots.querySelector(".cmp-s a"); if(f) f.focus({preventScroll:true}); }
    }
    draw();
  }

  /* ================= REVIEWS + FEEDBACK + SHARE ================= */
  function realReviews(uid){ return arr(S.reviews).filter(function(r){ return r && r.consent && str(r.text) && (!uid || r.uni === uid); }); }
  function reviewCard(r){
    var c = el("figure", "rev");
    var q = el("blockquote"); q.textContent = "«" + str(r.text) + "»"; c.appendChild(q);
    var f = el("figcaption"); var ph = safeUrl(r.photo);
    if(ph){ var im = el("img"); im.src = ph; im.alt = ""; im.loading = "lazy"; f.appendChild(im); } else f.appendChild(el("span", "rev-av", str(r.name).charAt(0).toUpperCase()));
    var t = el("span"); t.appendChild(el("b", null, r.name)); var u = uniById(r.uni);
    t.appendChild(el("small", null, [u ? (u.short || u.name) : "", r.program, r.year].filter(Boolean).join(" · "))); f.appendChild(t); c.appendChild(f);
    return c;
  }
  function copyText(t){
    function legacy(){ var a = el("textarea"); a.value = t; a.setAttribute("readonly", ""); a.style.position = "fixed"; a.style.opacity = "0"; document.body.appendChild(a); a.select(); var ok = false; try{ ok = document.execCommand("copy"); }catch(e){} a.remove(); return ok; }
    try{ if(navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(t).catch(function(){ legacy(); }); }catch(e){}
    legacy(); return Promise.resolve();
  }
  /* ================= NOTIFICATIONS: deadlines + news + calendar subscriptions =================
     No push service is needed: the bell shows what is new since the last visit, and calendar feeds (cal/*.ics,
     built by scripts/build_ics.py) put deadlines into the visitor's own calendar, which refreshes itself. */
  var NOTIF = null;
  try{ NOTIF = JSON.parse(LS.getItem("uniroad-notif") || "null"); }catch(e){ NOTIF = null; }
  if(!NOTIF || typeof NOTIF !== "object") NOTIF = {seen:"", ack:[]};
  if(!Array.isArray(NOTIF.ack)) NOTIF.ack = [];
  function saveNotif(){ try{ LS.setItem("uniroad-notif", JSON.stringify(NOTIF)); }catch(e){} }
  function isoDay(d){ return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  /* feeds exist in every language. In the private app they live behind a personal secret address (deploy/app-worker.js),
     because Google, Apple and Outlook read them without the visitor's login */
  var FEED = "", FEEDP = null, IN_TG = !!(window.Telegram && window.Telegram.WebApp && window.Telegram.WebApp.initData);
  function feedReady(){
    if(MODE !== "app") return Promise.resolve(true);
    if(!FEEDP) FEEDP = cfetch("api/feed").then(function(r){ return r.ok ? r.json() : null; }).then(function(d){ FEED = (d && str(d.base)) || ""; if(!FEED) FEEDP = null; return !!FEED; }).catch(function(){ FEEDP = null; return false; });
    return FEEDP;
  }
  function feedUrl(path){ return location.origin + location.pathname.replace(/[^/]*$/, "") + (MODE === "app" ? FEED : "cal/") + (LANG === "uz" ? "" : LANG + "/") + path.replace(/^cal\//, ""); }
  function feedLinks(path){ var h = feedUrl(path), w = h.replace(/^https?:/, "webcal:"); return {https:h, webcal:w, google:"https://calendar.google.com/calendar/render?cid=" + encodeURIComponent(w)}; }
  function feedCopy(path){ copyText(feedUrl(path)).then(function(){ toast("Obuna havolasi nusxalandi"); }); }
  /* fills the box once the feed address is known */
  function withFeed(box, fill){
    if(MODE !== "app" || FEED){ fill(); return; }
    feedReady().then(function(ok){ if(ok) fill(); else box.appendChild(el("p", "set-n", "Obuna havolasi ochilmadi. Internetni tekshirib, sahifani yangilang.")); });
  }
  /* subscribe buttons on calendar and university pages */
  function subLinks(path, name){
    var w = el("div", "sub-links"); w.setAttribute("role", "group"); w.setAttribute("aria-label", (name || "Muddatlar") + ": kalendarga obuna");
    withFeed(w, function(){
      var L = feedLinks(path);
      function one(tag, icon, label){ var a = el(tag, "sub-btn"); a.appendChild(ic(icon)); a.appendChild(el("span", null, label)); w.appendChild(a); return a; }
      var g = one("a", "cal", "Google (kompyuterda)"); g.href = L.google; g.target = "_blank"; g.rel = "noopener";
      if(!IN_TG) one("a", "cal", "iPhone / Outlook").href = L.webcal;
      var c = one("button", "link", "Havola"); c.type = "button"; c.onclick = function(){ feedCopy(path); };
    });
    return w;
  }
  function newsItems(){ return arr(S.news).map(function(n){ return {n:n, d:deadline(n.date)}; }).sort(function(a, b){ return (b.d || 0) - (a.d || 0); }); }
  /* the chosen country, saved universities and own dates; without a country, everything */
  function myEvents(){ var c = curC(); return calEvents().filter(function(x){ return x.fav || x.own || !c || x.c === c; }); }
  function myNews(){
    var c = curC(); return newsItems().filter(function(x){ var k = str(x.n.ctry) || "italiya"; return !c || c === k || FAV.some(function(id){ return (id.indexOf("/") < 0 ? "italiya" : id.split("/")[0]) === k; }); });
  }
  function urgentItems(days){
    return myEvents().map(function(x){ x.n = daysLeft(x.d); x.key = (x.own ? "o|" : x.fav ? "u|" : "c|") + x.date + "|" + x.tag + "|" + x.text; return x; }).filter(function(x){ return x.n >= 0 && x.n <= days; });
  }
  function isNewNews(x){
    if(!x.d) return false;
    if(NOTIF.seen) return isoDay(x.d) > NOTIF.seen;
    return daysLeft(x.d) >= -3; /* first visit: only the last few days */
  }
  function unreadCount(){
    var u = urgentItems(7).filter(function(x){ return NOTIF.ack.indexOf(x.key) < 0; }).length;
    var n = myNews().filter(isNewNews).length;
    return u + (NOTIF.seen ? n : Math.min(n, 3)); /* a first-time visitor is not greeted with a wall of badges */
  }
  function updateBell(){
    var n = 0; try{ n = unreadCount(); }catch(e){ n = 0; }
    Array.prototype.forEach.call(document.querySelectorAll('[data-sec="plan"] .bdg, .bell .bdg'), function(bd){ bd.hidden = !n; bd.textContent = n > 9 ? "9+" : String(n); bd.setAttribute("aria-label", n + " ta yangi eslatma"); });
  }
  /* how many days before; used by the settings page too */
  function remindSeg(c){
    var f = el("fieldset", "set-f"), g = el("div", "st-seg"); f.appendChild(el("legend", null, "Necha kun oldin eslatilsin?")); g.setAttribute("data-remind", "");
    [14, 7, 3, 1].forEach(function(v){ var b = el("button", null, String(v)); b.type = "button"; b.setAttribute("aria-label", T(v + " kun oldin"));
      b.onclick = function(){ var d = remindDays(), i = d.indexOf(v); if(i >= 0){ if(d.length === 1){ toast("Kamida bitta kun tanlangan bo'lsin."); return; } d.splice(i, 1); } else d.push(v); lsSet("uniroad-remind", d.sort(function(a, b){ return b - a; }).join(",")); paint(); };
      b._v = v; g.appendChild(b); });
    function paint(){ Array.prototype.forEach.call(g.children, function(b){ var on = remindDays().indexOf(b._v) >= 0; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on ? "true" : "false"); }); }
    paint(); f.appendChild(g); c.appendChild(f); return f;
  }
  var ALV = {feed:"", os:/Android/i.test(navigator.userAgent) ? "android" : /iPhone|iPad|iPod/i.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1) ? "ios" : "pc"};
  function notifView(main){
    var H = hero({cls:"compact"}); H.appendChild(heroTitle("Eslatmalar")); H.appendChild(el("p", "lead", "Yaqin muddatlar va yangiliklar bir joyda. Eslatmani telefoningizdagi kalendar beradi."));
    var cc = curC(), favs = FAV.map(uniById).filter(Boolean), box = el("div", "split alerts"), colA = el("div", "split-main"), colB = el("aside", "split-side"); colB.setAttribute("aria-label", "Telefoningizga eslatma");
    main.appendChild(box); box.appendChild(colA); box.appendChild(colB);

    /* 1. the nearest dates */
    var lst = el("div"), s1 = sec(secHead("Yaqin muddatlar", "Kalendar", "kalendar"), lst); s1.classList.add("al-due"); colA.appendChild(s1);
    function ahead(){ return myEvents().filter(function(x){ return daysLeft(x.d) >= 0; }); }
    function paint(){
      lst.textContent = ""; var E = ahead(), soon = E.filter(function(x){ return daysLeft(x.d) <= 14; }), later = E.slice(soon.length, Math.max(6, soon.length + 3)), many = E.some(function(x){ return x.c && E[0].c && x.c !== E[0].c; });
      if(soon.length) lst.appendChild(calList(soon, again, many)); else lst.appendChild(el("p", "al-none", "Keyingi 14 kunda muddat yo'q."));
      if(later.length){ lst.appendChild(el("h3", "mini-h", "Keyinroq")); lst.appendChild(calList(later, again, many)); }
      if(!favs.length){ var a = el("a", "res-link"); a.href = "#" + (cc ? CM[cc].unis : "qidiruv"); a.appendChild(el("span", null, "Universitet saqlang: uning muddatlari ham shu yerga tushadi")); a.appendChild(ic("next")); lst.appendChild(a); }
    }
    function again(){ paint(); how(); updateBell(); }

    /* 2. the phone's own calendar */
    var card = el("section", "card al-card"), os = el("div", "st-seg al-os"), bd = el("div", "al-b"); colB.appendChild(card);
    card.appendChild(el("h2", null, "Telefoningizga eslatma")); card.appendChild(el("p", "pc-n", "Sayt o'zi xabar yubormaydi: sanalar kalendaringizga tushadi, eslatmani u beradi."));
    os.setAttribute("role", "group"); os.setAttribute("aria-label", "Qurilmangiz"); [["ios", "iPhone"], ["android", "Android"], ["pc", "Kompyuter"]].forEach(function(o){ var b = el("button", null, o[1]); b.type = "button"; b._v = o[0]; b.onclick = function(){ ALV.os = o[0]; how(); }; os.appendChild(b); });
    card.appendChild(os); card.appendChild(bd);
    var FEEDS = (cc ? [["cal/" + cc + ".ics", CM[cc].name]] : []).concat([["cal/muhim.ics", "Hamma davlatlar"]], favs.map(function(u){ return [uFeed(u), uName(u)]; }));
    if(!FEEDS.some(function(f){ return f[0] === ALV.feed; })) ALV.feed = FEEDS[0][0];
    function steps(L){ var ol = el("ol", "al-steps"); L.forEach(function(x){ ol.appendChild(el("li", null, x)); }); return ol; }
    function how(){
      Array.prototype.forEach.call(os.children, function(b){ var on = b._v === ALV.os; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on ? "true" : "false"); });
      bd.textContent = ""; var E = ahead(), ios = ALV.os === "ios";
      if(ALV.os === "android"){
        bd.appendChild(el("p", "al-p", "Google Kalendar ilovasi telefonda obunani ham, faylni ham qabul qilmaydi. Sanalarni bittalab qo'shasiz:"));
        bd.appendChild(steps(["Sana yonidagi kalendar belgisini bosing va «Google Kalendar»ni tanlang.", "Ochilgan oynada eslatma vaqtini tanlang va saqlang."]));
        if(E.length) bd.appendChild(btn("gold", "calplus", "Eng yaqin sanani qo'shish", null, function(){ calDialog(E[0]); }));
        bd.appendChild(el("p", "set-n", "Hamma sanani birdan qo'shish uchun shu sahifani kompyuterda oching.")); return;
      }
      var fg = el("div", "al-f"), row = el("div", "al-btns"); calcFld(fg, {n:"al-feed", label:"Qaysi sanalar?", val:ALV.feed, opts:FEEDS, on:function(v){ ALV.feed = v; how(); var s = bd.querySelector("select"); if(s) s.focus({preventScroll:true}); }}); bd.appendChild(fg); bd.appendChild(row);
      withFeed(row, function(){
        var L = feedLinks(ALV.feed), copy = btn(ios && IN_TG ? "gold" : "line", "link", "Havolani nusxalash", null, function(){ feedCopy(ALV.feed); });
        if(ios){ if(!IN_TG) row.appendChild(btn("gold", "bell", "Obuna bo'lish", L.webcal)); }
        else { row.appendChild(btn("gold", "cal", "Google Kalendar", L.google)); if(!IN_TG) row.appendChild(btn("line", "cal", "Outlook yoki Mac", L.webcal)); }
        row.appendChild(copy);
      });
      if(ios){
        var ADD = "«Add Calendar» → «Add Subscription Calendar» (ruscha: «Добавить календарь» → «Добавить подписной календарь»)";
        bd.appendChild(steps((IN_TG ? ["Havolani nusxalang va Kalendar ilovasida qo'shing: " + ADD + "."] : ["«Obuna bo'lish»ni bosing va tasdiqlang."]).concat("Kalendar nomi yonidagi ⓘ belgisini bosing va «Event Alerts» (ruscha: «Напоминания») yoqilganini tekshiring.", IN_TG ? [] : ["Tugma ochilmasa, havolani nusxalab, Kalendar ilovasida qo'shing: " + ADD + "."])));
        bd.appendChild(el("p", "set-n", "Eslatma har bir sanadan 7 kun va 1 kun oldin, soat 9:00 ga qo'yilgan. Biz sanani o'zgartirsak, kalendaringizda ham yangilanadi."));
      } else {
        bd.appendChild(steps(["Google Kalendar: eslatma vaqtini uning sozlamalarida o'zingiz belgilaysiz.", "Outlook: yangilangan sana 24 soatdan ham kechroq ko'rinishi mumkin.", "Tugma ochilmasa, havolani nusxalab, kalendaringizda «URL orqali qo'shish»ni tanlang."])).className = "al-steps al-notes";
      }
      if(!E.length) return;
      var fb = el("div", "al-file"); fb.appendChild(el("h3", null, "Yoki bitta fayl")); fb.appendChild(el("p", "set-n", "Ro'yxatdagi hamma sanalar, o'zingiz qo'shganlari ham. Keyin o'zi yangilanmaydi."));
      remindSeg(fb); fb.appendChild(btn("line", "download", "Faylni olish: " + E.length + " ta sana", null, function(){ icsDownload(ahead().map(calItem), "uniroad-muddatlar"); }));
      if(IN_TG) fb.appendChild(el("p", "set-n", "Telegram ichida fayl ochilmasa, obuna havolasidan foydalaning.")); bd.appendChild(fb);
    }
    paint(); how();

    /* 3. news about these countries */
    var NI = myNews();
    if(NI.length){
      var nl = el("div", "list");
      NI.slice(0, 4).forEach(function(x){
        var n = x.n, a = el("a", "lrow"), lk = safeUrl(n.link); a.href = lk || "#yangiliklar"; if(/^https:/.test(lk)){ a.target = "_blank"; a.rel = "noopener"; }
        var t = el("span", "txt"); t.appendChild(el("b", null, n.title)); t.appendChild(el("small", null, [n.tag, n.date].filter(Boolean).join(" · "))); a.appendChild(t);
        if(isNewNews(x)) a.appendChild(el("span", "tag new", "Yangi"));
        a.appendChild(ic(/^https:/.test(lk) ? "link" : "next", "chev")); nl.appendChild(a);
      });
      var s2 = sec(secHead("Yangiliklar", "Hammasi", "yangiliklar"), nl); s2.classList.add("al-news"); colA.appendChild(s2);
    }

    /* 4. where the dates and the calendar rules come from */
    var src = el("div"); src.appendChild(el("p", null, "Muddatlar har hafta rasmiy manbalardan AI yordamida qayta tekshiriladi: Italiya to'liq, qolgan 4 davlat universitetlari navbat bilan. Har bir universitet sahifasida oxirgi tekshirilgan sana yozilgan. Har bir sana rasmiy manba bilan tasdiqlanganidan keyingina qo'shiladi. Oxirgi yangilanish: " + (S.site.updated || "—") + "."));
    srcList(src, "Kalendar qoidalari manbasi (23.12.2026 da tekshirildi)", [{label:"Google Calendar Help: obuna faqat kompyuterda", url:"https://support.google.com/calendar/answer/37100"}, {label:"Apple: iPhone'da obuna va Event Alerts", url:"https://support.apple.com/guide/iphone/use-multiple-calendars-iph3d1110d4/ios"}, {label:"Microsoft: Outlook'da obuna", url:"https://support.microsoft.com/en-us/office/import-or-subscribe-to-a-calendar-in-outlook-com-or-outlook-on-the-web-cff1429c-5af6-41ec-a5b4-74f2c278e98c"}]);
    var fo = fold("al-src", "Sanalar qanday tekshiriladi?", src, false); fo.classList.add("al-src"); colA.appendChild(fo);

    /* everything shown here now counts as seen */
    NOTIF.seen = isoDay(TODAY); NOTIF.ack = urgentItems(7).map(function(x){ return x.key; }); saveNotif();
    setTimeout(updateBell, 0);
  }

  /* ================= CONTACT: "Uniroad admin bilan bog'lanish" =================
     big card on the pages where people decide (tariffs, parents, feedback, about),
     a floating Telegram button everywhere (expanded on those pages, compact elsewhere). */
  function contactCard(title, sub){
    var a = el("a", "tg-card"); a.href = tgUrl(); a.target = "_blank"; a.rel = "noopener";
    var av = el("span", "tg-av"); av.innerHTML = markSVG(); a.appendChild(av);
    var t = el("span", "tg-txt"); t.appendChild(el("small", null, "Telegram")); t.appendChild(el("b", null, title || "Uniroad admin bilan bog'lanish")); t.appendChild(el("span", "tg-sub", sub || tgName() + " · savol, maslahat va tariflar bo'yicha")); a.appendChild(t);
    var go = el("span", "tg-go"); go.appendChild(ic("tgplane")); go.appendChild(el("span", null, "Yozish")); a.appendChild(go);
    return a;
  }
  /* ================= PRIVACY POLICY (content/privacy.json) ================= */
  function privacyView(main){
    var P = S.privacy || {};
    function fill(t){ return str(t).replace(/\{telegram\}/g, tgName()).replace(/\{controller\}/g, str(P.controller) || "Uniroad loyihasi egasi"); }
    pageHead(main, P.title || "Maxfiylik siyosati", fill(P.lead));
    if(P.updated) main.appendChild(el("p", "muted-note", "Oxirgi yangilanish: " + P.updated));
    if(!LIVE) main.appendChild(callout({style:"info", text:"Hisob ochish hali yoqilmagan. Hisobga oid bo'limlar u ishga tushgan kundan amal qiladi."}));
    var art = el("article", "card policy");
    arr(P.sections).forEach(function(x){
      art.appendChild(el("h2", null, str(x.h)));
      art.appendChild(paras(fill(x.p)));
      var ls = arr(x.links).filter(function(l){ return safeUrl(l.url); });
      if(ls.length){ var ul = el("ul", "policy-links"); ls.forEach(function(l){ var li = el("li"), a = el("a", null, str(l.label)); a.href = safeUrl(l.url); a.target = "_blank"; a.rel = "noopener"; li.appendChild(a); ul.appendChild(li); }); art.appendChild(ul); }
    });
    main.appendChild(art);
  }

  /* ================= FEEDBACK: problem report / suggestion / question -> Telegram (via relay) ================= */
  var FBK = [["xato","Muammo"],["taklif","Taklif"],["savol","Savol"],["fikr","Fikr"]];
  function feedbackForm(preset){
    var FB = window.UniroadFeedback, relay = relayOn();
    var c = el("section", "card fb");
    var form = el("form", "form fb-form"); form.noValidate = true;
    var d0 = FB ? FB.getDraft() : null;
    var st = { kind: (d0 && d0.kind) || preset || "xato" };
    if(FBK.map(function(k){ return k[0]; }).indexOf(st.kind) < 0) st.kind = "xato";

    /* type */
    var seg = el("div", "fb-seg"); seg.setAttribute("role", "radiogroup"); seg.setAttribute("aria-label", "Xabar turi");
    FBK.forEach(function(k){
      var b = el("button", "fb-k" + (st.kind === k[0] ? " on" : ""), k[1]); b.type = "button"; b.setAttribute("role", "radio"); b.setAttribute("aria-checked", st.kind === k[0] ? "true" : "false");
      b.onclick = function(){ st.kind = k[0]; Array.prototype.forEach.call(seg.children, function(x){ x.classList.remove("on"); x.setAttribute("aria-checked", "false"); }); b.classList.add("on"); b.setAttribute("aria-checked", "true"); tx.placeholder = PH[k[0]]; keep(); };
      seg.appendChild(b);
    });
    var lk = el("div", "fld"); lk.appendChild(el("span", null, "Turi")); lk.appendChild(seg); form.appendChild(lk);

    /* text */
    var PH = { xato:"Nima bo'ldi? Qaysi sahifada? Masalan: «Kalkulyatorda Hisoblash tugmasi ishlamayapti»", taklif:"Saytga nima qo'shsak foydali bo'ladi?", savol:"Savolingizni yozing: javobni Telegram orqali beramiz", fikr:"Sayt haqida fikringiz" };
    var MAX = 3000;
    var tx = el("textarea"); tx.id = "fb-text"; tx.rows = 6; tx.maxLength = MAX; tx.placeholder = PH[st.kind]; tx.setAttribute("aria-describedby", "fb-count");
    var l3 = el("label", "fld"); l3.htmlFor = "fb-text"; l3.appendChild(el("span", null, "Xabar")); l3.appendChild(tx);
    var cnt = el("small", "fld-h fb-count"); cnt.id = "fb-count"; l3.appendChild(cnt); form.appendChild(l3);

    /* optional contact */
    var ct = el("input"); ct.type = "text"; ct.id = "fb-contact"; ct.placeholder = "@username yoki +998… (ixtiyoriy)"; ct.autocomplete = "off"; ct.maxLength = 100;
    var l2 = el("label", "fld"); l2.htmlFor = "fb-contact"; l2.appendChild(el("span", null, "Javob olish uchun aloqa (ixtiyoriy)")); l2.appendChild(ct);
    l2.appendChild(el("small", "fld-h", "Bo'sh qoldirsangiz, xabar anonim boradi.")); form.appendChild(l2);

    /* honeypot: invisible to people, bots fill it */
    var hp = el("input"); hp.type = "text"; hp.name = "website"; hp.tabIndex = -1; hp.autocomplete = "off"; hp.className = "fb-hp"; hp.setAttribute("aria-hidden", "true"); form.appendChild(hp);

    /* what is sent */
    var det = el("details", "fb-what"); det.appendChild(el("summary", null, "Xabar bilan nima yuboriladi?"));
    var ul = el("ul"); ["Siz yozgan matn va tanlagan turingiz", "Aloqa: faqat o'zingiz yozsangiz", "Sayt versiyasi, sana va vaqt", "Qurilma turi va brauzer (masalan, «Android · Chrome»), til va ochiq sahifa"].forEach(function(t){ ul.appendChild(el("li", null, t)); });
    det.appendChild(ul); det.appendChild(el("p", null, "Ismingiz, telefoningiz yoki boshqa shaxsiy ma'lumot o'zingiz yozmaguningizcha yuborilmaydi. Xabar faqat Uniroad jamoasining Telegramiga boradi.")); var pv = el("a", null, "Maxfiylik siyosati"); pv.href = "#maxfiylik"; det.appendChild(pv);
    form.appendChild(det);

    var status = el("div", "fb-status"); status.setAttribute("role", "status"); status.setAttribute("aria-live", "polite"); form.appendChild(status);
    var row = el("div", "fb-actions");
    var sb = el("button", "btn gold fb-send"); sb.type = "submit"; var sl = el("span", null, relay ? "Yuborish" : "Telegram orqali yuborish"); sb.appendChild(sl); sb.appendChild(ic("send")); row.appendChild(sb);
    form.appendChild(row);
    if(!relay) form.appendChild(el("p", "note", "Avtomatik yuborish hali sozlanmagan: matn nusxalanadi va " + tgName() + " chati ochiladi."));

    /* draft: restore and keep */
    function say(kind, text, extra){ status.textContent = ""; status.className = "fb-status" + (kind ? " " + kind : ""); if(!text) return; status.appendChild(ic(kind === "ok" ? "check" : kind === "err" ? "stop" : "info")); var sp = el("span", null, text); if(extra) sp.appendChild(extra); status.appendChild(sp); }
    function count(){ var n = tx.value.length; cnt.textContent = n + " / " + MAX; cnt.classList.toggle("near", n > MAX * 0.9); }
    var kt = null;
    function keep(){ if(!FB) return; clearTimeout(kt); kt = setTimeout(function(){ FB.saveDraft({kind:st.kind, text:tx.value, contact:ct.value}); }, 250); }
    if(d0){
      tx.value = d0.text; ct.value = d0.contact || "";
      var del = el("button", "textbtn", "O'chirish"); del.type = "button";
      del.onclick = function(){ FB.clearDraft(); tx.value = ""; ct.value = ""; count(); say("", ""); tx.focus(); };
      var wrapD = el("span"); wrapD.appendChild(document.createTextNode(" ")); wrapD.appendChild(del);
      say("info", "Oldin yozgan qoralamangiz tiklandi.", wrapD);
    }
    count();
    tx.addEventListener("input", function(){ count(); keep(); if(status.classList.contains("err") && str(tx.value).length >= 3) say("", ""); });
    ct.addEventListener("input", keep);

    function manual(){ var lbl = (FBK.filter(function(k){ return k[0] === st.kind; })[0] || ["", ""])[1]; leadSheet("Uniroad sayti · " + lbl + (str(ct.value) ? " (aloqa: " + str(ct.value) + ")" : "") + ":\n" + str(tx.value)); }
    function tgBtn(r){ var b = el("button", "textbtn", "Telegram orqali qo'lda yuborish"); b.type = "button"; b.onclick = manual; var w = el("span"); w.appendChild(document.createTextNode(" ")); w.appendChild(b); if(r) w.appendChild(el("small", "fb-code", "Texnik kod: " + fbCode(r))); return w; }
    /* short technical reason, so the owner can tell what to fix in the Worker settings */
    function fbCode(r){
      var H = { network:"Worker'ga ulanib bo'lmadi (kod yangilanmagan, manzil xato yoki CORS)", bad_response:"Worker eski kod bilan ishlayapti", not_configured:"Worker'da BOT_TOKEN yoki CHAT_ID qo'shilmagan", key:"APP_KEY mos emas", origin:"bu sayt Worker'da ruxsat etilmagan", telegram_401:"BOT_TOKEN noto'g'ri yoki bekor qilingan", telegram_404:"BOT_TOKEN noto'g'ri", telegram_400:"CHAT_ID noto'g'ri yoki botda Start bosilmagan", telegram_403:"botda Start bosilmagan yoki bot bloklangan", telegram_unreachable:"Telegram'ga ulanib bo'lmadi", timeout:"javob kelmadi" };
      var c = str(r.code);
      return (r.status ? "HTTP " + r.status + (c ? " · " + c : "") : c || "—") + (H[c] ? " (" + H[c] + ")" : "");
    }
    function lock(on){ sb.disabled = on; sb.classList.toggle("busy", on); if(on) sb.setAttribute("aria-busy", "true"); else sb.removeAttribute("aria-busy"); sl.textContent = on ? "Yuborilmoqda…" : (relay ? "Yuborish" : "Telegram orqali yuborish"); tx.readOnly = on; ct.readOnly = on; }
    function onOnline(){ if(!document.body.contains(form)){ window.removeEventListener("online", onOnline); return; } if(status.classList.contains("warn")) say("info", "Internet qaytdi. Endi «Yuborish»ni bosishingiz mumkin."); }
    window.addEventListener("online", onOnline);

    form.onsubmit = function(e){
      e.preventDefault();
      if(sb.disabled) return;
      var text = str(tx.value);
      if(text.length < 3){ say("err", "Kamida bir necha so'z yozing."); tx.focus(); return; }
      if(FB) FB.saveDraft({kind:st.kind, text:tx.value, contact:ct.value});
      if(!relay || !FB){ manual(); return; }
      lock(true); say("", "");
      FB.send({kind:st.kind, text:text, contact:str(ct.value), hp:hp.value}).then(function(r){
        lock(false);
        if(r.ok){
          FB.clearDraft(); tx.value = ""; ct.value = ""; count();
          say("ok", "Yuborildi! Rahmat, xabaringiz Uniroad jamoasiga yetib bordi.");
          toast("Xabar yuborildi ✓");
          return;
        }
        if(r.reason === "busy") return;
        if(r.reason === "offline") say("warn", "Internet yo'q. Xabaringiz shu qurilmada qoralama sifatida saqlandi: internet qaytgach «Yuborish»ni bosing.");
        else if(r.reason === "timeout") say("err", "Server javob bermadi. Matn qoralamada saqlandi, birozdan keyin qayta urinib ko'ring.", tgBtn(r));
        else if(r.reason === "rate") say("warn", "Qisqa vaqtda juda ko'p xabar yuborildi. 10 daqiqadan keyin qayta urinib ko'ring. Matn saqlandi.");
        else say("err", "Xatolik: xabar yuborilmadi. Matn qoralamada saqlandi.", tgBtn(r));
      });
    };
    c.appendChild(form); return c;
  }
  /* ---------- a mistake on a page: what is wrong and, if known, what is right; the reader stays where they are. The text for the owner is Uzbek in every language ---------- */
  var ERT = [["narx", "Narx"], ["muddat", "Muddat"], ["talab", "Kirish talabi"], ["havola", "Havola ochilmaydi"], ["tarjima", "Tarjima"], ["boshqa", "Boshqa"]];
  function errBtn(label){ var b = el("button", "err-b"); b.type = "button"; b.appendChild(ic("stop")); b.appendChild(el("span", null, label || "Xato topdingizmi?")); b.onclick = errDlg; return b; }
  function errDlg(){
    var FB = window.UniroadFeedback, relay = relayOn() && !!FB, h1 = document.querySelector(".herozone h1, main h1"), what = h1 ? h1.textContent.replace(/\s+/g, " ").trim() : "", hash = location.hash || "#", kind = "";
    openDlg("Xato topdingizmi?", function(b){
      var f = el("form", "form er-f"), seg = el("div", "fb-seg er-seg"), tx = el("textarea"), l = el("label", "fld"), st = el("div", "fb-status"), sb = el("button", "btn gold fb-send"), sl = el("span", null, relay ? "Yuborish" : "Telegram orqali yuborish"), pr = el("p", "note"), pv = el("a", null, "Maxfiylik siyosati"), pg = el("p", "er-p"); f.noValidate = true;
      pg.appendChild(el("span", null, "Sahifa:")); pg.appendChild(document.createTextNode(" ")); var pn = el("b", null, what || "Uniroad"); pn.setAttribute("data-notr", ""); pg.appendChild(pn); f.appendChild(pg);
      seg.setAttribute("role", "radiogroup"); seg.setAttribute("aria-label", "Nima noto'g'ri?");
      ERT.forEach(function(k){ var x = el("button", "fb-k", k[1]); x.type = "button"; x.setAttribute("data-v", k[0]); x.setAttribute("role", "radio"); x.setAttribute("aria-checked", "false");
        x.onclick = function(){ kind = k[1]; Array.prototype.forEach.call(seg.children, function(y){ y.classList.toggle("on", y === x); y.setAttribute("aria-checked", y === x ? "true" : "false"); }); say(""); }; seg.appendChild(x); });
      var lk = el("div", "fld"); lk.appendChild(el("span", null, "Nima noto'g'ri?")); lk.appendChild(seg); f.appendChild(lk);
      tx.rows = 4; tx.maxLength = 1500; tx.placeholder = "Rasmiy sahifa havolasi bo'lsa, qo'shing"; l.appendChild(el("span", null, "To'g'risi qanday? (ixtiyoriy)")); l.appendChild(tx); f.appendChild(l);
      st.setAttribute("role", "status"); f.appendChild(st); sb.type = "submit"; sb.appendChild(sl); sb.appendChild(ic("send")); f.appendChild(sb);
      pr.appendChild(el("span", null, "Xabar bilan faqat sahifa manzili, qurilma va brauzer turi hamda til yuboriladi.")); pr.appendChild(document.createTextNode(" ")); pv.href = "#maxfiylik"; pr.appendChild(pv); f.appendChild(pr); b.appendChild(f);
      function text(){ return "Xato: " + (kind || "turi tanlanmagan") + "\nSahifa: " + (what ? what + " · " : "") + hash + " · til: " + LANG + (str(tx.value) ? "\n\n" + str(tx.value) : ""); }
      function say(k, t, hand){ st.textContent = ""; st.className = "fb-status" + (k ? " " + k : ""); if(!t) return; st.appendChild(ic("stop")); var sp = el("span", null, t); st.appendChild(sp); if(hand){ var m = el("button", "textbtn", "Telegram orqali qo'lda yuborish"); m.type = "button"; m.onclick = manual; sp.appendChild(document.createTextNode(" ")); sp.appendChild(m); } }
      function manual(){ var t = text(); closeDlg(); leadSheet("Uniroad sayti\n" + t); }
      f.onsubmit = function(e){
        e.preventDefault(); if(sb.disabled) return; if(!kind && str(tx.value).length < 3){ say("err", "Nima noto'g'ri ekanini tanlang yoki yozing."); return; } if(!relay){ manual(); return; }
        sb.disabled = true; sb.classList.add("busy"); sl.textContent = "Yuborilmoqda…"; say("");
        FB.send({kind:"xato", text:text()}).then(function(x){
          if(x.ok){ var ok = el("div", "er-ok"); ok.setAttribute("role", "status"); ok.appendChild(ic("check")); ok.appendChild(el("p", null, "Rahmat! Xabaringiz yetib bordi. Rasmiy sahifadan tekshiramiz.")); b.textContent = ""; b.appendChild(ok); var cl = btn("line", "x", "Yopish", null, closeDlg); b.appendChild(cl); cl.focus(); return; }
          sb.disabled = false; sb.classList.remove("busy"); sl.textContent = "Yuborish";
          say("err", x.reason === "offline" ? "Internet yo'q. Internet qaytgach yana yuboring." : x.reason === "rate" ? "Qisqa vaqtda juda ko'p xabar yuborildi. 10 daqiqadan keyin qayta urinib ko'ring." : "Xatolik: xabar yuborilmadi.", x.reason !== "offline");
        });
      };
    });
  }
  /* ================= CONSULTATION: three short steps or a quick question. Nothing is booked here: the time is agreed in Telegram.
     Price, length, reply time and the consultants come from content/about.json ("consult", "team"); while they are empty the page says so.
     The answers stay in memory only; the text the owner gets is Uzbek in every language ================= */
  var CTOP = { uni:"Universitet va dastur tanlash", ariza:"Ariza va hujjatlar", grant:"Stipendiya", viza:"Viza va pul isboti", boshqa:"Boshqa savol" };
  var CTIME = { a:["Ertalab", "9:00–12:00"], b:["Kunduzi", "12:00–17:00"], c:["Kechqurun", "17:00–21:00"] };
  var CLV = { ba:"Bakalavr", ma:"Magistratura", fy:"Foundation" };
  var CENG = { "0":"Hali sertifikat yo'q", "5.5":"IELTS 5.5", "6":"IELTS 6.0", "6.5":"IELTS 6.5", "7":"IELTS 7.0 va yuqori", x:"Boshqa sertifikat" };
  var CGR = { "90":"90% va yuqori", "80":"80–89%", "70":"70–79%", "60":"60–69%", "50":"60% dan past" };
  var CPAY = { "0":"To'lay olmayman", "3000":"3 000 € gacha", "6000":"6 000 € gacha", "15000":"15 000 € gacha", x:"Undan ko'p" };
  var CGNT = { must:"Ha, stipendiyasiz o'qiy olmayman", nice:"Bo'lsa yaxshi", no:"Shart emas" };
  var CVIA = { tg:["Telegram", "@username", "Telegram username yoki Telegram raqamingiz"], tel:["Telefon qo'ng'irog'i", "+998 90 123 45 67", "Raqamni davlat kodi bilan yozing"] };
  var CSF = null;
  function askRow(q){ var b = rowBtn("talk", "Konsultatsiyaga yozilish", "Savolingizni yozing, o'zimiz siz bilan bog'lanamiz", "g", "#konsultatsiya" + (q ? "?" + q : "")); b.classList.add("ask-row", "no-print"); return b; }
  function tzText(){ var m = -new Date().getTimezoneOffset(), a = Math.abs(m); return "UTC" + (m < 0 ? "-" : "+") + Math.floor(a / 60) + (a % 60 ? ":" + String(a % 60).padStart(2, "0") : ""); }
  /* one person of the team; without a person the place is kept and says that the details are coming */
  function teamCard(x){
    var c = el("article", "tm" + (x ? "" : " empty-tm")), ph = x && safeUrl(x.photo), av = el("div", "tm-ph"), t = el("div", "tm-t"), langs, tg;
    if(ph){ var im = el("img"); im.src = ph; im.alt = ""; im.loading = "lazy"; av.appendChild(im); } else av.innerHTML = markSVG(); c.appendChild(av); c.appendChild(t);
    if(!x){ t.appendChild(el("h3", null, "Konsultant")); t.appendChild(el("p", null, "Ismi, surati va tajribasi tez orada shu yerda chiqadi.")); return c; }
    var h = el("h3", null, x.name); h.setAttribute("data-notr", ""); t.appendChild(h); if(str(x.role)) t.appendChild(el("p", "tm-r", x.role)); if(str(x.about)) t.appendChild(el("p", null, x.about));
    langs = str(x.langs); if(langs) t.appendChild(el("p", "tm-l", langs)); tg = tgHandle(x.telegram); if(tg) t.appendChild(outLink("@" + tg, "https://t.me/" + tg)); return c;
  }
  function team(){ return arr((S.about || {}).team).filter(function(x){ return x && str(x.name); }); }
  function consultFacts(){
    var K = (S.about || {}).consult || {}, dl = el("dl", "cs-facts");
    [["Narxi", str(K.price) || "Keyinroq e'lon qilinadi"], ["Davomiyligi", str(K.length)], ["Javob muddati", str(K.reply)], ["Qayerda", "Telegram'da yoki telefonda"]].forEach(function(x){ if(!x[1]) return; var d = el("div"); d.appendChild(el("dt", null, x[0])); d.appendChild(el("dd", null, x[1])); dl.appendChild(d); });
    return dl;
  }
  function consultSide(){
    var a = el("aside", "cs-side"), k = el("section", "card"), ul = el("ul", "ticks"), T0 = team(); a.setAttribute("aria-label", "Konsultatsiya haqida");
    k.appendChild(el("h2", null, "Suhbatdan nima olasiz"));
    ["Sizga mos davlat va universitetlar bo'yicha maslahat", "Kerakli hujjatlar va muddatlar ro'yxati", "Kontrakt, stipendiya va viza puli bo'yicha tushuntirish"].forEach(function(x){ var li = el("li"); li.appendChild(ic("check")); li.appendChild(el("span", null, x)); ul.appendChild(li); });
    k.appendChild(ul); k.appendChild(consultFacts()); a.appendChild(k);
    var w = el("section", "card"); w.appendChild(el("h2", null, "Kim bilan gaplashasiz")); (T0.length ? T0.slice(0, 3) : [null]).forEach(function(x){ w.appendChild(teamCard(x)); }); var l = el("a", "res-link"); l.href = "#biz-haqimizda"; l.appendChild(el("span", null, "Biz haqimizda")); l.appendChild(ic("next")); w.appendChild(l); a.appendChild(w);
    return a;
  }
  function consultView(main){
    var Q = hashQuery(), FB = window.UniroadFeedback, relay = relayOn(), u0 = Q.uni ? uniById(Q.uni) : null, sent = false, a0 = QZ.a || {}, Y = TODAY.getFullYear();
    if(!CSF) CSF = {quick:false, step:0, top:"", cit:ORIGINS[ME_P.citizen] ? ME_P.citizen : "", live:"", dip:ORIGINS[ME_P.diploma] ? ME_P.diploma : "", lvl:ME && CLV[ME.lvl] ? ME.lvl : CLV[a0.lvl] ? a0.lvl : "", eng:CENG[ME_P.eng] ? ME_P.eng : CENG[a0.eng] ? a0.eng : "", gr:CGR[ME_P.gr] ? ME_P.gr : CGR[a0.gr] ? a0.gr : "", c:CM[ME_P.goal] ? ME_P.goal : curC(), field:FIELDS[ME_P.field] ? ME_P.field : FIELDS[a0.field] ? a0.field : "", pay:CPAY[ME_P.pay] ? ME_P.pay : CPAY[a0.pay] ? a0.pay : "", grant:CGNT[ME_P.grant] ? ME_P.grant : "", year:+ME_P.year > Y ? ME_P.year : "", days:[], time:[], q:"", name:ME_P.name, via:"tg", ct:"", favs:false};
    var F = CSF; if(CTOP[Q.mavzu]) F.top = Q.mavzu; if(CM[Q.davlat]) F.c = Q.davlat; if(u0){ F.c = u0.c; if(!F.top) F.top = "uni"; } if(Q.tur) F.quick = Q.tur === "savol";
    pageHead(main, "Konsultatsiyaga yozilish", "Savolingizni va qulay vaqtingizni yozing. Aniq vaqtni Uniroad siz bilan Telegram'da yoki telefonda kelishadi.");
    var lay = el("div", "cs-lay"), form = el("form", "card cs-form"); form.noValidate = true; lay.appendChild(form); lay.appendChild(consultSide()); main.appendChild(lay);
    var seg = el("div", "fb-seg cs-seg"); seg.setAttribute("role", "group"); seg.setAttribute("aria-label", "So'rov turi"); form.appendChild(seg);
    [[false, "Konsultatsiya", "3 qadam"], [true, "Tezkor savol", "1 daqiqa"]].forEach(function(x){ var b = el("button", "fb-k"); b.type = "button"; b.appendChild(el("span", null, x[1])); b.appendChild(el("small", null, x[2])); b.onclick = function(){ if(F.quick === x[0]) return; F.quick = x[0]; say(""); show(); }; b._q = x[0]; seg.appendChild(b); });
    var hd = el("div", "cs-hd"), hn = el("p", "cs-n"), ht = el("h2"), bar = el("div", "cs-bar"); bar.setAttribute("aria-hidden", "true"); [0, 1, 2].forEach(function(){ bar.appendChild(el("i")); }); ht.tabIndex = -1; hd.appendChild(hn); hd.appendChild(ht); hd.appendChild(bar); form.appendChild(hd);
    var P = [el("div", "cs-p"), el("div", "cs-p"), el("div", "cs-p")]; P.forEach(function(x){ form.appendChild(x); });
    function grid(box){ var g = el("div", "cs-two"); box.appendChild(g); return g; }
    function pick(box, label, k, map, none){ var l = el("label", "fld"), sl = el("select", "cityselect"); l.appendChild(el("span", null, label)); sl.name = "cs-" + k; [["", none || "Tanlanmagan"]].concat(map).forEach(function(o){ var op = el("option", null, o[1]); op.value = o[0]; op.selected = F[k] === o[0]; sl.appendChild(op); }); sl.onchange = function(){ F[k] = sl.value; prev(); }; l.appendChild(sl); box.appendChild(l); }
    function list(o, i){ return Object.keys(o).map(function(k){ return [k, i == null ? o[k] : o[k][i]]; }); }
    function group(box, label, opts, on, tap, note){
      var f = el("fieldset"), row = el("div", "chips"); f.appendChild(el("legend", null, label)); if(note) f.appendChild(el("p", "fld-h", note));
      function paint(){ Array.prototype.forEach.call(row.children, function(b){ var o = on(b.getAttribute("data-v")); b.classList.toggle("on", o); b.setAttribute("aria-pressed", o ? "true" : "false"); }); }
      opts.forEach(function(o){ var b = el("button", "chipf"); b.type = "button"; b.setAttribute("data-v", o[0]); b.appendChild(el("span", null, o[1])); if(o[2]){ b.appendChild(document.createTextNode(" ")); b.appendChild(el("span", "cs-s", o[2])); } b.onclick = function(){ tap(o[0]); paint(); prev(); }; row.appendChild(b); });
      paint(); f.appendChild(row); box.appendChild(f); return f;
    }
    function flip(L, v){ var i = L.indexOf(v); if(i < 0) L.push(v); else L.splice(i, 1); }
    function text(box, label, name, k, ph){ var l = el("label", "fld"), sp = el("span", null, label), n = el("input"); l.appendChild(sp); n.type = "text"; n.name = name; n.maxLength = 100; n.value = F[k]; n.placeholder = ph; n.autocomplete = "off"; n.oninput = function(){ F[k] = n.value; n.classList.remove("bad"); n.removeAttribute("aria-invalid"); prev(); }; l.appendChild(n); box.appendChild(l); return n; }
    /* 1: about you */
    var g1 = grid(P[0]); text(g1, "Ismingiz", "cs-name", "name", ""); pick(g1, "Fuqarolik", "cit", list(ORIGINS)); pick(g1, "Hozir qayerda yashaysiz?", "live", list(ORIGINS)); pick(g1, "Attestat yoki diplom berilgan davlat", "dip", list(ORIGINS)); pick(g1, "Qaysi darajaga topshirasiz?", "lvl", list(CLV)); pick(g1, "Ingliz tili", "eng", list(CENG)); pick(g1, "O'rtacha bahoingiz", "gr", list(CGR));
    /* 2: the goal */
    var g2 = grid(P[1]); pick(g2, "Qaysi davlatda o'qimoqchisiz?", "c", COPEN.map(function(c){ return [c, CM[c].name]; }), "Hali tanlamadim"); pick(g2, "Yo'nalish", "field", list(FIELDS).map(function(x){ return [x[0], FIELDS[x[0]].t]; }), "Hali bilmayman"); pick(g2, "Kontraktga yillik byudjet", "pay", list(CPAY)); pick(g2, "Stipendiya kerakmi?", "grant", list(CGNT)); pick(g2, "Qaysi yilgi qabul?", "year", [Y + 1, Y + 2].map(function(y){ return [String(y), String(y)]; }), "Hali bilmayman");
    /* 3: the talk */
    var gt = group(P[2], "Nima haqida gaplashamiz?", list(CTOP), function(v){ return F.top === v; }, function(v){ F.top = v; say(""); });
    var lq = el("label", "fld"), lqs = el("span"), tx = el("textarea"); lq.appendChild(lqs); tx.name = "cs-q"; tx.rows = 4; tx.maxLength = 1500; tx.value = F.q; tx.placeholder = "Masalan: attestatim 85%, IELTS 6.0. Qaysi universitetlarga topshirsam bo'ladi?"; tx.oninput = function(){ F.q = tx.value; tx.classList.remove("bad"); prev(); }; lq.appendChild(tx); P[2].appendChild(lq);
    var days = []; for(var i = 1; i <= 7; i++){ var d = new Date(Y, TODAY.getMonth(), TODAY.getDate() + i), dm = String(d.getDate()).padStart(2, "0") + "." + String(d.getMonth() + 1).padStart(2, "0"); days.push([dm + "." + d.getFullYear(), T(WDAYS[(d.getDay() + 6) % 7]), dm]); }
    F.days = F.days.filter(function(v){ return days.some(function(x){ return x[0] === v; }); });
    var when = [group(P[2], "Qaysi kunlar qulay?", days, function(v){ return F.days.indexOf(v) >= 0; }, function(v){ flip(F.days, v); }, "Bir nechtasini tanlash mumkin"),
      group(P[2], "Kunning qaysi payti?", Object.keys(CTIME).map(function(k){ return [k].concat(CTIME[k]); }), function(v){ return F.time.indexOf(v) >= 0; }, function(v){ flip(F.time, v); }, "Sizning mahalliy vaqtingiz bilan")];
    group(P[2], "Siz bilan qanday bog'lanamiz?", list(CVIA, 0), function(v){ return F.via === v; }, function(v){ F.via = v; via(); say(""); });
    var ct = text(P[2], "", "cs-ct", "ct", ""), ctl = ct.previousSibling; function via(){ ctl.textContent = CVIA[F.via][2]; ct.placeholder = CVIA[F.via][1]; ct.inputMode = F.via === "tel" ? "tel" : "text"; ct.classList.remove("bad"); } via();
    /* sent only when ticked; what exactly goes with it is written under the box */
    var ck = null, sv = FAV.map(uniById).filter(Boolean); if(sv.length){ ck = el("label", "cs-ck"); var cb = el("input"); cb.type = "checkbox"; cb.name = "cs-favs"; cb.checked = F.favs; cb.onchange = function(){ F.favs = cb.checked; prev(); }; ck.appendChild(cb); var cw = el("span"), cn = sv.slice(0, 4).map(uName).join(", ") + (sv.length > 4 ? " +" + (sv.length - 4) : ""); cw.appendChild(el("span", null, "Saqlangan universitetlarimni ham yuborish (" + sv.length + " ta)")); cw.appendChild(el("small", null, cn)); ck.appendChild(cw); P[2].appendChild(ck); }
    var hp = el("input"); hp.type = "text"; hp.name = "website"; hp.tabIndex = -1; hp.autocomplete = "off"; hp.className = "fb-hp"; hp.setAttribute("aria-hidden", "true"); P[2].appendChild(hp);
    var det = el("details", "fb-what"), pre = el("pre", "cs-pre"); det.appendChild(el("summary", null, "Nima yuboriladi?")); pre.setAttribute("data-notr", ""); det.appendChild(pre); det.appendChild(el("p", null, "Shu matn va aloqa ma'lumotingiz faqat Uniroad jamoasining Telegramiga boradi. Birga texnik ma'lumot ham ketadi: sayt versiyasi, qurilma turi, brauzer, til va ochiq sahifa.")); var pv = el("a", null, "Maxfiylik siyosati"); pv.href = "#maxfiylik"; det.appendChild(pv); P[2].appendChild(det);
    var st = el("div", "fb-status"); st.setAttribute("role", "status"); st.setAttribute("aria-live", "polite"); form.appendChild(st);
    var row = el("div", "fb-actions cs-act"), back = el("button", "btn line", "Orqaga"), sb = el("button", "btn gold fb-send"), sl0 = el("span"); back.type = "button"; sb.type = "submit"; sb.appendChild(sl0); sb.appendChild(ic("next")); row.appendChild(back); row.appendChild(sb); form.appendChild(row);
    var fine = el("p", "note"); form.appendChild(fine);
    var TT = ["Siz haqingizda", "Maqsadingiz", "Suhbat haqida"];
    function last(){ return F.quick || F.step === 2; }
    function show(focus){
      Array.prototype.forEach.call(seg.children, function(b){ var o = b._q === F.quick; b.classList.toggle("on", o); b.setAttribute("aria-pressed", o ? "true" : "false"); });
      P.forEach(function(x, i){ x.hidden = F.quick ? i !== 2 : i !== F.step; }); hd.hidden = F.quick; when.forEach(function(x){ x.hidden = F.quick; }); if(ck) ck.hidden = F.quick;
      hn.textContent = (F.step + 1) + "-qadam, jami 3 ta"; ht.textContent = TT[F.step]; Array.prototype.forEach.call(bar.children, function(x, i){ x.classList.toggle("on", i <= F.step); });
      lqs.textContent = F.quick ? "Savolingiz" : "Savolingiz (ixtiyoriy)"; back.hidden = F.quick || !F.step; sl0.textContent = last() ? (F.quick ? "Savolni yuborish" : "So'rovni yuborish") : "Davom etish";
      fine.textContent = F.quick ? "Javobni siz yozgan aloqa orqali olasiz." : F.step < 2 ? "Bu qadamdagi hamma savol ixtiyoriy: bilmaganingizni o'tkazib yuboring." : "So'rov yuborish vaqtni band qilmaydi: kun va soatni siz bilan kelishamiz.";
      prev(); if(focus){ ht.focus({preventScroll:true}); if(form.getBoundingClientRect().top < 0) form.scrollIntoView({block:"start"}); }
    }
    back.onclick = function(){ F.step--; say(""); show(true); };
    function via2(){ return F.via === "tel" ? "Telefon" : "Telegram"; }
    /* always Uzbek, whatever language the page is in: the names come from the constants above */
    function body(full){
      var L = [F.quick ? "Tezkor savol" : "Konsultatsiya so'rovi"]; function add(k, v){ if(v) L.push(k + ": " + v); }
      add("Mavzu", CTOP[F.top] || "-"); if(u0) add("Shu universitet sahifasidan", uName(u0));
      if(!F.quick){
        add("Ism", str(F.name)); add("Fuqaroligi", ORIGINS[F.cit]); add("Yashaydi", ORIGINS[F.live]); add("Attestat yoki diplom", ORIGINS[F.dip]); add("Daraja", CLV[F.lvl]); add("Ingliz tili", CENG[F.eng]); add("Bahosi", CGR[F.gr]);
        add("Davlat", F.c ? CM[F.c].name : "hali tanlamagan"); add("Yo'nalish", (FIELDS[F.field] || {}).t); add("Yillik byudjet", CPAY[F.pay]); add("Stipendiya kerakmi", CGNT[F.grant]); add("Qabul yili", F.year);
        add("Qulay kunlar", F.days.slice().sort(function(a, b){ return deadline(a) - deadline(b); }).join(", ")); if(F.time.length) add("Qulay payt", Object.keys(CTIME).filter(function(k){ return F.time.indexOf(k) >= 0; }).map(function(k){ return CTIME[k].join(" "); }).join(", ") + " (" + tzText() + ")");
        if(F.favs) add("Rejasida", FAV.map(uniById).filter(Boolean).slice(0, 15).map(function(u){ var L = plOf(trOf(u.id)).slice(0, 3).map(function(y){ return y.n; }).join("; "); return uName(u) + (L ? " (" + L + ")" : ""); }).join(", ").slice(0, 1200));
      }
      if(LANG !== "uz") add("Sayt tili", LANG); add("Savol", str(F.q)); if(full && str(F.ct)) add("Aloqa", via2() + " " + str(F.ct)); return L.join("\n");
    }
    function prev(){ pre.textContent = body(true); }
    function say(kind, t, extra){ st.textContent = ""; st.className = "fb-status" + (kind ? " " + kind : ""); if(!t) return; st.appendChild(ic(kind === "ok" ? "check" : kind === "err" ? "stop" : "info")); var sp = el("span", null, t); if(extra){ sp.appendChild(document.createTextNode(" ")); sp.appendChild(extra); } st.appendChild(sp); }
    function manual(){ leadSheet(body(true)); }
    function byHand(){ var b = el("button", "textbtn", "Telegram orqali qo'lda yuborish"); b.type = "button"; b.onclick = manual; return b; }
    function bad(n, t){ say("err", t); if(n){ n.classList.add("bad"); n.setAttribute("aria-invalid", "true"); n.focus(); } }
    function ctOk(){ var v = str(F.ct), n = v.replace(/\D/g, "").length; return (/^\+?[\d\s()-]+$/.test(v) && n >= 9 && n <= 15) || (F.via === "tg" && !!tgHandle(v)); }
    show();
    form.onsubmit = function(e){
      e.preventDefault(); if(sb.disabled || sent) return;
      if(!last()){ F.step++; say(""); show(true); return; }
      if(!F.top){ bad(null, "Mavzuni tanlang."); gt.querySelector("button").focus(); return; }
      if(F.quick && str(F.q).length < 5){ bad(tx, "Savolingizni yozing."); return; }
      if(!ctOk()){ bad(ct, F.via === "tel" ? "Telefon raqamini davlat kodi bilan yozing." : "Telegram username'ingizni (@ bilan) yoki raqamingizni yozing."); return; }
      if(!relay || !FB){ manual(); return; }
      sb.disabled = true; sb.classList.add("busy"); sl0.textContent = "Yuborilmoqda…"; say("");
      FB.send({kind:F.quick ? "savol" : "konsultatsiya", text:body(false), contact:via2() + " " + str(F.ct), hp:hp.value}).then(function(r){
        sb.disabled = false; sb.classList.remove("busy"); if(!form.isConnected) return; show();
        if(r.ok){
          sent = true; CSF = null; var ok = el("section", "card cs-ok"), h = el("h2", null, "So'rovingiz yuborildi"); h.tabIndex = -1; ok.appendChild(h); ok.appendChild(el("p", null, F.quick ? "Uniroad javobni siz yozib qoldirgan aloqa orqali beradi." : "Uniroad siz bilan yozib qoldirgan aloqangiz orqali bog'lanadi va aniq vaqtni kelishadi.")); var bx = el("div", "ic-btns"); bx.appendChild(btn("line", null, "Bosh sahifa", "#")); if(MODE !== "public") bx.appendChild(btn("line", "heart", "Mening rejam", "#rejam")); ok.appendChild(bx); lay.replaceChild(ok, form); h.focus({preventScroll:true}); ok.scrollIntoView({block:"center"}); return;
        }
        if(r.reason === "busy") return;
        if(r.reason === "offline") say("warn", "Internet yo'q. Internet qaytgach yana bosing."); else if(r.reason === "rate") say("warn", "Qisqa vaqtda juda ko'p so'rov yuborildi. 10 daqiqadan keyin qayta urinib ko'ring."); else say("err", "So'rov yuborilmadi.", byHand());
      });
    };
  }
  function feedbackView(main){
    var q = hashQuery();
    pageHead(main, "Fikr bildirish", "Muammo topdingizmi, taklif yoki savolingiz bormi? Yozing: xabar to'g'ridan-to'g'ri Uniroad jamoasining Telegramiga boradi.");
    main.appendChild(feedbackForm(q.tur));
    main.appendChild(contactCard("Yoki to'g'ridan-to'g'ri yozing", tgName() + " · Uniroad admin bilan Telegram'da bog'lanish"));
  }
  function shareBtn(title, cls){
    var b = el("button", "btn " + (cls || "line") + " share"); b.type = "button"; b.appendChild(el("span", null, "Ulashish")); b.appendChild(ic("send"));
    b.onclick = function(){ var url = location.href, text = title + " · Uniroad";
      if(navigator.share){ navigator.share({title:text, url:url}).catch(function(){}); return; }
      window.open("https://t.me/share/url?url=" + encodeURIComponent(url) + "&text=" + encodeURIComponent(text), "_blank", "noopener"); };
    return b;
  }
  function reviewsView(main){
    var H = hero({cls:"compact", narrow:true});
    H.appendChild(kicker("chat", "Haqiqiy talabalar"));
    H.appendChild(heroTitle("Fikrlar va takliflar"));
    H.appendChild(el("p", "lead", "Uniroad bilan Italiyaga ketgan talabalarning fikrlari. Har bir fikr talabaning roziligi bilan e'lon qilinadi."));
    var R = realReviews();
    if(R.length){ var g = el("div", "rev-grid"); R.forEach(function(r){ g.appendChild(reviewCard(r)); }); main.appendChild(sec(secHead("Talabalar fikrlari (" + R.length + ")", null, null, null, "Fikrlar"), g)); }
    else main.appendChild(callout({style:"info", text:"Bu yerda faqat haqiqiy talabalarning fikrlari chiqadi. Uniroad bilan o'qishga kirgan bo'lsangiz, pastdagi forma orqali fikringizni yuboring: roziligingiz bilan shu sahifaga qo'shamiz."}));
    var fl = el("div", "links"); fl.appendChild(rowBtn("chat", "Fikringizni yuboring", "Fikr, taklif yoki muammo: Telegram orqali jamoaga boradi", "g", "#xabar?tur=fikr")); main.appendChild(sec(secHead("Fikr bildiring", null, null, null, "Feedback"), fl));
    footer(main);
  }
  /* ================= NOLDAN: long-form guide (also exported as PDF) ================= */
  var NOLDAN_PDF = LANG === "uz" ? "media/uniroad-noldan-yoriqnoma.pdf" : "media/uniroad-noldan-" + LANG + ".pdf";
  function paras(t, cls){ var f = document.createDocumentFragment(); str(t).split(/\n\s*\n/).forEach(function(p){ if(p.trim()) f.appendChild(el("p", cls || "prose", p.trim())); }); return f; }
  function linkOut(a, u){ a.href = u; if(/^https:/.test(u)){ a.target = "_blank"; a.rel = "noopener"; } return a; }
  function noldanView(main){
    var N = S.noldan || {}, CH = arr(N.chapters);
    var H = hero({cls:"compact", narrow:true});
    H.appendChild(kicker("book", "Bepul · " + CH.length + " bob · taxminan 25 daqiqa"));
    H.appendChild(heroTitle(N.title || "Italiyada o'qish noldan"));
    if(N.subtitle) H.appendChild(el("p", "lead", N.subtitle));
    var act = el("div", "hero-actions");
    act.appendChild(btn("gold", "down", "PDF yuklab olish", NOLDAN_PDF));
    act.firstChild.setAttribute("download", "Uniroad - Italiyada o'qish noldan.pdf");
    act.appendChild(shareBtn(N.title || "Italiyada o'qish noldan", "glass"));
    H.appendChild(act);

    var ed = el("a", "nd-edition no-print"); ed.href = "#qollanma"; ed.appendChild(ic("info")); ed.appendChild(el("span", null, "Bu butun yo'lning chop etish va oflayn o'qish uchun to'liq nashri. Har bir qadamning eng so'nggi tafsilotlari, muddatlari va havolalari «8 qadam» sahifalarida.")); ed.appendChild(ic("next")); main.appendChild(ed);
    var art = el("article", "nd");
    /* print-only cover */
    var cov = el("header", "nd-cover"); var cl0 = logo(30); cov.appendChild(cl0); cov.appendChild(el("span", "nd-cover-tag", "Bepul yo'riqnoma · o'zbek tilida")); cov.appendChild(el("div", "nd-cover-title", N.title || "Italiyada o'qish noldan")); if(N.subtitle) cov.appendChild(el("p", null, N.subtitle));
    cov.appendChild(el("small", null, "uniroad · " + tgName() + (N.updated ? " · " + N.updated + " holatiga" : ""))); art.appendChild(cov);

    if(N.letter){ var lt = el("section", "nd-letter"); lt.appendChild(paras(N.letter)); lt.appendChild(el("p", "sig", "Uniroad jamoasi")); art.appendChild(lt); }

    if(arr(N.summary).length){
      var sm = el("ol", "nd-sum");
      arr(N.summary).forEach(function(x){ var li = el("li"); li.appendChild(el("span", "n", x.n)); var d = el("div"); d.appendChild(el("b", null, x.t)); d.appendChild(el("small", null, x.d)); li.appendChild(d); sm.appendChild(li); });
      var ss = el("section", "nd-block"); ss.appendChild(el("span", "eyebrow", "Bir qarashda")); ss.appendChild(el("h2", null, "Butun yo'l " + arr(N.summary).length + " qadamda")); ss.appendChild(sm); art.appendChild(ss);
    }

    var toc = el("nav", "nd-toc"); toc.setAttribute("aria-label", "Boblar"); toc.appendChild(el("b", null, "Mundarija"));
    var tol = el("ol");
    CH.forEach(function(c){ var li = el("li"), a = el("a", null, c.title); a.href = "#noldan"; a.onclick = function(e){ e.preventDefault(); var t = document.getElementById("nd-" + c.id); if(t) t.scrollIntoView({behavior: REDUCED ? "auto" : "smooth"}); }; li.appendChild(a); tol.appendChild(li); });
    toc.appendChild(tol); art.appendChild(toc);

    CH.forEach(function(c){
      var s = el("section", "nd-ch"); s.id = "nd-" + c.id;
      var hd = el("div", "nd-head"); hd.appendChild(el("span", "eyebrow", c.kicker)); hd.appendChild(el("h2", null, c.title));
      if(c.when){ var w = el("p", "nd-when"); w.appendChild(ic("cal")); w.appendChild(el("span", null, c.when)); hd.appendChild(w); }
      s.appendChild(hd);
      s.appendChild(paras(c.body));
      if(arr(c.steps).length){ s.appendChild(el("h3", null, "Nima qilasiz")); var ol = el("ol", "nd-steps"); arr(c.steps).forEach(function(t){ ol.appendChild(el("li", null, t)); }); s.appendChild(ol); }
      arr(c.sections).forEach(function(x){ if(!arr(x.items).length) return; s.appendChild(el("h3", null, x.title)); var ul = el("ul", "ticks small"); arr(x.items).forEach(function(t){ var li = el("li"); li.appendChild(ic("check")); li.appendChild(el("span", null, t)); ul.appendChild(li); }); s.appendChild(ul); });
      if(str(c.tip)) s.appendChild(callout({style:"tip", text:c.tip}));
      if(str(c.warn)) s.appendChild(callout({style:"warn", text:c.warn}));
      var ls = arr(c.links).filter(function(l){ return safeUrl(l.url); });
      if(ls.length){ var lb = el("div", "nd-links no-print"); ls.forEach(function(l){ var a = linkOut(el("a", "nd-chip"), safeUrl(l.url)); a.appendChild(ic(/^https:/.test(l.url) ? "link" : "next")); a.appendChild(el("span", null, l.label)); lb.appendChild(a); }); s.appendChild(lb); }
      art.appendChild(s);
    });

    if(arr(N.mistakes).length){ var mk = el("ul", "mist"); arr(N.mistakes).forEach(function(x){ var li = el("li"); li.appendChild(ic("stop")); li.appendChild(el("span", null, x)); mk.appendChild(li); });
      var ms = el("section", "nd-ch"); ms.appendChild(el("span", "eyebrow", "Ehtiyot bo'ling")); ms.appendChild(el("h2", null, "Eng ko'p uchraydigan " + arr(N.mistakes).length + " ta xato")); ms.appendChild(mk); art.appendChild(ms); }

    if(N.closing){ var cl = el("section", "nd-letter end"); cl.appendChild(el("h2", null, "Oxirgi so'z")); cl.appendChild(paras(N.closing));
      var cta = el("p", "nd-cta"); cta.appendChild(document.createTextNode("Savollar va hujjat topshirishda yordam: ")); var ta = el("a", null, tgName()); ta.href = tgUrl(); ta.target = "_blank"; ta.rel = "noopener"; cta.appendChild(ta); cl.appendChild(cta); art.appendChild(cl); }

    var srcs = arr(N.sources).filter(function(x){ return safeUrl(x.url); });
    if(srcs.length){ var sr = el("section", "nd-src"); sr.appendChild(el("h2", null, "Rasmiy manbalar")); var ul2 = el("ul"); srcs.forEach(function(x){ var li = el("li"), a = linkOut(el("a", null, x.label), safeUrl(x.url)); li.appendChild(a); li.appendChild(el("small", "pr-url", " " + safeUrl(x.url))); ul2.appendChild(li); }); sr.appendChild(ul2);
      sr.appendChild(el("p", "nd-disc", str(S.site.footer) || "Umumiy ma'lumot, kafolat emas.")); art.appendChild(sr); }
    main.appendChild(art);

    var bot = el("div", "nd-bottom no-print"); bot.appendChild(btn("gold", "down", "PDF yuklab olish", NOLDAN_PDF)); bot.firstChild.setAttribute("download", "Uniroad - Italiyada o'qish noldan.pdf"); bot.appendChild(btn("line", "send", "Telegram'da savol berish", tgUrl())); main.appendChild(bot);
    footer(main);
  }

  /* ================= ABOUT ================= */
  function aboutView(main){
    var A2 = S.about || {}, T0 = team(), nU = COPEN.reduce(function(n, c){ return n + cUnis(c).length; }, 0), H = hero({cls:"compact"});
    H.appendChild(heroTitle(A2.title || "Biz haqimizda")); if(A2.lead) H.appendChild(el("p", "lead", A2.lead));
    function numbers(L){ var g = el("dl", "ab-num"); L.forEach(function(x){ var d = el("div"); d.appendChild(el("dt", null, x[1])); d.appendChild(el("dd", null, x[0])); g.appendChild(d); }); return g; }
    /* counted from the site's own data, so the figures are always true */
    main.appendChild(numbers([[String(COPEN.length), "o'qish uchun davlat"], [String(nU), "universitet sahifasi"], [String(grantItems().length), "stipendiya dasturi"], [String(1 + arr(S.site.langs).filter(function(l){ return l !== "uz"; }).length), "sayt tili"]]));
    var tg = el("div", "tm-g"); (T0.length ? T0 : [null]).forEach(function(x){ tg.appendChild(teamCard(x)); }); main.appendChild(sec(secHead("Jamoamiz"), tg));
    var stats = arr(A2.stats).filter(function(x){ return x && str(x.big); }); if(stats.length) main.appendChild(sec(secHead("Natijalarimiz"), numbers(stats.map(function(x){ return [x.big, x.small]; }))));
    var story = arr(A2.story).filter(function(x){ return x && str(x.title); });
    if(story.length){ var tl = el("ol", "timeline"); story.forEach(function(t, i){ var li = el("li"); li.appendChild(el("span", "tl-n", String(i + 1))); var b = el("div", "tl-b"); if(t.year) b.appendChild(el("span", "tl-when", t.year)); b.appendChild(el("h3", null, t.title)); if(t.text) b.appendChild(el("p", null, t.text)); li.appendChild(b); tl.appendChild(li); }); main.appendChild(sec(secHead("Bizning yo'limiz"), tl)); }
    var two = el("div", "ab-two");
    if(arr(A2.services).length){ var k1 = el("section", "card"), ul = el("ul", "ticks"); k1.appendChild(el("h2", null, "Nimada yordam beramiz")); arr(A2.services).forEach(function(t){ var li = el("li"); li.appendChild(ic("check")); li.appendChild(el("span", null, t)); ul.appendChild(li); }); k1.appendChild(ul); two.appendChild(k1); }
    var k2 = el("section", "card ab-how"), ol = el("ol"); k2.appendChild(el("h2", null, "Konsultatsiya qanday o'tadi"));
    [["So'rov yuborasiz", "Savolingiz, maqsadingiz va qulay vaqtingiz"], ["Vaqtni kelishamiz", "Telegram'da yoki telefonda siz bilan bog'lanamiz"], ["Suhbatlashamiz", "Davlat, universitet, hujjat va pul masalasini ko'rib chiqamiz"]].forEach(function(x){ var li = el("li"); li.appendChild(el("b", null, x[0])); li.appendChild(el("span", null, x[1])); ol.appendChild(li); });
    k2.appendChild(ol); k2.appendChild(consultFacts()); k2.appendChild(btn("gold", "next", "Konsultatsiyaga yozilish", "#konsultatsiya")); two.appendChild(k2); main.appendChild(sec(two));
    if(arr(A2.principles).length){ var pg = el("div", "lv-grid"); arr(A2.principles).forEach(function(x){ var d = el("div", "lvc"); d.appendChild(el("b", null, x.t)); d.appendChild(el("p", null, x.d)); pg.appendChild(d); }); main.appendChild(sec(secHead("Qanday ishlaymiz"), pg)); }
    var vb = str(A2.video) ? videoBlock({url:A2.video, title:""}) : null; if(vb) main.appendChild(sec(secHead("Video"), vb));
    var gal = arr(A2.gallery).filter(function(g){ return safeUrl(g.image); });
    if(gal.length){ var gg = el("div", "about-gal"); gal.forEach(function(g){ var f = el("figure"), im2 = el("img"); im2.src = safeUrl(g.image); im2.alt = str(g.caption); im2.loading = "lazy"; f.appendChild(im2); if(g.caption) f.appendChild(el("figcaption", null, g.caption)); gg.appendChild(f); }); main.appendChild(sec(secHead("Suratlar"), gg)); }
    var R = realReviews(); if(R.length){ var rg = el("div", "rev-grid"); R.slice(0, 3).forEach(function(r){ rg.appendChild(reviewCard(r)); }); main.appendChild(sec(secHead("Talabalar fikrlari", "Hammasi", "fikrlar"), rg)); }
    var lk = el("div", "about-links"); arr(A2.links).forEach(function(l){ var u = safeUrl(l.url); if(u && str(l.label)) lk.appendChild(btn("line", "link", l.label, u)); }); if(lk.firstChild) main.appendChild(lk);
    main.appendChild(contactCard("Uniroad admin bilan bog'lanish", tgName() + " · savol va hujjat topshirishda yordam"));
    footer(main);
  }

  /* ================= FOUNDATION ================= */
  function foundationView(main){
    var F = S.foundation || {};
    var H = hero({cls:"compact", narrow:true});
    H.appendChild(kicker("cap", "11 yillik attestat bilan"));
    H.appendChild(heroTitle(F.title || "Foundation"));
    if(F.lead) H.appendChild(el("p", "lead", F.lead));
    var fg = el("div", "lv-grid"); arr(F.facts).forEach(function(x){ var d = el("div", "lvc"); d.appendChild(el("b", null, x.t)); d.appendChild(el("p", null, x.d)); fg.appendChild(d); });
    main.appendChild(sec(secHead("Bilish kerak", null, null, null, "Asosiy"), fg));
    var g = el("div", "dsu-grid");
    arr(F.items).forEach(function(x){
      var u = uniById(x.uni), c = el("article", "dsu-card");
      var top = el("div", "dc-top"); top.appendChild(el("span", "dc-reg", u ? ((cityById(u.city) || {}).name || "") : "")); top.appendChild(el("b", null, x.name)); c.appendChild(top);
      var dl = el("dl", "ic-rows"); [["Narx", x.cost], ["Ariza", x.when]].forEach(function(r){ if(!str(r[1])) return; var d = el("div"); d.appendChild(el("dt", null, r[0])); d.appendChild(el("dd", null, r[1])); dl.appendChild(d); }); c.appendChild(dl);
      if(x.note) c.appendChild(el("p", "ic-note", x.note));
      var bx = el("div", "ic-btns"); var lu = safeUrl(x.url); if(lu) bx.appendChild(btn("navy", "link", "Rasmiy sahifa", lu)); if(u) bx.appendChild(btn("line", "uni", "Universitet", "#uni-" + u.id)); c.appendChild(bx);
      g.appendChild(c);
    });
    main.appendChild(sec(secHead("Foundation bor universitetlar", null, null, null, arr(F.items).length + " ta", "Narx va sanalar rasmiy sahifalardan; yili ko'rsatilgan. Topshirishdan oldin rasmiy sahifani tekshiring."), g));
    main.appendChild(rowBtn("doc", "Foundation uchun hujjatlar ro'yxati", "«Hujjatlarim»da darajani Foundation deb tanlang", "g", "#hujjatlarim/italiya"));
    var srcs = el("div"); arr(F.sources).forEach(function(x){ var u = safeUrl(x.url); if(!u) return; var a = el("a", "src"); a.href = u; a.target = "_blank"; a.rel = "noopener"; a.appendChild(ic("link")); a.appendChild(el("span", null, x.label)); srcs.appendChild(a); });
    main.appendChild(sec(secHead("Manbalar", null, null, null, "Rasmiy"), srcs));
    footer(main);
  }

  /* ================= TESTS ================= */
  function testsView(main){
    var T = S.tests || {};
    var H = hero({cls:"compact", narrow:true});
    H.appendChild(kicker("checklist", "Til va kirish testlari"));
    H.appendChild(heroTitle(T.title || "Testlar"));
    if(T.lead) H.appendChild(el("p", "lead", T.lead));
    var g = el("div", "tests");
    arr(T.tests).forEach(function(x){
      var c = el("article", "test-card");
      c.appendChild(el("b", "tn", x.name)); c.appendChild(el("p", "tf", x.for));
      var dl = el("dl", "ic-rows"); [["Daraja", x.level], ["Qanday", x.how], ["Narx", x.cost], ["Kim so'raydi", x.unis]].forEach(function(r){ if(!str(r[1])) return; var d = el("div"); d.appendChild(el("dt", null, r[0])); d.appendChild(el("dd", null, r[1])); dl.appendChild(d); }); c.appendChild(dl);
      var lu = safeUrl(x.url); if(lu) c.appendChild(btn("line", "link", "Rasmiy sahifa", lu));
      g.appendChild(c);
    });
    main.appendChild(g);
    var ul = el("ul", "ticks"); arr(T.tips).forEach(function(t){ var li = el("li"); li.appendChild(ic("check")); li.appendChild(el("span", null, t)); ul.appendChild(li); });
    main.appendChild(sec(secHead("Maslahatlar", null, null, null, "Tayyorgarlik"), ul));
    footer(main);
  }

  /* ================= MY DOCUMENTS: one checklist per country, grouped by where the papers go ================= */
  var DQ2 = {level:"Bakalavr", route:"dov", dsu:"yes", money:"family"}, DQSET = false;
  try{ var dq0 = JSON.parse(LS.getItem("uniroad-docs-q") || "null"); if(dq0){ DQSET = true; for(var k1 in dq0) DQ2[k1] = dq0[k1]; } }catch(e){}
  var OPTH = "# Faqat sizga tegishli bo'lsa"; /* papers under this heading are not needed by everybody: they do not count towards "ready" */
  function stageChecklist(id, titleRe){ return stepDocs(S.stages.filter(function(x){ return x.id === id; })[0], titleRe); }
  function listDocs(id, b){
    var out = [], h = "", o = false;
    items(b).forEach(function(x){ if(/^#/.test(x)){ o = x === OPTH || UZT[x] === OPTH; h = o ? "" : x.replace(/^#\s*/, ""); return; } out.push({key:tickKey(id, x), text:x, head:h, opt:o}); });
    return out;
  }
  function stepDocs(s, titleRe){
    var out = []; if(!s) return out;
    arr(s.blocks).forEach(function(b){ if(b.type === "list" && b.style === "checklist" && !b.todo && (!titleRe || titleRe.test(str(b.title)))) out = out.concat(listDocs(s.id, b)); });
    return out;
  }
  /* the Italian list follows the four answers; elsewhere it is the lists inside the steps, plus what the student added */
  function docGroups(c){
    var G = [], own = arr(STATE.ownDocs).filter(function(d){ return d.c === c; }).map(function(d){ return {key:"own|" + d.id, text:d.text, own:d.id, u:d.u}; });
    if(c === "italiya") G = itDocs();
    else cSteps(c).forEach(function(s){ var L = stepDocs(s); if(L.length) G.push({id:s.id, title:plainTitle(s), sub:arr(s.blocks).filter(function(b){ return b.style === "checklist"; }).map(function(b){ return str(b.title); })[0], items:L, href:stepHash(c, s)}); });
    G.push({id:"own", title:"O'zim qo'shgan hujjatlar", items:own});
    return G;
  }
  function docsLeft(L){ return L.filter(function(x){ return !x.opt && !prog[x.key]; }); }
  function docsAll(L){ return L.filter(function(x){ return !x.opt; }); }
  function itDocs(){
    var G = [], a1 = [{key:"doc|pasport", text:"Xalqaro pasport: kamida 2 yil amal qilsin, viza tugagach yana 90 kun"}], ma = DQ2.level === "Magistratura", ba = DQ2.level === "Bakalavr";
    a1.push(ma ? {key:"doc|bach", text:"Bakalavr diplomi va baholar varaqasi (transcript)"} : {key:"doc|att", text:"Attestat (yoki kollej diplomi) va baholar varaqasi"});
    a1.push({key:"doc|eng", text:DQ2.level === "Foundation" ? "Ingliz tili sertifikati (Foundation uchun ko'pincha B1 yetarli)" : "Ingliz tili sertifikati (odatda B2: IELTS, TOEFL va boshqalar)"});
    if(ma) a1.push({key:"doc|cv", text:"CV va motivatsion xat (dastur so'rasa)", opt:true}, {key:"doc|rec", text:"Tavsiyanoma (dastur so'rasa)", opt:true}, {key:"doc|gmat", text:"GMAT / GRE natijasi (ba'zi biznes dasturlari)", opt:true});
    if(ba) a1.push({key:"doc|sat", text:"SAT, CEnT-S yoki TOLC natijasi (dastur so'rasa)", opt:true}, {key:"doc|otm", text:"11 yillik attestat bo'lsa: OTMda 1 yil o'qiganingiz haqida ma'lumotnoma", opt:true});
    G.push({id:"s1", title:"Universitetga ariza", items:a1});
    var a2 = [{key:"doc|apost", text:"Attestat/diplom va transcript'ga apostil"}];
    if(DQ2.route !== "cimea") a2 = a2.concat(stageChecklist("s2", /DoV/));
    if(DQ2.route !== "dov") a2.push({key:"doc|cimea", text:"CIMEA DiploMe akkaunti, rangli skanlar va to'lov (150 € yoki 300 €)"});
    G.push({id:"s2", title:"Diplomni tasdiqlash (" + (DQ2.route === "cimea" ? "CIMEA" : DQ2.route === "dov" ? "DoV" : "DoV yoki CIMEA") + ")", items:a2});
    G.push({id:"s3", title:"Universitaly pre-enrollment", items:stageChecklist("s3")});
    var visa = stageChecklist("s4");
    if(DQ2.money === "self") visa = visa.filter(function(x){ return !/homiy|e'tirozsizlik/i.test(x.key); });
    visa.push({key:"doc|funds", text:"Pul isboti: yiliga " + F("viza") + " qonuniy, kuzatiladigan hisobda" + (DQ2.money === "family" ? " (homiyning hisobi va daromadi bilan mos)" : "")});
    G.push({id:"s4", title:"Talaba vizasi", items:visa});
    if(DQ2.dsu === "yes") G.push({id:"s5", title:"Stipendiya (oila hujjatlari, O'zbekistonda)", items:stageChecklist("s5")});
    G.push({id:"s6", title:"Italiyaga kelgach", items:stageChecklist("s6").concat(stageChecklist("s7"))});
    G.forEach(function(g){ g.href = g.id; }); return G;
  }
  /* what helps with one paper: [button text, page]. The key holds the Uzbek text, so this works in every language */
  function docHelp(k, c){
    var it = c === "italiya";
    if(/otivatsion/.test(k)) return /CV/.test(k) ? ["Shablon", "shablonlar"] : ["Yozish", "xat"];
    if(/doc\|cv|\(CV/.test(k)) return ["Shablon", "shablonlar"];
    if(it && /e'tirozsizlik|s5\|Oila tarkibi/.test(k)) return ["Shablon", "shablonlar"];
    if(it && /doc\|(eng|sat)/.test(k)) return ["Testlar", "testlar"];
    return null;
  }
  function docsView(main, r){
    r = r || {};
    var c = CM[r.cc] ? r.cc : planC() || "italiya", OPEN = {}, H = hero({cls:"compact"});
    H.appendChild(heroTitle("Hujjatlarim"));
    H.appendChild(el("p", "lead", "Nima kerakligini ko'ring va tayyor bo'lganini belgilang. Belgilar shu qurilmada saqlanadi va qadamlarda ham ko'rinadi."));
    var pick = el("div", "chips cmp-c no-print"), box = el("div", "split docs"); pick.setAttribute("role", "group"); pick.setAttribute("aria-label", "Davlatni tanlang"); main.appendChild(pick); main.appendChild(box);
    function paint(focus){
      pick.textContent = "";
      COPEN.forEach(function(x){ var on = x === c, b = el("button", "chipf tick" + (on ? " on" : "")); b.type = "button"; b.setAttribute("aria-pressed", on ? "true" : "false"); b.appendChild(flag(x)); b.appendChild(el("span", null, CM[x].name)); if(on) b.appendChild(ic("check"));
        b.onclick = function(){ if(x === c) return; c = x; OPEN = {}; need(CM[x].file ? [CM[x].file] : []).then(function(){ if(main.isConnected && c === x) paint(true); }); }; pick.appendChild(b); });
      var h = "#hujjatlarim/" + c; if(location.hash !== h && main.isConnected){ try{ history.replaceState(history.state, "", h); curKey = h; }catch(e){} }
      box.textContent = ""; draw();
      if(focus) pick.querySelector(".on").focus({preventScroll:true});
    }
    function draw(){
      var IT = c === "italiya", D = IT ? {} : S[CM[c].file] || {}, G = docGroups(c), colA = el("div", "split-main"), colB = el("aside", "split-side no-print"); box.textContent = "";
      colB.setAttribute("aria-label", "Holat"); box.appendChild(colA); box.appendChild(colB);

      /* how far the student is */
      var st = el("section", "card docs-st"), m = el("div", "docs-meter"), mb = el("b"), bar = el("span", "meter"), bi = el("i"), nx = el("p", "docs-nx"); bar.appendChild(bi); m.appendChild(mb); m.appendChild(bar); st.appendChild(m); st.appendChild(nx);
      st.appendChild(btn("line", "file", "PDF qilib saqlash", null, function(){ window.print(); })); colB.appendChild(st);
      colB.appendChild(tiles([["text", "Motivatsion xat", "Savollarga javob bering, qoralama tayyor", "xat"], ["folder", "Hujjat shablonlari", "Word va PDF", "shablonlar"]]));

      colA.appendChild(el("h2", "print-only", "Hujjatlarim: " + CM[c].name));
      if(IT) colA.appendChild(docsAsk(function(){ draw(); }));
      if(D.docsNote) colA.appendChild(callout({style:"info", text:D.docsNote}));
      var first = G.filter(function(g){ return docsLeft(g.items).length; })[0], n = 0, paints = [];
      G.forEach(function(g){
        if(g.id !== "own" && !g.items.length) return;
        var s = el("section", "card docs-g"), hd = el("button", "dg-h"), num = el("span", "dg-n"), tx = el("span", "txt"), ct = el("span", "dg-c"), bd = el("div", "dg-b"), isOpen = g.id in OPEN ? OPEN[g.id] : g === first || (g.id === "own" && g.items.length > 0);
        hd.type = "button"; if(g.id !== "own") n++; var no = g.id === "own" ? "+" : String(n), h3 = el("h2", "dg-t"); tx.appendChild(el("b", null, g.title)); if(g.sub) tx.appendChild(el("small", null, g.sub));
        hd.appendChild(num); hd.appendChild(tx); hd.appendChild(ct); hd.appendChild(ic("down", "chev")); h3.appendChild(hd); s.appendChild(h3); s.appendChild(bd);
        function setOpen(o){ bd.hidden = !o; hd.setAttribute("aria-expanded", o ? "true" : "false"); }
        setOpen(isOpen); hd.onclick = function(){ OPEN[g.id] = bd.hidden; setOpen(bd.hidden); };
        paints.push(function(){ var A = docsAll(g.items), l = docsLeft(g.items).length, ok = A.length && !l; s.classList.toggle("ok", !!ok); num.textContent = ""; if(ok) num.appendChild(ic("check")); else num.textContent = no; ct.textContent = A.length ? (A.length - l) + " / " + A.length : ""; });
        var last = null, opt = false;
        g.items.forEach(function(x){
          if(x.opt && !opt){ opt = true; bd.appendChild(el("div", "grp", OPTH.slice(2))); } else if(!x.opt && x.head && x.head !== last) bd.appendChild(el("div", "grp", x.head)); last = x.head;
          var row = el("div", "docs-r" + (isMine(x.text) ? " mine" : "")), d = el("button", "doc"), bx = el("span", "box"), hp = docHelp(x.key, c); d.type = "button"; bx.appendChild(ic("check")); d.appendChild(bx); d.appendChild(el("span", "lbl", x.text));
          function mark(){ d.setAttribute("aria-pressed", prog[x.key] ? "true" : "false"); } mark();
          d.onclick = function(){ if(prog[x.key]) delete prog[x.key]; else prog[x.key] = true; saveProg(); mark(); meter(); }; row.appendChild(d);
          if(hp){ var a = el("a", "docs-hp no-print", hp[0]); a.href = "#" + hp[1]; row.appendChild(a); }
          if(x.own){ var del = el("button", "iconbtn no-print"); del.type = "button"; del.title = T("O'chirish"); del.setAttribute("aria-label", T("O'chirish") + ": " + x.text); del.appendChild(ic("trash")); del.onclick = function(){ STATE.ownDocs = arr(STATE.ownDocs).filter(function(y){ return y.id !== x.own; }); delete prog[x.key]; saveProg(); stSave(); OPEN.own = true; draw(); }; row.appendChild(del); d.querySelector(".lbl").setAttribute("data-notr", ""); var ou = x.u && uniById(x.u); if(ou) d.querySelector(".lbl").appendChild(el("small", null, uName(ou))); }
          bd.appendChild(row);
        });
        if(g.id === "own") bd.appendChild(ownForm()); else { var lk = el("a", "res-link no-print"); lk.href = "#" + g.href; lk.appendChild(el("span", null, "Qadamni ochish")); lk.appendChild(ic("next")); bd.appendChild(lk); }
        colA.appendChild(s);
      });
      function ownForm(){
        var f = el("form", "docs-own no-print"), i = el("input"), b = el("button", "btn navy", "Qo'shish"); i.type = "text"; i.maxLength = 120; i.name = "own"; i.autocomplete = "off"; i.placeholder = "masalan, GRE natijasi"; i.setAttribute("aria-label", "Hujjat nomi"); b.type = "submit"; f.appendChild(i); f.appendChild(b);
        f.onsubmit = function(e){ e.preventDefault(); var v = str(i.value); if(!v){ i.focus(); return; } STATE.ownDocs = arr(STATE.ownDocs).concat([{id:String(Date.now()), c:c, text:v}]); stSave(); OPEN.own = true; draw(); var q = colAInput(); if(q) q.focus(); };
        return f;
      }
      function colAInput(){ return box.querySelector(".docs-own input"); }
      function meter(){
        var L = G.reduce(function(a, g){ return a.concat(g.items); }, []), A = docsAll(L), l = docsLeft(L); paints.forEach(function(f){ f(); });
        mb.textContent = (A.length - l.length) + " / " + A.length + " tayyor"; bi.style.width = (A.length ? (A.length - l.length) / A.length * 100 : 0) + "%";
        nx.textContent = ""; if(l[0]){ nx.appendChild(el("span", null, "Keyingisi:")); nx.appendChild(document.createTextNode(" ")); nx.appendChild(el("b", null, l[0].text)); if(l[0].own) nx.lastChild.setAttribute("data-notr", ""); } else nx.appendChild(el("b", null, "Hamma asosiy hujjatlar tayyor"));
      }
      meter();
      var fu = FAV.map(uniById).filter(function(u){ return u && u.c === c; });
      if(fu.length){ var fl = el("div", "docs-u no-print"); fu.forEach(function(u){ var a = el("a"), t = el("span", "txt"); a.href = uHref(u) + (IT ? "/hujjatlar" : ""); t.appendChild(el("b", null, uName(u))); var q = str(u.req) || (IT ? str(u.english) : ""); t.appendChild(el("small", null, q || "Talabini rasmiy sahifadan ko'ring")); a.appendChild(t); a.appendChild(ic("next", "chev")); fl.appendChild(a); }); colA.appendChild(sec(secHead("Saqlangan universitetlaringiz so'raydi"), fl)); }
      colA.appendChild(callout({style:"info", text:"Ro'yxat umumiy talablarga asoslangan. Universitetingiz yoki elchixona qo'shimcha hujjat so'rashi mumkin: har doim ularning rasmiy ro'yxatini ham tekshiring."}));
    }
    paint(); footer(main);
  }
  /* Italy: four answers decide the list; once answered they fold into one line */
  function docsAsk(done){
    var Q = [["level", "Qaysi daraja?", [["Foundation","Foundation (11 yillik maktabdan keyin)"],["Bakalavr","Bakalavr"],["Magistratura","Magistratura"]], {}],
      ["route", "Diplomni qanday tasdiqlaysiz?", [["dov","DoV (elchixona orqali)"],["cimea","CIMEA (onlayn)"],["unk","Hali bilmayman"]], {dov:"DoV", cimea:"CIMEA", unk:"DoV yoki CIMEA"}],
      ["dsu", "Stipendiyaga (DSU) topshirasizmi?", [["yes","Ha"],["no","Yo'q"]], {yes:"Stipendiyaga topshiraman", no:"Stipendiyasiz"}],
      ["money", "Viza uchun pulni kim ko'rsatadi?", [["self","O'zim (o'z hisobim)"],["family","Ota-onam yoki qarindoshim (homiy)"]], {self:"Pul o'zimniki", family:"Pul homiydan"}]];
    var w = el("section", "card docs-q no-print"), line = el("div", "docs-l"), ask = el("p", null, "Javobingizga qarab ro'yxat o'zgaradi"), sum = el("p", "docs-a"), ch = el("button", "textbtn"), grid = el("div", "calc-grid"); ch.type = "button";
    Q.forEach(function(q){ sum.appendChild(el("span", null, q[3][DQ2[q[0]]] || DQ2[q[0]])); calcFld(grid, {n:"dq-" + q[0], label:q[1], val:DQ2[q[0]], opts:q[2], on:function(v){ DQ2[q[0]] = v; DQSET = true; DQOPEN = true; try{ LS.setItem("uniroad-docs-q", JSON.stringify(DQ2)); }catch(e){} done(); var s = document.getElementsByName("dq-" + q[0])[0]; if(s) s.focus({preventScroll:true}); }}); });
    function show(o){ DQOPEN = o; grid.hidden = !o; ask.hidden = !o; sum.hidden = o; ch.textContent = o ? "Tayyor" : "O'zgartirish"; ch.setAttribute("aria-expanded", o ? "true" : "false"); }
    show(DQOPEN || !DQSET); ch.onclick = function(){ if(!DQSET){ DQSET = true; try{ LS.setItem("uniroad-docs-q", JSON.stringify(DQ2)); }catch(e){} } show(grid.hidden); };
    line.appendChild(ask); line.appendChild(sum); line.appendChild(ch); w.appendChild(line); w.appendChild(grid); return w;
  }
  var DQOPEN = false;

  /* ================= ITALY ================= */
  /* ================= COUNTRY PAGE: the same page for every country ================= */
  var OTHER_NOTE = "Qoidalarni O'zbekiston, Qozog'iston, Tojikiston va Turkiya uchun tekshirganmiz. Boshqa davlat uchun talabni universitet va elchixonaning rasmiy sahifasidan so'rang.";
  var MYCTRY = {uz:"UZ", ru:"UZ", en:"UZ", kk:"KZ", tg:"TJ", tr:"TR"};
  function italyView(main){ countryPage(main, "italiya"); }
  function countryPage(main, c){
    var m = CM[c], K = cInfo(c), IT = c === "italiya", D = IT ? S.italy : S[m.file] || {}, pub = MODE === "public";
    var H = hero({cls:"cpage", cover:K.cover});
    H.appendChild(heroTitle(m.t)); if(K.blurb) H.appendChild(el("p", "lead", K.blurb));
    var act = el("div", "hero-actions"); act.appendChild(btn("gold", "next", "Universitetlar", "#" + m.unis)); act.appendChild(btn("glass", "route", "Qadamlar", "#" + m.steps)); H.appendChild(act);

    main.appendChild(el("p", "c-lead", D.inOne || D.lead));
    main.appendChild(factRows(c, D));
    if(D.notice) main.appendChild(callout({style:"warn", text:D.notice, link:D.noticeLink}));
    var me = forYou(c, D), P = pathCards(c, D); if(me) main.appendChild(me); if(P) main.appendChild(sec(secHead("Sizga qaysi yo'l mos?"), P));

    var n = doneSteps(c), st = sec(secHead("Yo'lingiz: 8 qadam", "Hamma qadamlar", m.steps, null, null, n ? n + " / " + cSteps(c).length + " qadam bajarildi" : "")); if(n) st.appendChild(progBar(n, cSteps(c).length)); st.appendChild(stepNames(c)); main.appendChild(st);

    var us = D.order ? orderView(c, D.order) : null;
    if(!us && cUnis(c).length){ var top = uniCards(topUnis(c, 4)); top.classList.add("top"); us = sec(secHead("Universitetlar", "Hammasi (" + cUnis(c).length + ")", m.unis, null, null, "QS 2027 reytingida yuqori turganlari. Reyting yagona mezon emas: kontrakt, til va talabni ham solishtiring."), top); }
    if(us && !pub){ var ua = el("div", "sec-act"); ua.appendChild(btn("line", "star", "Menga mos universitet", "#mos-universitet?davlat=" + c)); ua.appendChild(btn("line", "list", "Universitetlarni taqqoslash", "#taqqoslash")); us.appendChild(ua); }
    if(us) main.appendChild(us);
    var L = dueItems(c, 3); if(L.length) main.appendChild(sec(secHead("Yaqin muddatlar", "Kalendar", "kalendar"), dueList(L)));

    var info = el("div", "faq");
    arr(D.stats).forEach(function(x){ if(x.info && !FKEYS.some(function(k){ return k[0] === x.k; })) info.appendChild(fold(c + ":" + x.k, x.info.title, bulletList(x.info.lines), false)); });
    arr(D.sections).forEach(function(s){ var b = el("div", "blocks flat"); arr(s.blocks).forEach(function(bl, bi){ var n = blockNode({id:(IT ? "it" : c) + "-" + s.id}, bl, bi, true); if(n) b.appendChild(n); }); info.appendChild(fold(c + ":" + s.id, s.title, b, false)); });
    if(info.firstChild) main.appendChild(sec(secHead("Bilib oling"), info));

    var tl = pub ? [] : [["coin", "Stipendiyalar", "Kim oladi va qachon topshiriladi", m.grants], ["doc", "Hujjatlarim", "Sizga kerakli ro'yxat", "hujjatlarim/" + c], ["wallet", "Xarajatlar kalkulyatori", "Bir yilga qancha pul kerak", "kalkulyator/" + c], ["text", "Motivatsion xat", "Savollarga javob bering, qoralama tayyor", "xat"], ["home2", IT ? "Italiyada yashash" : (D.living || {}).title, "Uy, sug'urta, ish va kundalik to'lovlar", IT ? "yashash" : c + "/yashash"]];
    if(arr(D.kollegs).length) tl.push(["cap", "Studienkolleg", "Tayyorlov kurslari ro'yxati (" + arr(D.kollegs).length + ")", c + "/studienkolleg"]);
    if(IT && !pub) tl.push(["search", "Dastur qidirish", "Ingliz tilidagi yo'nalishlar", "dasturlar?davlat=italiya"], ["cap", "Foundation", "11 yillik attestat bilan", "foundation"], ["checklist", "Testlar", "IELTS, CEnT-S, TOLC, SAT", "testlar"], ["folder", "Hujjat shablonlari", "CV, homiylik xati", "shablonlar"], ["pin", "Shaharlar", "Yashash narxi va stipendiya idorasi", "shaharlar"]);
    if(tl.length){ var tg = tiles(tl); tg.classList.add("mini"); main.appendChild(sec(secHead("Vositalar"), tg)); }
    main.appendChild(askRow("davlat=" + c));
    if(pub) main.appendChild(courseAd(true));
    var so = el("div"); srcList(so, "", D.sources); if(so.firstChild) main.appendChild(fold(c + ":src", "Rasmiy manbalar", so, false));
    if(D.updated) main.appendChild(el("p", "upd", "Ma'lumot yangilangan sana: " + D.updated));
  }
  function bulletList(lines){ var u = el("ul", "bullets"); arr(lines).forEach(function(l){ u.appendChild(el("li", null, l)); }); return u; }
  /* the eight facts: one short row each; the note, the details (stats[].k names the fact) and the source open in place.
     On a wide screen a fact without details needs no opening: its note and link are already in the row. */
  function factRows(c, D, only){
    var F = cInfo(c).facts || {}, w = el("div", "cfacts"), cols = [el("div"), el("div")], K = (only || FKEYS).filter(function(k){ return F[k[0]]; }), wide = window.matchMedia("(min-width:760px)").matches;
    K.forEach(function(k, i){
      var f = mineOf(F[k[0]]), I = arr(D.stats).filter(function(x){ return x.k === k[0] && x.info; }), flat = wide && !I.length, d = el(flat ? "div" : "details", "cf"), s = el(flat ? "div" : "summary", "cf-s"), v = el("span", "cf-v"), b = el("div", "cf-b"), l = srcLink(f.src);
      var y = (/\d{2}\.\d{2}\.(\d{4})/.exec(f.v) || [])[1], n = k[0] === "due" && y ? nextDate(str(f.v).replace(/(\d{2}\.\d{2})(?!\.?\d)/g, "$1." + y)) : null;
      s.appendChild(el("span", "cf-k", k[1])); v.appendChild(el("b", null, factV(f))); if(n) v.appendChild(el("span", "left" + (daysLeft(n) <= 30 ? " soon" : ""), leftLabel(daysLeft(n)))); if(f.n){ v.appendChild(el("small", null, f.n)); b.appendChild(el("p", "cf-n", f.n)); }
      s.appendChild(v); d.appendChild(s);
      if(flat){ if(l) v.appendChild(l); }
      else { s.appendChild(ic("down", "chev")); I.forEach(function(x){ b.appendChild(el("h3", null, x.info.title)); b.appendChild(bulletList(x.info.lines)); }); if(l) b.appendChild(l); d.appendChild(b); }
      cols[i < K.length / 2 ? 0 : 1].appendChild(d);
    });
    cols.forEach(function(x){ w.appendChild(x); }); return w;
  }
  /* "for you": the entry rule, the fee examples and the visa line for the country picked here; the choice is kept for the other countries */
  function forYou(c, D){
    var R = arr(D.rules).concat(arr(D.partners)), part = !!arr(D.partners).length, V = MODE !== "public" && ((S.viza || {}).countries || {})[c], pr = STATE.prefs || (STATE.prefs = {});
    if(!R.length) return null;
    var sg = el("div", "seg vz-seg"), box = el("div", "card fy"); sg.setAttribute("role", "group"); sg.setAttribute("aria-label", "Qaysi davlatdansiz?");
    R.forEach(function(x){ var b = el("button", null, x.country); b.type = "button"; b.setAttribute("data-r", x.code); b.onclick = function(){ pr.from = pr.res = x.code; stSave(); draw(); }; sg.appendChild(b); });
    function head(t, code, other){ var h = el("h3"); h.appendChild(el("span", null, t)); if(other) h.appendChild(el("small", null, ORIGINS[code])); return h; }
    function rows(L){ var dl = el("dl", "vz-w"); L.forEach(function(x){ if(!x[1] || x[1] === "–") return; var d = el("div"), dd = el("dd"); d.appendChild(el("dt", null, x[0])); if(typeof x[1] === "string") dd.textContent = nb(x[1]); else dd.appendChild(x[1]); d.appendChild(dd); dl.appendChild(d); }); return dl; }
    function draw(){
      var o = pr.from || originOf(part ? "citizen" : "diploma"), q = pr.from || pr.res || originOf("citizen"), x = R.filter(function(r){ return r.code === o; })[0], v = V && arr(V.where).filter(function(r){ return r.code === q; })[0], a = el("div", "fy-r");
      Array.prototype.forEach.call(sg.children, function(b){ var on = b.getAttribute("data-r") === o; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on ? "true" : "false"); });
      box.textContent = "";
      if(!x) a.appendChild(callout({style:"info", text:OTHER_NOTE}));
      else {
        a.appendChild(head(part ? "Stipendiyaga kim tavsiya beradi" : "Kirish qoidasi", o, o !== q)); if(x.body) a.appendChild(el("p", "prose b", x.body)); var RL = sents(x.rule || x.note); a.appendChild(RL.length > 1 ? bulletList(RL) : el("p", "prose", RL[0]));
        if(arr(x.fees).length){ var p = el("span", "fy-f"); x.fees.forEach(function(f){ var u = uniById(f.uni), l; if(!u) return; l = el("a"); l.href = uHref(u); l.appendChild(el("span", null, uName(u))); l.appendChild(el("b", null, f.v)); p.appendChild(l); }); a.appendChild(el("h4", null, "Bakalavr kontrakti, misollar")); a.appendChild(p); a.appendChild(el("small", "fy-n", "Yiliga, 2026/27, oila daromadi Italiyadan tashqarida bo'lganda.")); }
      }
      box.appendChild(a);
      if(v && v.pay !== "–"){ var w = el("div", "fy-v"), go2 = btn("line", "next", "Viza va keyin", "#" + c + "/viza"); w.appendChild(head("Viza", q, o !== q)); w.appendChild(rows([["Qayerga topshirasiz", v.place], ["To'lov", v.pay], ["Ko'rib chiqish", v.term]])); go2.addEventListener("click", function(){ pr.res = q; stSave(); }); w.appendChild(go2); box.appendChild(w); }
    }
    draw(); var s = sec(secHead("Siz uchun", null, null, null, null, V ? "Qaysi davlatdansiz? Kirish qoidasi va viza tartibi shunga moslashadi." : "Qaysi davlatdansiz? Kirish qoidasi shunga moslashadi."), sg, box), nt = D.accessNote || D.partnersNote; if(nt) s.appendChild(el("p", "note", nt)); return s;
  }
  /* the ways in: side by side on a wide screen, folded on a phone */
  function pathCards(c, D){
    if(!arr(D.paths).length) return null; var wide = window.matchMedia("(min-width:900px)").matches, g = el("div", wide ? "cways" : "faq");
    D.paths.forEach(function(p, i){ if(!wide){ g.appendChild(fold(c + ":p" + i, p.title, textBody(p.text), false)); return; } var a = el("article"); a.appendChild(el("h3", null, p.title)); a.appendChild(textBody(p.text)); g.appendChild(a); }); return g;
  }
  /* the steps by name: finished ones ticked, the next one marked */
  function stepNames(c){
    var L = cSteps(c), nx = doneSteps(c) ? nextStep(c) : null, ol = el("ol", "csteps");
    L.forEach(function(s, i){
      var ok = !!prog[s.id], li = el("li", ok ? "done" : s === nx ? "cur" : ""), a = el("a"), no = el("span", "no"), t = el("span", "txt"); a.href = "#" + stepHash(c, s);
      if(ok) no.appendChild(ic("check")); else no.textContent = String(i + 1); t.appendChild(el("b", null, plainTitle(s))); if(s.when) t.appendChild(el("small", null, s.when));
      a.appendChild(no); a.appendChild(t); a.appendChild(ic(stepOpen(c, s) ? "next" : "lock", "chev")); li.appendChild(a); ol.appendChild(li);
    });
    return ol;
  }
  function topUnis(c, n){ function q(u){ var m = /\d+/.exec(qsOf(u)); return m ? +m[0] : 1e5; } return cUnis(c).slice().sort(function(a, b){ return q(a) - q(b); }).slice(0, n); }
  /* where to apply first: an ordered list of universities with the entry score, the fee and last year's window */
  function orderView(c, O){
    var s = sec(secHead(O.title, "Hammasi (" + cUnis(c).length + ")", CM[c].unis, null, null, O.lead)), ol = el("ol", "ordr"), hd = el("div", "ordr-h"), hc = el("div");
    hd.setAttribute("aria-hidden", "true"); hd.appendChild(el("span", null, "Universitet")); ["Kirish talabi", "Kontrakt", "Ariza oynasi (2026)"].forEach(function(x){ hc.appendChild(el("span", null, x)); }); hd.appendChild(hc); s.appendChild(hd);
    arr(O.rows).forEach(function(r){
      var u = uniById(c + "/" + r.id); if(!u) return; var li = el("li"), h = el("h3"), a = el("a", null, uName(u)); a.href = uHref(u); h.appendChild(a); h.appendChild(el("small", null, uPlace(u))); li.appendChild(h);
      var dl = el("dl"); [["Kirish talabi", r.req], ["Kontrakt", r.fee], ["Ariza oynasi (2026)", r.win]].forEach(function(x){ var d = el("div"); d.appendChild(el("dt", null, x[0])); d.appendChild(el("dd", null, x[1])); dl.appendChild(d); }); li.appendChild(dl); ol.appendChild(li);
    });
    s.appendChild(ol); if(O.note) s.appendChild(el("p", "note", O.note));
    var ul = el("ul", "ticks"); arr(O.tips).forEach(function(t){ var li = el("li"); li.appendChild(ic("check")); li.appendChild(el("span", null, t)); ul.appendChild(li); }); if(ul.firstChild) s.appendChild(ul); return s;
  }
  /* sections of a country that are not shared with Italy's own pages */
  function countryView(main, r){
    var c = r.c, m = CM[c], D = S[m.file] || {};
    if(r.tab === "yol") return stepsView(main, c);
    if(r.tab === "universitetlar") return unisView(main, {c:c});
    if(r.tab === "yashash" && D.living) return livingView(main, c);
    if(r.tab === "viza" && ((S.viza || {}).countries || {})[c]) return vizaView(main, c);
    if(r.tab === "stipendiya" || (r.tab === "studienkolleg" && arr(D.kollegs).length)){
      var g = r.tab === "stipendiya", H = hero({cls:"compact"}); H.appendChild(heroTitle(g ? m.grantsT : "Studienkolleglar"));
      if(!g && D.kollegIntro) H.appendChild(el("p", "lead", D.kollegIntro));
      if(g) H.appendChild(el("p", "lead", "Har bir stipendiya: nima beradi, kimga va qachon. Havola rasmiy sahifaga olib boradi."));
      if(g){
        main.appendChild(ctryGrants(D, c)); main.appendChild(grantLink(c)); var gd = grantDues(c); if(gd) main.appendChild(gd);
        main.appendChild(sec(secHead("Vositalar"), boxes([["uni", "Universitetlar", cUnis(c).length + " ta universitet", m.unis], ["steps", "Qadamlar", m.stepsT, m.steps]].concat(MODE === "public" ? [] : [["cal", "Kalendar", "Muddatlar va o'z sanalaringiz", "kalendar"]]))));
        return;
      }
      var box = el("div", "blocks ctry"); ctryKollegs(box, D); main.appendChild(box); return;
    }
    countryPage(main, c);
  }
  /* ================= VISA AND AFTER: content/viza.json, shown for the place the visitor lives in ================= */
  var VSTEP = {italiya:"s4", germaniya:"de7", vengriya:"hu7", "buyuk-britaniya":"uk7", turkiya:"tr6"};
  function vizaView(main, c){
    var D = S.viza, V = D.countries[c], m = CM[c], pr = STATE.prefs || (STATE.prefs = {}), st = cSteps(c).filter(function(s){ return s.id === VSTEP[c]; })[0];
    var H = hero({cls:"compact"}); H.appendChild(heroTitle(m.vizaT)); H.appendChild(el("p", "lead", "Qayerga borish, qancha to'lash, rad javobi kelsa nima qilish va diplomdan keyin qolish. Yashash joyingizni tanlang: tartib shunga qarab o'zgaradi."));
    var box = el("div"), sg = el("div", "seg vz-seg"); sg.setAttribute("role", "group"); sg.setAttribute("aria-label", "Qayerda yashaysiz?");
    function res(){ return V.where.some(function(w){ return w.code === pr.res; }) ? pr.res : V.where.some(function(w){ return w.code === originOf("citizen"); }) ? originOf("citizen") : "UZ"; }
    V.where.forEach(function(w){ var b = el("button", null, w.country); b.type = "button"; b.setAttribute("data-r", w.code); b.onclick = function(){ pr.res = w.code; stSave(); draw(); }; sg.appendChild(b); });
    main.appendChild(sec(secHead("Qayerda yashaysiz?"), sg)); main.appendChild(box);
    function part(title, list, id, more, desc){
      var b = el("div", "blocks"), R = res(), f = {v:true};
      arr(list).map(function(x, i){ return [x, i]; }).filter(function(x){ return !arr(x[0].code).length || x[0].code.indexOf(R) >= 0; }).sort(function(x, y){ return (arr(y[0].code).length === 1) - (arr(x[0].code).length === 1) || x[1] - y[1]; }).forEach(function(x){ var n = blockNode({id:"viza-" + c + "-" + id}, x[0], x[1], false, f); if(n) b.appendChild(n); });
      arr(more).forEach(function(x){ var n = blockNode({id:"viza-" + x[0]}, x[1], 0, false, f); if(n) b.appendChild(n); });
      return sec(secHead(title, null, null, null, null, desc), b);
    }
    function draw(){
      var R = res(), w = V.where.filter(function(x){ return x.code === R; })[0], ap = arr(V.code).indexOf(R) >= 0 && arr(D.apostille).filter(function(x){ return x.code === R; })[0];
      Array.prototype.forEach.call(sg.children, function(b){ var on = b.getAttribute("data-r") === R; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on ? "true" : "false"); });
      box.textContent = "";
      var dl = el("dl", "card vz-w"); [["Qayerga topshirasiz", w.place], ["To'lov", w.pay], ["Ko'rib chiqish", w.term]].forEach(function(x){ if(!str(x[1]) || x[1] === "–") return; var d = el("div"); d.appendChild(el("dt", null, x[0])); d.appendChild(el("dd", null, x[1])); dl.appendChild(d); }); box.appendChild(dl);
      var a = el("section", "card"); a.appendChild(el("p", "prose", V.apo)); if(ap){ a.appendChild(el("h3", null, "Apostilni qayerdan olasiz")); a.appendChild(el("p", "prose", ap.text)); } box.appendChild(sec(secHead("Apostil va tarjima"), a));
      box.appendChild(part("Hujjatlar va suhbat", V.docs, "d", [["talk", D.talk], ["fly", D.fly]]));
      box.appendChild(part("Rad javobi kelsa", arr(V.refusal).map(function(x){ return Object.assign({}, x, {title:"Nima qilasiz"}); }), "r"));
      box.appendChild(part("Kelganingizdan keyin", V.after, "a", null, "Ruxsatnoma, ish va diplomdan keyin qolish."));
      var L = []; if(st) L.push(["steps", "Viza qadami", plainTitle(st), stepHash(c, st)]); L.push(["home2", "Yashash", "Uy, sog'liq, ish", c === "italiya" ? "yashash" : c + "/yashash"], ["wallet", "Xarajatlar kalkulyatori", "Bir yilga qancha pul kerak", "kalkulyator/" + c], ["doc", "Hujjatlarim", "Sizga kerakli ro'yxat", "hujjatlarim/" + c]);
      box.appendChild(sec(secHead("Vositalar"), tiles(L)));
      var g = el("ul", "bullets"); arr(V.gaps).forEach(function(x){ g.appendChild(el("li", null, x)); }); var gb = el("div"); gb.appendChild(el("p", "prose", "Bularni taxmin qilib yozmadik. Topshirishdan oldin rasmiy idoradan so'rang.")); gb.appendChild(g);
      var so = el("div"), S1 = arr(V.sources).concat(ap ? arr(D.apostilleSources) : []); srcList(so, "Rasmiy sahifaning o'zini o'qidik", S1.filter(function(x){ return x.kind === "page"; })); srcList(so, "Sahifa dasturlarga yopiq: qidiruv tizimidagi nusxasini o'qidik", S1.filter(function(x){ return x.kind === "copy"; }));
      var fq = el("div", "faq"); fq.appendChild(fold(c + ":vgap", "Nimani topmadik", gb, false)); fq.appendChild(fold(c + ":vsrc", "Manbalar", so, false)); box.appendChild(sec(fq)); box.appendChild(el("p", "upd", "Tekshirilgan sana: " + D.updated));
    }
    draw(); main.appendChild(askRow("davlat=" + c));
  }
  /* ================= STEPS: the same page for every country ================= */
  function stepsView(main, c){
    var m = CM[c];
    var H = hero({cls:"compact"}); H.appendChild(heroTitle(m.stepsT));
    H.appendChild(el("p", "lead", "Qadamni oching, ishni bajaring va belgilang. Belgilar shu qurilmada saqlanadi."));
    main.appendChild(stepsBox(c));
    if(MODE === "public") main.appendChild(courseAd(true));
    if(c !== "italiya") main.appendChild(sec(secHead("Vositalar"), boxes([["uni", "Universitetlar", cUnis(c).length + " ta universitet", m.unis], ["coin", "Stipendiya", "Kim oladi va qachon topshiriladi", m.grants]].concat(MODE === "public" ? [] : [["cal", "Kalendar", "Muddatlar va o'z sanalaringiz", "kalendar"]]))));
  }
  /* all steps of a country in one card: tick a step here or open it */
  function stepsBox(c){
    var w = el("section", "stepbox");
    function draw(focus){
      var L = cSteps(c), n = doneSteps(c), nx = nextStep(c); w.textContent = "";
      var h = el("div", "sb-h"), t = el("h2"); t.appendChild(flag(c)); t.appendChild(el("span", null, CM[c].name)); h.appendChild(t); h.appendChild(el("span", "sb-n", n + " / " + L.length + " qadam bajarildi")); w.appendChild(h); w.appendChild(progBar(n, L.length));
      if(nx){ var a = el("a", "sb-x", (n ? "Keyingi qadam: " : "Birinchi qadam: ") + plainTitle(nx)); a.href = "#" + stepHash(c, nx); w.appendChild(a); } else w.appendChild(el("p", "sb-x", "Hamma qadamlar bajarildi"));
      var ol = el("ol");
      L.forEach(function(s, i){
        var done = !!prog[s.id], locked = !stepOpen(c, s), li = el("li", (done ? "done" : "") + (s === nx ? " cur" : "")), b = el("button", "sb-c"), box = el("span"), k = el("a"), x = el("span", "txt"), ti = el("b", null, plainTitle(s));
        ti.id = "sb-" + s.id; b.type = "button"; b.setAttribute("role", "checkbox"); b.setAttribute("aria-checked", done ? "true" : "false"); b.setAttribute("aria-labelledby", ti.id); if(done) box.appendChild(ic("check")); b.appendChild(box);
        b.onclick = function(){ if(prog[s.id]) delete prog[s.id]; else prog[s.id] = true; saveProg(); draw(i); }; li.appendChild(b);
        k.href = "#" + stepHash(c, s); x.appendChild(el("span", "num", String(i + 1))); x.appendChild(ti); x.appendChild(el("small", null, plainTerm(s))); k.appendChild(x);
        if(s.when) k.appendChild(el("span", "w", s.when)); k.appendChild(ic(locked ? "lock" : "next", "chev")); li.appendChild(k); ol.appendChild(li);
      });
      w.appendChild(ol); if(focus != null) w.querySelectorAll(".sb-c")[focus].focus();
    }
    draw(); return w;
  }
  /* no country chosen yet: choose one first */
  function pickView(main, title, lead, key){
    var H = hero({cls:"compact"}); H.appendChild(heroTitle(title)); H.appendChild(el("p", "lead", lead));
    main.appendChild(countryCards(function(c){ return CM[c][key]; }));
    if(MODE !== "public") main.appendChild(sec(tiles([["star", "Menga mos davlat", "4 ta savol, natija darhol chiqadi", "mos-davlat"], ["list", "Davlatlarni taqqoslash", "Kontrakt, viza puli, ishlash", "davlatlar"]])));
  }
  function srcList(box, title, list){
    var us = arr(list).filter(function(x){ return safeUrl(x.url); });
    if(!us.length) return;
    var sw = el("div", "srcs"); sw.appendChild(el("h2", "mini-h", title));
    var ul = el("ul");
    us.forEach(function(x){ var li = el("li"), aa = el("a"); aa.appendChild(el("span", null, x.label || host(x.url))); if(x.n) aa.appendChild(document.createTextNode(" (" + (x.n + 1) + ")")); aa.href = safeUrl(x.url); aa.target = "_blank"; aa.rel = "noopener"; li.appendChild(aa); ul.appendChild(li); });
    sw.appendChild(ul); box.appendChild(sw);
  }
  function ctryKollegs(box, D){
    if(D.kollegIntro) box.appendChild(el("p", "lead-s", D.kollegIntro));
    var ks = arr(D.kollegs), F = {land:"", course:""};
    var codes = []; ks.forEach(function(k){ str(k.courses).split(/[,\/]\s*/).forEach(function(c){ c = c.trim(); if(c && codes.indexOf(c) < 0) codes.push(c); }); });
    var bar = el("div", "ctry-filters");
    var lands = []; ks.forEach(function(k){ if(lands.indexOf(k.land) < 0) lands.push(k.land); }); lands.sort(function(a, b){ return a.localeCompare(b); });
    var s1 = el("select", "cityselect"); s1.setAttribute("aria-label", "Yer (shtat)");
    var o1 = el("option", null, "Barcha yerlar"); o1.value = ""; s1.appendChild(o1);
    lands.forEach(function(v){ var op = el("option", null, v); op.value = v; s1.appendChild(op); });
    s1.onchange = function(){ F.land = s1.value; draw(); }; bar.appendChild(s1);
    var s2 = el("select", "cityselect"); s2.setAttribute("aria-label", "Kurs");
    var o2 = el("option", null, "Barcha kurslar"); o2.value = ""; s2.appendChild(o2);
    codes.sort().forEach(function(v){ var op = el("option", null, "Kurs " + v); op.value = v; s2.appendChild(op); });
    s2.onchange = function(){ F.course = s2.value; draw(); }; bar.appendChild(s2);
    box.appendChild(bar);
    var count = el("p", "ctry-count"), list = el("div", "list"); box.appendChild(count); box.appendChild(list);
    function draw(){
      list.textContent = "";
      var hit = ks.filter(function(k){ return (!F.land || k.land === F.land) && (!F.course || str(k.courses).split(/[,\/]\s*/).map(function(c){ return c.trim(); }).indexOf(F.course) >= 0); });
      count.textContent = hit.length + " ta Studienkolleg";
      hit.forEach(function(k){
        var a = el("a", "lrow uni"), w = safeUrl(k.web); if(w){ a.href = w; a.target = "_blank"; a.rel = "noopener"; }
        a.appendChild(el("span", "u-mono plain", str(k.city).replace(/[^A-Za-z\u00c0-\u017f]/g, "").slice(0, 2).toUpperCase()));
        var t = el("span", "txt"); t.appendChild(el("b", null, k.official || k.name));
        t.appendChild(el("small", null, [k.city, k.land].filter(Boolean).join(", ")));
        var tags = el("span", "u-tags");
        tags.appendChild(el("span", "tag" + (k.carrier === "Davlat" ? " ok" : " lang"), k.carrier));
        t.appendChild(tags);
        t.appendChild(el("small", "fee", "Kurslar: " + k.courses));
        if(k.leads) t.appendChild(el("small", "fee", "Keyin qayerga: " + k.leads));
        a.appendChild(t); a.appendChild(ic("link", "chev")); list.appendChild(a);
      });
    }
    draw();
    var cc = arr(D.kollegCourses);
    if(cc.length){
      var dl = el("dl", "kv ctry-courses");
      cc.forEach(function(c){ dl.appendChild(el("dt", null, c.code)); dl.appendChild(el("dd", null, c.text)); });
      box.appendChild(el("h2", "mini-h", "Kurs harflari nimani bildiradi"));
      box.appendChild(dl);
    }
    if(D.kollegNote) box.appendChild(callout({style:"info", text:D.kollegNote}));
    srcList(box, "Manbalar", D.kollegSources);
  }
  /* how to apply for one scholarship: numbered steps, documents, warnings, official pages */
  function grantHow(h){
    var b = el("div", "g-how");
    function part(title, L, cls){ if(!arr(L).length) return; if(title) b.appendChild(el("h3", null, title)); var ul = el(cls === "ol" ? "ol" : "ul", cls === "ol" ? "steps" : "ticks small"); arr(L).forEach(function(t){ var li = el("li"); if(cls !== "ol") li.appendChild(ic(cls)); li.appendChild(el("span", null, t)); ul.appendChild(li); }); b.appendChild(ul); }
    part("", h.steps, "ol"); part("Hujjatlar", h.docs, "check"); part("Bilib qo'ying", h.tips, "info");
    arr(h.links).forEach(function(x){ var u = safeUrl(x.url); if(u) b.appendChild(outLink(x.label, u)); });
    if(h.checked) b.appendChild(el("p", "upd", "Tekshirilgan sana: " + h.checked));
    return b;
  }
  function ctryGrants(D, c){
    var g = el("div", "gcards");
    arr(D.scholarships).forEach(function(s){
      var u = safeUrl(s.url), k = el("section", "gcard"), h = el("div", "g-h"), d = nextDate(s.when); h.appendChild(el("h2", null, s.name));
      if(d) h.appendChild(el("span", "g-left" + (daysLeft(d) <= 14 ? " soon" : ""), leftLabel(daysLeft(d)))); k.appendChild(h);
      var dl = el("dl"); [["Nima beradi", s.amount], ["Kimga", s.who], ["Qachon", s.when]].forEach(function(r, i){ if(!str(r[1])) return; var w = el("div", i ? null : "amt"); w.appendChild(el("dt", null, r[0])); w.appendChild(el("dd", null, r[1])); dl.appendChild(w); }); k.appendChild(dl);
      if(s.how) k.appendChild(fold(c + ":how:" + (s.url || s.name), "Qanday topshiriladi", grantHow(s.how), false));
      if(u) k.appendChild(outLink("Rasmiy sahifa: " + host(u), u)); g.appendChild(k);
    });
    return g;
  }
  function grantLink(c){ var b = el("div", "ic-btns"); b.appendChild(btn("line", "search", "5 davlat stipendiyalaridan qidirish", "#stipendiyalar" + (c ? "?davlat=" + c : ""))); return b; }
  /* ---------- scholarship search: all 5 countries ----------
     Every scholarship carries _g, a list of variants: l levels (b, m, p; none = depends on the course), k what it gives,
     c who may apply (none = any citizenship), o / d first and last day, a no separate application, x closed now,
     own the date of these citizens' own ministry, used for them instead of the general one. */
  var GKIND = {full:"Kontrakt va yashash uchun yordam", month:"Naqd pul yoki oylik", cut:"Kontraktdan chegirma"}, GLVL = {b:"Bakalavr", m:"Magistratura", p:"PhD"}, GSHOWN = 16;
  function grantItems(){
    var L = [], D = S.dsu || {}, R = D.search;
    if(R) L.push({c:"italiya", t:R.name, amount:R.amount, who:R.who, when:R.when, url:R.url, g:R._g, gives:R.gives, gap:R.gap, href:MODE === "public" ? "" : "#stipendiya"});
    arr(D.uniScholarships).forEach(function(x){ if(x._g) L.push({c:"italiya", u:uniById(x.uni), t:x.title, text:x.text, url:x.url, g:x._g}); });
    COPEN.forEach(function(c){
      var K = S[CM[c].file]; if(!K) return;
      arr(K.scholarships).forEach(function(s){ if(s._g) L.push({c:c, t:s.name, amount:s.amount, who:s.who, when:s.when, url:s.url, how:s.how, gives:s.gives, gap:s.gap, g:s._g}); });
      cUnis(c).forEach(function(u){ if(u.sch && u.sch._g) L.push({c:c, u:u, t:uName(u), text:u.sch.text, url:[].concat(u.sch.src || [])[0], g:u.sch._g}); });
    });
    return L;
  }
  /* rank: 0 open with a date, 1 opens later, 2 no separate application, 3 date not published, 4 closed */
  function grantState(v){
    var d = deadline(v.d), o = deadline(v.o);
    if(v.x || (d && d < TODAY)) return {r:4, t:"Hozir yopiq"};
    if(o && o > TODAY) return {r:1, d:d, t:v.o + " dan ochiladi"};
    if(d) return {r:0, d:d, t:leftLabel(daysLeft(d)), soon:daysLeft(d) <= 14};
    return v.a ? {r:2, t:"Alohida ariza yo'q"} : {r:3, t:"Sanasi rasmiy sahifada"};
  }
  function grantRank(s){ return s.r < 2 ? +s.d : 1e14 * s.r; }
  function grantHay(x){ return x._h || (x._h = norm([x.t, T(x.t), x.u ? uName(x.u) + " " + uFull(x.u) + " " + uPlace(x.u) + " " + T(uPlace(x.u)) : "", CM[x.c].name, T(CM[x.c].name)].join(" ")), x._h += " " + alias(x._h)); }
  function grantFor(g, o){ var L = g.filter(function(v){ return v.own && o && v.c.indexOf(o) >= 0; }); return L.length ? L : g.filter(function(v){ return !v.own; }); }
  /* the variant that can be applied for first, and what to say about its date */
  function grantBest(x){ return x._b || (x._b = grantFor(x.g, originSet("citizen")).map(function(v){ return {v:v, s:grantState(v)}; }).sort(function(a, b){ return grantRank(a.s) - grantRank(b.s); })[0]); }
  function grantWhen(x){ var b = grantBest(x); return (b.s.r === 0 ? T(b.v.d + " gacha") + ", " : "") + T(b.s.t); }
  function grantHref(x){ return "#stipendiyalar?fuqarolik=&q=" + encodeURIComponent(x.t); }
  /* scholarships of a query: "stipendiya" itself asks for all of them, the other words are looked for in the name, the university and the city */
  var GLEV = {Bakalavr:"b", Magistratura:"m"};
  function grantFind(q, c, l){
    var W = norm(q).split(/[\s,.;:()«»\/-]+/).filter(function(w){ return w && !/^(stipendiy|grant|scholarship|bursary|стипенд|шәкіртақы|bursu$|burslar|burs$|yutish|olish)/.test(w); }).join(" "), only = !W;
    var L = grantItems().filter(function(x){ return (!c || x.c === c) && (!l || x.g.some(function(v){ return !v.l || v.l.indexOf(GLEV[l]) >= 0; })) && (only || (W.length > 2 && hasAll(grantHay(x), W))); });
    return (only ? L : wholeWord(L, grantHay, W)).sort(function(a, b){ return grantRank(grantBest(a).s) - grantRank(grantBest(b).s); });
  }
  function grantCard(x){
    var v = x.v, st = x.s, k = el("section", "gcard gs"), w = el("p", "gs-w"), h = el("div", "g-h"), t = el("h2"), tg = el("div", "gs-t"), u = safeUrl(x.url), hr = x.u ? uHref(x.u) : x.href;
    w.appendChild(flag(x.c)); w.appendChild(el("span", null, CM[x.c].name)); if(x.u){ var pl = x.c === "italiya" ? uName(x.u) : uPlace(x.u); w.appendChild(document.createTextNode(", ")); w.appendChild(el("span", null, pl)); }
    if(hr){ var a = el("a", null, x.t); a.href = hr; t.appendChild(a); } else t.textContent = x.t;
    var lf = el("span", "g-left" + (st.soon ? " soon" : "")); if(st.r === 0){ lf.appendChild(el("span", null, v.d + " gacha")); lf.appendChild(document.createTextNode(", ")); } lf.appendChild(el("span", null, st.t)); h.appendChild(t); h.appendChild(lf); k.appendChild(w); k.appendChild(h);
    if(x.gives){ var gp = el("dl", "gs-p"); x.gives.forEach(function(r){ var d = el("div"); d.appendChild(el("dt", null, r[0])); d.appendChild(el("dd", null, r[1])); gp.appendChild(d); }); k.appendChild(gp); if(x.gap) k.appendChild(el("p", "gs-g", x.gap)); }
    else if(x.amount) k.appendChild(el("p", "gs-a", x.amount)); if(x.text) k.appendChild(el("p", "gs-x", x.text));
    /* tuition and living are two promises: "p" = most of the tuition, not all of it */
    if(v.k === "full"){ if(!x.gives) [v.p ? "Kontraktning katta qismi" : "Kontrakt qoplanadi", "Yashash uchun yordam"].forEach(function(t){ tg.appendChild(el("span", "tag ok", t)); }); } else if(GKIND[v.k]) tg.appendChild(el("span", "tag", GKIND[v.k]));
    x.l.split("").forEach(function(l){ tg.appendChild(el("span", "tag", GLVL[l])); });
    if(v.c){ var cz = el("span", "tag alt"); cz.appendChild(el("span", null, "Fuqarolik")); cz.appendChild(document.createTextNode(": ")); v.c.split(" ").forEach(function(o, i){ if(i) cz.appendChild(document.createTextNode(", ")); cz.appendChild(el("span", null, ORIGINS[o])); }); tg.appendChild(cz); }
    if(tg.firstChild) k.appendChild(tg);
    if(x.who || x.how){
      var b = el("div"), dl = el("dl"); [["Kimga", x.who], ["Qachon", x.when]].forEach(function(r){ if(!str(r[1])) return; var q = el("div"); q.appendChild(el("dt", null, r[0])); q.appendChild(el("dd", null, r[1])); dl.appendChild(q); }); b.appendChild(dl);
      if(x.how){ b.appendChild(el("h3", "gs-h", "Qanday topshiriladi")); b.appendChild(grantHow(x.how)); }
      k.appendChild(fold("gs:" + x.c + ":" + (x.url || x.t) + x.g.length, x.how ? "Shartlar va topshirish tartibi" : "Shartlar", b, false));
    }
    if(u) k.appendChild(outLink("Rasmiy sahifa: " + host(u), u));
    return k;
  }
  function grantSearch(main){
    var Q = hashQuery(), all = grantItems(), F = {}, KEYS = ["q", "davlat", "daraja", "fuqarolik", "nima", "muddat"], me = myCit();
    KEYS.forEach(function(k){ F[k] = str(Q[k]); }); if(!("fuqarolik" in Q) && me) F.fuqarolik = me;
    var H = hero({cls:"compact"}); H.appendChild(heroTitle("Stipendiya qidirish"));
    H.appendChild(el("p", "lead", "5 davlatdagi " + all.length + " ta stipendiya va chegirma bitta ro'yxatda. O'zingizga mosini tanlang."));
    var pane = el("div", "fpane"), row = el("div", "fp-row"), tb = textBox("search", narrow() ? "Stipendiya nomi" : "Stipendiya yoki universitet nomi", F.q, function(v){ F.q = v; draw(); }), sel = {}; pane.setAttribute("role", "search"); pane.appendChild(tb); pane.appendChild(row);
    function pick(icon, label, k, opts){ if(!opts.some(function(o){ return o[0] === F[k]; })) F[k] = ""; var w = paneBox(icon, label, opts, F[k], function(v){ F[k] = v; draw(); }); sel[k] = w.querySelector("select"); row.appendChild(w); }
    pick("globe", "Mamlakat", "davlat", countryOpts());
    pick("cap", "Ta'lim darajasi", "daraja", [["", "Har qanday daraja"], ["b", "Bakalavr"], ["m", "Magistratura"], ["p", "PhD"]]);
    pick("users", "Fuqarolik", "fuqarolik", [["", "Har qanday fuqarolik"]].concat(["UZ", "KZ", "TJ", "TR"].map(function(o){ return [o, ORIGINS[o]]; })));
    pick("coin", "Nima beradi", "nima", [["", "Hamma turlari"]].concat(Object.keys(GKIND).map(function(k){ return [k, GKIND[k]]; })));
    pick("cal", "Muddat", "muddat", [["", "Har qanday muddat"], ["hozir", "Hozir topshirish mumkin"], ["60", "60 kun ichida tugaydi"], ["arizasiz", "Alohida ariza yo'q"], ["yopiq", "Hozir yopiq"]]);
    var ask = el("p", "note gs-ask", "Fuqaroligingizni tanlasangiz, sizga mos grantlarni ko'rsatamiz."); pane.appendChild(ask); main.appendChild(pane); var folded = foldRow(row, 3);
    var head = el("div", "res-head"), hl = el("div", "rh-l"), count = el("h2"), clear = el("button", "textbtn", "Tozalash"); count.setAttribute("aria-live", "polite"); clear.type = "button"; hl.appendChild(count); hl.appendChild(clear); head.appendChild(hl); main.appendChild(head);
    clear.onclick = function(){ KEYS.forEach(function(k){ F[k] = ""; if(sel[k]) sel[k].value = ""; }); tb.querySelector("input").value = ""; draw(); };
    var box = el("div"), more = btn("line more-b", "down", "Yana ko'rsatish", null, function(){ GSHOWN += 16; draw(true); }); main.appendChild(box); main.appendChild(more);
    /* the first variant that fits every filter, soonest first */
    var lev = ""; function fit(x){
      var L = grantFor(x.g, F.fuqarolik || originSet("citizen")).map(function(v){ return {v:v, s:grantState(v)}; }).filter(function(y){
        var v = y.v, s = y.s;
        if(lev && v.l && v.l.indexOf(lev) < 0) return false;
        if(F.fuqarolik && v.c && v.c.indexOf(F.fuqarolik) < 0) return false;
        if(F.nima && v.k !== F.nima) return false;
        if(F.muddat === "hozir") return s.r === 0 || s.r === 2;
        if(F.muddat === "60") return !!s.d && daysLeft(s.d) <= 60;
        if(F.muddat === "arizasiz") return !!v.a && s.r < 4;
        return F.muddat !== "yopiq" || s.r === 4;
      }).sort(function(a, b){ return grantRank(a.s) - grantRank(b.s); }), y = L[0]; if(!y) return null;
      y.l = ["b", "m", "p"].filter(function(k){ return L.some(function(z){ return str(z.v.c) === str(y.v.c) && str(z.v.l).indexOf(k) >= 0; }); }).join(""); return y;
    }
    function draw(keep){
      if(!keep) GSHOWN = 16;
      var qs = KEYS.map(function(k){ var v = F[k].trim(); return v || (k === "fuqarolik" && me) ? k + "=" + encodeURIComponent(v) : ""; }).filter(Boolean), h = "#stipendiyalar" + (qs.length ? "?" + qs.join("&") : ""), K = splitQ(F.q), q = norm(K.q).trim();
      if(location.hash !== h) try{ history.replaceState(history.state, "", h); }catch(e){} curKey = "#stipendiyalar"; paintChip(); lev = F.daraja || GLEV[K.l] || "";
      var L = []; all.forEach(function(x, i){
        if(F.davlat && x.c !== F.davlat) return;
        if((K.c && x.c !== K.c) || (q && !hasAll(grantHay(x), q))) return;
        var y = fit(x); if(y) L.push({c:x.c, u:x.u, t:x.t, amount:x.amount, text:x.text, who:x.who, when:x.when, url:x.url, how:x.how, href:x.href, gives:x.gives, gap:x.gap, g:x.g, v:y.v, s:y.s, l:y.l, i:i});
      });
      L.sort(function(a, b){ return grantRank(a.s) - grantRank(b.s) || a.i - b.i; });
      folded(); ask.hidden = !!F.fuqarolik; count.textContent = L.length + " ta stipendiya"; clear.hidden = !KEYS.some(function(k){ return F[k]; }); box.textContent = "";
      if(!L.length) box.appendChild(el("div", "empty", "Bunday stipendiya topilmadi. Bitta filtrni olib tashlang yoki «Tozalash»ni bosing."));
      else { var g = el("div", "gcards"), cl = false; L.slice(0, GSHOWN).forEach(function(x){ if(x.s.r === 4 && !cl && F.muddat !== "yopiq"){ cl = true; g.appendChild(el("p", "gs-c", "Hozir yopiq. Keyingi qabulga tayyorlaning:")); } g.appendChild(grantCard(x)); }); box.appendChild(g); }
      more.hidden = L.length <= GSHOWN;
    }
    draw(true);
    var by = el("div", "chips gs-by"); COPEN.forEach(function(c){ var a = el("a", "chipf"); a.href = "#" + CM[c].grants; a.appendChild(flag(c)); a.appendChild(el("span", null, CM[c].name)); by.appendChild(a); });
    main.appendChild(sec(secHead("Davlat bo'yicha to'liq ma'lumot"), by));
    main.appendChild(callout({style:"info", text:"Bu ro'yxat hamma stipendiyalarni qamrab olmaydi: faqat rasmiy sahifasini o'qib tekshirganlarimiz bor. Universitetingiz ro'yxatda bo'lmasa, uning stipendiyasi yo'q degani emas. Topshirishdan oldin shart va muddatni rasmiy sahifadan qayta tekshiring."}));
  }
  /* a section that opens and closes like an official FAQ */
  function fold(key, title, body, defOpen){
    var isOpen = key in open ? open[key] : !!defOpen;
    var sec = el("section", "fold");
    var b = el("button", "fold-btn"); b.type = "button"; b.setAttribute("aria-expanded", isOpen ? "true" : "false");
    b.appendChild(el("span", null, title)); b.appendChild(ic("down", "chev"));
    var bd = el("div", "fold-body"); bd.appendChild(body); bd.hidden = !isOpen;
    b.onclick = function(){ var o = bd.hidden; bd.classList.add("anim"); bd.hidden = !o; b.setAttribute("aria-expanded", o ? "true" : "false"); open[key] = o; saveOpen(); };
    sec.appendChild(b); sec.appendChild(bd); return sec;
  }
  function unisIn(cid){ return S.unis.filter(function(u){ return u.city === cid; }); }
  function cityRow(c){
    var a = el("a", "lrow"); a.href = "#shahar-" + c.id;
    var t = el("span", "txt"); t.appendChild(el("b", null, c.name)); t.appendChild(el("small", null, str(c.region) + (c.dsu ? ". Stipendiya: " + str(c.dsu) : ""))); a.appendChild(t);
    if(c.living && c.living.total) a.appendChild(el("span", "tag lang", "≈ " + str(c.living.total).replace(/^≈\s*/, "").replace(/\s*\(.*\)$/, "") + "/oy"));
    var n = unisIn(c.id).length; if(n) a.appendChild(el("span", "count", n + " ta"));
    a.appendChild(ic("next", "chev")); return a;
  }
  function uniNext(u, lv){
    var list = arr(u.deadlines).filter(function(d){ var l = lv && dueLvl(u, d); return !l || l === lv; }).map(function(d){ return {d:d.open || d.info ? null : deadline(d.date), x:d}; }).filter(function(o){ return o.d && daysLeft(o.d) >= 0; }).sort(function(a, b){ return (a.x.pg ? 1 : 0) - (b.x.pg ? 1 : 0) || a.d - b.d; }); /* pg: a master's date, shown only when no bachelor's date is left */
    return list[0] || null;
  }
  function mono(u){ return str(u.short || u.name).replace(/[^A-Za-z]/g, "").slice(0, 2).toUpperCase(); }
  var MONO_SKIP = /^(universit\S*|hochschule\S*|fachhochschule|technische|staatliche|akademie|der|die|des|f\u00fcr|und|zu|in|im|am|an|of|for|the|and|university|applied|sciences|college|school|sz\S*|egyetem\S*|budapesti|national)$/i;
  /* ---------- university cards: photo and the same three facts in every country ---------- */
  var THIRD = { italiya:["Ingliz tilidagi dasturlar", function(u){ return enN(u) ? enN(u) + " ta" : ""; }], germaniya:["Turi", function(u){ return u.category; }], vengriya:["Davlat stipendiyasi", function(u){ return u.sh ? "Bor" : "Yo'q"; }], "buyuk-britaniya":["Magistratura", function(u){ return (u.pg || {}).sum; }], turkiya:["Magistratura", function(u){ return (u.pg || {}).sum; }] };
  function heartBtn(u){
    var b = el("button", "heart"); b.type = "button";
    function paint(){ var on = isFav(u.id); b.classList.toggle("on", on); b.setAttribute("aria-pressed", on ? "true" : "false"); b.setAttribute("aria-label", (on ? "Saqlangan: " : "Saqlash: ") + uName(u)); }
    b.appendChild(ic("heart")); b.onclick = function(){ toggleFav(u.id); paint(); toast(isFav(u.id) ? "«Mening rejam»ga qo'shildi" : "Rejadan olib tashlandi"); }; paint(); return b;
  }
  function uPhoto(u){ return (S.photos || {})[u.rid || u.id] || null; }
  function uniPic(u, eager){
    if(!uPhoto(u)){ var n = el("span", "nopic", mono(u)); n.setAttribute("aria-hidden", "true"); return n; }
    var im = el("img"); im.src = "media/uni/" + (eager ? "" : "s/") + (u.rid || u.id) + ".webp"; im.alt = ""; im.width = eager ? 960 : 640; im.height = eager ? 540 : 360; /* s: small copies for the cards (scripts/build_thumbs.py) */ im.decoding = "async"; if(!eager) im.loading = "lazy"; return im;
  }
  var UCN = 0;
  function uniCard(u, o){
    o = o || {}; var c = u.c || "italiya", r = el("article", "ucard"), pic = el("div", "uc-i"), t = el("div", "uc-t"), a = el("a", null, uName(u)); a.href = uHrefP(u, o.lvl);
    pic.appendChild(uniPic(u)); if(o.mixed) pic.appendChild(flag(c)); r.appendChild(pic);
    var h = el("h3"); h.id = "uc" + (++UCN); h.appendChild(a); t.appendChild(h);
    var pl = el("p", "uc-p"); pl.appendChild(el("span", null, uPlace(u))); if(o.mixed){ pl.appendChild(document.createTextNode(", ")); pl.appendChild(el("span", null, CM[c].name)); } t.appendChild(pl);
    var dl = el("dl"); function row(k, v, x){ if(!v) return; var d = el("div"), dd = el("dd"); d.appendChild(el("dt", null, k)); dd.appendChild(el("span", null, v)); if(x) dd.appendChild(el("em", null, x)); d.appendChild(dd); dl.appendChild(d); }
    var lv = o.lv || "", ma = lv === "ma", nx = uniNext(u, lv), n = nx ? daysLeft(nx.d) : 99, pg = str((u.pg || {}).sum), all = arr(u.deadlines).filter(function(d){ var l = lv && dueLvl(u, d), x = !d.open && !d.info && (!l || l === lv) && deadline(d.date); return x && daysLeft(x) >= 0; }).length;
    var B = lvBest(u, o.lvl), o1 = B && B.one && B.one.t.fee != null ? B.one.t : null;
    if(o1){ row("Kontrakt", o1.fee ? " " : "0 €"); if(o1.fee){ var od = dl.lastChild.lastChild; od.textContent = ""; od.appendChild(feeTag(o1, true)); if(o1.sem) od.appendChild(el("span", "uc-s", " (2 × " + amt(o1.sem) + " €)")); } }
    else row(ma && pg ? "Magistratura kontrakti" : u.pg && !ma ? "Bakalavr kontrakti" : "Kontrakt", ma && pg ? (/\d$|€$|TL$|\$$|Ft$/.test(pg) ? pg + " / yil" : pg) : uFee(u) || (c === "italiya" ? "Oila daromadiga qarab" : ""));
    if(!o1 && u.fs && !(ma && pg)) dl.lastChild.lastChild.appendChild(el("span", "uc-s" + (u.fs[1] > u.fs[0] ? " ln" : ""), " (2 × " + perSem(u) + ")"));
    var bs = B && B.s, bn = bs ? daysLeft(bs.d) : n; if(B && !bs && !B.old) B = null; if(B) a.href = uHrefP(u, o.lvl, B.p);
    row(B ? bs ? "Eng yaqin muddat" : "Ariza muddati" : nx ? "Eng yaqin muddat" : "Ariza muddati", B ? bs ? dmy(bs.d) : "Hali e'lon qilinmagan" : uDue(u, lv), bn <= 30 && (bs || !B) ? leftLabel(bn) : B && !bs ? "O'tgan yili: " + B.old : "");
    if(nx || B){ var dr = dl.lastChild, wd = el("dd", "uc-w"), fw = el("dd", "uc-w uc-m"); wd.appendChild(B ? dueProg(B) : dueFor(u, nx.x)); dr.classList.add("due"); if(B && !bs) dr.classList.add("old"); dr.insertBefore(wd, dr.lastChild); if(all > (B ? 0 : 1)){ var fa = el("a", null, "Barcha muddatlar (" + all + ")"); fa.href = a.href; fa.addEventListener("click", function(){ UGO = u.id; }); fw.appendChild(fa); dr.appendChild(fw); } }
    if(lv && c !== "buyuk-britaniya") row(ma ? "Ingliz tilida magistratura" : "Ingliz tilida bakalavr", (progsOf(u, ma) || {}).v); else if(!lv) row(THIRD[c][0], THIRD[c][1](u)); t.appendChild(dl);
    if(arr(o.progs).length){ var ul = el("ul", "uc-pr"); o.progs.slice(0, 3).forEach(function(p){ var li = el("li"), l = el("a", null, p.name); progLink(l, u, p); li.appendChild(l); li.appendChild(el("small", null, p.level)); ul.appendChild(li); }); if(o.progs.length > 3) ul.appendChild(el("li", "more", "va yana " + (o.progs.length - 3) + " ta dastur")); t.appendChild(ul); }
    if(MODE !== "public"){ var b = el("div", "uc-b"); [favBtn(u, "line"), cmpBtn(u, "text")].forEach(function(x){ x.setAttribute("aria-describedby", h.id); if(o.onpick) x.addEventListener("click", o.onpick); b.appendChild(x); }); t.appendChild(b); }
    r.appendChild(t); return r;
  }
  /* a level is chosen: the English-taught courses of that level have their own dates, the general date of the university can be for the others. In Hungary and Turkey only where there is one course */
  function lvBest(u, lvl){
    if(!lvl || !/^(germaniya|vengriya|turkiya)$/.test(u.c)) return null;
    var A = enProgs(u).filter(function(p){ return p.level === lvl; }), P = A.filter(function(p){ return p.t; }); if(!P.length || (u.c !== "germaniya" && A.length > 1)) return null;
    var L = P.map(function(p){ return {p:p, s:soonest(p.t)}; }).filter(function(x){ return x.s; }).sort(function(a, b){ return a.s.d - b.s.d; }), f = L[0] || {}, od = P.map(function(p){ return p.t.old; });
    return {one:A.length === 1 ? A[0] : null, p:f.p || P[0], s:f.s, same:f.s ? L.filter(function(x){ return +x.s.d === +f.s.d; }).length : P.length, old:!f.s && A.length === P.length && od.every(Boolean) ? od[0] : ""};
  }
  function dueProg(B){
    var w = el("span", "uc-f"), b = el("b", null, B.p.name); b.dataset.notr = "1"; w.appendChild(b);
    if(B.same > 1){ w.appendChild(document.createTextNode(" ")); w.appendChild(el("span", null, "va yana " + (B.same - 1) + " ta dastur")); }
    if(B.s && B.s.ap){ w.appendChild(document.createTextNode(". ")); w.appendChild(el("span", null, "Bahorda boshlash uchun")); } return w;
  }
  /* a date is never shown alone: the level and the programmes it is for stand under it */
  function dueFor(u, d){ 
    var w = el("span", "uc-f"), l = !d.lv && !d.pg && dueLvl(u, d), t = str(d.label).replace(/^2027\/28:\s*/, "").replace(/\s+2027\/28(?=\s*(:|,|\(|$))/, ""), b = l ? l === "ma" ? "Magistratura" : "Bakalavr" : !d.lv && (!u.c || u.c === "italiya") && t.length < 26 ? "Universitet bo'yicha" : "";
    if(b){ w.appendChild(el("b", null, b)); w.appendChild(document.createTextNode(": ")); } w.appendChild(el("span", null, b ? t : t.charAt(0).toUpperCase() + t.slice(1))); return w;
  }
  var UGO = "";
  function uniCards(list, o){ var g = el("div", "ucards"); list.forEach(function(u){ g.appendChild(uniCard(u, o)); }); return g; }

  /* ---------- universities: one catalogue for all countries (#qidiruv) and for each country ---------- */
  var USHOWN = {};
  function unisView(main, r){
    var c = r && r.c != null ? r.c : "italiya", m = CM[c] || {}, IT = c === "italiya", pub = MODE === "public", Q = hashQuery(), all = [];
    if(!c && CM[Q.davlat]){ location.replace("#" + unisHash(Q.davlat, Q)); return; }
    var F = {q:str(Q.q), narx:feeOpts(Q.narx).some(function(x){ return x[0] === Q.narx; }) ? Q.narx : "", joy:str(Q.joy || Q.city), tur:str(Q.tur), daraja:str(Q.daraja), belgi:str(Q.belgi), saralash:str(Q.saralash)};
    if(/^(sh|rg|ua)$/.test(F.saralash)){ F.belgi = F.saralash; F.saralash = ""; }
    if(c) all = cUnis(c); else { var P = COPEN.map(cUnis), k = Math.max.apply(null, P.map(function(l){ return l.length; })); for(var i = 0; i < k; i++) P.forEach(function(l){ if(l[i]) all.push(l[i]); }); } /* all countries: one from each in turn */
    var key = c || "all", base = "#" + (c ? m.unis : "qidiruv"), DD = IT || !c ? {} : S[m.file] || {}, placeKey = IT ? "city" : c === "vengriya" ? "town" : "land", hasP = IT && all.some(function(u){ return arr(u.programmes).length; }), anyP = c === "buyuk-britaniya" || all.some(function(u){ return enProgs(u).length; });
    var lvF = !pub || c && !IT; if(!lvF) F.daraja = ""; var H = hero({cls:"compact cat"}), ct = lvF && !pub ? catTabs("unis") : null; H.appendChild(heroTitle(c && !narrow() ? m.unisT : "Universitetlar")); /* on a phone the country stands in the line above */
    H.appendChild(el("p", "lead", c ? all.length + " ta asosiy universitet. Kontrakt va muddatlar universitetlarning rasmiy sahifalaridan olingan." : "5 davlatdagi " + all.length + " ta asosiy universitet bitta ro'yxatda."));

    var pane = el("div", "fpane"), tb = textBox("search", anyP ? narrow() ? "Universitet yoki dastur" : "Universitet, yo'nalish yoki shahar" : "Universitet yoki shahar", F.q, function(v){ F.q = v; draw(); }), row = el("div", "fp-row"); pane.setAttribute("role", "search"); pane.appendChild(tb); pane.appendChild(row);
    row.appendChild(paneBox("globe", "Mamlakat", countryOpts(), c, function(v){ go(unisHash(v, {q:F.q, narx:F.narx, daraja:F.daraja, belgi:F.belgi === "saqlangan" ? F.belgi : "", saralash:F.saralash})); }));
    var sel = [], selBy = {};
    function pick(icon, label, opts, k){ if(opts.length < 3) return; if(!opts.some(function(o){ return o[0] === F[k]; })) F[k] = ""; var w = paneBox(icon, label, opts, F[k], function(v){ F[k] = v; draw(); }); sel.push(selBy[k] = w.querySelector("select")); row.appendChild(w); }
    function vals(k){ var o = []; all.forEach(function(u){ if(u[k] && o.indexOf(u[k]) < 0) o.push(u[k]); }); return o.map(function(v){ return [v, IT && k === "city" ? (cityById(v) || {}).name || v : v]; }).sort(function(a, b){ return T(a[1]).localeCompare(T(b[1])); }); }
    pick("wallet", "Yillik kontrakt", feeOpts(F.narx), "narx");
    if(lvF) pick("cap", "Ta'lim darajasi", [["", "Har qanday daraja"], ["Bakalavr", "Bakalavr"], ["Magistratura", "Magistratura"], ["Yagona sikl", "Yagona sikl (5–6 yil)"]], "daraja");
    if(c){
      pick("pin", placeKey === "land" ? DD.landLabel || "Yer (shtat)" : "Shahar", [["", placeKey === "land" ? DD.landAll || "Barcha yerlar" : "Barcha shaharlar"]].concat(vals(placeKey)), "joy");
      if(!hasP) pick("landmark", "Oliygoh turi", [["", "Barcha turlar"]].concat(vals("category")), "tur");
    }
    if(ct) main.appendChild(ct); pane.classList.add("cat"); main.appendChild(pane);
    var ex = el("div", "fp-ex"), marks = [];
    function mark(k, t){ var b = el("button", "chipf", t); b.type = "button"; b._k = k; b.onclick = function(){ F.belgi = F.belgi === k ? "" : k; draw(); }; marks.push(b); return b; }
    [["sh", "Stipendium Hungaricum"], ["rg", "Russell Group"], ["ua", "uni-assist orqali"]].forEach(function(x){ var n = all.filter(function(u){ return u[x[0]]; }).length; if(c && n && n < all.length) ex.appendChild(mark(x[0], x[1])); });
    if(ex.firstChild) pane.appendChild(ex);
    var folded = foldRow(row, lvF ? 3 : 2, ex.firstChild && function(){ return /^(sh|rg|ua)$/.test(F.belgi) ? 1 : 0; });

    var head = el("div", "res-head cat-h"), count = el("h2"), tools = el("div", "rh-t"), clear = el("button", "textbtn", "Tozalash"); count.setAttribute("aria-live", "polite"); clear.type = "button";
    clear.onclick = function(){ F = {q:"", narx:"", joy:"", tur:"", daraja:"", belgi:"", saralash:F.saralash}; tb.querySelector("input").value = ""; sel.forEach(function(x){ x.value = ""; }); draw(); };
    var hl = el("div", "rh-l"); hl.appendChild(count); hl.appendChild(clear); head.appendChild(hl); head.appendChild(tools);
    if(!pub){ var sv = mark("saqlangan", ""); sv.appendChild(ic("heart")); sv.appendChild(el("span", "sv-t", "Saqlangan")); tools.appendChild(sv); }
    var SORTS = [["", narrow() ? "Tartib" : "Odatiy tartib"], ["arzon", "Avval arzoni"]].concat(pub && (IT || !c) ? [] : [["yaqin", "Muddati yaqin"]]).concat([["nom", "Nomi bo'yicha"]]); if(!SORTS.some(function(x){ return x[0] === F.saralash; })) F.saralash = "";
    var so = pickBox("text", "Saralash", SORTS, F.saralash, function(v){ F.saralash = v; tools.classList.toggle("own", !!v); draw(); }); so.classList.add("sort"); tools.classList.toggle("own", !!F.saralash); tools.appendChild(so);
    var cl = null; if(!pub){ cl = el("a", "chipf"); cl.href = "#taqqoslash"; cl.dataset.cmpn = "1"; cl.appendChild(ic("list")); cl.appendChild(el("span")); tools.appendChild(cl); }
    var tp = el("div", "tp"); tp.setAttribute("aria-live", "polite"); main.appendChild(tp);
    main.appendChild(head);
    var ln = el("p", "note lv-n", "Faqat ingliz tilidagi dasturlar hisobga olingan."); main.appendChild(ln);
    var box = el("div"), more = btn("line more-b", "down", "Yana ko'rsatish", null, function(){ USHOWN[key] = shown() + 24; draw(true); }); main.appendChild(box); main.appendChild(more);
    /* those who cannot choose from the list go on to the questions */
    if(!pub || !IT) main.appendChild(rowBtn("star", !pub ? "Menga mos universitet" : "Menga mos davlat", "Tanlay olmayapsizmi? Bir necha savolga javob bering, mosini ko'rsatamiz.", "g", "#" + (!pub ? "mos-universitet" + (c ? "?davlat=" + c : "") : "mos-davlat")));
    function shown(){ return USHOWN[key] || 24; }
    function paintCmp(){ if(!cl) return; cl.hidden = !CMP.length; cl.lastChild.textContent = "Taqqoslash (" + CMP.length + "/3)"; }
    /* nothing fits: which one filter is in the way? the price first, then the others */
    function relief(){
      var L = [["narx", "Faqat narx chegarasini olib tashlash"], ["joy", "Faqat joy filtrini olib tashlash"], ["tur", "Faqat oliygoh turini olib tashlash"], ["daraja", "Faqat ta'lim darajasini olib tashlash"], ["q", "Faqat qidiruv so'zini o'chirish"]].filter(function(x){ if(!F[x[0]]) return false; var G = Object.assign({}, F); G[x[0]] = ""; return find(G, {}).length; });
      var w = el("div", "empty no-u"), on = ["narx", "joy", "tur", "daraja", "belgi"].filter(function(k){ return F[k]; }); if(!on.length || !L.length){ w.textContent = "Bunday universitet topilmadi. Boshqa nom yozing yoki «Tozalash»ni bosing."; return w; }
      w.appendChild(el("h3", null, "Mos universitet topilmadi")); w.appendChild(el("p", null, F.narx && L[0][0] === "narx" ? "Ro'yxatimizda bu narxda tanlovingizga mos universitet yo'q." : "Tanlangan filtrlarning hammasiga birdan mos universitet yo'q."));
      var b = btn("gold", "x", L[0][1], null, function(){ var k = L[0][0]; F[k] = ""; if(k === "q") tb.querySelector("input").value = ""; else if(selBy[k]) selBy[k].value = ""; draw(); count.tabIndex = -1; count.focus({preventScroll:true}); }); w.appendChild(b);
      if(F.narx && (c || !pub)){ var g = el("a", "res-link"), gl = GLEV[F.daraja]; g.href = "#stipendiyalar?" + (c ? "davlat=" + c : "") + (gl ? "&daraja=" + gl : ""); g.appendChild(el("span", null, c ? "Shu davlat stipendiyalarini ko'rish" : "Stipendiyalarni ko'rish")); g.appendChild(ic("next")); w.appendChild(g); }
      var x = el("button", "textbtn", "Hammasini tozalash"); x.type = "button"; x.onclick = clear.onclick; w.appendChild(x); return w;
    }
    function lvFee(u, lv, lvl){ var B = lvBest(u, lvl), t = B && B.one && B.one.t; return t && t.fee != null ? tEur(t) : feeLv(u, lv); }
    function lvOf(F){ return F.daraja === "Magistratura" ? "ma" : F.daraja === "Bakalavr" ? "ba" : ""; }
    function find(F, found){
      var lv = lvOf(F), K = splitQ(F.q), q = norm(K.q).trim(), test = q.length > 1 ? courseTest(K.q) : null;
      return all.filter(function(u){
        if(K.c && (u.c || "italiya") !== K.c) return false;
        if(F.joy && u[placeKey] !== F.joy) return false;
        if(F.tur && u.category !== F.tur) return false;
        if(F.belgi === "saqlangan" ? !isFav(u.id) : F.belgi && !u[F.belgi]) return false;
        if(F.narx || K.fee === "0"){ var f = lvFee(u, lv, F.daraja); if(f == null || f > +(F.narx || 0)) return false; }
        var ps = enProgs(u); if(F.daraja){ ps = ps.filter(function(p){ return p.level === F.daraja; }); if(!ps.length && !(lv && u.c === "buyuk-britaniya")) return false; }
        if(!q) return true;
        if(uniHit(u, q)) return true;
        if(test){ ps = ps.filter(function(p){ return test(u, p); }); if(ps.length){ found[u.id] = ps; return true; } }
        return false;
      });
    }
    function draw(keep){
      if(!keep) USHOWN[key] = 24;
      var h = "#" + unisHash(c, F); if(location.hash !== h) try{ history.replaceState(history.state, "", h); }catch(e){} curKey = base; folded(); if(ct) ct._to(c, F.q, F.daraja, F.narx);
      var lv = lvOf(F); ln.hidden = !F.daraja || c === "buyuk-britaniya";
      marks.forEach(function(b){ var on = b._k === F.belgi; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on ? "true" : "false"); });
      var K = splitQ(F.q), q = norm(K.q).trim(), found = {}, test = q.length > 1 ? courseTest(K.q) : null, L = find(F, found);
      function by(f){ L = L.map(function(u, i){ return [f(u), i, u]; }).sort(function(a, b){ return a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : a[1] - b[1]; }).map(function(x){ return x[2]; }); }
      if(q && !F.saralash && !K.fee) by(function(u){ return found[u.id] ? 2 : norm([uName(u), u.official, uPlace(u), T(uPlace(u))].join(" ")).split(/[^a-z0-9\u0400-\u04ff]+/).some(function(w){ return w.indexOf(q) === 0; }) ? 0 : 1; });
      if(F.saralash === "arzon" || (K.fee && !F.saralash)) by(function(u){ var f = lvFee(u, lv, F.daraja); return f == null ? 1e9 : f; });
      if(F.saralash === "yaqin") by(function(u){ var B = lvBest(u, F.daraja), n = B && (B.s || B.old) ? B.s : uniNext(u, lv); return n ? +n.d : 1e15; });
      if(F.saralash === "nom") by(function(u){ return norm(uName(u)); });
      count.textContent = F.belgi === "saqlangan" ? "Saqlanganlar: " + L.length + " ta" : L.length + " ta universitet"; clear.hidden = !(F.q || F.narx || F.joy || F.tur || F.daraja || F.belgi);
      box.textContent = ""; tp.textContent = "";
      var few = q.length > 1 && (q.indexOf(" ") < 0 || !Object.keys(found).length), Z = (K.c && K.c !== c ? [["globe", CM[K.c].t, "", K.c]] : []).concat(few ? topics(F.q, c) : [], few && (c === "italiya" || !c || LZok[m.file]) ? grantFind(K.q, K.c || c).filter(function(g){ return !g.u || !L.length; }).slice(0, 3).map(function(g){ return ["coin", g.t, grantWhen(g), grantHref(g).slice(1)]; }) : []);
      if(Z.length){ var tz = tiles(Z); tz.classList.add("mini"); tp.appendChild(el("h2", null, "Shu mavzudagi sahifalar")); tp.appendChild(tz); }
      head.hidden = !L.length && !!Z.length;
      if(!L.length && !Z.length) box.appendChild(F.belgi === "saqlangan" && !FAV.length ? el("div", "empty", "Hali hech narsa saqlanmagan. Kartadagi «Saqlash»ni bosing.") : relief()); if(box.querySelector(".no-u")) clear.hidden = true;
      else if(L.length){ var g = el("div", "ucards"); L.slice(0, shown()).forEach(function(u){ g.appendChild(uniCard(u, {mixed:!c, lv:lv, lvl:F.daraja, progs:found[u.id], onpick:paintCmp})); }); box.appendChild(g); }
      more.hidden = L.length <= shown(); paintCmp();
      if(F.daraja && !LZok.htprog && (!c || c === "vengriya" || c === "turkiya")) need(["htprog"]).then(function(){ if(LZok.htprog && document.contains(box)) draw(true); });
      if(F.daraja && !LZok.deprog && (!c || c === "germaniya")) need(["deprog"]).then(function(){ if(LZok.deprog && document.contains(box)) draw(true); });
      if(test && !LZok.courses && (!c || c === "buyuk-britaniya")) need(["courses"]).then(function(){ if(LZok.courses && arr((all.filter(function(u){ return u.c === "buyuk-britaniya"; })[0] || {})._p).length && document.contains(box)) draw(true); });
    }
    draw(true);
    var after = el("div", "blocks");
    if(DD.uniNote) after.appendChild(callout({style:"info", text:DD.uniNote}));
    if(IT) after.appendChild(callout({style:"info", text:"Bu reyting emas: ingliz tilidagi dasturi bor 30 ta asosiy davlat universiteti. Manba: Italiya ta'lim vazirligi (mur.gov.it) va universitetlarning o'z saytlari."}));
    after.appendChild(el("p", "note", "Narx filtri universitetning eng past yillik kontrakti bo'yicha ishlaydi: siz tanlagan dastur qimmatroq bo'lishi mumkin."));
    var rn = rateNote(all, "Narxlar filtrda yevroga o'girilgan:"); if(rn) after.appendChild(rn);
    main.appendChild(fold(key + ":uabout", "Ro'yxat va narxlar qanday tuzilgan", after, false));
    if(!pub) main.appendChild(sec(tiles([IT ? ["pin", "Shaharlar", "Yashash narxi va stipendiya idorasi", "shaharlar"] : null, ["wallet", "Xarajatlar kalkulyatori", "Bir yilga qancha pul kerak", "kalkulyator" + (c ? "/" + c : "")]])));
    if(DD.uniSources){ var sr = el("div"); srcList(sr, "", DD.uniSources); if(sr.firstChild) main.appendChild(fold(c + ":usrc", "Ro'yxat manbalari", sr, false)); }
  }
  /* ---------- cities list ---------- */
  var CQ = "";
  function citiesView(main){
    var H = hero({cls:"compact", narrow:true});
    H.appendChild(kicker("pin", "Italiya · 20 viloyat"));
    H.appendChild(heroTitle("Italiya shaharlari"));
    H.appendChild(el("p", "lead", "Universiteti bor " + S.cities.length + " ta shahar, viloyatlar bo'yicha. Har bir viloyatda stipendiyani o'z idorasi (DSU) beradi."));
    var sb = searchBox("Shahar yoki viloyat nomi", CQ, function(v){ CQ = v; draw(); });
    var bar = el("div", "filters"); bar.appendChild(sb.node); main.appendChild(bar);
    var box = el("div"); main.appendChild(box);
    function draw(){
      var q = norm(CQ), regions = {};
      S.cities.forEach(function(c){ if(q && norm(c.name + " " + c.region).indexOf(q) < 0) return; (regions[c.region] = regions[c.region] || []).push(c); });
      box.textContent = "";
      var names = Object.keys(regions).sort();
      if(!names.length){ box.appendChild(el("div", "empty", "Hech narsa topilmadi.")); return; }
      names.forEach(function(r){
        var g = el("section", "region"); g.appendChild(el("h2", null, r));
        var l = el("div", "list"); regions[r].sort(function(a, b){ return unisIn(b.id).length - unisIn(a.id).length; }).forEach(function(c){ l.appendChild(cityRow(c)); });
        g.appendChild(l); box.appendChild(g);
      });
    }
    draw(); footer(main);
  }

  /* ---------- city page ---------- */
  function cityView(main, c){
    var H = hero({cls:"compact", narrow:true});
    H.appendChild(kicker("pin", str(c.region) + " viloyati"));
    H.appendChild(heroTitle(c.name));
    if(c.intro) H.appendChild(el("p", "lead", c.intro));
    var n = unisIn(c.id).length;
    H.appendChild(heroStats([[n, "universitet"], [c.dsu ? str(c.dsu).split(/[\s(]/)[0] : "", "stipendiya idorasi"]]));
    var facts = factTable([["Viloyat", c.region], ["Stipendiya idorasi", c.dsu], ["Universitetlar", n + " ta"]]);
    facts.classList.add("city-facts"); main.appendChild(facts);
    if(arr(c.pros).length || arr(c.cons).length){
      var pc = el("div", "proscons");
      if(arr(c.pros).length){ var p = el("section", "pc pro"); var h = el("h3"); h.appendChild(ic("plus")); h.appendChild(document.createTextNode("Nega " + c.name)); p.appendChild(h); var ul = el("ul"); arr(c.pros).forEach(function(x){ var li = el("li"); li.appendChild(ic("check")); li.appendChild(el("span", null, x)); ul.appendChild(li); }); p.appendChild(ul); pc.appendChild(p); }
      if(arr(c.cons).length){ var q = el("section", "pc con"); var h2 = el("h3"); h2.appendChild(ic("minus")); h2.appendChild(document.createTextNode("Bilib qo'ying")); q.appendChild(h2); var ul2 = el("ul"); arr(c.cons).forEach(function(x){ var li = el("li"); li.appendChild(ic("info")); li.appendChild(el("span", null, x)); ul2.appendChild(li); }); q.appendChild(ul2); pc.appendChild(q); }
      main.appendChild(pc);
    }
    var lv = livingCard(c); if(lv) main.appendChild(lv);
    var dsuC = scholarshipCard({}, c); dsuC.classList.add("city-dsu"); main.appendChild(dsuC);
    if(arr(c.links).length){ var lk = el("div", "links"); arr(c.links).forEach(function(l){ var u = safeUrl(l.url); if(u) lk.appendChild(rowBtn(/Questura/.test(l.label) ? "shield" : /transport|Trasporti/i.test(l.label) ? "train" : "landmark", l.label, host(u), null, u)); }); main.appendChild(sec(secHead("Foydali rasmiy havolalar", null, null, null, c.name), lk)); }
    if(arr(c.points).length){ var card = el("section", "card"); card.appendChild(el("h3", null, "Bilish kerak")); var ul3 = el("ul", "bullets"); arr(c.points).forEach(function(x){ ul3.appendChild(el("li", null, x)); }); card.appendChild(ul3); main.appendChild(card); }
    var us = unisIn(c.id);
    if(us.length) main.appendChild(sec(secHead("Universitetlar (" + us.length + ")"), uniCards(us)));
    footer(main);
  }
  /* monthly living costs of a city (content/cities.json "living"), always with its sources */
  function livingCard(c){
    var L = c && c.living; if(!L || !str(L.total)) return null;
    var card = el("section", "card living");
    var h = el("div", "pf-h"); h.appendChild(el("h2", "card-h", "Yashash narxi: oyiga")); if(L.year) h.appendChild(el("span", "tag", L.year)); card.appendChild(h);
    var big = el("p", "living-total"); big.appendChild(el("b", null, L.total)); big.appendChild(el("small", null, "ijara, ovqat va transport bilan, o'qish to'lovisiz")); card.appendChild(big);
    card.appendChild(factTable([["Xona (umumiy kvartirada)", L.room], ["Oziq-ovqat", L.food], ["Transport", L.transport]]));
    if(L.note) card.appendChild(el("p", "note", L.note));
    var src = arr(L.sources).filter(function(x){ return safeUrl(x.url); });
    if(src.length){ var sx = el("div", "greg-src"); src.forEach(function(x){ var a = el("a", "src"); a.href = safeUrl(x.url); a.target = "_blank"; a.rel = "noopener"; a.appendChild(ic("link")); a.appendChild(el("span", null, x.label)); sx.appendChild(a); }); card.appendChild(sx); }
    var k = el("a", "res-link"); k.href = "#kalkulyator/italiya"; k.appendChild(el("span", null, "Umumiy xarajatlarni hisoblash")); k.appendChild(ic("next")); card.appendChild(k);
    return card;
  }
  function factTable(rows){
    var t = el("dl", "facts");
    rows.forEach(function(r){ var n = r[1] && r[1].nodeType, v; if(!n && !str(r[1])) return; var d = el("div", "fact"); d.appendChild(el("dt", "k", r[0])); v = el("dd", "v", n ? "" : r[1]); if(n) v.appendChild(r[1]); d.appendChild(v); t.appendChild(d); });
    return t;
  }

  /* ---------- university page: the same facts in the same order for every country ---------- */
  var PF = { level:"", q:"", uni:"" };
  /* where the application starts: the university's own page; in the UK a bachelor's application goes through UCAS, a master's one through the university */
  function uniApplyUrl(u, ma){ return u.c === "buyuk-britaniya" ? ma ? safeUrl(arr((u.pg || {}).src)[0]) || safeUrl(u.web) : safeUrl((own12(u, "apply") || {}).src) : !ma && safeUrl(u.applyBa) || safeUrl(u.portalUrl) || safeUrl(u.applyUrl) || safeUrl([].concat(u.src || [])[0]); }
  /* ---------- the twelve facts of a university page, in the same order for every country ----------
     The university's own value comes first, then the general one of its country ("base" in the country file, or the country's facts).
     A fact we have not found is said openly, with a link to the official page. */
  var LANGRE = /IELTS|TOEFL|DSH|TestDaF|Goethe|[^\w](?:B1|B2|C1)(?!\w)/;
  function sents(x){ return (str(x).match(/(?:\d\.(?=\s[a-zçğıöşü])|[^.]|\.(?=\S))+\.?/g) || []).map(function(s){ return s.trim(); }).filter(Boolean); }
  function uFile(u){ return (u.c === "italiya" ? S.italy : S[(CM[u.c] || {}).file]) || {}; }
  function own12(u, k){ var o = u[k], b = (uFile(u).base || {})[k] || {}; return o && typeof o === "object" ? (o.v ? o : Object.assign({}, b, o)) : b; }
  function qsOf(u){ var q = str(u.qs), m = /QS[^#\d]*(\d{4}):?\s*#?(\d[\d–-]*)/.exec(str(u.rank)); return q || (m ? m[2] : ""); }
  /* one long degree (bachelor's and master's together, 5–6 years) is a level of its own */
  function longOf(u){ return progRows(u).filter(function(p){ return p.level === "Yagona sikl"; }); }
  function longNo(u, L){ var N = longOf(u).map(function(p){ return p.name; }); return arr(L).filter(function(x){ return N.indexOf(x) < 0; }); }
  function progsOf(u, ma){
    var P = arr(u.programmes).filter(function(p){ return p.level === (ma ? "Magistratura" : "Bakalavr"); }), on = P.filter(function(p){ return p.online; }).length;
    if(u.c === "italiya") return {v:P.length ? P.length + " ta" : arr(u.programmes).length ? "Yo'q" : "", n:on ? "Shundan " + on + " tasi onlayn." : arr(u.programmes).length ? "" : enN(u) ? "Bakalavr va magistraturada jami " + enN(u) + " ta" : "", list:P.map(function(p){ return p.name; }), src:"https://www.universitaly.it/"};
    if(u.cn) return {v:(ma && u.cn[2] ? "Kamida " : "") + u.cn[ma ? 1 : 0] + " ta kurs", n:"Hammasi ingliz tilida"};
    var o = own12(u, ma ? "enm" : "enb"), one = ma ? 0 : longOf(u).length, L = arr(o.list).length;
    if(one) return {v:L - one ? L - one + " ta" : "Yo'q", n:o.min ? "Ro'yxatda nomini tekshirganlarimiz." : "", list:longNo(u, o.list), src:o.src};
    if(L && typeof o.n === "number" && o.n > L) return Object.assign({}, o, {v:(o.min ? "Kamida " : "") + o.n + " ta, ro'yxatda " + L + " tasi", n:o.note});
    return Object.assign({}, o, {v:o.v || (o.n == null || typeof o.n === "string" ? "" : !o.n ? "Yo'q" : o.min ? "Kamida " + o.n + " ta" : o.n + " ta"), n:typeof o.n === "string" ? o.n : o.note});
  }
  /* what the entry requirement says about language and about schooling: one text in the data, two rows on the page */
  function reqOf(u){
    var P = str(u.req).split(/\s\+\s|;\s/), N = sents(u.reqNote), lang = function(x){ return LANGRE.test(" " + x); }, not = function(x){ return !lang(x); };
    return {lang:P.filter(lang).join(" + "), other:P.filter(not).join(" + "), langN:N.filter(lang).join(" "), otherN:N.filter(not).join(" ")};
  }
  /* what is left to pay each month after the usual scholarship */
  function afterOf(u){
    var IT = u.c === "italiya", city = IT ? cityById(u.city) : null, tot = str(((city || {}).living || {}).total), n = (tot.match(/\d[\d\s]*/g) || []).map(numv), g = numv(str(((S.dsu || {}).national || {}).fuoriSede)) / 12;
    if(!n.length || !g) return own12(u, "after");
    var L = n.map(function(x){ return Math.max(0, Math.round((x - g) / 10) * 10); }), s = arr(city.living.sources)[0];
    return {v:"≈ " + (L.length > 1 && L[1] > L[0] ? amt(L[0]) + "–" : "") + eur(L[L.length - 1]), n:"Shahardagi yashash narxi oyiga " + tot + ". Eng yuqori viloyat stipendiyasi yiliga " + S.dsu.national.fuoriSede + ", oyiga taxminan " + eur(Math.round(g)) + ".", src:s && s.url};
  }
  /* the regional scholarship of this very city: one office can cover universities with different sums */
  function dsuAmt(u){ var a = dsuFor(u.city) || {}, N = (S.dsu || {}).national || {}, m = N.fuoriSede ? N.fuoriSede + " (davlat minimumi)" : ""; return a.by ? a.by[u.city] || m : a.amount || m; }
  function facts12(u){
    var IT = u.c === "italiya", pub = MODE === "public", R = reqOf(u), F = cInfo(u.c).facts || {}, B = uFile(u).base || {}, G = [];
    var BA = "Bakalavr", MA = "Magistratura", ac = own12(u, "acad"), en = own12(u, "til"), ex = own12(u, "exam"), af = own12(u, "af"), enl = own12(u, "enl"), pg = u.pg || {}, fn = u.fnd || {};
    function group(t, rows){ G.push({t:t, rows:rows.filter(Boolean).map(function(r){ return {k:r[0], id:r[3], items:r[1].filter(function(x){ return x && (str(x.v) || str(x.n) || x.node); }), add:r[2]}; })}); }
    function yr(x){ x = str(x); return /\d$|€$|TL$|\$$|Ft$/.test(x) ? x + " / yil" : x; }
    function it(l, o, src){ return o ? {l:l, v:o.v, n:o.n, src:src || o.src, list:o.list} : null; }
    var qs = qsOf(u), lg = longOf(u);
    group("Reyting va dasturlar", [
      ["QS reytingi (2027)", [{v:qs === "-" ? "Reytingda yo'q" : qs, src:qs ? u.qsrc || "https://www.topuniversities.com/world-university-rankings" : ""}]],
      ["Ingliz tilida bakalavr", [it("", progsOf(u, false))]],
      lg.length ? ["Ingliz tilida yagona sikl", [{v:lg.length + " ta", n:"Bakalavr va magistratura birlashtirilgan uzluksiz dastur, 5–6 yil.", list:lg.map(function(p){ return p.name; }), src:IT ? "https://www.universitaly.it/" : own12(u, "enb").src}], null, "enc"] : null,
      ["Ingliz tilida magistratura", [it("", progsOf(u, true))]]]);
    var acv = ac.v || R.other || str((F.after || {}).v), acn = [u.acad ? str(u.reqNote) : R.otherN, ac.n || (ac.v || R.other ? "" : (F.after || {}).n)].filter(Boolean).join(" ");
    group("Qabul talablari", [
      ["Attestat va diplom", [{l:BA, v:acv, n:acn, src:u.reqsrc || ac.src}, {l:MA, v:"", n:pg.req || (B.acad || {}).ma}]],
      ["IELTS va TOEFL", [en.v ? it("", en) : {l:enl.n ? "Nemis tilidagi dasturlar" : "", v:R.lang, n:R.langN || en.n || (IT ? u.english : ""), src:u.reqsrc}, enl.n ? {l:"Ingliz tilidagi dasturlar", v:enl.v, n:enl.n, src:enl.src} : null]],
      ["SAT yoki kirish imtihoni", [u.tests ? {v:"", n:u.tests, src:u.reqsrc} : it("", ex)]]]);
    group("To'lovlar", [
      ["Ariza to'lovi", IT && u.fee ? Array.isArray(u.afs) ? [u.afs[0] ? {l:BA, v:u.afs[0]} : null, {l:MA, v:u.afs[1], n:u.fee}] : [u.afs ? {v:u.afs, n:u.fee} : {n:u.fee}] : [it("", af)]],
      ["Kontrakt", [{l:BA, v:uFee(u) || (IT ? "Oila daromadiga qarab" : ""), n:(u.fs ? T("Yillik summa ikki semestr uchun hisoblandi:") + " 2 × " + perSem(u) + ". " : "") + (IT ? u.tuition || "Aniq summani rasmiy saytda hisoblang. Stipendiya g'olibi to'lamaydi." : [u.fee, u.semfee].filter(Boolean).map(function(x){ return /[.!?]$/.test(x) ? x : x + "."; }).join(" ")), src:[].concat(u.src || [])[0]}, pg.sum || pg.fee ? {l:MA, v:yr(pg.sum), n:[pg.fee, pg.cost].filter(Boolean).join(" "), src:arr(pg.src)[0]} : null, fn.sum ? {l:"Foundation yili", v:fn.sum, n:fn.fee} : null]]]);
    var dsu = IT ? dsuFor(u.city) : null, sr = [];
    if(IT){ sr.push({l:"Viloyat stipendiyasi (DSU)", v:dsuAmt(u), n:u.scholarship || "Oila daromadi va mulkiga qarab beriladi. Kontraktdan ham ozod bo'lasiz.", src:u.dsuUrl || (dsu || {}).url || S.dsu.national.sourceUrl}); arr((S.dsu || {}).uniScholarships).filter(function(x){ return x.uni === u.id; }).forEach(function(x){ sr.push({l:x.title, n:x.text, src:x.url}); }); }
    else { if((u.sch || {}).text) sr.push({l:"Universitetning o'z stipendiyasi", v:u.sch.v, n:u.sch.text, src:arr(u.sch.src)[0]}); sr[(u.sch || {}).v ? "push" : "unshift"](B.sch ? {l:"Davlat stipendiyasi", v:B.sch.v, n:B.sch.n, src:B.sch.src} : {v:(F.grant || {}).v, n:(F.grant || {}).n, src:(F.grant || {}).src}); }
    group("Stipendiya va yashash", [["Stipendiya: summa va nimani qoplaydi", sr], ["Stipendiyadan keyin oyiga qancha kerak", [it("", afterOf(u)), !IT && u.live ? {l:"Shu shaharda yashash", v:u.live.v, n:u.live.n, src:u.live.src} : null]]]);
    var dl = IT ? u.deadlineNote : u.deadline, sd = IT ? (dsu || {}).deadline : (u.sch || {}).dl || (mineOf(B.sch) || {}).dl || (F.grant && u.sh ? (mineOf(F.due) || {}).v : "");
    group("Muddatlar", [["Ariza muddatlari", IT && !pub && nextDue(u) !== nextDue(u, true) ? [{l:BA, v:nextDue(u)}, {l:MA, v:nextDue(u, true), n:dl}] : [{l:u.pg ? BA : "", v:IT && !pub ? nextDue(u) : uDue(u), n:dl}, pg.dl ? {l:MA, n:pg.dl} : null], agendaOf(u)], ["Stipendiya muddati", [{v:sd, src:sd ? IT ? (dsu || {}).url : (u.sch || {}).dl ? arr(u.sch.src)[0] : (B.sch || {}).src : ""}]]]);
    if(pub && IT) G.forEach(function(g){ g.rows.forEach(function(r){ if(!r.items.length) r.items.push({v:"To'liq kursda"}); }); });
    return G;
  }
  function agendaOf(u){
    var ds = arr(u.deadlines).filter(function(d){ return !d.open; }).map(function(d){ return {x:d, d:deadline(d.date)}; }).filter(function(o){ return o.d && daysLeft(o.d) >= 0; }).sort(function(a, b){ return a.d - b.d; });
    if(!ds.length) return null;
    var w = el("div"), ol = el("ol", "agenda"); ds.forEach(function(o){ var li = el("li"), h = el("div", "when", o.x.date); h.appendChild(el("span", "left", leftLabel(daysLeft(o.d)))); li.appendChild(h); var t = el("div"); t.appendChild(el("p", null, o.x.label)); if(MODE !== "public") t.appendChild(calAdd({title:uName(u) + ": " + o.x.label, d:o.d, details:o.x.label + " (" + o.x.date + ")"})); li.appendChild(t); ol.appendChild(li); }); w.appendChild(ol);
    if(MODE !== "public"){ var sl = el("div", "sub-line"); sl.appendChild(el("span", null, "Barcha muddatlarni kalendaringizga obuna qiling, yangilansa o'zi o'zgaradi:")); sl.appendChild(subLinks(uFeed(u), uName(u), true)); w.appendChild(sl); }
    return w;
  }
  /* the twelve facts as short rows: the value is always in sight; the explanation and the official source open in place */
  function facts12View(u){
    var w = el("div", "cfacts u12"), cols = [el("div"), el("div")], miss = uniApplyUrl(u) || safeUrl(u.web), R = [], K = ["qs", "enb", "enm", "acad", "lang", "exam", "af", "fee", "sch", "after", "due", "schdue"];
    facts12(u).forEach(function(g){ g.rows.forEach(function(r){ if(r.id) K.splice(R.length, 0, r.id); R.push(r); }); });
    R.forEach(function(r, i){
      var L = r.items, two = L.length > 1, v = el("span", "cf-v"), b = el("div", "cf-b"), n = K[i] === "sch" ? 1 : 2;
      function lab(x){ return x.l && (two || x.l !== "Bakalavr") ? x.l : ""; }
      if(!L.length){ v.appendChild(el("span", "cf-t", "Hali tekshirib kiritmadik")); b.appendChild(el("p", "cf-n", "Rasmiy sahifadan so'rang.")); var ml = srcLink(miss); if(ml) b.appendChild(ml); }
      L.forEach(function(x, j){
        var t = lab(x), p = el("div", "u12-i"), s = srcLink(x.src);
        if(j < n){ if(t) v.appendChild(el("em", null, t)); v.appendChild(str(x.v) ? el("b", str(x.v).length > 48 ? "lng" : null, x.v) : el("span", "cf-t", x.n)); }
        if(two && t) p.appendChild(el("h3", null, t)); if(j >= n && str(x.v)) p.appendChild(el("b", null, x.v)); if(str(x.n)) p.appendChild(el("p", "cf-n", x.n)); if(s) p.appendChild(s);
        if(str(x.n) || s || j >= n) b.appendChild(p);
      });
      if(L.length > n) v.appendChild(el("span", "cf-t", "va yana " + (L.length - n) + " ta"));
      if(r.add) b.appendChild(r.add);
      var open = b.firstChild, d = el(open ? "details" : "div", "cf" + (L.length ? "" : " todo")), h = el(open ? "summary" : "div", "cf-s"); d.dataset.k = K[i];
      h.appendChild(el("span", "cf-k", r.k)); h.appendChild(v); d.appendChild(h); if(open){ h.appendChild(ic("down", "chev")); d.appendChild(b); }
      cols[i < R.length / 2 ? 0 : 1].appendChild(d);
    });
    cols.forEach(function(x){ w.appendChild(x); }); return w;
  }
  function photoCredit(p){ var n = el("p", "ph-by"), a = el("a", null, p.by + ", " + p.lic); a.href = p.url; a.target = "_blank"; a.rel = "noopener"; a.dataset.notr = "1"; n.appendChild(el("span", null, "Surat (kesilgan):")); n.appendChild(document.createTextNode(" ")); n.appendChild(a); return n; }
  /* every photo with its author and licence */
  function photosView(main){
    var H = hero({cls:"compact", narrow:true}); H.appendChild(heroTitle("Suratlar manbalari"));
    H.appendChild(el("p", "lead", "Suratlar Wikimedia Commons'dan, har biri o'z litsenziyasi bilan. Kartaga sig'ishi uchun chetlari kesilgan."));
    COPEN.forEach(function(c){
      var ul = el("ul", "ph-list"), cov = cInfo(c).cover;
      function add(t, p){ var li = el("li"), a = el("a", null, p.by + ", " + p.lic); a.href = p.url; a.target = "_blank"; a.rel = "noopener"; a.dataset.notr = "1"; li.appendChild(el("b", null, t)); li.appendChild(a); ul.appendChild(li); }
      if(cov) add(CM[c].name, cov); cUnis(c).forEach(function(u){ var p = uPhoto(u); if(p) add(uName(u), p); });
      main.appendChild(sec(secHead(CM[c].name), ul));
    });
    main.appendChild(el("p", "note", "Bosh sahifadagi talabalar surati sun'iy intellekt yordamida yaratilgan."));
  }
  /* ---------- "for you" on a university page: is my certificate enough, how much do I pay, by when.
     The country and the level picked here are kept for the other pages; every line comes from the same checked data as the twelve facts. */
  var CITZ = {UZ:"O'zbekiston fuqarolari uchun", KZ:"Qozog'iston fuqarolari uchun", TJ:"Tojikiston fuqarolari uchun", TR:"Turkiya fuqarolari uchun"};
  function lvlPref(){ var p = (STATE.prefs || {}).lvl, m = ME && ME.lvl; return p || (m ? m === "ma" ? "ma" : "ba" : "") || (QZ.a.lvl === "ma" ? "ma" : "ba"); }
  function dueLvl(u, d){ return d.lv || (d.pg ? "ma" : u.c === "buyuk-britaniya" || u.c === "germaniya" ? "ba" : ""); }
  function duesOf(u, ma){
    return arr(u.deadlines).filter(function(d){ var l = dueLvl(u, d); return !d.open && !d.info && (!l || l === (ma ? "ma" : "ba")); }).map(function(d){ return {x:d, d:deadline(d.date)}; }).filter(function(o){ return o.d; }).sort(function(a, b){ return a.d - b.d; });
  }
  /* the next date of one level in words; an end date without a day ("mart oxiri 2027") is shown as it is written */
  function lastPart(x){ x = str(x).replace(/^.*[–-]\s*/, ""); return x.charAt(0).toUpperCase() + x.slice(1); }
  function openDue(u, ma){ return arr(u.deadlines).filter(function(d){ var l = dueLvl(u, d); return !d.open && !d.info && !/\d\.\d/.test(lastPart(d.date)) && Number((lastPart(d.date).match(/20\d\d/) || [0])[0]) >= new Date().getFullYear() && (!l || l === (ma ? "ma" : "ba")); })[0]; }
  function nextDue(u, ma){ var n = duesOf(u, ma).filter(function(o){ return daysLeft(o.d) >= 0; })[0], o = openDue(u, ma); return n ? lastPart(n.x.date) : o ? lastPart(o.date) : "Hali e'lon qilinmagan"; }
  /* [state, certificate, answer, detail]; the states are those of the match test: ok, need, no, ask */
  function eduRows(u, d, ma){
    var c = u.c, M = u._m || {}, R = [], pg = u.pg || {}, g = (M.g || {})[d], at = str((u.acad || {}).v);
    function add(k, w){ var t = w[0] !== "ok" ? w[1] : /to'g'ri keladi$/.test(w[1]) ? "Yetadi" : /to'g'ri keladi: /.test(w[1]) ? "Yetadi: yaqin yo'nalishga topshirasiz" : /1-kursga topshirish/.test(w[1]) ? "1-kursga topshirish mumkin" : w[1]; R.push([w[0], k, t, w[2] || ""]); }
    if(ma){
      if(c === "buyuk-britaniya"){
        if(d !== "UZ") add("Bakalavr diplomi", ["ask", "Davlatingiz diplomi uchun shartni universitet saytidan tekshiring"]);
        else if(M.h){ add("Magistr yoki Specialist diplomi", ["ok", "Yetadi, bahosi yaxshi bo'lsa"]); add("4 yillik bakalavr diplomi", ["need", "Sahifada tilga olinmagan: oldin yozib so'rang"]); }
        else add("Bakalavr diplomi", g ? ["ok", "O'rtacha bahosi kamida " + g + "%, ayrim kurslarda yuqoriroq"] : ["ask", "Qanday baho kerakligi yozilmagan: oldin qabul bo'limidan so'rang"]);
      }
      else if(c === "turkiya" && d === "TR") add("Bakalavr diplomi", ["ask", "Bu yerdagi shartlar chet elliklar uchun: o'zingiznikini universitetdan so'rang"]);
      else add("Bakalavr diplomi", ["ok", "Yetadi, yo'nalishi mos bo'lsa"]);
      return R;
    }
    if(c === "vengriya"){ add(d === "TR" ? "Lise diploması" : "11 yillik attestat", ["ok", "Yetadi, yakuniy qarorni universitet chiqaradi"]); return R; }
    if(c === "turkiya"){
      if(d === "TR") add("Lise diploması", ["no", "YKS orqali kirasiz, chet elliklar kvotasi orqali emas"]);
      else { if(d === "KZ" && M.k) add("UBT (ENT) natijasi", ["ok", "Yetadi, bali kamida:", M.k]); else add("11 yillik attestat", [(M.a || {})[d] ? "ok" : "need", at]); }
      return R;
    }
    if(d === "TR"){ add("Lise diploması", eduWhy(u, d, "s12", 100)); return R; }
    [["s11", "11 yillik attestat"], ["s12", d === "KZ" ? "12 yillik ta'lim" : "Litsey yoki kollej (jami 12 yil)"], ["u1", "Universitetda 1 yil"], ["u2", "Universitetda 2 yil"]].forEach(function(e){
      var w = eduWhy(u, d, e[0], 100), l = R[R.length - 1], lg = (M.l || {})[d];
      if(e[0] === "s12" && w[0] === "ok" && lg) w = ["ok", "Bahosi yetsa, 1-kursga topshirasiz: kamida", lg + "%"]; else if(/foundation o'rnini/.test(w[1])) w = ["ask", "Foundation o'rnini bosadimi: qabul bo'limidan so'rang"];
      add(e[1], w[0] === "need" && c === "buyuk-britaniya" ? w.slice(0, 2) : w); if(e[0] === "u2" && l && l[2] === R[R.length - 1][2]) R.pop();
    }); return R;
  }
  function needRows(u, d, ma){
    var c = u.c, I = ((u._m || {}).i || {})[ma ? "m" : "b"], Q = reqOf(u), dep = "Dasturga qarab", en = I ? ielts(I) : "", L = [];
    if(c === "germaniya"){ L = [["Nemischa dasturga", Q.lang || str(u.req)], ["Inglizcha dasturga", own12(u, "enl").v || "Ko'pincha IELTS 6.0–7.0"]]; if(ma) L.reverse(); }
    else if(c === "turkiya") L = [["Inglizcha dasturga", ma ? dep : own12(u, "til").v || dep]];
    else L = [["Ingliz tili", en || (ma ? dep : Q.lang || dep)]];
    if(ma){ if(c === "italiya") L.push(["Qanday tanlaydi", "Odatda hujjatlar va suhbat"]); }
    else L.push(["Kirish imtihoni", c === "italiya" ? "Dasturga qarab: SAT, CEnT-S yoki TOLC" : c === "turkiya" && d === "TR" ? "YKS" : own12(u, "exam").v]);
    return L;
  }
  function payOf(u, d, ma){
    var pg = u.pg || {}, by = u.by, b = by && by[d], o = {v:uFee(u), n:"", e:""};
    if(b){ o.v = (Array.isArray(b) ? b[ma ? 1 : 0] : b) + " / yil"; o.n = CITZ[d]; }
    else if(by && CITZ[d]){ o.v = "Oila daromadiga qarab"; o.n = "Daromad hujjatini topshirmasangiz, eng yuqori summa olinadi."; }
    else if(u.c === "italiya"){ o.v = o.v || "Oila daromadiga qarab"; o.n = sents(u.tuition)[0] || ""; }
    else if(ma && pg.sum){ o.v = /\d/.test(pg.sum) ? pg.sum + " / yil" : pg.sum; o.n = sents(pg.fee).filter(function(t){ return t.length > 12; })[0] || ""; var m = maFee(u); if(m && pg.cur || m && uCur(u) !== "EUR") o.e = euroFrom(m); }
    else { o.n = u.fy === 0 ? u.semfee || "Kontrakt yo'q, faqat semestr to'lovi: odatda 100–450 €" : sents(u.fee)[0] || ""; o.e = u.fs ? "2 × " + perSem(u) + " / semestr" : uEuro(u); }
    if(ma && u.fy === 0 && u.c === "germaniya") o.w = "Ayrim magistratura dasturlari pullik: dastur sahifasini tekshiring.";
    return o;
  }
  function euroFrom(n){ return "≈ " + amt(Math.round(n / 10) * 10) + " € dan"; }
  function liveOf(u){
    var F = (cInfo(u.c).facts || {}).live || {}, t = u.c === "italiya" ? str((((cityById(u.city) || {}).living) || {}).total) : (u.live || {}).all ? u.live.v : "";
    return t ? [t, ""] : u.c === "buyuk-britaniya" && u.city === "London" ? [F.lon, F.n] : [F.v, F.n];
  }
  /* the scholarship most students of this country and level can try for; the terms are in the twelve facts */
  function schOf(u, d, ma){
    var own = u.sch || {}, B = (uFile(u).base || {}).sch || {};
    if(u.c === "italiya") return [dsuAmt(u), "Viloyat stipendiyasi (DSU), yiliga"];
    if(own.v && own.text) return [own.v, "Universitetning o'z stipendiyasi"];
    if(d === "XX" && u.c !== "germaniya" || u.c === "turkiya" && d === "TR" || u.c === "buyuk-britaniya" && !ma) return ["", ""];
    return [ma && B.vm || B.v + (u.c === "buyuk-britaniya" && d === "TR" ? ", GREAT" : ""), "Davlat stipendiyasi"];
  }
  function afOf(u, ma){ if(u.c === "italiya") return str(Array.isArray(u.afs) ? u.afs[ma ? 1 : 0] : u.afs) || (Array.isArray(u.afs) ? "Ko'rsatilmagan" : u.fee ? "Dasturga qarab" : "Odatda 20–70 €"); if(u.c === "buyuk-britaniya" && ma) return "Universitetga qarab"; return own12(u, "af").v; }
  function dueRows(e, L){ if(!L.length) return; var ol = el("ul", "uy-m"); L.forEach(function(o){ var li = el("li"); li.appendChild(el("b", null, o.x.date.replace(/^.*[–-]\s*/, ""))); li.appendChild(el("span", null, o.x.label)); ol.appendChild(li); }); e.appendChild(ol); }
  /* the last day of one programme with its own calendar button and its own official page */
  function progDue(e, u, p, B){
    var t = p.t, s = soonest(t), w = el("p", "uy-v"), nm = el("p", "uy-k"), url = safeUrl(t.url);
    if(B && B.p === p) nm.appendChild(dueProg(B)); else { var b = el("b", null, p.name); b.dataset.notr = "1"; nm.appendChild(b); if(s && s.ap){ nm.appendChild(document.createTextNode(". ")); nm.appendChild(el("span", null, "Bahorda boshlash uchun")); } } e.appendChild(nm);
    w.appendChild(el("b", null, s ? s.v : "Hali e'lon qilinmagan")); if(s){ var n = daysLeft(s.d); w.appendChild(el("span", "left" + (n <= 30 ? " soon" : ""), leftLabel(n))); } e.appendChild(w);
    if(!s) e.appendChild(el("p", "uy-n", "O'tgan yili: " + t.old)); else if(MODE !== "public") e.appendChild(calAdd({title:p.name + ": " + uName(u), d:s.d, details:T("Oxirgi kun: " + s.v) + (url ? "\n" + url : "")}));
    if(url) e.appendChild(btn("gold", "link", "Dasturning rasmiy sahifasi", url));
  }
  /* the level and the programme named in the address of a university page */
  function uniSel(u){
    var Q = hashQuery(), l = {Bakalavr:"ba", Magistratura:"ma", "Yagona sikl":"ba"}[Q.daraja]; if(!l) return null;
    return {lv:l, l:Q.daraja, p:u.c === "italiya" || !Q.dastur ? null : enProgs(u).filter(function(p){ return p.name === Q.dastur && p.level === Q.daraja && p.t && (soonest(p.t) || p.t.old); })[0] || null};
  }
  function uniYou(u, onLvl, toDue, sel){
    var IT = u.c === "italiya", pub = MODE === "public", pr = STATE.prefs || (STATE.prefs = {}), box = el("div", "card uy"), bar = el("div", "uy-p");
    function seg(name, list, pick){ var g = el("div", "seg"); g.setAttribute("role", "group"); g.setAttribute("aria-label", name); list.forEach(function(x){ var b = el("button", null, x[1]); b.type = "button"; b.dataset.v = x[0]; b.onclick = function(){ pick(x[0]); stSave(); draw(); }; g.appendChild(b); }); bar.appendChild(g); return g; }
    var g1 = seg("Qaysi davlatdansiz?", ["UZ", "KZ", "TJ", "TR"].map(function(k){ return [k, ORIGINS[k]]; }), function(v){ pr.from = pr.res = v; }), g2 = seg("Ta'lim darajasi", [["ba", "Bakalavr"], ["ma", "Magistratura"]], function(v){ pr.lvl = v; if(sel){ sel = null; try{ history.replaceState(history.state, "", location.hash.split("?")[0]); curKey = location.hash; }catch(e){} } onLvl(v === "ma"); });
    g1.classList.add("uy-c"); g2.classList.add("uy-l");
    /* the same choice as one short field on a phone */
    var sl = el("select", "cityselect uy-o"); sl.setAttribute("aria-label", "Qaysi davlatdansiz?"); ["UZ", "KZ", "TJ", "TR", "XX"].forEach(function(k){ var o = el("option", null, ORIGINS[k]); o.value = k; sl.appendChild(o); }); sl.onchange = function(){ pr.from = pr.res = sl.value; stSave(); draw(); };
    function mark(g, v){ Array.prototype.forEach.call(g.children, function(b){ var on = b.dataset.v === v; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on ? "true" : "false"); }); }
    function grid(L){ var dl = el("dl", "uy-d"); L.forEach(function(x){ if(!str(x[1])) return; var d = el("div", x[3] || str(x[1]).length > 24 ? "w" : ""), dd = el("dd", null, x[1]); d.appendChild(el("dt", null, x[0])); if(x[2]) dd.appendChild(el("small", null, x[2])); d.appendChild(dd); dl.appendChild(d); }); return dl; }
    function part(cls, t){ var a = el("section", cls); a.appendChild(el("h3", null, t)); box.appendChild(a); return a; }
    function draw(){
      var ma = (sel ? sel.lv : lvlPref()) === "ma", d = pr.from || originOf("diploma"), q = pr.from || originOf("citizen"); mark(g1, d); sl.value = d; mark(g2, ma ? "ma" : "ba"); box.textContent = "";
      /* 1 */
      var a = part("uy-1", "Hujjatingiz yetadimi?"), ul = el("ul", "mq-r");
      eduRows(u, d, ma).forEach(function(x){ var li = el("li", x[0]), s = el("span"), t = el("span", null, x[2]); li.appendChild(ic({ok:"check", need:"clock", no:"x", ask:"help"}[x[0]])); s.appendChild(el("b", null, x[1])); s.appendChild(t); if(x[3]){ s.appendChild(document.createTextNode(" ")); s.appendChild(el("span", null, x[3])); } li.appendChild(s); ul.appendChild(li); });
      a.appendChild(ul); a.appendChild(grid(needRows(u, d, ma)));
      if(!pub){ var full = qzList().every(function(x){ return QZ.a[x.k]; }), m = full && matchUni(u, QZ.a), f = el("a", "res-link"); f.href = "#mos-universitet"; if(m){ var tg = el("span", "tag t" + m.t, TIERS[m.t][0]); f.appendChild(el("span", null, "Test natijangiz")); f.appendChild(tg); } else f.appendChild(el("span", null, "Testdan o'tib, shaxsiy javob oling")); f.appendChild(ic("next")); a.appendChild(f); }
      /* 2 */
      var b = part("uy-2", "Qancha to'laysiz?"), P = payOf(u, q, ma), v = el("p", "uy-v"), lv = liveOf(u), sc = pub && IT ? ["", ""] : schOf(u, q, ma), fn = str((u.fnd || {}).sum); v.appendChild(el("b", null, P.v)); if(P.e) v.appendChild(el("span", null, P.e)); b.appendChild(v);
      if(P.n) b.appendChild(el("p", "uy-n", P.n)); if(P.w) b.appendChild(el("p", "uy-n", P.w));
      b.appendChild(grid([["Yashash, oyiga", lv[0], lv[1]], ["Ariza to'lovi", afOf(u, ma)], ["Foundation yili", !ma && /^£/.test(fn) ? fn : ""], ["Stipendiya yutsangiz", sc[0], sc[1], 1]]));
      if(!pub){ var k = el("a", "res-link"); k.href = calcHref(u); k.appendChild(el("span", null, "Yillik xarajatni hisoblash")); k.appendChild(ic("next")); b.appendChild(k); }
      /* 3 */
      var e = part("uy-3", "Qachongacha?"), D = duesOf(u, ma), N = D.filter(function(o){ return daysLeft(o.d) >= 0; }), w = el("p", "uy-v"), n0 = N[0], pd = str((u.pg || {}).dl), ap = uniApplyUrl(u, ma), note = "", sp = sel && sel.p;
      if(sp){ progDue(e, u, sp, lvBest(u, sel.l)); if(n0) e.appendChild(el("p", "uy-g", "Universitetning umumiy muddatlari")); dueRows(e, N.slice(0, 3)); more(); if(ap && !safeUrl(sp.t.url)) apply(); return; }
      if(n0){ var n = daysLeft(n0.d); w.appendChild(el("b", null, n0.x.date.replace(/^.*[–-]\s*/, ""))); w.appendChild(el("span", "left" + (n <= 30 ? " soon" : ""), leftLabel(n))); note = n0.x.label; }
      else if(pub && IT) w.appendChild(el("b", null, "To'liq kursda"));
      else if(openDue(u, ma)){ w.appendChild(el("b", null, nextDue(u, ma))); note = openDue(u, ma).label; }
      else if(ma && u.c === "germaniya"){ w.appendChild(el("b", null, "Dasturga qarab")); note = "Har bir magistratura dasturining o'z muddati bor: dastur sahifasidan tekshiring."; }
      else if(ma && pd){ w.appendChild(el("b", null, u.c === "turkiya" ? "Institutga qarab" : "Kursga qarab")); note = pd; }
      else { w.appendChild(el("b", null, D.length || !u.dueNote ? "Hali e'lon qilinmagan" : u.dueNote)); note = D.length ? D[D.length - 1].x.date + ": " + D[D.length - 1].x.label : (u.dn || {})[ma ? "ma" : "ba"] || sents(IT ? u.deadlineNote : u.deadline).slice(-1)[0] || ""; }
      e.appendChild(w); if(note) e.appendChild(el("p", "uy-n", note));
      if(n0 && !pub) e.appendChild(calAdd({title:uName(u) + ": " + n0.x.label, d:n0.d, details:n0.x.label + " (" + n0.x.date + ")"}));
      dueRows(e, N.slice(1, 3)); if(N.length > 3) more(); if(ap) apply();
      function more(){ if(!N.length) return; var al = el("button", "res-link"); al.type = "button"; al.appendChild(el("span", null, "Barcha muddatlar")); al.appendChild(ic("next")); al.onclick = toDue; e.appendChild(al); }
      function apply(){ e.appendChild(btn("gold", "link", u.c === "buyuk-britaniya" ? ma ? "Magistratura sahifasi" : "UCAS orqali topshirish" : IT ? "Rasmiy ariza sahifasi" : "Rasmiy qabul sahifasi", ap)); }
    }
    draw(); var hd = secHead("Siz uchun", null, null, null, null, "Davlat va darajangizni tanlang: javoblar shunga moslashadi."), s = sec(hd, bar, box); hd.appendChild(sl); s.classList.add("uy-s"); return s;
  }
  /* the programmes of any country in one searchable list: with details where we have them (Italy), by name elsewhere */
  function progRows(u){
    if(u.c === "italiya") return arr(u.programmes); if(u.c === "buyuk-britaniya") return arr(u._p);
    return enProgs(u);
  }
  /* from a search result to that very course on the page of its university */
  function progLink(a, u, p){ var it = !u.c || u.c === "italiya"; a.href = uHrefP(u, p.level, p); a.addEventListener("click", function(){ PF = {level:"", q:p.name, uni:u.id, field:"", fl:"", go:!it}; }); }
  function award(p){ var a = el("span", "aw", p.aw); a.dataset.notr = "1"; return a; }
  /* a yearly price in the currency of its page; liras and forints also in euros */
  function feeTag(t, yr){
    var c = t.eur ? "EUR" : t.cur || "GBP", a = el("span", "gbp", c === "GBP" ? "£" + amt(t.fee) : amt(t.fee) + " " + ({EUR:"€", USD:"$", TRY:"TL", HUF:"Ft"}[c] || c)); a.dataset.notr = "1";
    if(c === "TRY" || c === "HUF") a.appendChild(el("i", null, "≈ " + amt(Math.round(inEur(t.fee, c) / 10) * 10) + " €")); if(yr) a.insertBefore(document.createTextNode(" " + T("/ yil")), a.children[0] || null); return a;
  }
  /* the next last day of a course: for autumn, for a start in spring where the course has one, or of the next window in Italy */
  function soonest(t){ if(!t) return null; return (t.w ? t.w.map(function(x){ return [x.to, false, x.fl]; }) : [[t.dl], [t.ap, true]]).map(function(x){ return x[0] && {v:x[0], d:deadline(x[0]), ap:x[1], fl:x[2]}; }).filter(function(x){ return x && x.d && x.d >= TODAY; }).sort(function(a, b){ return a.d - b.d; })[0] || null; }
  /* the same day in one short tag, or the day of last year when the new one is not known */
  function dueWord(t){ return t && t.dk === "r" ? "Tavsiya etilgan kun: " : "Oxirgi kun: "; }
  function dueTag(box, t){ var s = soonest(t); if(s){ box.appendChild(el("span", "pd", dueWord(t) + s.v)); if(t.dk === "+") box.appendChild(el("span", "pd-a", "faqat joy qolsa")); } else if(t && t.old) box.appendChild(el("span", "pt-0 old", "O'tgan yili: " + t.old)); }
  /* that day on a row of a list, with a word about what kind of day it is */
  function dueTags(box, t){
    var s = soonest(t); if(!s) return; function a(x){ box.appendChild(el("span", "pd-a", x)); } box.appendChild(el("span", "pd", dueWord(t) + s.v));
    if(t.dk === "u") a("UCAS, asosiy muddat"); if(t.dk === "g") a("universitetning umumiy muddati"); if(t.dk === "+") a("faqat joy qolsa");
    if(s.ap) a("bahorda boshlash uchun"); if(s.fl === "~") a("taxminiy sana"); if(s.fl === "+") a("faqat joy qolsa");
    var L = arr(t.w).filter(function(x){ return deadline(x.to) > s.d; }), n = L.filter(function(x){ return x.fl !== "+"; }).length; if(L.length) a(n ? "keyin yana " + n + " marta ochiladi" : "keyin faqat joy qolsa ochiladi");
  }
  /* every window of an Italian programme and what it means today */
  function itWhen(u, p){
    var t = p.t, w = el("div", "it-w"), s = soonest(t), ul = el("ul"); w.appendChild(el("b", null, "Ariza muddatlari"));
    if(!t){ w.appendChild(el("p", null, "2027/28 uchun sana hali e'lon qilinmagan yoki dasturning o'z chaqirig'i bor: rasmiy sahifasini kuzating.")); return w; }
    t.w.forEach(function(x){
      var to = deadline(x.to), fr = deadline(x.from), past = to < TODAY, open = !past && fr && fr <= TODAY, li = el("li", past ? "past" : open ? "now" : null), d = el("span", "it-r", (x.from ? x.from + " – " : "") + x.to), k = el("span", "it-k"); d.dataset.notr = "1";
      k.appendChild(el("span", null, past ? "Tugagan" : open ? "Hozir ochiq" : fr ? "Hali ochilmagan" : "Oxirgi kun")); if(s && to - s.d === 0) k.appendChild(el("span", "left" + (daysLeft(to) <= 30 ? " soon" : ""), leftLabel(daysLeft(to)))); if(x.fl) k.appendChild(el("span", null, x.fl === "~" ? "taxminiy sana" : "faqat joy qolsa"));
      li.appendChild(d); li.appendChild(k); ul.appendChild(li);
    });
    w.appendChild(ul); if(t.hr) w.appendChild(el("p", null, t.hr === "00:00" ? "Rasmiy sahifada oxirgi kun soat «12:00 a.m.» gacha deb yozilgan. Bu yarim tun bo'lishi mumkin: bir kun oldin topshiring." : "Oxirgi kuni soat " + t.hr + " gacha (Italiya vaqti)."));
    var f = el("div", "it-f"), l = srcLink(t.src, "Sananing rasmiy sahifasi"); if(s) f.appendChild(calAdd({title:p.name + ": " + uName(u), d:s.d, details:T("Oxirgi kun: " + s.v) + "\n" + t.src})); if(l) f.appendChild(l); w.appendChild(f); return w;
  }
  /* who can apply to an Italian programme: the fields of the bachelor's degree, English, the mark of the diploma */
  function itWho(p){
    var q = p.q || {a:[], k:[]}, w = el("div", "it-q"); if(p.req) return p.req; if(p.level !== "Magistratura") return "12 yillik ta'lim (11 yillik attestat bilan: Foundation yoki 1 yil OTM)";
    function list(t, L){ w.appendChild(el("p", null, t)); var u = el("ul"); L.forEach(function(x){ u.appendChild(el("li", null, DIP[x])); }); w.appendChild(u); }
    if(q.a.length) list("Shu yo'nalishlardan birida bakalavr diplomi:", q.a); if(q.k.length) list(q.a.length ? "Yoki bakalavrda shu fanlardan yetarli kredit:" : "Bakalavr diplomi va shu fanlardan yetarli kredit:", q.k);
    if(!w.firstChild) w.appendChild(el("p", null, q.near ? "Dasturga yaqin yo'nalishdagi bakalavr diplomi" : "Mos yo'nalishdagi bakalavr diplomi (odatda 3+ yil)")); if(!q.near && w.childNodes.length < 2) w.appendChild(el("p", "it-0", "Aniq ro'yxatini rasmiy sahifada topmadik: universitetdan so'rang.")); return w;
  }
  function itEng(p){
    if(!/Ingliz/i.test(p.lang)) return ""; var e = (p.q || {}).en || "", c = /^C1/.test(e), i = /IELTS ([\d.]+)/.exec(e), w = el("span", "it-e"); w.appendChild(el("span", null, c ? "C1 sertifikat" : "B2 sertifikat")); if(i){ var s = el("span", null, "IELTS " + i[1] + "+"); s.dataset.notr = "1"; w.appendChild(s); } return w;
  }
  function itMark(p){ var m = (p.q || {}).mk || ""; return !m ? "" : m.charAt(0) === "*" ? m.slice(1) + " va undan yuqori bo'lsa, odatda qo'shimcha suhbat yo'q" : "Kamida " + m + " yoki unga teng baho"; }
  /* the UK lists are a separate file: the page is shown first, the courses come a moment later */
  function programmesPanel(u){
    if(u.c !== "buyuk-britaniya" || u._p) return progPanel(u);
    var w = el("div", "pg-wait"), inner = null, last = null; w.appendChild(el("p", "note", "Yuklanmoqda…"));
    function fill(){ inner = progPanel(u); if(w.parentNode) w.parentNode.replaceChild(inner.node, w); else { w.textContent = ""; w.appendChild(inner.node); } if(last != null) inner.level(last); }
    need(["courses"]).then(fill, fill);
    return {node:w, level:function(ma){ last = ma; if(inner) inner.level(ma); }};
  }
  var PFLAG = [["f", "Foundation yili bor"], ["p", "Amaliyot yili bor"]];
  function progPanel(u){
    var IT = u.c === "italiya", UK = u.c === "buyuk-britaniya", CS = u._cs || {}, DE = u.c === "germaniya" && arr(CS.t).length > 0, TB = UK || DE, HT = CS.h, ALL = progRows(u), box = el("div"), self = {node:box, level:function(){}}, max = 8;
    function link(t, url){ url = safeUrl(url); if(!url) return; var a = el("a", "res-link"); a.href = url; a.target = "_blank"; a.rel = "noopener"; a.appendChild(el("span", null, t)); a.appendChild(ic("link")); box.appendChild(a); }
    if(!ALL.length){
      box.appendChild(el("p", "prose", u.c === "buyuk-britaniya" ? "Kurslar ro'yxati yuklanmadi. Sahifani yangilang yoki universitet saytidan ko'ring." : enN(u) ? "Ingliz tilidagi " + enN(u) + " ta dastur bor. Ro'yxat to'liq kursda." : "Ingliz tilidagi dasturlar ro'yxatini topmadik: universitet saytidan tekshiring."));
      link("Universitet sayti", u.web); return self;
    }
    if(PF.uni !== u.id) PF = {level:null, q:"", uni:u.id, field:"", fl:""};
    function cnt(L){ return L ? ALL.filter(function(p){ return p.level === L; }).length : ALL.length; }
    function deflt(ma){ var L = ma ? "Magistratura" : "Bakalavr"; return cnt(L) ? L : DE ? ma ? "Bakalavr" : "Magistratura" : ""; }
    if(PF.level == null) PF.level = deflt(lvlPref() === "ma");
    var chips = el("div", "chips"), sb = searchBox("Yo'nalish nomi (masalan Economics, Data)", PF.q, function(v){ PF.q = v; max = 8; draw(); }), bar = el("div", "filters"), count = el("p", "count-line"), list = el("div", "progs two"), more = btn("line more-b", "down", "Yana ko'rsatish", null, function(){ max += 40; draw(); }), note = el("p", "note"), fsel = null, fch = null, dips = IT ? dipOpts(ALL) : [], lk = el("p", "pg-src"), top = el("div", "pt"), hn = el("p", "note ht-n"), tn = el("p", "note pt-nt"), dn = (IT && CS.i) || DE || HT ? ALL.filter(function(p){ return soonest(p.t); }).length : 0;
    (DE && !(cnt("Bakalavr") && cnt("Magistratura")) ? ["Bakalavr", "Magistratura"] : ["", "Bakalavr", "Yagona sikl", "Magistratura", "Foundation"]).filter(cnt).forEach(function(L){ var b = el("button", "chipf", (L || "Hammasi") + " (" + cnt(L) + ")"); b.type = "button"; b.dataset.v = L; b.onclick = function(){ PF.level = L; if(L !== "Magistratura" && PF.dip){ PF.dip = ""; fsel.querySelector("select").value = ""; } max = 8; draw(); }; chips.appendChild(b); });
    if(ALL.length > 8) bar.appendChild(sb.node);
    if(UK){
      fsel = pickBox("book", "Yo'nalish", [["", "Hamma yo'nalishlar"]].concat(Object.keys(FIELDS).map(function(k){ return [k, FIELDS[k].t]; })), PF.field || "", function(v){ PF.field = v; max = 8; draw(); }); bar.appendChild(fsel);
      fch = el("button", "chipf"); fch.type = "button"; fch.onclick = function(){ PF.fl = PF.fl ? "" : "f"; max = 8; draw(); };
      var fw = el("div", "chips"); fw.appendChild(fch); bar.appendChild(fw);
    }
    if(TB){ chips.classList.add("pt-l"); box.appendChild(chips); if(UK){ top.classList.add("uk"); box.appendChild(top); box.appendChild(el("h3", "pt-h", "Hamma kurslar")); } else top.classList.add("de"); } else bar.appendChild(chips);
    if(dips.length > 2){ fsel = pickBox("cap", "Bakalavr diplomingiz", [["", "Bakalavr diplomingiz: hammasi"]].concat(dips), PF.dip || "", function(v){ PF.dip = v; if(v) PF.level = "Magistratura"; max = 8; draw(); }); bar.appendChild(fsel); }
    if(dn){ var dw = el("div", "chips"); fch = el("button", "chipf"); fch.type = "button"; fch.onclick = function(){ PF.fl = PF.fl ? "" : "d"; max = 8; draw(); }; dw.appendChild(fch); bar.appendChild(dw); }
    box.appendChild(bar); count.setAttribute("aria-live", "polite"); box.appendChild(count); if(HT || IT) box.appendChild(hn); if(DE){ box.appendChild(top); box.appendChild(more); box.appendChild(tn); box.appendChild(el("h3", "pt-h", "Tafsiloti topilmagan dasturlar")); } box.appendChild(list); if(!DE) box.appendChild(more); box.appendChild(note);
    if(IT){ link("Rasmiy yo'nalishlar katalogi", u.programmesUrl); link("Vazirlik qoidasi, 2026/27 va 2027/28", "https://portale.units.it/sites/default/files/2026-05/Circolare%202026-2027%20studenti_internazionali_EN_0.pdf"); } else if(UK) box.appendChild(lk); else { var ls = (u.enm || {}).src || (u.enb || {}).src; if(HT) link(ls === HT.src ? "Rasmiy ro'yxat va narx" : "Rasmiy narx jadvali", HT.src); if(!HT || ls !== HT.src) link("Rasmiy ro'yxat", ls); }
    var hearts = []; function row(p){ var r = row0(p); if(MODE !== "public" && r.tagName !== "DETAILS"){ r.classList.add("hp"); r.appendChild(planHeart(u, p, hearts)); }
      if(!IT && PF.open && PF.q === PF.open.n && samePl({n:PF.open.n, l:PF.open.l}, p.name, p.level)) r.classList.add("hit"); return r; }
    function row0(p){
      if(UK){
        var k = el("div", "prog pn uk"), kn = el("b", null, p.name), km = el("small"); kn.dataset.notr = "1"; k.appendChild(kn); if(!PF.level) km.appendChild(el("span", "tag" + (p.level === "Bakalavr" ? "" : " alt"), p.level)); if(p.aw) km.appendChild(award(p)); if((p.t || {}).fee) km.appendChild(feeTag(p.t, true));
        PFLAG.forEach(function(f){ if(p.fl.indexOf(f[0]) >= 0) km.appendChild(el("span", "pf-" + f[0], f[1])); }); if(km.firstChild) k.appendChild(km); return k;
      }
      if(HT){
        var ho = p.t || {}, hr = el("div", "prog pn uk ht"), hb = el("b", null, p.name), hm = el("small"), hu = safeUrl(ho.url); hb.dataset.notr = "1";
        if(hu){ var ha = el("a"); ha.href = hu; ha.target = "_blank"; ha.rel = "noopener"; ha.appendChild(hb); ha.appendChild(ic("link")); hr.appendChild(ha); } else hr.appendChild(hb);
        if(!PF.level) hm.appendChild(el("span", "tag" + (p.level === "Bakalavr" ? "" : " alt"), p.level)); hm.appendChild(ho.fee ? feeTag(ho, true) : el("span", "pt-0", "Narxi topilmadi")); if(ho.own && (ho.dl || ho.old)) hm.appendChild(el("span", ho.dl ? "pd" : "pt-0 old", (ho.dl ? "Oxirgi kun: " : "O'tgan yili: ") + (ho.dl || ho.old))); hr.appendChild(hm); return hr;
      }
      if(!IT){ var r = el("div", "prog pn"), nm = el("b", null, p.name); nm.dataset.notr = "1"; r.appendChild(nm); if(!PF.level) r.appendChild(el("span", "tag" + (p.level === "Bakalavr" ? "" : " alt"), p.level)); return r; }
      var d = el("details", "prog"), s = el("summary"), t = el("span", "txt"), m = el("small"); t.appendChild(el("b", null, p.name)); if(!PF.level) m.appendChild(el("span", "tag" + (p.level === "Bakalavr" ? "" : " alt"), p.level)); if(p.lang !== "Ingliz") m.appendChild(el("span", "tag lang", p.lang)); if(p.access) m.appendChild(el("span", "tag" + (p.access === "Erkin qabul" ? " ok" : " hot"), p.access)); if(p.online) m.appendChild(el("span", "tag", "Onlayn")); if(soonest(p.t)) dueTags(m, p.t); else if(p.t) m.appendChild(el("span", "pt-0", "Qabul yopilgan")); if(m.firstChild) t.appendChild(m); s.appendChild(t);
      s.appendChild(ic("down", "chev")); d.appendChild(s); d.appendChild(itWhen(u, p));
      /* the open course is in the address, so a copied link opens it again */
      if(PF.open && samePl({n:PF.open.n, l:PF.open.l}, p.name, p.level)){ d.open = true; PF.open = null; }
      d.addEventListener("toggle", function(){ var h = uHrefP(u, p.level, p); if(d.open && MODE !== "public" && d.isConnected && location.hash !== h) try{ history.replaceState(history.state, "", h); }catch(e){} });
      d.appendChild(factTable([["Kim topshira oladi", itWho(p)], ["Ingliz tili", itEng(p)], ["Diplom bahosi", itMark(p)], ["Davomiyligi", p.years ? p.years + " yil" : ""], ["Qabul turi", p.access ? p.access + (p.access === "Erkin qabul" ? ": hujjatlar asosida" : p.access === "Kirish testi" ? ": test natijasiga qarab" : ": joylar soni cheklangan") : ""], ["Minimal GPA", p.gpa ? p.gpa + " / 100" : ""], ["Test yoki suhbat", p.test], ["Kampus", p.campus], ["Ariza to'lovi", u.fee], ["Sinf kodi", p.code]]));
      var pu = safeUrl(p.url); if(pu){ var la = el("a", "src prog-link"); la.href = pu; la.target = "_blank"; la.rel = "noopener"; la.appendChild(ic("link")); la.appendChild(el("span", null, "Dasturning rasmiy sahifasi")); d.appendChild(la); }
      var qu = safeUrl((p.q || {}).src); if(qu){ var qa = el("a", "src prog-link"); qa.href = qu; qa.target = "_blank"; qa.rel = "noopener"; qa.appendChild(ic("link")); qa.appendChild(el("span", null, "Talablarning rasmiy sahifasi")); d.appendChild(qa); }
      if(MODE !== "public"){ var ph = planHeart(u, p, hearts), pw = el("div", "it-p"); ph.classList.add("lbl"); ph.appendChild(el("span")); ph.paint(); pw.appendChild(ph); d.insertBefore(pw, d.querySelector(".facts")); }
      return d;
    }
    function draw(){
      hearts.length = 0; var q = norm(PF.q).trim(), test = q.length > 1 ? wordTest(PF.q) : null, G = UK && FIELDS[PF.field], fn = 0, res;
      if(UK){ fn = PF.level === "Magistratura" ? 0 : ALL.filter(function(p){ return p.fl.indexOf("f") >= 0; }).length; if(!fn) PF.fl = ""; fch.hidden = !fn; fch.textContent = "Foundation yili bor (" + fn + ")"; }
      if(dn){ var days = {}, LL = ALL.filter(function(p){ return !PF.level || p.level === PF.level; }); LL.forEach(function(p){ var s = soonest(p.t); if(s){ fn++; days[s.v] = 1; } }); fch.hidden = !fn || (fn === LL.length && Object.keys(days).length < 2); if(fch.hidden) PF.fl = ""; fch.textContent = "Muddati ma'lum (" + fn + ")"; }
      res = ALL.filter(function(p){ return (!PF.level || p.level === PF.level) && (!q || norm(p.name).indexOf(q) >= 0 || (test && test(p.name))) && (!G || G.re.test(p.name.toLowerCase())) && (!PF.dip || !IT || takesDip(p, PF.dip)) && (!PF.fl || (dn ? soonest(p.t) : (p.fl || "").indexOf(PF.fl) >= 0)); }); if(dn && PF.fl) res.sort(function(a, b){ return soonest(a.t).d - soonest(b.t).d; });
      if(!IT && PF.open && PF.q === PF.open.n){ var hit = res.filter(function(p){ return samePl({n:PF.open.n, l:PF.open.l}, p.name, p.level); }); res = hit.concat(res.filter(function(p){ return hit.indexOf(p) < 0; })); }
      if(fch){ fch.classList.toggle("on", !!PF.fl); fch.setAttribute("aria-pressed", PF.fl ? "true" : "false"); }
      /* Germany: one table with the details of the programmes, under it only the names of those without details */
      var TR = DE ? res.filter(function(p){ return p.t; }) : null; if(TB) drawTop(TR);
      Array.prototype.forEach.call(chips.children, function(b){ var on = b.dataset.v === PF.level; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on ? "true" : "false"); });
      list.textContent = ""; count.textContent = res.length + (UK ? " ta kurs" : " ta yo'nalish"); more.hidden = res.length <= max; list.hidden = !res.length && !q; if(DE){ more.hidden = TR.length <= max; }
      if(DE){ var LO = res.filter(function(p){ return !p.t; }); list.hidden = !!res.length && !LO.length; box.querySelector(".pt-h").hidden = !LO.length; LO.forEach(function(p){ list.appendChild(row(p)); }); if(!res.length) list.appendChild(el("div", "empty", "Bunday yo'nalish topilmadi.")); }
      else if(!res.length) list.appendChild(el("div", "empty", "Bunday yo'nalish topilmadi.")); if(!DE) res.slice(0, max).forEach(function(p){ list.appendChild(row(p)); });
      note.textContent = ""; if(MODE !== "public" && !IT && res.length) note.appendChild(el("span", null, PLN)); if(UK) ukNote(); if(HT) htNote(res); if(IT) itNote(res); (IT ? [u.programmesNote] : [["Magistratura", "enb"], ["Bakalavr", "enm"]].map(function(k){ return PF.level === k[0] ? "" : (u[k[1]] || {}).note; })).forEach(function(t, i, A){ if(str(t) && A.indexOf(t) === i) note.appendChild(el("span", null, t)); }); note.hidden = !note.firstChild;
    }
    /* the main courses as a table: price, terms and (Germany) the last day; each name opens the page of the course */
    function drawTop(TR){
      var R = TR ? TR.map(function(p){ return p.t; }) : arr(CS.t).filter(function(o){ return !PF.level || o.level === PF.level; }), none = "Ko'rsatilmagan", nt = DE ? tn : el("p", "note"); nt.textContent = ""; nt.hidden = !R.length; top.textContent = ""; top.hidden = !R.length; if(UK) box.querySelector(".pt-h").hidden = !R.length; if(!R.length) return;
      function n1(t){ nt.appendChild(el("span", null, t)); }
      /* a cell: [its column, the value, a line under it, "1" = that line is not translated] */
      function due(o){
        var d = deadline(o.dl), end = d && d < TODAY, m = el("span"); function ln(t){ m.appendChild(el("span", null, t)); }
        if(UK && !end){
          if(o.dk === "u") ln("UCAS, asosiy muddat"); if(o.dk === "g") ln("universitetning umumiy muddati"); if(o.dk === "r") ln("tavsiya etilgan kun"); if(o.dk === "+") ln("faqat joy qolsa");
          if(o.dk === "n"){ ln("joy tugaguncha qabul qilinadi"); return ["Oxirgi kun", "Qat'iy muddat yo'q", m, "", "pt-0"]; } if(o.dk === "a"){ ln("odatda shu paytgacha"); return ["Oxirgi kun", "Avgust oxiri", m]; } if(o.dk === "w" && !o.old) return ["Oxirgi kun", "E'lon qilinmagan", null, "", "pt-0"];
        }
        if(o.old) ln("O'tgan yili: " + o.old); if(end) ln("Tugagan: " + o.dl); if(o.ap && (o.dl || o.old)) ln("Bahorda boshlash uchun: " + o.ap); else if(o.ap) ln("Bahorda boshlash uchun");
        return ["Oxirgi kun", d && !end ? o.dl : o.old ? "E'lon qilinmagan" : end ? "Qabul yopilgan" : o.ap, m.firstChild && m, "", (o.old || end) && "pt-0"];
      }
      var cells = UK ? function(o){ return [due(o), ["Narxi, yiliga", o.fee ? feeTag(o) : null], ["Kirish bahosi", o.req], ["IELTS", o.ie, o.im && "min. " + o.im, "1"]]; }
        : function(o){ return [due(o), ["Narxi, yiliga", o.sem == null ? null : feeTag({eur:true, fee:o.all ? o.sem : o.fee}), o.all ? "butun dastur uchun" : o.sem ? "2 × " + amt(o.sem) + " € / semestr" : ""], ["Ingliz tili", o.ie], ["Diplom bahosi", o.req, o.req && "yoki yaxshiroq"]]; };
      /* a fact no course of the list has gets no column */
      var T0 = R.map(cells), keep = T0[0].map(function(x, i){ return UK || i < 2 || T0.some(function(r){ return r[i][1]; }); }), gap = T0.some(function(r){ return r.some(function(x, i){ return keep[i] && !x[1]; }); }); top.dataset.n = keep.filter(Boolean).length;
      var cap = el("div", "pt-c"); cap.setAttribute("aria-hidden", "true"); [UK ? "Kurs" : "Dastur"].concat(T0[0].filter(function(x, i){ return keep[i]; }).map(function(x){ return x[0]; })).forEach(function(t){ cap.appendChild(el("span", null, t)); });
      top.appendChild(el("h3", null, UK ? "Asosiy kurslar: muddat, narx va talab" : "Dasturlar: muddat, narx va talab")); var w = el("div", "pt-w"); w.appendChild(cap);
      (DE ? R.slice(0, max) : R).forEach(function(o, k){
        var r = el("div", "pt-r"), n = el("div", "pt-n"), a = el("a"), b = el("b", null, o.name), s = el("small"), d = el("dl"); b.dataset.notr = "1"; a.href = safeUrl(o.url); a.target = "_blank"; a.rel = "noopener"; a.appendChild(b); a.appendChild(ic("link")); n.appendChild(a);
        if(!PF.level) s.appendChild(el("span", "tag" + (o.level === "Bakalavr" ? "" : " alt"), o.level)); if(o.aw) s.appendChild(award(o)); if(s.firstChild) n.appendChild(s); r.appendChild(n);
        T0[k].forEach(function(x, i){ if(!keep[i]) return; var c = el("div", DE && i > 1 && !x[1] ? "pt-e" : null), v = el("dd"); c.appendChild(el("dt", null, x[0])); if(x[1] && x[1].nodeType) v.appendChild(x[1]); else v.appendChild(el("span", x[1] ? x[4] || "pt-v" : "pt-0", x[1] || none)); if(x[2]){ var m = el("small", null, x[2].nodeType ? "" : x[2]); if(x[2].nodeType) m.appendChild(x[2]); if(x[3]) m.dataset.notr = "1"; v.appendChild(m); } c.appendChild(v); d.appendChild(c); });
        r.appendChild(d); if(MODE !== "public"){ r.classList.add("hp"); r.appendChild(planHeart(u, {name:o.name, level:o.level, t:o}, hearts)); } w.appendChild(r);
      });
      top.appendChild(w); if(!DE) top.appendChild(nt);
      if(DE){
        n1("Muddat: 2027-yil kuzida boshlanadigan o'qish uchun, Yevropa Ittifoqidan tashqaridagi fuqarolarga. Dastur nomini bossangiz, rasmiy sahifasi ochiladi: topshirishdan oldin sanani o'sha yerda tekshiring.");
        n1("Narx: faqat o'qish puli. Semestr to'lovi alohida."); if(R.some(function(o){ return /^[BC]\d/.test(o.ie); })) n1("B2 IELTS bo'yicha 5.5–6.5, C1 esa 7.0–8.0 ga to'g'ri keladi. Aniq ball dastur sahifasida."); if(R.some(function(o){ return o.req; })) n1("Diplom bahosi nemis shkalasida: 1,0 eng yaxshi, 4,0 eng past o'tish bahosi. 5 ballik tizimdagi o'rtacha 4,0 taxminan 2,5 ga teng.");
        if(R.some(function(o){ var d = deadline(o.dl); return d && d.getMonth() > 6; })) n1("Muddat avgust yoki sentabrda bo'lsa ham, ertaroq topshiring: viza uchun vaqt kerak."); if(gap) n1("«Ko'rsatilmagan»: universitet sahifasidan aniq javob topmadik, dastur sahifasidan yoki universitetning o'zidan so'rang."); if(keep.indexOf(false) > 0) n1("Yetishmayotgan talablar (til yoki diplom bahosi) dastur sahifasida."); return;
      }
      if(PF.level !== "Magistratura" && R.some(function(o){ return o.dk === "u"; })) n1("Bakalavr: UCAS'ga asosiy muddatgacha topshirilgan arizalar teng ko'rib chiqiladi. Undan keyin ariza faqat joy qolgan kurslarga qabul qilinadi."); R.some(function(o){ if(o.dl2) n1("Joy qolsa: " + o.dl2 + " gacha"); return o.dl2; });
      if(PF.level !== "Bakalavr" && R.some(function(o){ return o.dk === "g"; })) n1("Universitetning umumiy muddati: viza kerak bo'lgan talabalarga. Ayrim kurslar ertaroq yopiladi, kurs sahifasida tekshiring.");
      n1("Narx: 2027/28 o'quv yili, chet ellik talaba uchun. Kurs nomini bossangiz, rasmiy sahifasi ochiladi.");
      if(PF.level !== "Magistratura") n1("AAB, BBC: Britaniya maktab imtihonlarining (A-level) baholari, UCAS: shu baholardan yig'iladigan ball. Attestat bilan odatda avval foundation yili kerak.");
      if(R.some(function(o){ return /\*$/.test(o.ie); })) n1("* Universitetning umumiy ingliz tili talabi. Ayrim kurslarda balandroq bo'lishi mumkin: kurs sahifasida tekshiring.");
      if(PF.level !== "Bakalavr") n1("2:1 va 2:2: Britaniya diplomining baho darajalari, 2:1 yuqoriroq. Second class: shu ikki darajadan biri.");
    }
    /* Hungary, Turkey: what the price on the rows means */
    function htNote(R){
      hn.textContent = ""; function ln(t){ hn.appendChild(el("span", null, t)); } function any(f){ return R.some(function(p){ return f(p.t || {}); }); }
      if(any(function(t){ return t.fee; })) ln((u.c === "vengriya" ? "Narx bir o'quv yili uchun, Yevropa Ittifoqidan tashqaridagi talabaga" : "Narx bir o'quv yili uchun, xorijlik talabaga") + (HT.y ? ": " + HT.y + " jadvali." : ".")); if(!HT.y && any(function(t){ return t.fee; })) ln("Rasmiy sahifada jadval qaysi yilniki ekani yozilmagan.");
      if(any(function(t){ return t.fee && (t.cur === "TRY" || t.cur === "HUF"); })) ln("≈ belgisi: Yevropa Markaziy bankining " + S.site.rates.day + " kursi bo'yicha evroda."); if(any(function(t){ return !t.fee; })) ln("«Narxi topilmadi»: rasmiy sahifalarda aniq narx yo'q, universitetdan so'rang."); 
      var w = dayOf(HT.dl), D = R.filter(function(p){ return (p.t || {}).dl; }).length; if(w.dl) ln("Hamma dasturlar uchun oxirgi kun: " + w.dl); if(w.yr) ln("Bu muddat har yili takrorlanadi, rasmiy sahifada yil yozilmagan."); if(w.old) ln("2027/28 muddati hali e'lon qilinmagan. O'tgan yili oxirgi kun: " + w.old); else if(D && D < R.length) ln("Sanasi yozilmagan dasturlarning 2027/28 muddatini rasmiy sahifalardan topmadik."); hn.hidden = !hn.firstChild;
    }
    /* Italy: whose dates these are, and what no date means */
    function itNote(R){
      hn.textContent = ""; function ln(t){ hn.appendChild(el("span", null, t)); } var y = R.filter(function(p){ return p.t; }).length, c = str((S.itprog || {}).checked);
      if(y) ln("Muddatlar 2027/28 o'quv yili uchun, chet elda yashaydigan va viza kerak bo'lgan talabalarga."); if(R.length && y < R.length) ln(y ? "Sanasi ko'rsatilmagan dasturlarda 2027/28 muddati hali e'lon qilinmagan yoki alohida chaqiriq bor." : "Bu dasturlarning 2027/28 ariza muddatlari hali e'lon qilinmagan. O'tgan yilgi sana yuqorida, «Qachongacha?» qismida.");
      if(PF.dip) ln("Rasmiy ro'yxatida shu diplom yo'nalishi yozilgan dasturlar. Boshqa dasturlar ham kerakli fanlardan kredit bo'lsa qabul qilishi mumkin.");
      if(R.length) ln("Ingliz tili: chet eldan viza bilan keladigan talabadan vazirlik qoidasi bo'yicha kamida B2 sertifikat so'raladi. O'qish ingliz tilida bo'lgani haqidagi ma'lumotnoma (MOI) bu qoidada yo'q.");
      if(c && R.length) ln("Rasmiy sahifalar tekshirilgan sana: " + c); hn.hidden = !hn.firstChild;
    }
    /* where the two lists come from; the licence of the national dataset asks for its name, a link and a word about our changes */
    function ukNote(){
      var b = PF.level !== "Magistratura", m = PF.level !== "Bakalavr"; function a(t, url){ url = safeUrl(url); if(!url) return; var x = el("a", "src"); x.href = url; x.target = "_blank"; x.rel = "noopener"; x.appendChild(ic("link")); x.appendChild(el("span", null, t)); lk.appendChild(x); }
      if(b) note.appendChild(el("span", null, "Bakalavr: Britaniyaning Discover Uni davlat bazasi (HESA/Jisc), 2026-yil oktabr, to'liq kunlik kurslar. Bir kursning variantlarini bitta qatorga yig'dik."));
      if(m) note.appendChild(el("span", null, CS.mp ? "Magistratura: ro'yxat to'liq emas. Universitetning rasmiy sahifalarida topgan kurslarimizni yozdik, hammasi uning saytida." : "Magistratura: universitetning o'z saytidagi kurslar ro'yxati, 2026-yil dekabr."));
      note.appendChild(el("span", null, "Kurs chet ellik talabalarga ochiqmi va qabul boshlanganmi, kurs sahifasida tekshiring."));
      lk.textContent = ""; if(b){ a("Bakalavr kurslari sahifasi", CS.b || u.web); a("Discover Uni", "https://discoveruni.gov.uk/course-finder/results/"); a("Litsenziya: CC BY 4.0", "https://creativecommons.org/licenses/by/4.0/"); } if(m) a("Magistratura kurslari sahifasi", CS.m);
    }
    self.level = function(ma){ if(PF.q) return; PF.level = deflt(ma); max = 8; draw(); }; draw(); return self;
  }
  /* certificates and papers the university itself lists (Italy) */
  function docsPanel(u){
    var box = el("div"), D = arr(u.docs).length ? u.docs : ["Pasport (kamida 2 yil amal qiladigan)", "Attestat yoki diplom: apostil va tarjima bilan", "Baholar varaqasi (transcript)", "Ingliz tili sertifikati (odatda B2: IELTS, TOEFL va boshqalar)", "Dastur so'rasa: CV, motivatsion xat, tavsiyanoma", "Dastur so'rasa: SAT, CEnT-S, TOLC yoki GMAT natijasi"];
    function ticks(L){ var ul = el("ul", "ticks"); L.forEach(function(x){ var li = el("li"); li.appendChild(ic("check")); li.appendChild(el("span", null, x)); ul.appendChild(li); }); return ul; }
    box.appendChild(ticks(D));
    arr(u.levels).forEach(function(L){ var h = el("h3", null, L.name); if(L.duration) h.appendChild(el("small", null, L.duration)); box.appendChild(h); box.appendChild(ticks(arr(L.req))); });
    box.appendChild(callout({style:"info", text:"Pre-acceptance'dan keyin DoV/CIMEA, Universitaly va viza uchun alohida hujjatlar kerak bo'ladi: ular kursning 2–4-bosqichlarida ro'yxat bilan berilgan."})); return box;
  }
  function aboutPanel(u, city){
    var IT = u.c === "italiya", box = el("div"), intro = IT ? str(u.intro) || ((u.short || u.name) + ": " + (city ? city.name + " shahridagi " : "") + str(u.type).toLowerCase() + " universitet. Italiya ta'lim vazirligining Universitaly bazasiga ko'ra, 2026/27 o'quv yilida bu yerda " + (enN(u) ? enN(u) + " ta ingliz tilidagi (yoki qisman ingliz tilidagi) dastur bor." : "ingliz tilidagi dastur yo'q: o'qish italyan tilida, B2 italyan tili kerak.")) : "";
    if(intro) box.appendChild(el("p", "lead-p", intro)); if(str(u.note)) box.appendChild(textBody(u.note));
    box.appendChild(factTable(IT ? [["Shahar", city ? city.name : ""], ["Viloyat", city ? city.region : ""], ["Turi", u.type], ["Tashkil topgan", u.founded ? u.founded + "-yil" : ""], ["Qabul foizi", u.acceptance]] : [["Joylashuvi", uWhere(u)], ["Turi", u.category], ["Kimga qarashli", u.carrier], ["Tashkil topgan", u.founded ? u.founded + "-yil" : ""], ["Kuchli yo'nalishlar", u.focus], ["Qabul", u.ua ? "uni-assist orqali" : ""]]));
    if(u.tip) box.appendChild(callout({style:"tip", text:u.tip})); return box;
  }
  /* three universities of the same country with the nearest QS place */
  function uniNear(u){
    function n(x){ var m = /\d+/.exec(qsOf(x)); return m ? +m[0] : 1600; } var a = n(u);
    return cUnis(u.c).filter(function(x){ return x.id !== u.id; }).sort(function(x, y){ return Math.abs(n(x) - a) - Math.abs(n(y) - a) || n(x) - n(y); }).slice(0, 3);
  }
  function uniView(main, u, tab){
    var IT = u.c === "italiya", pub = MODE === "public", city = IT ? cityById(u.city) : null, H = hero({cls:"compact"}), cv = el("div", "ucover"), ph = uPhoto(u), qs = qsOf(u), m = CM[u.c], fn = u.fnd || {}, T0 = {};
    if(ph) cv.appendChild(uniPic(u, true)); var ct = el("div", "uv-t"); cv.appendChild(ct);
    var pl = el("p", "u-place"); pl.appendChild(flag(u.c));
    if(city){ var ca = el("a", null, city.name); ca.href = "#shahar-" + city.id; pl.appendChild(ca); } else pl.appendChild(el("span", null, uWhere(u)));
    ct.appendChild(pl); ct.appendChild(heroTitle(uName(u))); if(uFull(u) && uFull(u) !== uName(u)) ct.appendChild(el("p", "sub", uFull(u)));
    var tg = el("p", "uv-g"); [IT ? u.type : u.carrier, /\d/.test(qs) ? "QS 2027: " + qs : "", u.rg ? "Russell Group" : "", u.sh ? "Stipendium Hungaricum" : ""].forEach(function(t){ if(t) tg.appendChild(el("span", "tag", t)); }); if(tg.firstChild) ct.appendChild(tg);
    H.appendChild(cv); if(!pub){ var act = el("div", "uv-a"); act.appendChild(favBtn(u, "line")); act.appendChild(cmpBtn(u, "line")); H.appendChild(act); }

    function show(k, open){ var x = T0[k]; if(!x) return; if(open){ var b = x.querySelector(".fold-btn"); if(b){ if(b.getAttribute("aria-expanded") !== "true") b.click(); } else if(x.tagName === "DETAILS") x.open = true; } x.scrollIntoView({behavior:REDUCED ? "auto" : "smooth", block:"start"}); }
    /* a link with the name of a course: the list opens with that very course */
    var HQ = hashQuery(), one = HQ.dastur && !(pub && IT) && (u.c === "buyuk-britaniya" && !u._p || progRows(u).some(function(p){ return p.name === HQ.dastur; })); if(one && !(PF.uni === u.id && PF.q === HQ.dastur)) PF = {level:"", q:HQ.dastur, uni:u.id, field:"", fl:"", go:true}; if(one) PF.open = {n:HQ.dastur, l:HQ.daraja || ""};
    var pp = programmesPanel(u);
    var sel = uniSel(u); if(sel) pp.level(sel.lv === "ma");
    T0.siz = uniYou(u, pp.level, function(){ show("due", true); }, sel); main.appendChild(T0.siz);
    var F = facts12View(u); T0.due = F.querySelector('[data-k="due"]'); main.appendChild(sec(secHead("Asosiy ma'lumotlar", null, null, null, null, "Qatorni bosing: izoh va rasmiy manba ochiladi."), F, errBtn()));
    if(!(pub && IT)){ T0.yonalishlar = sec(secHead(u.c === "buyuk-britaniya" ? "Kurslar" : "Ingliz tilidagi dasturlar"), pp.node); main.appendChild(T0.yonalishlar); }

    var fq = el("div", "faq"), k = "u:" + u.id + ":"; function add(id, t, body){ T0[id] = fold(k + id, t, body, false); fq.appendChild(T0[id]); }
    if(IT && !pub) add("hujjatlar", "Ariza uchun hujjatlar", docsPanel(u));
    if(fn.official || fn.req || fn.fee) add("fnd", "Foundation yili", factTable([["Dastur", fn.official], ["Kontrakt", fn.fee], ["Kirish talabi", fn.req]]));
    add("haqida", "Universitet haqida", aboutPanel(u, city)); add("havola", "Rasmiy havolalar", uniLinks(u)); main.appendChild(sec(secHead("Batafsil"), fq));

    var UA = realAmb(u.id), UO = realOut(u.id), UR = realReviews(u.id), g;
    if(UA.length){ g = el("div", "amb-grid"); UA.forEach(function(a){ g.appendChild(ambCard(a)); }); main.appendChild(sec(secHead("Shu yerda o'qiyotgan talabaga yozing"), g)); }
    if(UO.length){ g = el("div", "outc-grid"); UO.slice(0, 4).forEach(function(o){ g.appendChild(outCard(o)); }); main.appendChild(sec(secHead("Uniroad talabalari natijalari (" + UO.length + ")", "Barcha natijalar", "natijalar"), g)); }
    if(UR.length){ g = el("div", "rev-grid"); UR.forEach(function(r){ g.appendChild(reviewCard(r)); }); main.appendChild(g); }
    var vb = videoBlock({url:u.video, title:"Ariza topshirish: video"}); if(vb) main.appendChild(vb);

    var ti = tiles([["route", "Qadamlar", "Hujjat, ariza, pul va viza tartibi", m.steps], pub ? null : ["shield", "Viza va keyin", "Viza, birinchi hafta va ishlash", u.c + "/viza"], ["coin", "Stipendiya", "Kim oladi va qachon topshiriladi", m.grants], pub ? null : ["file", "Hujjatlarim", "Nima tayyor, nima qoldi: belgilab boring", "hujjatlarim/" + u.c]]); ti.classList.add("mini"); main.appendChild(sec(secHead("Keyingi ishlar"), ti));
    var nr = uniCards(uniNear(u)); nr.classList.add("top"); nr.classList.add("near"); main.appendChild(sec(secHead("Shu davlatdagi boshqa universitetlar", "Hammasi", m.unis), nr));
    main.appendChild(askRow("uni=" + encodeURIComponent(u.id)));
    var end = el("div", "uv-e"), chk = str(u.checked || u.admUpdated); if(chk) end.appendChild(el("p", "upd", "Rasmiy sahifadan tekshirildi: " + chk)); if(ph) end.appendChild(photoCredit(ph)); end.appendChild(shareBtn(uName(u), "line")); main.appendChild(end);
    if(one && !tab && PF.go && sel && sel.p){ PF.go = false; UGO = u.id; } /* that course stands under "Siz uchun" with its own day */
    var go = !tab && PF.go && PF.uni === u.id; if(go) tab = "yonalishlar"; PF.go = false;
    if(UGO === u.id && !tab) requestAnimationFrame(function(){ if(!sel || !sel.p){ show("due", true); return; } var x = T0.siz.querySelector(".uy-3"); if(x) x.scrollIntoView({behavior:"auto", block:"start"}); }); UGO = "";
    if(tab){ var to = {qabul:"siz", yonalishlar:"yonalishlar", hujjatlar:"hujjatlar"}[tab]; if(to) requestAnimationFrame(function(){ var x = T0[to]; if(!x || !document.contains(x)) return; if(go) x = x.querySelector(".pt-h:not([hidden])") || x; if(to === "hujjatlar"){ var fb = x.querySelector(".fold-btn"); if(fb.getAttribute("aria-expanded") !== "true") fb.click(); } x.scrollIntoView({behavior:"auto", block:"start"}); }); }
  }
  function uniLinks(u){
    var L = [], seen = {}, w = el("div"); function add(url, label){ url = safeUrl(url); if(!url || seen[url]) return; seen[url] = 1; L.push({url:url, label:label}); }
    add(uniApplyUrl(u), "Ariza sahifasi"); add(u.infoUrl, "Xalqaro talabalar sahifasi"); add(u.web, "Universitet sayti"); add(u.programmesUrl, "Yo'nalishlar ro'yxati"); add(u.reqsrc, "Kirish talabi");
    [].concat(u.src || []).forEach(function(x){ add(x, u.pg ? "Bakalavr kontrakti" : "Kontrakt va muddatlar"); }); arr((u.pg || {}).src).forEach(function(x){ add(x, "Magistratura"); }); arr((u.fnd || {}).src).forEach(function(x){ add(x, "Foundation yili"); }); arr((u.sch || {}).src).forEach(function(x){ add(x, "Stipendiya"); }); add(u.semsrc, "Semestr to'lovi");
    [["enb", "Ingliz tilida bakalavr"], ["enm", "Ingliz tilida magistratura"], ["til", "Til talabi"], ["exam", "Kirish imtihoni"]].forEach(function(k){ add((u[k[0]] || {}).src, k[1]); });
    arr(u.sources).forEach(function(x){ add(x.url, x.label); });
    var n = {}; L.forEach(function(x){ var k = x.label || host(x.url); x.n = n[k] = k in n ? n[k] + 1 : 0; });
    if(u.apply) w.appendChild(el("p", "u12-n", u.apply)); if(u.c === "buyuk-britaniya" && u.pg) w.appendChild(el("p", "u12-n", "Magistraturaga universitetning o'z saytida topshirasiz, UCAS orqali emas.")); srcList(w, "", L); return w;
  }
  /* ---------- apply / scholarship / requirements cards ---------- */
  function dsuFor(cityId){ return S.dsu.agencies.filter(function(a){ return arr(a.cities).indexOf(cityId) >= 0; })[0] || null; }
  function infoCard(icon, kick, title, rows, foot, cls){
    var c = el("section", "icard" + (cls ? " " + cls : ""));
    var h = el("div", "ic-h"); var i = el("span", "ic"); i.appendChild(ic(icon)); h.appendChild(i);
    var t = el("div"); t.appendChild(el("small", null, kick)); t.appendChild(el("b", null, title)); h.appendChild(t); c.appendChild(h);
    if(rows && rows.length){ var dl = el("dl", "ic-rows"); rows.forEach(function(r){ if(!str(r[1])) return; var d = el("div"); d.appendChild(el("dt", null, r[0])); d.appendChild(el("dd", null, r[1])); dl.appendChild(d); }); c.appendChild(dl); }
    arr(foot).forEach(function(n){ if(n) c.appendChild(n); });
    return c;
  }
  function scholarshipCard(u, city){
    var a = city ? dsuFor(city.id) : null, N = S.dsu.national || {};
    var link = safeUrl(u.dsuUrl) || (a && safeUrl(a.url)) || "";
    var rows = [["Idora", a ? (a.own ? "Universitetning o'zi" : a.name) + " · " + a.region : (city ? city.region : "")],
      ["Summa", a && a.amount ? str(a.amount) : (N.fuoriSede ? "kamida " + N.fuoriSede + " / yil (fuori sede, eng kam daromadli oila, " + (N.year || "") + ")" : "")],
      ["Ariza", a ? a.deadline : ""], ["Shart", "ISEE parificato: oila daromadi va mulki" + (a && a.isee ? ", ISEE " + eur(a.isee) + " va ISPE " + eur(a.ispe) + " gacha" : (N.isee ? ", ISEE " + N.isee + " gacha (davlat maksimumi)" : ""))]];
    var foot = [];
    if(a && a.note) foot.push(el("p", "ic-note", a.note));
    var bx = el("div", "ic-btns");
    if(link) bx.appendChild(btn("navy", "link", "Stipendiya sahifasi", link));
    bx.appendChild(btn("line", "next", "Barcha viloyatlar", "#stipendiya"));
    foot.push(bx);
    return infoCard("coin", "Viloyat stipendiyasi (DSU)", "Bu yerda qanday stipendiya bor", rows, foot, "dsu");
  }
  function courseView(main){
    var owned = hasCourse(), n = doneCount(), total = S.stages.length;
    var H = hero({cls:"compact"});
    H.appendChild(kicker(owned ? "check" : "route", owned ? "Kurs ochiq" + (PREVIEW ? " (ko'rib chiqish rejimi)" : "") : "To'liq kurs: Italiya"));
    H.appendChild(heroTitle("Italiyaga yo'l"));
    H.appendChild(el("p", "lead", owned ? "Bosqichni bosing: nima qilinadi, qaysi hujjat kerak va qachongacha." : total + " bosqich: universitet tanlashdan Italiyadagi full enrollment'gacha. 1-bosqich bepul, qolganlari kursda."));
    H.appendChild(heroStats([[n + "/" + total, "bosqich bajarildi"], [owned ? "Ochiq" : price(), owned ? "umrbod kirish" : "bir marta to'lov"]]));
    var cg = el("div", "course-grid"); cg.appendChild(stepsBox("italiya"));
    var side = el("div", "links");
    if(!owned) side.appendChild(priceCard(false));
    side.appendChild(rowBtn("cal", "Kalendar", "Yil davomidagi muhim sanalar", null, "#kalendar"));
    side.appendChild(rowBtn("folder", "Materiallar", "Rasmiy hujjatlar va havolalar", null, "#materiallar"));
    side.appendChild(rowBtn("chat", tgName() + " ga yozing", "Savol va yordam", "tg", tgUrl()));
    cg.appendChild(side); main.appendChild(cg);
    if(plansOn()) main.appendChild(plansSection("Tariflar: o'zingizga mosini tanlang"));
    footer(main);
  }
  function sidesteps(cur, c){
    var nav = el("nav", "sidesteps"); nav.setAttribute("aria-label", "Qadamlar"); nav.appendChild(el("h4", null, "Qadamlar"));
    cSteps(c).forEach(function(x, i){
      var a = el("a", (prog[x.id] ? "done" : "") + (x === cur ? " here" : "")); a.href = "#" + stepHash(c, x); if(x === cur) a.setAttribute("aria-current", "step");
      var nn = el("span", "n"); if(prog[x.id] && x !== cur) nn.appendChild(ic("check")); else nn.textContent = String(i + 1); a.appendChild(nn);
      a.appendChild(el("span", "t", plainTitle(x))); if(!stepOpen(c, x)) a.appendChild(ic("lock"));
      nav.appendChild(a);
    });
    return nav;
  }
  function minimap(s, c){
    var nav = el("nav", "minimap"); nav.setAttribute("aria-label", "Qadamlar");
    cSteps(c).forEach(function(x, i){
      var b = el("button", (prog[x.id] ? "done" : "") + (x === s ? " here" : "") + (!stepOpen(c, x) ? " locked" : "")); b.type = "button";
      b.setAttribute("aria-label", (i + 1) + "-qadam: " + str(x.title)); if(x === s) b.setAttribute("aria-current", "step");
      b.appendChild(el("span", null, String(i + 1)));
      b.onclick = function(){ go(stepHash(c, x)); }; nav.appendChild(b);
    });
    return nav;
  }
  var DSTEP = {italiya:"s1", germaniya:"de4", vengriya:"hu3", "buyuk-britaniya":"uk3", turkiya:"tr3"}; /* the step where the papers are written */
  function stageView(main, s, c){
    var idx = cSteps(c).indexOf(s), done = !!prog[s.id], unlocked = stepOpen(c, s);
    var outer = main, lay = el("div", "doclayout"); lay.appendChild(sidesteps(s, c)); main = el("article"); lay.appendChild(main); outer.appendChild(lay);
    main.appendChild(minimap(s, c));
    var head = el("section", "stagehead");
    var k = el("span", "kicker" + (done ? " ok" : "")); if(done) k.appendChild(ic("check")); else if(!unlocked) k.appendChild(ic("lock"));
    k.appendChild(document.createTextNode(done ? "Bajarildi" : (idx + 1) + "-qadam, jami " + cSteps(c).length + " ta" + (s.free && MODE === "public" ? ", bepul" : ""))); head.appendChild(k);
    head.appendChild(el("h1", null, plainTitle(s)));
    var own = plainTitle(s) !== str(s.title) ? str(s.title) : ""; if(own || s.sub) head.appendChild(el("p", "sub", own && s.sub ? own + ". " + s.sub : own || s.sub));
    if(s.when){
      var w = el("div", "whenchip"); w.appendChild(ic("cal")); w.appendChild(el("span", null, s.when));
      var d = deadline(s.when), n = d ? daysLeft(d) : -1;
      if(d && n >= 0 && !done) w.appendChild(el("span", "left" + (n <= 7 ? " soon" : ""), leftLabel(n)));
      head.appendChild(w);
    }
    if(s.inOne){ var one = el("div", "inone"); one.setAttribute("role", "note"); var oi = el("span", "ic"); oi.appendChild(ic("bulb")); one.appendChild(oi); var ot = el("div"); ot.appendChild(el("b", null, "1 gapda")); ot.appendChild(el("p", null, s.inOne)); one.appendChild(ot); head.appendChild(one); }
    if(s.intro) head.appendChild(el("p", "intro", s.intro));
    main.appendChild(head);

    if(!unlocked){
      var lk = el("section", "lockcard");
      var li = el("span", "lk-ic"); li.appendChild(ic("lock")); lk.appendChild(li);
      lk.appendChild(el("b", null, "Bu qadam to'liq kursda"));
      var inside = arr(s.blocks).map(function(b){ return str(b.title || b.label); }).filter(Boolean);
      if(inside.length){ var ul = el("ul", "ticks small"); inside.forEach(function(x){ var l2 = el("li"); l2.appendChild(ic("check")); l2.appendChild(el("span", null, x)); ul.appendChild(l2); }); lk.appendChild(ul); }
      main.appendChild(lk);
      main.appendChild(priceCard(true));
      footer(outer); return;
    }

    var box = el("div", "blocks"), firstAcc = {v:true};
    arr(s.blocks).forEach(function(b, bi){ var node = blockNode(s, b, bi, false, firstAcc); if(node) box.appendChild(node); });
    main.appendChild(box);
    if(DSTEP[c] === s.id && MODE !== "public") main.appendChild(sec(tiles([["text", "Motivatsion xat", "Savollarga javob bering, qoralama tayyor", "xat"], ["folder", "Hujjat shablonlari", "Word va PDF", "shablonlar"], ["doc", "Hujjatlarim", "Sizga kerakli ro'yxat", "hujjatlarim/" + c]])));
    if(VSTEP[c] === s.id && MODE !== "public") main.appendChild(tiles([["shield", "Viza va keyin", "Yashash joyingiz bo'yicha: qayerga, qancha, rad javobi, uzaytirish", c + "/viza"]]));

    var big = el("button", "markdone" + (done ? " on" : "")); big.type = "button"; big.setAttribute("aria-pressed", done ? "true" : "false");
    big.appendChild(ic("check")); big.appendChild(el("span", null, done ? "Bajarildi" : "Bajarildi deb belgilash"));
    big.onclick = function(){ if(prog[s.id]) delete prog[s.id]; else prog[s.id] = true; saveProg(); render(false); };
    main.appendChild(big);

    var nxt = cSteps(c)[idx + 1], prev = cSteps(c)[idx - 1];
    if(nxt){
      var nc = el("button", "nextcard"); nc.type = "button";
      nc.appendChild(el("span", "dot", String(idx + 2)));
      var t = el("span", "txt"); t.appendChild(el("small", null, "Keyingi qadam")); t.appendChild(el("b", null, plainTitle(nxt))); nc.appendChild(t);
      nc.appendChild(ic(stepOpen(c, nxt) ? "next" : "lock")); nc.onclick = function(){ go(stepHash(c, nxt)); }; main.appendChild(nc);
    }
    if(prev){ var pb = el("button", "prevlink"); pb.type = "button"; pb.appendChild(ic("back")); pb.appendChild(el("span", null, "Oldingi: " + plainTitle(prev))); pb.onclick = function(){ go(stepHash(c, prev)); }; main.appendChild(pb); }
    var u = safeUrl(s.srcUrl);
    if(u){ var a = el("a", "src"); a.href = u; a.target = "_blank"; a.rel = "noopener"; a.appendChild(ic("link")); a.appendChild(el("span", null, "Rasmiy manba: " + (s.srcLabel || u))); main.appendChild(a); }
    footer(outer);
  }

  /* ================= LIBRARY / CALENDAR ================= */
  var KIND = { video:["play","Video"], file:["file","Fayl"], link:["link","Havola"], image:["image","Rasm"] };
  function kindOf(m){ var k = str(m.kind); return KIND[k] ? k : (m.file ? "file" : m.image ? "image" : "link"); }
  function mediaCard(m, i){
    var k = kindOf(m), b = el("a", "mcard" + (safeUrl(m.image) ? "" : " noimg")); b.href = "#m-" + i;
    var th = el("span", "thumb" + (k === "video" ? " v" : k === "file" ? " g" : ""));
    var img = safeUrl(m.image);
    if(img){ var im = el("img"); im.src = img; im.alt = ""; im.loading = "lazy"; th.appendChild(im); } else th.appendChild(ic(KIND[k][0]));
    b.appendChild(th); b.appendChild(el("span", "kind", KIND[k][1])); b.appendChild(el("b", null, m.title));
    if(m.desc) b.appendChild(el("small", null, m.desc));
    return b;
  }
  function libView(main){
    pageHead(main, "Materiallar", "Rasmiy hujjatlar, videolar va foydali havolalar.");
    if(!S.library.length){ main.appendChild(el("div", "empty", "Hozircha material yo'q.")); footer(main); return; }
    var g = el("div", "libgrid"); S.library.forEach(function(m, i){ g.appendChild(mediaCard(m, i)); });
    main.appendChild(g); footer(main);
  }
  function itemView(main, i){
    var m = S.library[i], k = kindOf(m);
    var head = el("section", "stagehead");
    var kk = el("span", "kicker"); kk.appendChild(ic(KIND[k][0])); kk.appendChild(document.createTextNode(KIND[k][1])); head.appendChild(kk);
    head.appendChild(el("h1", null, m.title));
    if(m.desc) head.appendChild(el("p", "intro", m.desc));
    main.appendChild(head);
    var box = el("div", "blocks"), node;
    if(k === "video") node = videoBlock({url:m.url, file:m.file});
    else if(k === "image") node = imageBlock({image:m.image || m.file});
    else if(k === "file") node = fileBlock({file:m.file || m.url, label:m.title});
    else node = linkBlock({url:m.url, label:"Ochish", note:host(m.url)});
    if(node) box.appendChild(node);
    main.appendChild(box);
  }
  /* ================= CALENDAR: month grid, list and the visitor's own dates ================= */
  var MONTHS = ["Yanvar", "Fevral", "Mart", "Aprel", "May", "Iyun", "Iyul", "Avgust", "Sentyabr", "Oktyabr", "Noyabr", "Dekabr"], WDAYS = ["Du", "Se", "Cho", "Pa", "Ju", "Sha", "Ya"];
  var CALV = { c:null, y:0, m:0, day:"" };
  function dmy(d){ return String(d.getDate()).padStart(2, "0") + "." + String(d.getMonth() + 1).padStart(2, "0") + "." + d.getFullYear(); }
  function calEvents(){
    var L = S.calendar.filter(function(x){ return x._d && forMe(x); }).map(function(x){ return {d:x._d, date:x.date, tag:x.tag, text:x.text, c:x.ctry || "italiya", grant:!!x.grant, cit:x.cit || "", uni:x.uni || "", href:x.uni ? "#" + (x.uni.indexOf("/") < 0 ? "uni-" + x.uni : x.uni.replace("/", "/universitetlar/")) : ""}; });
    /* a saved university's date that is already in the general list stays one row */
    favDeadlines().forEach(function(x){
      var same = L.filter(function(y){ return y.uni === x.u.id && !y.grant && +y.d === +x.d; })[0];
      if(same && x.crs){ same.fav = true; same.tag = uName(x.u); same.text = x.x.label; } /* the day of the chosen course, not of the one the general list names */
      else if(same){ same.fav = true; if(/[–-]/.test(x.x.date)) same.date = x.x.date; }
      else L.push({d:x.d, date:x.x.date, tag:uName(x.u), text:x.x.label, c:x.u.c, href:uHref(x.u), fav:true});
    });
    arr(STATE.notes).forEach(function(n){ var d = deadline(n.date); if(d) L.push({d:d, date:n.date, tag:"O'z sanam", text:n.text, own:n.id}); });
    return L.sort(function(a, b){ return a.d - b.d; });
  }
  function calView(main){
    var H = hero({cls:"compact"}); H.appendChild(heroTitle("Kalendar")); H.appendChild(el("p", "lead", "Ariza, stipendiya va viza muddatlari. O'z sanalaringizni ham qo'shing."));
    function mine(x){ return x.fav || x.own; }
    function inView(x){ return CALV.c === "me" ? mine(x) : !CALV.c || !x.c || x.c === CALV.c; }
    /* open the month of the nearest date of this filter */
    function near(){ var f = calEvents().filter(function(x){ return daysLeft(x.d) >= 0 && inView(x); })[0], d = f ? f.d : TODAY; CALV.y = d.getFullYear(); CALV.m = d.getMonth(); CALV.day = ""; }
    if(CALV.c == null || (CALV.c === "me" && !calEvents().some(mine))) CALV.c = curC(); if(!CALV.y) near();

    var chips = el("div", "chips one"); main.appendChild(chips);
    var lay = el("div", "cal-lay"), grid = el("section", "mcal"), side = el("div", "cal-list"), own = el("section", "gcard cal-own"), feed = el("section", "gcard cal-feed"); [grid, side, own].forEach(function(x){ lay.appendChild(x); }); main.appendChild(lay); main.appendChild(feed);
    /* own date */
    var fm = el("form", "ownform"), l1 = el("label", "fld"), i1 = el("input"), l2 = el("label", "fld"), i2 = el("input"), sb = el("button", "btn gold"); i1.type = "date"; i1.required = true; i2.type = "text"; i2.required = true; i2.maxLength = 120; i2.placeholder = "Masalan: IELTS imtihoni"; sb.type = "submit"; sb.appendChild(el("span", null, "Sanani qo'shish"));
    own.appendChild(el("h2", null, "O'z sanangizni qo'shing")); own.appendChild(el("p", "pc-n", "Faqat shu qurilmada saqlanadi."));
    l1.appendChild(el("span", null, "Sana")); l1.appendChild(i1); l2.appendChild(el("span", null, "Nima bo'ladi?")); l2.appendChild(i2); fm.appendChild(l1); fm.appendChild(l2); fm.appendChild(sb); own.appendChild(fm);
    fm.onsubmit = function(e){ e.preventDefault(); var p = i1.value.split("-"); if(p.length !== 3 || !str(i2.value)) return; STATE.notes = arr(STATE.notes).concat([{id:String(Date.now()), date:p[2] + "." + p[1] + "." + p[0], text:str(i2.value)}]); stSave(); CALV.y = +p[0]; CALV.m = +p[1] - 1; CALV.day = ""; i1.value = i2.value = ""; toast("Sana qo'shildi"); draw(); };

    function draw(){
      var ALL = calEvents(), hasMine = ALL.some(mine), E = ALL.filter(inView), by = {}; E.forEach(function(x){ var k = dmy(x.d); (by[k] = by[k] || []).push(x); });
      chips.textContent = ""; [""].concat(hasMine ? ["me"] : [], COPEN).forEach(function(c){
        var on = c === CALV.c, b = el("button", "chipf" + (on ? " on" : "")); b.type = "button"; b.setAttribute("aria-pressed", on ? "true" : "false"); if(CM[c]) b.appendChild(flag(c)); b.appendChild(el("span", null, c === "me" ? "Mening sanalarim" : c ? CM[c].name : "Hammasi"));
        b.onclick = function(){ CALV.c = c; near(); draw(); chips.querySelector(".on").focus({preventScroll:true}); }; chips.appendChild(b); if(on) setTimeout(function(){ chips.scrollLeft = b.offsetLeft - chips.offsetLeft - 40; }, 0); });

      grid.textContent = ""; var h = el("div", "mc-h"), t = el("h2"); t.appendChild(el("span", null, MONTHS[CALV.m])); t.appendChild(document.createTextNode(" " + CALV.y)); t.setAttribute("aria-live", "polite"); h.appendChild(t);
      [["back", "Oldingi oy", -1], ["next", "Keyingi oy", 1]].forEach(function(x){ var b = el("button", "iconbtn"); b.type = "button"; b.setAttribute("aria-label", x[1]); b.appendChild(ic(x[0])); b.onclick = function(){ var d = new Date(CALV.y, CALV.m + x[2], 1); CALV.y = d.getFullYear(); CALV.m = d.getMonth(); CALV.day = ""; draw(); grid.querySelectorAll(".mc-h .iconbtn")[x[2] < 0 ? 0 : 1].focus(); }; h.appendChild(b); });
      grid.appendChild(h);
      var g = el("div", "mc-g"); WDAYS.forEach(function(w){ g.appendChild(el("span", "wd", w)); });
      var first = (new Date(CALV.y, CALV.m, 1).getDay() + 6) % 7, days = new Date(CALV.y, CALV.m + 1, 0).getDate(), dots = false; for(var i = 0; i < first; i++) g.appendChild(el("span"));
      function dayBtn(n){
        var d = new Date(CALV.y, CALV.m, n), k = dmy(d), ev = by[k] || [], me = ev.some(mine), b = el("button", "md" + (ev.length ? " ev" : "") + (me ? " me" : "") + (d.getTime() === TODAY.getTime() ? " today" : "") + (CALV.day === k ? " on" : ""), String(n)); if(me) dots = true;
        b.type = "button"; b.setAttribute("aria-label", T(n + "-kun: " + ev.length + " ta sana")); b.setAttribute("aria-pressed", CALV.day === k ? "true" : "false");
        b.onclick = function(){ CALV.day = CALV.day === k ? "" : k; i1.value = CALV.day ? k.split(".").reverse().join("-") : ""; draw(); grid.querySelectorAll(".md")[n - 1].focus({preventScroll:true}); }; g.appendChild(b);
      }
      for(var n = 1; n <= days; n++) dayBtn(n);
      grid.appendChild(g); if(dots) grid.appendChild(el("p", "mc-k", "Sizning sanalaringiz"));

      side.textContent = ""; var sh = el("div", "cl-h"); sh.appendChild(el("h2", null, CALV.day || "Muddatlar")); side.appendChild(sh);
      if(CALV.day){ var bk = el("button", "textbtn", "Butun oy"); bk.type = "button"; bk.onclick = function(){ CALV.day = ""; i1.value = ""; draw(); }; sh.appendChild(bk); }
      var L = CALV.day ? by[CALV.day] || [] : E.filter(function(x){ return x.d.getFullYear() === CALV.y && x.d.getMonth() === CALV.m; }), soon = L.filter(function(x){ return daysLeft(x.d) >= 0; }), past = L.filter(function(x){ return daysLeft(x.d) < 0; }), end = new Date(CALV.y, CALV.m + 1, 0),
        later = CALV.day ? [] : E.filter(function(x){ return daysLeft(x.d) >= 0 && x.d > end; }).slice(0, 5);
      if(!L.length) side.appendChild(el("p", "empty", CALV.day ? "Bu kunda muddat yo'q." : "Bu oyda muddat yo'q."));
      if(soon.length) side.appendChild(calList(soon, draw));
      if(later.length){ side.appendChild(el("h2", "mini-h", "Keyingi oylarda")); side.appendChild(calList(later, draw)); }
      if(past.length){ if(!CALV.day) side.appendChild(el("h2", "mini-h", "O'tgan sanalar")); side.appendChild(calList(past, draw)); }

      feed.textContent = ""; feed.appendChild(el("h2", null, "Telefoningizga eslatma")); var one = CM[CALV.c], M = E.filter(function(x){ return daysLeft(x.d) >= 0; });
      if(CALV.c === "me"){ feed.appendChild(el("p", "pc-n", "Saqlangan universitetlar va o'z sanalaringiz bitta faylda.")); if(M.length) feed.appendChild(btn("line", "cal", "Hammasini kalendarga qo'shish", null, function(){ icsDownload(M.map(calItem), "uniroad-muddatlar"); })); }
      else { feed.appendChild(el("p", "pc-n", "Muddatlarga bir marta obuna bo'ling: sanalar kalendaringizda o'zi yangilanadi.")); feed.appendChild(subLinks("cal/" + (one ? CALV.c : "muhim") + ".ics", one ? one.name : "Asosiy muddatlar")); }
      var al = el("a", "res-link"); al.href = "#bildirishnomalar"; al.appendChild(el("span", null, "Eslatmalar")); al.appendChild(ic("next")); feed.appendChild(al);
    }
    draw();
  }
  function calItem(x){ return {title:(x.own ? "" : str(x.tag) + ": ") + str(x.text).slice(0, 90), d:x.d, details:str(x.text) + " (" + x.date + ")"}; }
  /* put one date into the visitor's own calendar */
  function calDialog(x){
    var ev = calItem(x);
    openDlg("Kalendarga qo'shish", function(b){
      b.appendChild(el("p", "pc-n", ev.title));
      b.appendChild(optRow(ic("cal"), "Google Kalendar", "", false, function(){ closeDlg(); window.open(gcalUrl(ev), "_blank", "noopener"); }));
      b.appendChild(optRow(ic("cal"), "iPhone / Outlook", "Fayl (.ics) yuklanadi", false, function(){ closeDlg(); icsDownload([ev], "uniroad-muddat"); }));
    });
  }
  function dateTile(d){ var t = el("span", "d-date"); t.appendChild(el("b", null, String(d.getDate()))); t.appendChild(el("small", null, T(MONTHS[d.getMonth()]).replace(/^(Iyu.|.{3}).*/, "$1"))); return t; }
  function calList(L, redraw, flags){
    var ul = el("ol", "dues");
    L.forEach(function(x){
      var n = daysLeft(x.d), li = el("li", "due" + (n < 0 ? " past" : "")), t = el("div", "txt"), h = el("b"), act = el("span", "due-a"); li.appendChild(dateTile(x.d));
      if(x.c && (flags == null ? !CM[CALV.c] : flags)) h.appendChild(flag(x.c)); if(x.href){ var a = el("a", null, x.tag); a.href = x.href; h.appendChild(a); } else h.appendChild(el("span", null, x.tag)); t.appendChild(h); t.appendChild(el("small", null, x.text));
      if(!/^\d\d\.\d\d\.\d{4}( gacha)?$/.test(x.date)) t.appendChild(el("small", "full", x.date)); li.appendChild(t);
      li.appendChild(el("span", "left" + (n >= 0 && n <= 14 ? " soon" : ""), n < 0 ? "O'tdi" : leftLabel(n)));
      if(n >= 0){ var c = el("button", "iconbtn"); c.type = "button"; c.title = T("Kalendarga qo'shish"); c.setAttribute("aria-label", T("Kalendarga qo'shish") + ": " + x.tag + ", " + dmy(x.d)); c.appendChild(ic("calplus")); c.onclick = function(){ calDialog(x); }; act.appendChild(c); }
      if(x.own){ var b = el("button", "iconbtn"); b.type = "button"; b.title = T("O'chirish"); b.setAttribute("aria-label", T("O'chirish") + ": " + x.text); b.appendChild(ic("trash")); b.onclick = function(){ STATE.notes = arr(STATE.notes).filter(function(y){ return y.id !== x.own; }); stSave(); toast("Sana o'chirildi"); redraw(); }; act.appendChild(b); }
      li.appendChild(act); ul.appendChild(li); });
    return ul;
  }
  /* ================= ACCOUNT ================= */
  function loginView(main, r){
    if(A.user){ go("hisob"); return; }
    var up = r.mode === "up", card = el("section", "auth"); main.appendChild(card);
    card.appendChild(el("h1", null, up ? "Ro'yxatdan o'tish" : "Kirish"));
    card.appendChild(el("p", "intro", up ? "Hisob ochsangiz, profil va rejangiz telefoningizda ham, kompyuteringizda ham bir xil ochiladi. Bepul." : "Profil va rejangizni shu qurilmada ochish uchun kiring."));
    if(!LIVE){
      card.appendChild(el("p", "soon-note", "Hisob ochish tez orada ishga tushadi. Profilingizni hozir ham to'ldirishingiz mumkin: u shu qurilmada saqlanadi."));
      card.appendChild(btn("gold", "next", "Profilimni ochish", "#hisob")); footer(main); return;
    }
    needSb().catch(function(){}); /* starts loading while the visitor types */
    var seg = el("div", "seg"); [["kirish", "Kirish"], ["royxat", "Ro'yxatdan o'tish"]].forEach(function(x, i){ var b = el("button", !!i === up ? "on" : "", x[1]); b.type = "button"; b.setAttribute("aria-pressed", !!i === up ? "true" : "false"); b.onclick = function(){ go(x[0]); }; seg.appendChild(b); }); card.appendChild(seg);
    var f = el("form", "form"), msg = el("p", "formmsg"); f.noValidate = true; msg.setAttribute("role", "alert");
    function say(t, ok){ msg.className = "formmsg" + (ok ? " ok" : ""); msg.textContent = t || ""; }
    function field(label, type, name, auto){ var l = el("label", "fld"), i = el("input"); l.appendChild(el("span", null, label)); i.type = type; i.name = name; i.autocomplete = auto; i.maxLength = 100; l.appendChild(i); f.appendChild(l); return i; }
    var agree = null; if(up){ var al = el("label", "cs-ck"), at = el("span", null, "Yoshim 14 da yoki undan katta. Maxfiylik siyosatini o'qidim va profilim hisobimda saqlanishiga roziman."); agree = el("input"); agree.type = "checkbox"; agree.name = "agree"; al.appendChild(agree); al.appendChild(at); }
    function agreed(){ if(!up) return true; if(!agree.checked){ say("Davom etish uchun rozilik belgisini qo'ying."); agree.focus(); return false; } try{ sessionStorage.setItem("uniroad-agree", "1"); }catch(e){} return true; }
    var back = location.origin + location.pathname;
    if(CFG.googleLogin){
      var g = el("button", "gbtn"); g.type = "button"; g.appendChild(el("span", "g", "G")); g.appendChild(el("span", null, "Google orqali davom etish")); g.onclick = function(){ if(!agreed()) return; needSb().then(function(){ return A.sb.auth.signInWithOAuth({provider:"google", options:{redirectTo:back}}); }).then(function(x){ if(x && x.error) throw x.error; }).catch(function(e){ say(authError(e && e.message)); }); }; card.appendChild(g); card.appendChild(el("p", "or-line", "yoki email bilan"));
    }
    var em = field("Email", "email", "email", "email"), pw = field(up ? "Parol (kamida 8 belgi)" : "Parol", "password", "password", up ? "new-password" : "current-password");
    if(up){ f.appendChild(al); var pl = el("a", "res-link", null); pl.href = "#maxfiylik"; pl.appendChild(el("span", null, "Maxfiylik siyosati")); pl.appendChild(ic("next")); f.appendChild(pl); }
    var sub = el("button", "btn gold", up ? "Hisob ochish" : "Kirish"); sub.type = "submit"; f.appendChild(msg); f.appendChild(sub); card.appendChild(f);
    if(A.fail){ say(authError(A.fail)); A.fail = ""; }
    if(!up){
      if(CFG.mail){ var fg = el("button", "textbtn", "Parolni unutdingizmi?"); fg.type = "button"; fg.onclick = function(){ var v = str(em.value); if(!isMail(v)){ say("Avval email manzilingizni yozing."); em.focus(); return; } needSb().then(function(){ return A.sb.auth.resetPasswordForEmail(v, {redirectTo:back}); }).then(function(x){ if(x.error) throw x.error; say("Shu email bilan hisob bo'lsa, parolni yangilash havolasi yuborildi.", true); }).catch(function(e){ say(authError(e && e.message)); }); }; card.appendChild(fg); }
      else { var np = el("p", "note", "Parolni unutsangiz, Telegram orqali yozing: "); var nl = el("a", null, tgName()); nl.href = tgUrl(); nl.target = "_blank"; nl.rel = "noopener"; np.appendChild(nl); card.appendChild(np); }
    }
    f.onsubmit = function(e){
      e.preventDefault(); say(""); var email = str(em.value), pass = pw.value;
      if(!isMail(email)){ say("Email manzilini to'g'ri yozing."); em.focus(); return; }
      if(pass.length < (up ? 8 : 1)){ say(up ? "Parol kamida 8 belgidan iborat bo'lsin." : "Parolni yozing."); pw.focus(); return; }
      if(!agreed()) return; sub.disabled = true; sub.classList.add("busy");
      needSb().then(function(){ return up ? A.sb.auth.signUp({email:email, password:pass, options:{emailRedirectTo:back}}) : A.sb.auth.signInWithPassword({email:email, password:pass}); }).then(function(x){
        if(x.error) throw x.error; pw.value = "";
        if(up && !x.data.session){ sub.disabled = false; sub.classList.remove("busy"); say("Emailingizga tasdiqlash xati yubordik. Xatdagi havolani bosing, keyin shu yerdan kiring.", true); return; }
        A.user = x.data.user; return refreshAccess().then(syPull).then(afterLogin);
      }).catch(function(err){ sub.disabled = false; sub.classList.remove("busy"); say(authError(err && err.message)); });
    };
    footer(main);
  }
  function isMail(v){ return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v); }
  function authError(m){
    m = str(m).toLowerCase();
    if(m.indexOf("invalid login") >= 0) return "Email yoki parol noto'g'ri.";
    if(m.indexOf("already registered") >= 0) return "Bu email bilan hisob bor. Kirish bo'limidan kiring.";
    if(m.indexOf("not confirmed") >= 0) return "Avval emailingizdagi tasdiqlash havolasini bosing.";
    if(m.indexOf("rate limit") >= 0) return "Juda ko'p urinish. Bir necha daqiqadan keyin qayta urinib ko'ring.";
    if(m.indexOf("password") >= 0) return "Bu parol juda oddiy. Uzunroq va murakkabroq parol tanlang.";
    return "Kirib bo'lmadi. Internetni tekshirib, qayta urinib ko'ring.";
  }
  function afterLogin(){
    var next = ""; try{ next = sessionStorage.getItem("uniroad-after-login") || ""; sessionStorage.removeItem("uniroad-after-login"); }catch(e){}
    if(next === "pay" && !A.paid){ startPurchase(); return; }
    go(A.paid ? "kurs" : "hisob");
  }
  /* the profile page works for everybody: without an account the answers stay on this device, with one they follow the person */
  function accountView(main, r){
    var u = A.user, favs = FAV.map(uniById).filter(Boolean), grid = el("div", "set-grid me-grid"), GOAL = COPEN.map(function(c){ return [c, CM[c].name]; }), Y = TODAY.getFullYear();
    pageHead(main, "Shaxsiy profil", "Bir marta to'ldiring: testlar, hujjatlar ro'yxati va konsultatsiya anketasi shu javoblar bilan ochiladi.");
    function card(t, cls){ var c = el("section", "set-card" + (cls ? " " + cls : "")); if(t) c.appendChild(el("h2", null, t)); grid.appendChild(c); return c; }
    function act(c, icon, label, sub, fn, danger){ var b = el(typeof fn === "string" ? "a" : "button", "set-row" + (danger ? " danger" : "")); if(typeof fn === "string") b.href = fn; else { b.type = "button"; b.onclick = fn; } b.appendChild(ic(icon)); var t = el("span", "txt"); t.appendChild(el("b", null, label)); if(sub) t.appendChild(el("small", null, sub)); b.appendChild(t); b.appendChild(ic("next", "chev")); c.appendChild(b); return b; }
    /* who is signed in */
    var top = el("section", "me-top"), av = el("span", "me-av"), tt = el("div", "me-t"), nm0 = el("h2"); top.appendChild(av); top.appendChild(tt); tt.appendChild(nm0); main.appendChild(top);
    function face(){ var n = ME_P.name || (u && u.email) || ""; av.textContent = ""; if(n) av.appendChild(document.createTextNode(n.charAt(0).toUpperCase())); else av.appendChild(ic("user")); nm0.textContent = ME_P.name || "Mening profilim"; nm0.toggleAttribute("data-notr", !!ME_P.name); }
    face();
    if(u){ var em = el("p", null, u.email || ""); em.setAttribute("data-notr", ""); tt.appendChild(em); if(SY.on || SY.err){ var ss = el("p", "me-sync"); ss.setAttribute("role", "status"); syState(ss); tt.appendChild(ss); } }
    else tt.appendChild(el("p", null, "Ma'lumotlaringiz faqat shu qurilmada saqlanadi"));
    if(!u && LIVE){ var ax = el("div", "me-act"); ax.appendChild(btn("gold", null, "Hisob ochish", "#royxat")); ax.appendChild(btn("line", null, "Kirish", "#kirish")); top.appendChild(ax); }
    if(u && SY.need){
      var gate = el("section", "card me-gate"); gate.appendChild(el("h2", null, "Profilni hisobda saqlaymizmi?")); gate.appendChild(el("p", null, "Rozi bo'lsangiz, profil javoblari, saqlangan universitetlar, ariza holati, belgilangan hujjatlar va o'z sanalaringiz hisobingizda saqlanadi. Oila daromadi, kalkulyator raqamlari va xat qoralamasi yuborilmaydi."));
      var gl = el("a", "res-link"); gl.href = "#maxfiylik"; gl.appendChild(el("span", null, "Maxfiylik siyosati")); gl.appendChild(ic("next")); gate.appendChild(gl);
      var gb = el("div", "ic-btns"), yes = el("button", "btn gold", "Yoshim 14+, roziman"), no = el("button", "btn line", "Hozircha faqat shu qurilmada"); yes.type = no.type = "button"; gb.appendChild(yes); gb.appendChild(no); gate.appendChild(gb); main.appendChild(gate);
      yes.onclick = function(){ yes.disabled = true; syAgree().then(function(){ toast("Profilingiz hisobingizga saqlandi."); render(false); }).catch(function(){ yes.disabled = false; toast("Saqlanmadi. Internetni tekshirib, qayta urinib ko'ring."); }); }; no.onclick = function(){ gate.remove(); };
    }
    if(u && A.reset){ var rc = el("section", "card me-gate"); rc.appendChild(el("h2", null, "Yangi parol qo'ying")); rc.appendChild(passForm()); main.appendChild(rc); }
    main.appendChild(grid);
    /* answers */
    var c1 = card("Ma'lumotlarim", "me-form"), bar = el("p", "set-n"), pb = el("div", "cs-bar me-bar"), two = el("div", "set-two"), keys = ["name", "citizen", "diploma", "lvl", "field", "eng", "gr", "goal", "year", "pay", "grant"]; c1.appendChild(bar); c1.appendChild(pb); keys.forEach(function(){ pb.appendChild(el("i")); }); pb.setAttribute("aria-hidden", "true"); c1.appendChild(two);
    function meter(){ var n = keys.filter(function(k){ return k === "lvl" ? ME && ME.lvl : ME_P[k]; }).length; bar.textContent = n === keys.length ? "Profil to'liq to'ldirilgan" : n + "/" + keys.length + " ta javob to'ldirilgan"; Array.prototype.forEach.call(pb.children, function(x, i){ x.classList.toggle("on", i < n); }); }
    function put(k, v){ if(k === "lvl"){ ME = ME || {lvl:"", year:""}; ME.lvl = v; saveME(); syncPerson(); } else { ME_P[k] = v; savePerson(); if(k === "field") syncPerson(); } CSF = null; meter(); }
    function wrap(label, n){ var l = el("label", "set-f"); l.appendChild(el("span", null, label)); l.appendChild(n); two.appendChild(l); return n; }
    var nm = el("input"); nm.type = "text"; nm.name = "me-name"; nm.maxLength = 40; nm.autocomplete = "given-name"; nm.value = ME_P.name; nm.oninput = function(){ put("name", nm.value.trim()); face(); }; wrap("Ism", nm);
    function list(o){ return Object.keys(o).map(function(k){ return [k, o[k].t || o[k]]; }); }
    [["citizen", "Fuqarolik", list(ORIGINS)], ["diploma", "Attestat yoki diplom berilgan davlat", list(ORIGINS)], ["lvl", "Qaysi darajaga topshirasiz?", list(CLV)], ["field", "Yo'nalish", list(FIELDS)], ["eng", "Ingliz tili", list(CENG)], ["gr", "O'rtacha bahoingiz", list(CGR)], ["goal", "Qaysi davlatda o'qimoqchisiz?", GOAL], ["year", "Qaysi yilgi qabul?", [Y, Y + 1, Y + 2].map(function(y){ return [String(y), String(y)]; })], ["pay", "Kontraktga yillik byudjet", list(CPAY)], ["grant", "Stipendiya kerakmi?", list(CGNT)]].forEach(function(x){
      var sl = el("select", "cityselect"), v = x[0] === "lvl" ? (ME && ME.lvl) || "" : ME_P[x[0]]; sl.name = "me-" + x[0]; [["", "Tanlanmagan"]].concat(x[2]).forEach(function(o){ var op = el("option", null, o[1]); op.value = o[0]; op.selected = o[0] === v; sl.appendChild(op); }); sl.onchange = function(){ put(x[0], sl.value); }; wrap(x[1], sl);
    });
    meter();
    /* plan at a glance */
    var c2 = card("Rejam"), fd = favDeadlines()[0]; act(c2, "heart", favs.length ? favs.length + " ta universitet saqlangan" : "Hali universitet saqlanmagan", favs.length ? favs.slice(0, 3).map(uName).join(", ") : "Yoqqanini kartadagi «Saqlash» bilan belgilang", favs.length ? "#rejam" : "#qidiruv");
    if(fd) act(c2, "cal", uName(fd.u) + ": " + fd.x.date, leftLabel(daysLeft(fd.d)), "#kalendar");
    var dm = docsMeter(); if(dm.all) act(c2, "checklist", dm.done + "/" + dm.all + " ta hujjat tayyor", CM[planC()] ? CM[planC()].name : "", "#" + dm.href);
    act(c2, "star", "Menga mos universitet", "Bir necha savol", "#mos-universitet"); act(c2, "talk", "Konsultatsiyaga yozilish", "", "#konsultatsiya");
    if(!CFG.openAll && u) act(c2, A.paid ? "check" : "lock", A.paid ? "Kurs ochiq" : "Kurs hali ochilmagan", "", "#kurs");
    /* control over the data */
    var c3 = card(u ? "Hisob va xavfsizlik" : "Ma'lumotlarim nazorati");
    if(u){
      var isPw = arr(u.identities).some(function(x){ return x && x.provider === "email"; }) || !arr(u.identities).length;
      if(isPw){ var pr = act(c3, "lock", "Parolni almashtirish", "", function(){ var o = pr.nextSibling; if(o && o.classList && o.classList.contains("me-pass")) o.remove(); else pr.insertAdjacentElement("afterend", passForm()); }); }
      act(c3, "download", "Ma'lumotlarimni yuklab olish", "Hisobingizdagi hamma narsa bitta faylda", function(){ A.sb.from("user_data").select("data,consent_v,consent_at,updated_at").eq("id", u.id).maybeSingle().then(function(x){ if(x.error) throw x.error; var a = el("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify({email:u.email, created_at:u.created_at, saved:x.data}, null, 1)], {type:"application/json"})); a.download = "uniroad-hisobim.json"; document.body.appendChild(a); a.click(); setTimeout(function(){ a.remove(); }, 500); }).catch(function(){ toast("Yuklab bo'lmadi. Internetni tekshirib, qayta urinib ko'ring."); }); });
      act(c3, "out", "Chiqish", "Rejangiz shu qurilmada ham qoladi", function(){ out(false); }); act(c3, "out", "Chiqish va shu qurilmani tozalash", "Birovning yoki umumiy kompyuterda shuni tanlang", function(){ out(true); });
      var dl = act(c3, "trash", "Hisobni o'chirish", "Hisobingiz va undagi ma'lumotlar butunlay o'chiriladi", function(){ if(c3.querySelector(".me-del")) return; var w = el("div", "me-del"), yb = el("button", "btn gold", "Ha, butunlay o'chirilsin"), nb = el("button", "btn line", "Bekor qilish"); yb.type = nb.type = "button"; w.appendChild(el("p", null, "Buni qaytarib bo'lmaydi. Rejangiz shu qurilmada qoladi.")); w.appendChild(yb); w.appendChild(nb); dl.insertAdjacentElement("afterend", w); nb.onclick = function(){ w.remove(); }; yb.focus();
        yb.onclick = function(){ yb.disabled = true; clearTimeout(SY.t); A.sb.rpc("delete_my_account").then(function(x){ if(x.error) throw x.error; SY.on = false; sySet(null); return A.sb.auth.signOut({scope:"local"}); }).then(function(){ A.user = null; toast("Hisobingiz o'chirildi."); render(true); }).catch(function(){ yb.disabled = false; toast("O'chirilmadi. Internetni tekshirib, qayta urinib ko'ring."); }); }; }, true);
    }
    else if(!LIVE) c3.appendChild(el("p", "set-n", "Hisob ochib, profilni boshqa qurilmada ham ko'rish tez orada qo'shiladi."));
    act(c3, "gear", "Sozlamalar", "Til, matn o'lchami, eslatmalar, zaxira nusxa", "#sozlamalar"); act(c3, "shield", "Maxfiylik siyosati", "Nima saqlanadi va uni qanday o'chirasiz", "#maxfiylik");
    function out(wipe){ var go2 = function(){ clearTimeout(SY.t); SY.on = false; A.sb.auth.signOut({scope:"local"}).catch(function(){}).then(function(){ A.user = null; A.paid = false; if(wipe){ sySet(null); LS.keys().forEach(function(k){ LS.removeItem(k); }); try{ localStorage.removeItem(SKEY); localStorage.removeItem(AKEY); }catch(e){} location.hash = ""; location.reload(); return; } render(true); }); }; if(syMeta().dirty) syPush().then(function(){ if(wipe && syMeta().dirty && !confirm(T("Oxirgi o'zgarishlar hisobga saqlanmadi. Baribir tozalaymizmi?"))) return; go2(); }); else go2(); }
    function passForm(){ var f = el("form", "me-pass"), l = el("label", "set-f"), i = el("input"), b = el("button", "btn gold", "Saqlash"), ms = el("p", "formmsg"); l.appendChild(el("span", null, "Yangi parol (kamida 8 belgi)")); i.type = "password"; i.autocomplete = "new-password"; i.maxLength = 100; l.appendChild(i); b.type = "submit"; ms.setAttribute("role", "alert"); f.noValidate = true; f.appendChild(l); f.appendChild(b); f.appendChild(ms);
      f.onsubmit = function(e){ e.preventDefault(); if(i.value.length < 8){ ms.textContent = "Parol kamida 8 belgidan iborat bo'lsin."; i.focus(); return; } b.disabled = true; A.sb.auth.updateUser({password:i.value}).then(function(x){ if(x.error) throw x.error; A.reset = false; toast("Parol almashtirildi."); render(false); }).catch(function(x){ b.disabled = false; ms.textContent = authError(x && x.message); }); }; return f; }
    if(r.paidReturn && u && !A.paid) setTimeout(function(){ refreshAccess().then(function(){ if(route().view === "account") render(false); }); }, 4000);
    footer(main);
  }

  /* ================= BLOCKS ================= */
  function blockNode(s, b, bi, flat, firstAcc){
    var type = str(b && (b.type || b._block)), node = null;
    firstAcc = firstAcc || {v:true};
    if(type === "text") node = flat ? flatCard(b.title, textBody(b.body)) : accordion(s, bi, b.title || "Ma'lumot", "text", textBody(b.body), firstAcc.v);
    else if(type === "list") node = flat ? flatCard(b.title, listBody(s, b)) : accordion(s, bi, b.title || "Ro'yxat", b.style === "checklist" ? "checklist" : b.style === "steps" ? "steps" : "list", listBody(s, b), firstAcc.v || items(b).some(isMine), b.style === "checklist" ? checkMeter(s, b) : null);
    else if(type === "callout") node = callout(b);
    else if(type === "video") node = videoBlock(b);
    else if(type === "image") node = imageBlock(b);
    else if(type === "file") node = fileBlock(b);
    else if(type === "button") node = linkBlock(b);
    else if(type === "stats") node = statsBlock(b);
    else if(type === "cards") node = cardsBlock(b);
    if(node && node.classList && node.classList.contains("acc")) firstAcc.v = false;
    return node;
  }
  function flatCard(title, body){ var c = el("section", "card"); if(title) c.appendChild(el("h3", null, title)); c.appendChild(body); return c; }
  function accordion(s, bi, title, icon, body, defOpen, meter){
    var key = s.id + ":" + bi, isOpen = key in open ? open[key] : defOpen;
    var wrap = el("section", "acc");
    var btn = el("button", "acc-btn"); btn.type = "button"; btn.setAttribute("aria-expanded", isOpen ? "true" : "false");
    var i = el("span", "ic"); i.appendChild(ic(icon)); btn.appendChild(i);
    var t = el("span", "t"); t.appendChild(document.createTextNode(title)); if(meter) t.appendChild(meter); btn.appendChild(t);
    btn.appendChild(ic("down", "chev"));
    var bd = el("div", "acc-body"); bd.appendChild(body); bd.hidden = !isOpen;
    btn.onclick = function(){ var o = bd.hidden; bd.classList.add("anim"); bd.hidden = !o; btn.setAttribute("aria-expanded", o ? "true" : "false"); open[key] = o; saveOpen(); };
    wrap.appendChild(btn); wrap.appendChild(bd); return wrap;
  }
  function textBody(body){
    var f = el("div");
    str(body).split(/\n\s*\n/).forEach(function(p){ if(p.trim()) f.appendChild(el("p", "prose", p.trim())); });
    return f;
  }
  function items(b){ return arr(b.items).map(function(x){ return typeof x === "string" ? x : str(x && (x.text || x.value)); }).filter(Boolean); }
  function checkMeter(s, b){
    var list = docsAll(listDocs(s.id, b)), n = list.length - docsLeft(list).length;
    var f = document.createDocumentFragment(); f.appendChild(el("small", null, n + " / " + list.length + " tayyor"));
    var m = el("span", "meter"), i = el("i"); i.style.width = (list.length ? n / list.length * 100 : 0) + "%"; m.appendChild(i); f.appendChild(m);
    return f;
  }
  function listBody(s, b){
    var list = items(b), style = str(b.style) || "bullets";
    if(style === "steps"){ var ol = el("ol", "steps"); list.forEach(function(x){ ol.appendChild(el("li", null, x)); }); return ol; }
    if(style === "checklist"){
      var f = el("div");
      list.forEach(function(x){
        if(/^#/.test(x)){ f.appendChild(el("div", "grp", x.replace(/^#\s*/, ""))); return; }
        var key = tickKey(s.id, x), on = !!prog[key];
        var d = el("button", "doc" + (isMine(x) ? " mine" : "")); d.type = "button"; d.setAttribute("aria-pressed", on ? "true" : "false");
        var bx = el("span", "box"); bx.appendChild(ic("check")); d.appendChild(bx); d.appendChild(el("span", "lbl", x));
        d.onclick = function(){ if(prog[key]) delete prog[key]; else prog[key] = true; saveProg(); render(false); };
        f.appendChild(d);
      });
      return f;
    }
    var ul = el("ul", "bullets"); list.forEach(function(x){ ul.appendChild(el("li", isMine(x) ? "mine" : null, x)); }); return ul;
  }
  function callout(b){
    var st = ["tip","warn","info"].indexOf(str(b.style)) >= 0 ? str(b.style) : "info";
    var c = el("div", "callout " + st); c.appendChild(ic(st === "tip" ? "bulb" : st === "warn" ? "stop" : "info"));
    var sp = el("span"); if(st === "tip") sp.appendChild(el("b", null, "Uniroad maslahati: ")); if(st === "warn") sp.appendChild(el("b", null, "Diqqat: ")); sp.appendChild(document.createTextNode(str(b.text))); c.appendChild(sp);
    if(b.link && safeUrl(b.link.url)){ var l = el("a", "slink", b.link.label); l.href = safeUrl(b.link.url); l.target = "_blank"; l.rel = "noopener"; sp.appendChild(document.createTextNode(" ")); sp.appendChild(l); }
    return c;
  }
  function videoBlock(b){
    var url = safeUrl(b.url), file = safeUrl(b.file), emb = url ? videoEmbed(url) : "";
    if(!url && !file) return null;
    var fig = el("figure", "media");
    if(b.title) fig.appendChild(el("div", "ttl", b.title));
    var fr = el("div", "frame");
    if(emb){
      /* privacy: YouTube/Vimeo load only after the visitor presses play (no third-party request before consent) */
      var pl = el("button", "vid-gate"); pl.type = "button"; pl.appendChild(ic("play"));
      var gt = el("span"); gt.appendChild(el("b", null, "Videoni ko'rish")); gt.appendChild(el("small", null, "Bosganingizda video " + host(emb) + " saytidan yuklanadi va u sizning IP manzilingizni ko'radi.")); pl.appendChild(gt);
      pl.onclick = function(){ var f = el("iframe"); f.src = emb + (emb.indexOf("?") < 0 ? "?" : "&") + "autoplay=1"; f.title = str(b.title) || "Video"; f.allow = "accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen"; f.allowFullscreen = true; fr.textContent = ""; fr.appendChild(f); };
      fr.appendChild(pl); fig.appendChild(fr);
    }
    else if(file || isVideoFile(url)){ var v = el("video"); v.controls = true; v.preload = "metadata"; v.playsInline = true; v.src = file || url; fr.appendChild(v); fig.appendChild(fr); }
    else return linkBlock({url:url, label:str(b.title) || "Videoni ochish", note:b.caption});
    if(b.caption) fig.appendChild(el("figcaption", null, b.caption));
    return fig;
  }
  function imageBlock(b){
    var src = safeUrl(b.image); if(!src) return null;
    var fig = el("figure", "media");
    var im = el("img"); im.src = src; im.alt = str(b.caption); im.loading = "lazy"; fig.appendChild(im);
    if(b.caption) fig.appendChild(el("figcaption", null, b.caption));
    return fig;
  }
  function fileBlock(b){
    var u = safeUrl(b.file); if(!u) return null;
    var a = el("a", "row"); a.href = u; a.target = "_blank"; a.rel = "noopener"; if(!/^https:/i.test(u)) a.setAttribute("download", "");
    var i = el("span", "ic g"); i.appendChild(ic("file")); a.appendChild(i);
    var t = el("span", "txt"); t.appendChild(el("b", null, str(b.label) || fileName(u))); t.appendChild(el("small", null, str(b.note) || "Yuklab olish")); a.appendChild(t);
    a.appendChild(ic("next", "chev")); return a;
  }
  function linkBlock(b){
    var u = safeUrl(b.url); if(!u) return null;
    var a = el("a", "linkbtn"); a.href = u; if(u.charAt(0) !== "#"){ a.target = "_blank"; a.rel = "noopener"; }
    var t = el("span", "txt"); t.appendChild(el("b", null, str(b.label) || "Ochish")); if(b.note) t.appendChild(el("small", null, b.note)); a.appendChild(t);
    a.appendChild(ic(u.charAt(0) === "#" ? "next" : "link")); return a;
  }
  function statsBlock(b){
    var g = el("div", "stats");
    arr(b.items).forEach(function(x){ if(!x) return; var d = el("div", "stat"); d.appendChild(el("b", null, x.big)); if(x.small) d.appendChild(el("small", null, x.small)); g.appendChild(d); });
    return g.children.length ? g : null;
  }
  function cardsBlock(b){
    var g = el("div", "cards");
    arr(b.items).forEach(function(x){ if(!x) return; var d = el("div", "ccard"); d.appendChild(el("b", null, x.title)); if(x.text) d.appendChild(el("p", null, x.text)); g.appendChild(d); });
    return g.children.length ? g : null;
  }
})();
