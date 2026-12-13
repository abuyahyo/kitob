# Kitob — Ochiq kutubxona

turath.io uslubidagi **ochiq kitob kutubxonasi** — egaligi ma'qul ko'rgan kitoblarni jamlaydigan ommaviy katalog PWA (Progressive Web App) ilovasi. Mehmonlar kitoblarni ko'rib chiqadi, izlaydi va o'qiydi; egaligi esa yangi kitoblarni qo'shib boradi. Shaxsiy qaydlar faqat har bir foydalanuvchining brauzerida (IndexedDB) saqlanadi — hech qanday server kerak emas.

## Imkoniyatlar

- **Kutubxona sahifasi (#/library)** — turath.io uslubidagi chipli tablar: Барчаси · Сараланганлар · Ўқилаётганлар · Офлайн · Муаллифлар · Туркумлар
- **Kutubxona katalogi** — kalligrafik hero panel, raqamlangan turkumlar fehmristi, so'nggi qo'shilganlar ro'yxati
- **Fayl hajmi va oflayn belgisi** — ro'yxatda har bir kitobning hajmi (MB) va qurilmaga yuklanganlar «офлайн» chipi bilan
- **Turkumlar va subturkumlar** — Qur'on va tafsir, Hadis, Aqida, Fiqh (Hanafiy, Shofeiy, Hanbaliy, Molikiy) va boshqalar; o'zingiz ham qo'shishingiz mumkin
- **Kitob qo'shish** — nomi, muallifi, yili, nashriyoti, muhaqqiqi, manbalari, tavsifi, muqova rasmi va PDF/EPUB fayli bilan (kitob pasporti)
- **Ichida o'qish** — yuklangan PDF fayllarni ilova ichida ochib o'qish; «Diqqat rejimi» butun ekranni kitobga beradi
- **O'qish holati va tarixi** — o'qilmagan / o'qilayotgan / o'qilgan, joriy sahifa, o'qish foizi, «So'nggi o'qilganlar»
- **Mualliflar bo'limi** — barcha mualliflar kitoblar soni bo'yicha, har bir muallifning alohida sahifasi
- **Sahifa belgisi** — sevimli kitoblarni alohida belgilash
- **Izlash** — tezkor qidiruv palitrasi (Ctrl+K), ovozli qidiruv (🎤), to'liq qidiruv sahifasi; nomi, muallifi yoki tavsifi bo'yicha
- **Statistika** — kitoblar, mualliflar, turkumlar va o'qilganlar soni
- **Zaxira (eksport/import)** — kitoblar ro'yxatini JSON faylga saqlash va tiklash
- **Mobil uchun moslashgan** — yig'iladigan yon menyu, «Ilovani o'rnatish» banneri (Android/iOS ko'rsatmasi bilan)
- **PWA** — telefon ekraniga o'rnatish va internet bo'lmasa ham to'liq ishlash (PDF'lar ham offline)
- **Tungi rejim** — tizim mavzusiga moslashadi, qo'lda ham almashtiriladi
- **Arabcha matn** — Amiri va Noto Naskh Arabic shriftlarida, arab yozuvli nom va tavsiflar uchun RTL ko'rinish

## Ishga tushirish

Statik fayllar — hech qanday build kerak emas:

```bash
npx serve .
```

yoki Python bilan:

```bash
python3 -m http.server 8080
```

So'ng brauzerda `http://localhost:8080` ni oching.

> Service Worker tufayli ilova HTTPS yoki localhost orqali xizmat qilishi kerak.

## GitHub Pages orqali joylash

1. Repo sozlamalarida **Settings → Pages** bo'limiga o'ting
2. Source sifatida `main` branch va `/ (root)` papkasini tanlang
3. Bir necha daqiqadan so'ng `https://<foydalanuvchi>.github.io/kitob/` manzilida ishlaydi

## Loyiha tuzilishi

```
index.html          — asosiy sahifa
manifest.webmanifest — PWA manifesti
sw.js               — Service Worker (offline kesh)
css/styles.css      — uslublar (yorug'/tungi rejim)
js/app.js           — barcha mantiq: IndexedDB, router, UI
icons/              — SVG ikonkalar
data/books.json     — ommaviy katalog (nashr etilgan kitoblar ro'yxati)
files/              — nashr etilgan kitob fayllari (PDF/EPUB)
```

## Catalogni nashr etish (ommaviy katalog)

Saytdagi katalog repozitoriydagi `data/books.json` faylidan keladi. Kitob qo'shish va nashr etish tartibi:

1. **PDF fayllarni repozitoriyga joylang** — `files/` papkasiga (masalan, `files/sahih-buxoriy.pdf`)
2. **Ilovada kitob qo'shing** — «Fayl havolasi (URL)» maydoniga fayl manzilini yozing: `files/sahih-buxoriy.pdf` yoki tashqi `https://…` havola
3. **Katalog eksportini oling** — Sozlamalar → «Catalogni nashr etish» → tugma bosilganda `books.json` yuklab olinadi
4. **Repoga joylang** — yuklab olingan faylni `data/books.json` o'rniga qo'ying va repoga push qiling

Hozirda katalogda ilovani sinab ko‘rish uchun bitta **namuna kitob** (`files/namuna-kitob.pdf`) turadi — uni `data/books.json` ro‘yxatidan olib tashlash orqali katalogdan yo‘q qilish mumkin.

Saytga kirganda ilova `data/books.json` ni yuklab, kitoblarni mahalliy bazaga sinxronlaydi (`pid` orqali); mehmonlarning sevimlilar, o'qish holati va sahifa qaydlari saqlanib qoladi. Katalogdan olib tashlangan kitoblar avtomatik yo'qoladi.

Shaxsiy fayllar (muqova rasmlari, yuklab olingan PDF'lar) faqat brauzerda qoladi va katalogga kirmaydi — katalogda faqat havolalar saqlanadi.

## Admin rejimi (kitob yuklash huquqi)

Ochiq katalogga kitob qo'shish, tahrirlash, o'chirish, import/eksport va nashr etish faqat **admin** uchun ochiq. Mehmonlar saytdan faqat o'qish, qidirish va shaxsiy sevimlilar/holatlar bilan foydalanadi.

- **Kirish**: Sozlamalar → «Бошқарув» → «Админ сифатида кириш» (yoki «+ Китоб» tugmasi)
- **Parol**: faqat egasiga ma'lum; repo'da saqlanmaydi
- **Chiqish**: Sozlamalar → «Админ режимидан чиқиш»

Parolni o'zgartirish:

1. Yangi parolning SHA-256 hashini hisoblang:
   ```bash
   node -e "require('crypto').subtle.digest('SHA-256', Buffer.from('YANGI-PAROL')).then(b => console.log(Buffer.from(b).toString('hex')))"
   ```
   (Node 20+ da `crypto.subtle` global mavjud; eskicha: `node -e "console.log(require('crypto').createHash('sha256').update('YANGI-PAROL').digest('hex'))"`)
2. `js/app.js` boshidagi `ADMIN_HASH` konstantasini yangi hash bilan almashtiring va repoga push qiling.

Eslatma: bu klient tomonidagi cheklov — uni texnik foydalanuvchi chetlab o'tishi mumkin. Katalogga haqiqiy yozish huquqi baribir GitHub repozitoriyasiga yozish huquqidan (`write access`) keladi, u faqat egada bo'ladi.

## Ma'lumotlar xavfsizligi

Kitoblar, fayllar va sozlamalar faqat qurilmaning brauzer xotirasida saqlanadi. Brauzer ma'lumotlarini tozalash ilova ma'lumotlarini o'chiradi — shuning uchun muntazam ravishda **Zaxiraga saqlash** funksiyasidan foydalaning.
