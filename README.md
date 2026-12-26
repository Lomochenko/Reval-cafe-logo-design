# کافه روال — ارائه هویت بصری و طراحی لوگو

ارائه تعاملی و سازمانی (فارسی / راست‌به‌چپ با فونت وزیرمتن) برای معرفی برند **کافه روال (Reval Cafe)**، نشان رسمی نهایی (بانوی جوان با روسری و لبخند ملایم)، سیستم رنگی قرمز گیلاسی (**#6B0F1A**) و ماکاپ‌های واقعی سردر، شیشه، پیشبند، ساک پارچه‌ای و یونیفرم.

## ویژگی‌های کلیدی

- **معرفی جامع برند و فلسفه طراحی**: روایت کامل از شخصیت کافه روال، ساختار نشان تجاری و دلایل انتخاب تصویرسازی رترو در کنار تایپوگرافی قدرتمند `RE VAL`.
- **نشان رسمی نهایی با لبخند طبیعی و آرام**: حفظ استایل خاص شخصیت منتخب با لبخندی طبیعی و ریلکس، همراه با امکان مقایسه با نسخه اولیه و تغییر پس‌زمینه.
- **سیستم رنگی قرمز گیلاسی (`#6B0F1A`)**: معرفی پالت اصلی و رنگ‌های مکمل همراه با قابلیت کپی سریع کدهای رنگی و امکان مقایسه با رنگ مرجع تیره (`#470206`).
- **تنوع اجرا روی چهار پس‌زمینه**: نمایش خودکار و دقیق نشان نهایی روی قرمز گیلاسی، کاغذ استخوانی، زغالی اسپرسو و آلبالویی مرجع.
- **ماکاپ‌های واقع‌گرایانه با بزرگ‌نمایی**: تابلو نما و سردر، استیکر شیشه وینیل، لیوان بیرون‌بر و اسلیو، پیشبندهای باریستا، ساک پارچه‌ای و تیشرت یونیفرم تیم.
- **ناوبری صفحه‌کلید و نمای کلی (Grid Overview)**: ۱۰ اسلاید استاندارد با جهت راست‌به‌چپ (`RTL`)، کلید `G` برای مرور سریع، لینک مستقیم به هر اسلاید (`#slide-3`) و حالت تمام‌صفحه.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Project Structure

- `src/data/brand.ts` — Palette tokens, logo metadata, mockup catalog, comparison attributes, and slide registry.
- `src/components/MaskedLogo.tsx` — Client-side luminance-to-alpha masking component preserving exact attached artwork across light and dark backgrounds.
- `src/components/TopBar.tsx` — Three-zone editorial navigation header.
- `src/components/BottomRail.tsx` — Progress track, slide controls, and share link copy action.
- `src/components/OverviewGrid.tsx` — 10-slide gallery grid for instant navigation.
- `src/components/LightboxModal.tsx` — Fullscreen mockup inspection modal.
- `src/components/slides/` — Modular components for each of the 10 widescreen corporate presentation slides.
- `public/assets/aistudio/` — Original attached Reval Cafe logo PNG assets.
- `src/assets/images/` — Photorealistic cafe signage, window decal, apron, tote bag, and uniform mockups.
