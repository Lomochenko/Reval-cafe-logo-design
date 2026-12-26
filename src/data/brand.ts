export interface ColorToken {
  id: string;
  name: string;
  role: string;
  hex: string;
  rgb: string;
  contrastLabel: string;
  textColor: string;
  note: string;
}

export interface BrandLogoInfo {
  title: string;
  subtitle: string;
  src: string;
  previousSrc: string;
  tagline: string;
  description: string;
  traits: string[];
  bestFor: string[];
  visualFocus: string;
}

export interface SurfacePreset {
  id: 'cherry' | 'paper' | 'charcoal' | 'original';
  label: string;
  subtitle: string;
  bgHex: string;
  logoHex: string;
  textHex: string;
  mutedHex: string;
  borderHex: string;
  usageNote: string;
}

export interface MockupAsset {
  id: string;
  category: 'storefront' | 'apparel';
  title: string;
  detailLabel: string;
  surfaceLabel: string;
  specNote: string;
  src: string;
  aspectClass: string;
}

export interface SlideDefinition {
  id: string;
  number: string;
  title: string;
  chapter: string;
  summary: string;
}

export interface BrandPillar {
  number: string;
  title: string;
  body: string;
}

export interface DesignAnatomyItem {
  number: string;
  label: string;
  title: string;
  description: string;
}

const FA_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

export function toFaDigits(value: string | number): string {
  return String(value).replace(/\d/g, (digit) => FA_DIGITS[Number(digit)]);
}

export const BRAND_PILLARS: BrandPillar[] = [
  {
    number: '۰۱',
    title: 'ریلکس، آرام و بی‌دغدغه',
    body: '«روال» یعنی همه‌چیز آرام، روان و سر جای خودش است؛ فضایی برای نفس‌کشیدن در میانه شلوغی شهر با قهوه‌ای باکیفیت و حال‌وهوایی خونسرد و دلنشین.',
  },
  {
    number: '۰۲',
    title: 'شخصیت متمایز و بااعتمادبه‌نفس',
    body: 'به‌جای نشانه‌های تکراری مثل دانه قهوه، هویت برند با یک کاراکتر جوان، خونسرد و خوش‌استایل تعریف می‌شود که با لبخندی آرام حس ریلکس‌بودن «روال» را منتقل می‌کند.',
  },
  {
    number: '۰۳',
    title: 'ساختار حرفه‌ای و آماده توسعه',
    body: 'سیستم بصری طوری طراحی شده که روی تابلو سردر، شیشه مغازه، پیشبند باریستا، بسته‌بندی و فضای دیجیتال یکپارچگی کامل داشته باشد.',
  },
];

export const LOGO_ANATOMY: DesignAnatomyItem[] = [
  {
    number: '۰۱',
    label: 'کاراکتر اصلی',
    title: 'بانوی جوان با روسری خال‌دار و عینک آفتابی',
    description:
      'چهره‌ای خونسرد و راحت با لبخندی ظریف و آرام؛ بدون هیجان اغراق‌شده و بدون اخم، تا دقیقاً روحیه ریلکس و «روال» برند را در یک نگاه نشان دهد.',
  },
  {
    number: '۰۲',
    label: 'امضای قهوه',
    title: 'فنجان بخارآلود در دست شخصیت',
    description:
      'بدون شلوغی بصری و نمادهای کلیشه‌ای، نوع فعالیت کافه را در یک نگاه منتقل می‌کند و حس تازگی و گرمای سرویس صبحگاهی را القا می‌کند.',
  },
  {
    number: '۰۳',
    label: 'تایپوگرافی برند',
    title: 'چیدمان دوخطی و محکم RE VAL',
    description:
      'نام برند با فونت سنگین و ساختارمند در دو ردیف قرار گرفته تا از فاصله دور روی سردر و تابلو پرچمی کاملاً خوانا باشد و با کاراکتر تعادل بسازد.',
  },
];

export const FINAL_LOGO: BrandLogoInfo = {
  title: 'بانوی جوان با روسری',
  subtitle: 'نشان رسمی و نهایی کافه روال',
  src: '/src/assets/images/reval_logo_chill_1798294465637.jpg',
  previousSrc: '/assets/aistudio/Retro_Scarfed_Coffee_Shop_Logo_8f35d45e.png',
  tagline: 'آرام، خونسرد و ریلکس — دقیقاً به معنای «روال».',
  description:
    'در نسخه نهایی، تمام اجزای صورت و استایل خاص شخصیت اصلی بدون کوچک‌ترین تغییر حفظ شده‌اند؛ تنها خط لب‌ها به یک لبخند نرم، بسته و بسیار آرام تبدیل شده است تا حس ریلکس، بی‌دغدغه و دلنشین «روال» به‌صورت یکسان در لوگو و تمام ماکاپ‌ها دیده شود.',
  traits: [
    'حفظ صددرصدی فرم ابروها، عینک آفتابی، بینی، صورت و استایل اصلی کاراکتر.',
    'لبخند نرم و بسته با حس آرامش و راحتی — همسو با معنای «روال» (chill & relaxing).',
    'هماهنگی کامل و یکسان لبخند در لوگوی اصلی و تمام ماکاپ‌های سردر، شیشه و پوشاک.',
  ],
  bestFor: ['تابلو سردر و پرچمی', 'استیکر شیشه وینیل', 'پیشبند، ساک پارچه‌ای و یونیفرم'],
  visualFocus: 'خونسرد و ریلکس · لبخند آرام',
};

export const BRAND_COLORS: ColorToken[] = [
  {
    id: 'refined-cherry',
    name: 'قرمز گیلاسی روال',
    role: 'رنگ اصلی برند',
    hex: '#6B0F1A',
    rgb: '107, 15, 26',
    contrastLabel: 'کنتراست ۱۱.۴ به ۱ (AAA)',
    textColor: '#FAF6F0',
    note: 'رنگ امضای کافه روال؛ گرم، باوقار و کاملاً شاخص که هم در نور روز روی تابلو سردر و هم در گلدوزی پارچه به‌روشنی دیده می‌شود.',
  },
  {
    id: 'archival-paper',
    name: 'کاغذ استخوانی',
    role: 'پس‌زمینه روشن و منو',
    hex: '#FBF9F5',
    rgb: '251, 249, 245',
    contrastLabel: 'کنتراست ۱۱.۷ به ۱ با گیلاسی',
    textColor: '#1C1917',
    note: 'بستر تمیز و گرم برای چاپ منو، ساک‌های پارچه‌ای نچرال، پیشبند کرم و مکاتبات رسمی سازمانی.',
  },
  {
    id: 'limestone',
    name: 'سنگ‌آهکی ملایم',
    role: 'سطح کمکی و معماری',
    hex: '#F2EDE6',
    rgb: '242, 237, 230',
    contrastLabel: 'کنتراست ۱۰.۶ به ۱ با زغالی',
    textColor: '#1C1917',
    note: 'الهام‌گرفته از مصالح طبیعی نمای کافه برای کادربندی ملایم تصاویر، کارت‌ها و فضاهای استراحت بصری.',
  },
  {
    id: 'espresso-ink',
    name: 'زغالی اسپرسو',
    role: 'متن اصلی و نسخه تک‌رنگ',
    hex: '#1C1917',
    rgb: '28, 25, 23',
    contrastLabel: 'کنتراست ۱۶.۸ به ۱ روی کاغذ',
    textColor: '#FAF6F0',
    note: 'جایگزین گرم مشکی مطلق برای تایپوگرافی خوانا، قاب برنزی پنجره‌ها و چاپ‌های تک‌رنگ اقتصادی.',
  },
  {
    id: 'original-maroon',
    name: 'آلبالویی تیره (مرجع)',
    role: 'مقایسه با تن تیره‌تر اولیه',
    hex: '#470206',
    rgb: '71, 2, 6',
    contrastLabel: 'کنتراست ۱۶.۴ به ۱ با سفید',
    textColor: '#FAF6F0',
    note: 'تن اولیه پیشین که در سایه یا چاپ مات بیش از حد به مشکی متمایل می‌شد و برای اجرای نهایی به #6B0F1A ارتقا یافت.',
  },
];

export const SURFACE_PRESETS: SurfacePreset[] = [
  {
    id: 'cherry',
    label: 'قرمز گیلاسی روال',
    subtitle: 'اجرای اصلی',
    bgHex: '#6B0F1A',
    logoHex: '#FFFFFF',
    textHex: '#FAF6F0',
    mutedHex: '#E6CDD0',
    borderHex: 'rgba(250, 246, 240, 0.16)',
    usageNote: 'کاربرد پیش‌فرض برای سردر، تابلو پرچمی، پیشبند و تیشرت یونیفرم تیم.',
  },
  {
    id: 'paper',
    label: 'کاغذ استخوانی',
    subtitle: 'نسخه روشن',
    bgHex: '#FBF9F5',
    logoHex: '#6B0F1A',
    textHex: '#1C1917',
    mutedHex: '#5C534E',
    borderHex: '#E2DBD2',
    usageNote: 'ساک‌های پارچه‌ای نچرال، پیشبند کرم، منوهای چاپی و سربرگ‌های رسمی.',
  },
  {
    id: 'charcoal',
    label: 'زغالی اسپرسو',
    subtitle: 'نسخه تک‌رنگ',
    bgHex: '#1C1917',
    logoHex: '#FAF6F0',
    textHex: '#FAF6F0',
    mutedHex: '#B8B0AA',
    borderHex: 'rgba(250, 246, 240, 0.14)',
    usageNote: 'تابلوهای شبانه، بسته‌بندی ویژه و چاپ‌های تک‌رنگ متمایز.',
  },
  {
    id: 'original',
    label: 'آلبالویی تیره',
    subtitle: 'مرجع مقایسه',
    bgHex: '#470206',
    logoHex: '#FFFFFF',
    textHex: '#FAF6F0',
    mutedHex: '#D8B7BA',
    borderHex: 'rgba(250, 246, 240, 0.14)',
    usageNote: 'تن تیره‌تر اولیه برای مقایسه میزان شفافیت و روشنی قرمز گیلاسی #6B0F1A.',
  },
];

export const STOREFRONT_MOCKUPS: MockupAsset[] = [
  {
    id: 'storefront-final',
    category: 'storefront',
    title: 'تابلو سردر، پرچمی و در ورودی',
    detailLabel: 'نشان نهایی کافه روال با لبخند آرام',
    surfaceLabel: 'نمای آلومینیومی مات با رنگ #6B0F1A',
    specNote: 'ترکیب سنگ‌آهکی روشن، قاب برنزی تیره و حروف سفید برجسته روی پس‌زمینه قرمز گیلاسی در نور طبیعی صبح.',
    src: '/src/assets/images/mockup_storefront_chill_1798294500873.jpg',
    aspectClass: 'aspect-[16/9]',
  },
  {
    id: 'window-decal',
    category: 'storefront',
    title: 'استیکر شیشه وینیل مات',
    detailLabel: 'اجرای بیرونی روی شیشه نما',
    surfaceLabel: 'برش وینیل سفید بدون کادر',
    specNote: 'اجرای تمیز و برش‌خورده دور تا دور نشان نهایی بدون پس‌زمینه مربعی که دید به فضای گرم داخلی کافه را حفظ می‌کند.',
    src: '/src/assets/images/mockup_window_decal_chill_1798294501690.jpg',
    aspectClass: 'aspect-[4/3]',
  },
];

export const APPAREL_MOCKUPS: MockupAsset[] = [
  {
    id: 'apron-cream',
    category: 'apparel',
    title: 'پیشبند باریستا — کتان کرم',
    detailLabel: 'گلدوزی قرمز گیلاسی #6B0F1A',
    surfaceLabel: 'کتان طبیعی با بند کمر گیلاسی',
    specNote: 'پارچه ضخیم کتان با یراق برنزی مات، بند کمر گیلاسی و گلدوزی مستقیم نشان نهایی بدون هیچ وصله یا پس‌زمینه اضافه.',
    src: '/src/assets/images/mockup_apron_cream_chill_1798294502920.jpg',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'apron-cherry',
    category: 'apparel',
    title: 'پیشبند باریستا — قرمز گیلاسی',
    detailLabel: 'گلدوزی سفید خالص روی #6B0F1A',
    surfaceLabel: 'کانواس ضخیم قرمز گیلاسی',
    specNote: 'پارچه تمام‌رنگ قرمز گیلاسی با قفل‌های برنجی و نخ سفید پرکنتراست برای بیشترین دید پشت بار قهوه.',
    src: '/src/assets/images/mockup_apron_cherry_chill_1798294504977.jpg',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'tote-uniform',
    category: 'apparel',
    title: 'ساک پارچه‌ای و تیشرت یونیفرم',
    detailLabel: 'چاپ تک‌رنگ نشان نهایی برند',
    surfaceLabel: 'کتان سنگین کرم و قرمز گیلاسی',
    specNote: 'پک هماهنگ فروشگاهی و یونیفرم کارکنان با چاپ سیلک تمیز نشان نهایی روی ساک نچرال و تیشرت قرمز گیلاسی.',
    src: '/src/assets/images/mockup_tote_uniform_chill_1798294503383.jpg',
    aspectClass: 'aspect-[4/3]',
  },
];

export const SLIDES: SlideDefinition[] = [
  {
    id: 'cover',
    number: '۰۱',
    title: 'هویت بصری کافه روال',
    chapter: 'آغاز ارائه',
    summary: 'معرفی رسمی برند، نشان تجاری نهایی و سیستم رنگی قرمز گیلاسی.',
  },
  {
    id: 'brand-intro',
    number: '۰۲',
    title: 'معرفی برند کافه روال',
    chapter: 'شناخت برند',
    summary: 'داستان، شخصیت و ارزش‌های محوری که هویت بصری بر پایه آن شکل گرفته است.',
  },
  {
    id: 'logo-concept',
    number: '۰۳',
    title: 'ایده و آناتومی طراحی لوگو',
    chapter: 'فلسفه طراحی',
    summary: 'ساختار کاراکتر مصور، نماد قهوه و تایپوگرافی قدرتمند RE VAL.',
  },
  {
    id: 'final-logo',
    number: '۰۴',
    title: 'نشان نهایی با لبخند آرام',
    chapter: 'لوگوی رسمی',
    summary: 'معرفی نسخه نهایی بانوی جوان با لبخند ریلکس «روال» و مقایسه قبل و بعد.',
  },
  {
    id: 'palette',
    number: '۰۵',
    title: 'سیستم رنگی برند',
    chapter: 'پالت رنگی',
    summary: 'معرفی قرمز گیلاسی #6B0F1A، رنگ‌های مکمل و مقایسه با تن مرجع.',
  },
  {
    id: 'variations',
    number: '۰۶',
    title: 'تنوع اجرا و پس‌زمینه‌ها',
    chapter: 'انعطاف هویت',
    summary: 'پیش‌نمایش یکپارچه نشان نهایی روی چهار بستر رنگی مصوب.',
  },
  {
    id: 'storefronts',
    number: '۰۷',
    title: 'ماکاپ سردر و شیشه مغازه',
    chapter: 'اجرای محیطی',
    summary: 'تصویر واقعی تابلو نما، تابلو پرچمی و استیکر وینیل شیشه.',
  },
  {
    id: 'apparel',
    number: '۰۸',
    title: 'ماکاپ پیشبند، ساک و یونیفرم',
    chapter: 'اجرای محیطی',
    summary: 'گلدوزی پیشبند باریستا، ساک پارچه‌ای کتان و تیشرت تیم.',
  },
  {
    id: 'guidelines',
    number: '۰۹',
    title: 'استانداردها و جمع‌بندی نهایی',
    chapter: 'راهنمای تولید',
    summary: 'قانون حریم امن، حداقل ابعاد چاپ و لینک اشتراک‌گذاری با تیم.',
  },
];
