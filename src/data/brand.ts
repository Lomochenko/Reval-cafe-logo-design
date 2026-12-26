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
  downloadLabel: string;
  downloadFilename: string;
  downloadSquareSize?: number;
}

export interface MockupAsset {
  id: string;
  category: 'storefront' | 'packaging' | 'apparel';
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
    body: 'به‌جای نشانه‌های تکراری مثل دانه قهوه، هویت برند با یک کاراکتر جوان، خونسرد و خوش‌استایل تعریف می‌شود که با لبخندی طبیعی و آرام حس ریلکس‌بودن «روال» را منتقل می‌کند.',
  },
  {
    number: '۰۳',
    title: 'ساختار حرفه‌ای و آماده تولید',
    body: 'سیستم بصری طوری طراحی شده که روی تابلو سردر، شیشه، لیوان بیرون‌بر، پیشبند باریستا و فضای دیجیتال یکپارچگی کامل داشته باشد.',
  },
];

export const LOGO_ANATOMY: DesignAnatomyItem[] = [
  {
    number: '۰۱',
    label: 'کاراکتر اصلی',
    title: 'بانوی جوان با روسری خال‌دار و عینک آفتابی',
    description:
      'چهره‌ای خونسرد و راحت با لبخندی طبیعی، گرم و آرام؛ بدون اغراق کارتونی و بدون بی‌حالتی، تا دقیقاً روحیه ریلکس و «روال» برند را در یک نگاه نشان دهد.',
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
      'نام برند با فونت سنگین و ساختارمند در دو ردیف قرار گرفته تا از فاصله دور روی سردر، لیوان بیرون‌بر و تابلو پرچمی کاملاً خوانا باشد.',
  },
];

export const FINAL_LOGO: BrandLogoInfo = {
  title: 'بانوی جوان با روسری',
  subtitle: 'نشان رسمی و نهایی کافه روال',
  src: '/src/assets/images/reval_logo_natural_1798295643473.jpg',
  previousSrc: '/assets/aistudio/Retro_Scarfed_Coffee_Shop_Logo_8f35d45e.png',
  tagline: 'خونسرد، آرام و بی‌دغدغه — دقیقاً به معنای «روال».',
  description:
    'در نسخه نهایی، تمام اجزای صورت و استایل خاص شخصیت اصلی بدون کوچک‌ترین تغییر حفظ شده‌اند؛ تنها خط دهان به یک لبخند طبیعی، گرم و آرام اصلاح شده است تا حس ریلکس و دلنشین «روال» دقیقاً به همان شکل در لوگو و تمام ماکاپ‌ها دیده شود.',
  traits: [
    'حفظ کامل فرم ابروها، عینک آفتابی، بینی، چانه و استایل اصلی کاراکتر.',
    'لبخند بسته، طبیعی و آرام — بدون خنده کارتونی و بدون حالت خشک و بی‌حس.',
    'هماهنگی یکسان و دقیق در لوگوی اصلی، سردر، شیشه، لیوان بیرون‌بر و پوشاک.',
  ],
  bestFor: ['تابلو سردر و پرچمی', 'لیوان و اسلیو بیرون‌بر', 'پیشبند، ساک پارچه‌ای و یونیفرم'],
  visualFocus: 'خونسرد و ریلکس · لبخند طبیعی و آرام',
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
    note: 'رنگ امضای کافه روال؛ گرم، باوقار و کاملاً شاخص که هم در نور روز روی تابلو سردر و هم روی اسلیو لیوان و پارچه به‌روشنی دیده می‌شود.',
  },
  {
    id: 'archival-paper',
    name: 'کاغذ استخوانی',
    role: 'پس‌زمینه روشن و منو',
    hex: '#FBF9F5',
    rgb: '251, 249, 245',
    contrastLabel: 'کنتراست ۱۱.۷ به ۱ با گیلاسی',
    textColor: '#1C1917',
    note: 'بستر تمیز و گرم برای چاپ منو، ساک‌های پارچه‌ای نچرال، لیوان بیرون‌بر، پیشبند کرم و مکاتبات رسمی.',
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
    note: 'جایگزین گرم مشکی مطلق برای تایپوگرافی خوانا، درب لیوان، قاب برنزی پنجره‌ها و چاپ‌های تک‌رنگ.',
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
    usageNote: 'کاربرد پیش‌فرض برای سردر، اسلیو لیوان، پیشبند و تیشرت یونیفرم تیم.',
    downloadLabel: 'دانلود PNG سفید (شفاف)',
    downloadFilename: 'reval-logo-white-transparent.png',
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
    downloadLabel: 'دانلود PNG گیلاسی (شفاف)',
    downloadFilename: 'reval-logo-cherry-transparent.png',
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
    usageNote: 'تابلوهای شبانه، بسته‌بندی ویژه و چاپ‌های تک‌رنگ یا مهر.',
    downloadLabel: 'دانلود PNG زغالی (شفاف)',
    downloadFilename: 'reval-logo-charcoal-transparent.png',
  },
  {
    id: 'original',
    label: 'آواتار شبکه‌های اجتماعی',
    subtitle: 'کادر مربعی ۱۰۸۰×۱۰۸۰',
    bgHex: '#6B0F1A',
    logoHex: '#FFFFFF',
    textHex: '#FAF6F0',
    mutedHex: '#E6CDD0',
    borderHex: 'rgba(250, 246, 240, 0.16)',
    usageNote: 'آماده بارگذاری مستقیم روی پروفایل اینستاگرام، پیام‌رسان‌ها و نقشه گوگل.',
    downloadLabel: 'دانلود آواتار PNG',
    downloadFilename: 'reval-avatar-cherry-1080.png',
    downloadSquareSize: 1080,
  },
];

export const STOREFRONT_MOCKUPS: MockupAsset[] = [
  {
    id: 'storefront-final',
    category: 'storefront',
    title: 'تابلو سردر، پرچمی و در ورودی',
    detailLabel: 'نشان نهایی کافه روال با لبخند طبیعی و آرام',
    surfaceLabel: 'نمای آلومینیومی مات با رنگ #6B0F1A',
    specNote: 'ترکیب سنگ‌آهکی روشن، قاب برنزی تیره و حروف سفید برجسته روی پس‌زمینه قرمز گیلاسی در نور طبیعی صبح.',
    src: '/src/assets/images/mockup_storefront_natural_1798295676738.jpg',
    aspectClass: 'aspect-[16/9]',
  },
  {
    id: 'window-decal',
    category: 'storefront',
    title: 'استیکر شیشه وینیل مات',
    detailLabel: 'اجرای بیرونی روی شیشه نما',
    surfaceLabel: 'برش وینیل سفید بدون کادر',
    specNote: 'اجرای تمیز و برش‌خورده دور تا دور نشان نهایی بدون پس‌زمینه مربعی که دید به فضای گرم داخلی کافه را حفظ می‌کند.',
    src: '/src/assets/images/mockup_window_decal_natural_1798295676464.jpg',
    aspectClass: 'aspect-[4/3]',
  },
];

export const CUP_MOCKUP: MockupAsset = {
  id: 'cup-sleeve',
  category: 'packaging',
  title: 'لیوان بیرون‌بر و اسلیو قرمز گیلاسی',
  detailLabel: 'نشان نهایی کافه روال · چاپ تک‌رنگ سفید',
  surfaceLabel: 'لیوان کاغذی مات کرم با اسلیو کرافت #6B0F1A',
  specNote: 'پرکاربردترین نقطه تماس روزانه مشتریان؛ اسلیو بافت‌دار قرمز گیلاسی با چاپ سفید تمیز و درب مشکی مات، هم‌خوانی کاملی با نمای اصلی و یونیفرم تیم ایجاد می‌کند.',
  src: '/src/assets/images/mockup_cup_sleeve_natural_1798295677186.jpg',
  aspectClass: 'aspect-[16/9]',
};

export const APPAREL_MOCKUPS: MockupAsset[] = [
  {
    id: 'apron-cream',
    category: 'apparel',
    title: 'پیشبند باریستا — کتان کرم',
    detailLabel: 'گلدوزی قرمز گیلاسی #6B0F1A',
    surfaceLabel: 'کتان طبیعی با بند کمر گیلاسی',
    specNote: 'پارچه ضخیم کتان با یراق برنزی مات، بند کمر گیلاسی و گلدوزی مستقیم نشان نهایی بدون هیچ وصله یا پس‌زمینه اضافه.',
    src: '/src/assets/images/mockup_apron_cream_natural_1798295677737.jpg',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'apron-cherry',
    category: 'apparel',
    title: 'پیشبند باریستا — قرمز گیلاسی',
    detailLabel: 'گلدوزی سفید خالص روی #6B0F1A',
    surfaceLabel: 'کانواس ضخیم قرمز گیلاسی',
    specNote: 'پارچه تمام‌رنگ قرمز گیلاسی با قفل‌های برنجی و نخ سفید پرکنتراست برای بیشترین دید پشت بار قهوه.',
    src: '/src/assets/images/mockup_apron_cherry_natural_1798295678804.jpg',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'tote-uniform',
    category: 'apparel',
    title: 'ساک پارچه‌ای و تیشرت یونیفرم',
    detailLabel: 'چاپ تک‌رنگ نشان نهایی برند',
    surfaceLabel: 'کتان سنگین کرم و قرمز گیلاسی',
    specNote: 'پک هماهنگ فروشگاهی و یونیفرم کارکنان با چاپ سیلک تمیز نشان نهایی روی ساک نچرال و تیشرت قرمز گیلاسی.',
    src: '/src/assets/images/mockup_tote_uniform_natural_1798295678819.jpg',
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
    summary: 'داستان، شخصیت و معنای آرام و ریلکس «روال» در هویت بصری.',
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
    title: 'نشان نهایی با حالت آرام',
    chapter: 'لوگوی رسمی',
    summary: 'لبخند طبیعی و آرام «روال» با مقایسه قبل و بعد و دانلود سریع PNG.',
  },
  {
    id: 'palette',
    number: '۰۵',
    title: 'سیستم رنگی برند',
    chapter: 'پالت رنگی',
    summary: 'معرفی قرمز گیلاسی #6B0F1A، کپی کد رنگ و دانلود برگه مشخصات.',
  },
  {
    id: 'variations',
    number: '۰۶',
    title: 'تنوع اجرا و دانلود لوگو',
    chapter: 'بسته برند',
    summary: 'دریافت مستقیم فایل PNG سفید، گیلاسی، زغالی و آواتار ۱۰۸۰.',
  },
  {
    id: 'storefronts',
    number: '۰۷',
    title: 'ماکاپ سردر و شیشه مغازه',
    chapter: 'اجرای محیطی',
    summary: 'تصویر واقعی تابلو نما، تابلو پرچمی و استیکر وینیل شیشه.',
  },
  {
    id: 'cup-packaging',
    number: '۰۸',
    title: 'ماکاپ لیوان و اسلیو بیرون‌بر',
    chapter: 'بسته‌بندی',
    summary: 'نمای نزدیک لیوان کاغذی مات با اسلیو قرمز گیلاسی #6B0F1A.',
  },
  {
    id: 'apparel',
    number: '۰۹',
    title: 'ماکاپ پیشبند، ساک و یونیفرم',
    chapter: 'اجرای محیطی',
    summary: 'گلدوزی پیشبند باریستا، ساک پارچه‌ای کتان و تیشرت تیم.',
  },
  {
    id: 'guidelines',
    number: '۱۰',
    title: 'استانداردها و دانلود فایل‌ها',
    chapter: 'تحویل نهایی',
    summary: 'حریم امن، حداقل ابعاد چاپ، بسته دانلود و لینک اشتراک‌گذاری.',
  },
];
