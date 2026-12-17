# Kitob — Ochiq kutubxona

turath.io uslubidagi **ochiq kitob kutubxonasi** — egaligi ma'qul ko'rgan kitoblarni jamlaydigan ommaviy katalog PWA (Progressive Web App) ilovasi. Mehmonlar kitoblarni ko'rib chiqadi, izlaydi va o'qiydi; katalogga kitob qo'shish huquqi faqat egasida (admin). Shaxsiy qaydlar (sevimlilar, o'qish holati, sahifa belgisi) faqat har bir foydalanuvchining brauzerida (IndexedDB) saqlanadi — hech qanday server kerak emas.

## Imkoniyatlar

- **Bosh sahifa = Kutubxona** — `#/` va `#/library` bir xil sahifa: raqamlangan turkum kartochkalari, ichki turkum chiplari va statistika satri
- **Tablar** — Барчаси · Сараланганлар · Муаллифлар · Туркумлар
- **Zich ro'yxat va kartochkalar** — ro'yxat ko'rinishi standart; grid/list tugmasi bilan almashinadi; har bir qatorda nomi, muallifi, hajmi (MB), formati (PDF/EPUB) va oflayn belgisi
- **Filtrlar** — turkum, muallif va o'qish holati bo'yicha; saralash (yangi / nomi / muallif)
- **40 ta fan turkumi** — turath.io taksonomiyasi: Aqida, Tafsir, Hadis ilmlari, Fiqh (Hanafiy, Molikiy, Shofeiy, Hanbaliy), Sira, Tarix, Til (lug'atlar, nahv-sarf), Adabiyot, Balog'at, Tibbiyot va boshqalar
- **Kitob qo'shish (admin)** — nomi, muallifi, yili, nashriyoti, muhaqqiqi, manbalari, tavsifi, muqova rasmi, PDF/EPUB fayli yoki fayl havolasi (URL)
- **Ichida o'qish** — yuklangan PDF fayllarni ilova ichida ochish; «Diqqat rejimi» (focus-mode), shrift sozlamalari, sahifa belgisi
- **Avtomatik nashr (admin)** — admin formadan kitob qo'shganda fayl `files/` papkasiga va yozuv `data/books.json` katalogiga GitHub API orqali o'zi yoziladi: kitob darhol barcha foydalanuvchilarga ko'rinadi va egasi o'chirmaguncha doim turadi. Buning uchun Sozlamalarda bir marta GitHub token kiritiladi (fine-grained PAT, `abuyahyo/kitob` uchun Contents: Read and write); token faqat admin qurilmasining brauzerida saqlanadi. Ishlatilmasa, kitob faqat shu qurilmada qoladi
- **Matn rejimi (PDF / DOCX)** — kitob nomini bosganda PDF dan matn qatlami yoki DOCX matni to'g'ridan-to'g'ri o'qiladi; skanerlangan sahifalar avtomatik OCR qilinadi (Tesseract.js, yozuvga qarab o'zbek lotin/kirill yoki arab), sahifa belgisi saqlanadi
- **Izlash** — tezkor qidiruv palitrasi (Ctrl+K), to'liq qidiruv sahifasi; nomi, muallifi yoki tavsifi bo'yicha; qidiruv tarixi
- **Mualliflar** — barcha mualliflar kitoblar soni bo'yicha, har bir muallifning alohida sahifasi
- **Zaxira (import)** — shaxsiy bazani JSON nusxadan tiklash (admin)
- **Mobil uchun moslashgan** — yig'iladigan yon menyu, pastki navigatsiya, «Ilovani o'rnatish» banneri (Android/iOS ko'rsatmasi bilan)
- **PWA** — telefon ekraniga o'rnatish; yuklangan fayllar internet bo'lmasa ham o'qiladi
- **3 xil mavzu** — yorug' / sepia / tungi, qo'lda almashtiriladi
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
css/styles.css      — uslublar (yorug'/sepia/tungi rejim)
js/app.js           — barcha mantiq: IndexedDB, router, UI
icons/              — SVG va PNG ikonkalar
data/books.json     — ommaviy katalog (nashr etilgan kitoblar ro'yxati)
files/              — nashr etilgan kitob fayllari (PDF/EPUB)
```

## Ommaviy katalog (data/books.json)

Saytdagi katalog repozitoriydagi `data/books.json` faylidan keladi. Katalog `app: 'kitob-catalog'` formatida bo'lib, har bir kitobda `pid` (o'zgarmas identifikator), `title`, `author`, `categoryId`, `fileUrl`, `fileSize`, `pages`, `textQuality` (`verified` — tahqiqlangan / `ocr`) va boshqa maydonlar bo'ladi. Katalogni tahrirlash tartibi:

1. **PDF faylni repozitoriyga joylang** — `files/` papkasiga (masalan, `files/sahih-buxoriy.pdf`)
2. **`data/books.json` ga kitob yozuvini qo'shing** — mavjud yozuvlardan birini nusxa olib, `pid` ni yangilang (masalan, `bukhari-1`)
3. **Repoga push qiling** — GitHub Pages yangilangach, saytga kirganda ilova katalogni yuklab, kitoblarni mahalliy bazaga sinxronlaydi

Matn rejimi kitobning o'z PDF faylidan ishlaydi: ichida matn qatlami bo'lsa u o'qiladi, bo'lmasa sahifa rasmdan OCR qilinadi. Yozuv (lotin/kirill/arab) birinchi sahifalardan avtomatik aniqlanadi va unga qarab matn yo'nalishi (LTR/RTL), shrift va OCR tili tanlanadi. Qo'shimcha sozlama shart emas.

Sinxronlash qoidalari:

- Kitoblar `pid` orqali juftlashtiriladi — mehmonlarning sevimlilar, o'qish holati va sahifa qaydlari saqlanib qoladi
- Katalogdan olib tashlangan kitoblar (faqat katalogdan kelganlari) avtomatik yo'qoladi
- Foydalanuvchining qurilmaga yuklab olingan fayllari va muqova rasmlari sinxronlash paytida yo'qotilmaydi
- Katalogdagi `fileUrl` orqali ko'rsatilgan PDF'lar internet orqali ochiladi; qurilmaga yuklab olingan (IndexedDB dagi) fayllar oflayn o'qiladi

Hozirda katalogda ilovani sinab ko'rish uchun bitta **namuna kitob** (`files/namuna-kitob.pdf`) turadi — uni `data/books.json` ro'yxatidan olib tashlash orqali katalogdan yo'q qilish mumkin.

> Eslatma: `app: 'kitob'` formatidagi shaxsiy zaxira JSON nusxasi katalog sifatida ishlatilmaydi. Katalog faqat `data/books.json` ni qo'lda tahrirlash orqali yangilanadi.

## Admin rejimi (kitob yuklash huquqi)

Katalogga kitob qo'shish, tahrirlash, o'chirish va import faqat **admin** uchun ochiq. Mehmonlar saytdan faqat o'qish, qidirish va shaxsiy sevimlilar/holatlar bilan foydalanadi.

- **Kirish**: Sozlamalar → «Бошқарув» → «Админ сифатида кириш»
- **Parol**: faqat egasiga ma'lum; repo'da saqlanmaydi
- **Chiqish**: Sozlamalar → «Админ режимидан чиқиш»

Parolni o'zgartirish:

1. Yangi parolning SHA-256 hashini hisoblang:
   ```bash
   node -e "console.log(require('crypto').createHash('sha256').update('YANGI-PAROL').digest('hex'))"
   ```
2. `js/app.js` boshidagi `ADMIN_HASH` konstantasini yangi hash bilan almashtiring va repoga push qiling.

Eslatma: bu klient tomonidagi cheklov — uni texnik foydalanuvchi chetlab o'tishi mumkin. Katalogga haqiqiy yozish huquqi baribir GitHub repozitoriyasiga yozish huquqidan (`write access`) keladi, u faqat egada bo'ladi.

## Ma'lumotlar xavfsizligi

Kitoblar, fayllar va sozlamalar faqat qurilmaning brauzer xotirasida saqlanadi. Brauzer ma'lumotlarini tozalash ilova ma'lumotlarini o'chiradi — shuning uchun muntazam ravishda **Zaxiraga saqlash** funksiyasidan foydalaning.


## ⚠️ Хавфсизлик бўйича муҳим огоҳлантиришлар

- **GitHub токени:** шахсий GitHub токенини браузерда сақлаш хавфсиз эмас — минимал рухсатлар (Fine-grained token) билан ишлатинг ва умумий қурилмаларда сақламанг.
- **`ADMIN_HASH`:** клиент томонидаги `ADMIN_HASH` ҳақиқий сервер авторизацияси эмас.
- **Чекловлар:** DOCX, PDF ва OCR имкониятлари файл ҳажми ҳамда сифатга боғлиқ; GitHub API'да rate limit ва файл ҳажми чекловлари мавжуд.
