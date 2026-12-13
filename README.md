# Kitob — Shaxsiy kutubxona

turath.io uslubidagi, lekin **o'z kitoblaringizni** joylab borish uchun mo'ljallangan PWA (Progressive Web App) ilova. Barcha ma'lumotlar faqat sizning brauzeringizda (IndexedDB) saqlanadi — hech qanday server kerak emas.

## Imkoniyatlar

- **Kutubxona katalogi** — turkumlar (Qur'on va tafsir, Hadis, Aqida, Fiqh, Raqaiq, Sira va tarix, Til va adabiyot, Umumiy) bo'yicha joylash
- **Kitob qo'shish** — nomi, muallifi, yili, tavsifi, muqova rasmi va PDF/EPUB fayli bilan
- **Ichida o'qish** — yuklangan PDF fayllarni ilova ichida ochib o'qish
- **O'qish holati** — o'qilmagan / o'qilayotgan / o'qilgan, joriy sahifa va o'qish foizi
- **Sahifa belgisi** — sevimli kitoblarni alohida belgilash
- **Izlash va filtrlash** — nomi, muallifi yoki tavsifi bo'yicha; turkum, holat va tartiblash filtrlari
- **Statistika** — kitoblar, mualliflar, turkumlar va o'qilganlar soni
- **Zaxira (eksport/import)** — kitoblar ro'yxatini JSON faylga saqlash va tiklash
- **PWA** — telefon ekraniga o'rnatish va internet bo'lmasa ham ishlash
- **Tungi rejim** — tizim mavzusiga moslashadi, qo'lda ham almashtiriladi
- **Arabcha matn** — arab yozuvli nom va tavsiflar uchun RTL ko'rinish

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
```

## Ma'lumotlar xavfsizligi

Kitoblar, fayllar va sozlamalar faqat qurilmaning brauzer xotirasida saqlanadi. Brauzer ma'lumotlarini tozalash ilova ma'lumotlarini o'chiradi — shuning uchun muntazam ravishda **Zaxirraga saqlash** funksiyasidan foydalaning.
