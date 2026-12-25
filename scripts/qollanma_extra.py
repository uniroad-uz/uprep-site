"""What only the printed country guides use. The visa, permit and work part comes from content/viza.json."""

COST = {
    "italiya": [
        ('Apostil va tarjima', 'Hujjat soniga qarab'),
        ('CIMEA', "300 € (ba'zan 150 €), tezkor xizmat +100 €"),
        ('Viza', "58 USD (Toshkent), 50 € va VFS haqi (Qozog'iston)"),
        ("Viza uchun ko'rsatiladigan pul", 'yiliga {{viza}}: sarflanmaydi, hisobda turadi'),
        ('Permesso', '116,46 € (1 yillik)'),
        ('Davlat tibbiyoti (SSN)', 'yiliga {{ssn}}'),
        ('Kontrakt', "oila daromadiga qarab; stipendiya olsangiz, ko'pincha 0"),
    ],
    "germaniya": [
        ('uni-assist', '75 €, har keyingi tanlov 30 €'),
        ('Notarial tarjima', 'Hujjat soniga qarab'),
        ('Bloklangan hisob', "11 904 €: o'zingizga oyma-oy qaytadi; ochish haqi provayderga qarab"),
        ('Viza', '75 € va markaz xizmati (Toshkentda 31 €)'),
        ('Kontrakt', "ko'p davlat universitetida 0 €; Baden-Vyurtembergda semestriga 1 500 €, Bavariyada universitetga qarab"),
        ("Semestr to'lovi", 'odatda 100–450 €'),
        ("Davlat sug'urtasi", 'oyiga taxminan 141–149 €'),
        ('Yashash ruxsatnomasi', 'shaharga qarab, Myunxenda 100 €'),
    ],
    "vengriya": [
        ('Stipendium Hungaricum arizasi', 'bepul'),
        ("Tarjima va tibbiy ma'lumotnoma", 'Hujjat soniga qarab'),
        ('Viza', "stipendiya bilan bepul, o'z hisobidan 110 €"),
        ('VFS xizmat haqi', "Qozog'istonda 40 €; Toshkentdagi summa topilmadi"),
        ('Uzaytirish', '23 000–26 000 Ft'),
        ('Kontrakt', 'stipendiya bilan 0; aks holda yiliga taxminan 2 200 € dan, tibbiyot eng qimmati'),
    ],
    "buyuk-britaniya": [
        ('UCAS', '£34.50'),
        ('IELTS va hujjat tarjimasi', "Markaz narxi bo'yicha"),
        ('Kontrakt', 'bakalavr yiliga £16 500 dan, yetakchi universitetlarda taxminan £24 600 dan; magistratura ayrim universitetda £14 535 dan'),
        ('Depozit', "ko'pincha £1 000–£4 500, kontraktdan chegiriladi"),
        ('Sil testi', "95 USD (O'zbekiston), 125 USD (Qozog'iston)"),
        ('Student visa', '£558'),
        ("Tibbiy yig'im", 'yiliga £776, viza muddatining hammasi uchun birdan'),
        ('Hisobda turadigan pul', "kontrakt qoldig'i va £10 827 yoki £14 130"),
    ],
    "turkiya": [
        ('TR-YÖS', '1 650 TL (2026/2)'),
        ('Universitet arizasi', 'bepuldan 3 000 TL gacha, Boğaziçi 103 $'),
        ('Viza', "194 $ (Toshkent e'loni, sug'urtasiz)"),
        ('Yashash ruxsati kartasi', '964 TL (2026)'),
        ("Davlat sug'urtasi (GSS)", 'oyiga taxminan 1 321 TL (2026)'),
        ('Kontrakt', 'bakalavr yiliga taxminan 560 € dan; magistratura ayrim universitetlarda 435 € dan'),
        ('Yashash', 'Anqarada yotoqxonada oyiga 12 000–18 000 TL'),
    ],
}
FILES = {"italiya": "1-Italiya", "germaniya": "2-Germaniya", "vengriya": "3-Vengriya", "buyuk-britaniya": "4-Buyuk-Britaniya", "turkiya": "5-Turkiya"}
