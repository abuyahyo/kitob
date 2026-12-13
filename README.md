# Kitob — Shaxsiy kutubxona

turath.io uslubidagi, lekin **o'z kitoblaringizni** joylab borish uchun mo'ljallangan PWA (Progressive Web App) ilova. Barcha ma'lumotlar faqat sizning brauzeringizda (IndexedDB) saqlanadi — hech qanday server kerak emas.

## Imkoniyatlar

- **Kutubxona katalogi** — turath.io uslubida: kalligrafik hero panel, raqamlangan turkumlar fehmristi, so'nggi qo'shilganlar ro'yxati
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
```

## Ma'lumotlar xavfsizligi

Kitoblar, fayllar va sozlamalar faqat qurilmaning brauzer xotirasida saqlanadi. Brauzer ma'lumotlarini tozalash ilova ma'lumotlarini o'chiradi — shuning uchun muntazam ravishda **Zaxirraga saqlash** funksiyasidan foydalaning.
