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
  tagline: string;
  description: string;
  traits: string[];
  bestFor: string[];
  visualFocus: string;
}

export interface SurfacePreset {
  id: 'cherry' | 'charcoal' | 'transparent';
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
    title: 'ریلکس و بی‌دغدغه',
    body: 'تجربه آرام در میانه شلوغی روز.',
  },
  {
    number: '۰۲',
    title: 'شخصیت متمایز',
    body: 'هویت مصور و انسانی؛ فراتر از کلیشه دانه قهوه.',
  },
  {
    number: '۰۳',
    title: 'آماده اجرا',
    body: 'یکپارچه در چاپ، محیط و بسته‌بندی.',
  },
];

export const LOGO_ANATOMY: DesignAnatomyItem[] = [
  {
    number: '۰۱',
    label: 'کاراکتر',
    title: 'بانوی جوان با روسری خال‌دار',
    description: 'چهره‌ای خونسرد با عینک آفتابی و لبخند طبیعی.',
  },
  {
    number: '۰۲',
    label: 'نماد قهوه',
    title: 'فنجان بخارآلود',
    description: 'معرفی فوری ماهیت کافه با کمترین جزئیات.',
  },
  {
    number: '۰۳',
    label: 'تایپوگرافی',
    title: 'RE VAL دوخطی',
    description: 'ساختار هندسی و خوانا در ابعاد کوچک و بزرگ.',
  },
];

export const FINAL_LOGO: BrandLogoInfo = {
  title: 'بانوی جوان با روسری',
  subtitle: 'نشان رسمی کافه روال',
  src: '/src/assets/images/reval_logo_natural_1798295643473.jpg',
  tagline: 'خونسرد، آرام و بی‌دغدغه.',
  description: 'نشان رسمی کافه روال با ترکیب کاراکتر مصور و تایپوگرافی RE VAL.',
  traits: [
    'لبخند طبیعی هم‌راستا با مفهوم «روال».',
    'خطوط تمیز برای چاپ، برش وینیل و گلدوزی.',
  ],
  bestFor: ['سردر و شیشه', 'لیوان بیرون‌بر', 'پوشاک و منو'],
  visualFocus: 'نشان رسمی کافه روال',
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
    note: 'رنگ امضا برای تابلو سردر، اسلیو لیوان، پیشبند و یونیفرم.',
  },
  {
    id: 'archival-paper',
    name: 'کاغذ استخوانی',
    role: 'پس‌زمینه روشن و منو',
    hex: '#FBF9F5',
    rgb: '251, 249, 245',
    contrastLabel: 'کنتراست ۱۱.۷ به ۱ با گیلاسی',
    textColor: '#1C1917',
    note: 'بستر گرم برای منو، لیوان بیرون‌بر و ساک پارچه‌ای.',
  },
  {
    id: 'limestone',
    name: 'سنگ‌آهکی ملایم',
    role: 'سطح کمکی',
    hex: '#F2EDE6',
    rgb: '242, 237, 230',
    contrastLabel: 'کنتراست ۱۰.۶ به ۱ با زغالی',
    textColor: '#1C1917',
    note: 'رنگ مکمل برای کارت‌ها و کادربندی فضا.',
  },
  {
    id: 'espresso-ink',
    name: 'زغالی اسپرسو',
    role: 'متن و نسخه تک‌رنگ',
    hex: '#1C1917',
    rgb: '28, 25, 23',
    contrastLabel: 'کنتراست ۱۶.۸ به ۱ روی کاغذ',
    textColor: '#FAF6F0',
    note: 'رنگ متن، درب لیوان و چاپ‌های تک‌رنگ.',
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
    usageNote: 'سردر، اسلیو لیوان، پیشبند و یونیفرم تیم.',
    downloadLabel: 'دانلود PNG',
    downloadFilename: 'reval-logo-cherry-bg.png',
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
    usageNote: 'تابلو شبانه، بسته‌بندی ویژه و مهر.',
    downloadLabel: 'دانلود PNG',
    downloadFilename: 'reval-logo-charcoal-bg.png',
  },
  {
    id: 'transparent',
    label: 'لوگو بدون پس‌زمینه',
    subtitle: 'شفاف · استیکر شیشه و تابلو',
    bgHex: '#F2EDE6',
    logoHex: '#6B0F1A',
    textHex: '#1C1917',
    mutedHex: '#5C534E',
    borderHex: '#E2DBD2',
    usageNote: 'آماده چاپ، برش وینیل شیشه و ساخت تابلو سردر.',
    downloadLabel: 'PNG شفاف',
    downloadFilename: 'reval-logo-transparent-hd.png',
  },
];

export const STOREFRONT_MOCKUPS: MockupAsset[] = [
  {
    id: 'storefront-final',
    category: 'storefront',
    title: 'تابلو سردر، پرچمی و ورودی',
    detailLabel: 'نشان نهایی کافه روال',
    surfaceLabel: 'آلومینیوم مات · #6B0F1A',
    specNote: 'نمای قرمز گیلاسی با حروف سفید برجسته و قاب برنزی تیره.',
    src: '/src/assets/images/mockup_storefront_natural_1798295676738.jpg',
    aspectClass: 'aspect-[16/9]',
  },
  {
    id: 'window-decal',
    category: 'storefront',
    title: 'استیکر شیشه وینیل مات',
    detailLabel: 'اجرای بیرونی روی شیشه',
    surfaceLabel: 'وینیل سفید بدون کادر',
    specNote: 'برش دقیق بدون پس‌زمینه برای حفظ دید فضای داخلی.',
    src: '/src/assets/images/mockup_window_decal_natural_1798295676464.jpg',
    aspectClass: 'aspect-[4/3]',
  },
];

export const CUP_MOCKUP: MockupAsset = {
  id: 'cup-sleeve',
  category: 'packaging',
  title: 'لیوان بیرون‌بر و اسلیو',
  detailLabel: 'چاپ تک‌رنگ سفید روی #6B0F1A',
  surfaceLabel: 'لیوان مات کرم با اسلیو قرمز گیلاسی',
  specNote: 'اسلیو بافت‌دار قرمز گیلاسی با چاپ سفید و درب مشکی مات.',
  src: '/src/assets/images/mockup_cup_sleeve_natural_1798295677186.jpg',
  aspectClass: 'aspect-[16/9]',
};

export const APPAREL_MOCKUPS: MockupAsset[] = [
  {
    id: 'apron-cream',
    category: 'apparel',
    title: 'پیشبند باریستا — کرم',
    detailLabel: 'گلدوزی #6B0F1A',
    surfaceLabel: 'کتان طبیعی با بند گیلاسی',
    specNote: 'گلدوزی مستقیم نشان نهایی روی کتان ضخیم کرم.',
    src: '/src/assets/images/mockup_apron_cream_natural_1798295677737.jpg',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'apron-cherry',
    category: 'apparel',
    title: 'پیشبند باریستا — گیلاسی',
    detailLabel: 'گلدوزی سفید روی #6B0F1A',
    surfaceLabel: 'کانواس قرمز گیلاسی',
    specNote: 'گلدوزی سفید پرکنتراست برای دید کامل پشت بار.',
    src: '/src/assets/images/mockup_apron_cherry_natural_1798295678804.jpg',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'tote-uniform',
    category: 'apparel',
    title: 'ساک پارچه‌ای و یونیفرم',
    detailLabel: 'چاپ تک‌رنگ نشان نهایی',
    surfaceLabel: 'کتان کرم و قرمز گیلاسی',
    specNote: 'چاپ سیلک یکدست روی ساک نچرال و تیشرت تیم.',
    src: '/src/assets/images/mockup_tote_uniform_natural_1798295678819.jpg',
    aspectClass: 'aspect-[4/3]',
  },
];

export const SLIDES: SlideDefinition[] = [
  {
    id: 'cover',
    number: '۰۱',
    title: 'هویت بصری کافه روال',
    chapter: 'آغاز',
    summary: 'نشان نهایی و سیستم رنگی برند.',
  },
  {
    id: 'brand-intro',
    number: '۰۲',
    title: 'معرفی برند',
    chapter: 'شناخت',
    summary: 'لحن، شخصیت و حس‌وحال کافه روال.',
  },
  {
    id: 'logo-concept',
    number: '۰۳',
    title: 'آناتومی لوگو',
    chapter: 'طراحی',
    summary: 'کاراکتر، نماد قهوه و تایپوگرافی RE VAL.',
  },
  {
    id: 'final-logo',
    number: '۰۴',
    title: 'نشان رسمی نهایی',
    chapter: 'لوگو',
    summary: 'پیش‌نمایش روی سطوح و دانلود PNG.',
  },
  {
    id: 'palette',
    number: '۰۵',
    title: 'پالت رنگی',
    chapter: 'رنگ‌ها',
    summary: 'قرمز گیلاسی #6B0F1A و مکمل‌های گرم.',
  },
  {
    id: 'variations',
    number: '۰۶',
    title: 'دانلود نسخه‌های لوگو',
    chapter: 'فایل‌ها',
    summary: 'PNG شفاف و فایل وکتور SVG چاپ.',
  },
  {
    id: 'storefronts',
    number: '۰۷',
    title: 'سردر و شیشه مغازه',
    chapter: 'محیطی',
    summary: 'تابلو نما، پرچمی و استیکر شیشه.',
  },
  {
    id: 'cup-packaging',
    number: '۰۸',
    title: 'لیوان و اسلیو بیرون‌بر',
    chapter: 'بسته‌بندی',
    summary: 'چاپ سفید روی اسلیو قرمز گیلاسی.',
  },
  {
    id: 'apparel',
    number: '۰۹',
    title: 'پیشبند، ساک و یونیفرم',
    chapter: 'پوشاک',
    summary: 'گلدوزی و چاپ سیلک روی کتان.',
  },
  {
    id: 'menu',
    number: '۱۰',
    title: 'منوی چاپی کافه',
    chapter: 'منو',
    summary: 'منوی دوسطونی A4 با چاپ و دانلود.',
  },
  {
    id: 'guidelines',
    number: '۱۱',
    title: 'استانداردها و دانلود',
    chapter: 'تحویل',
    summary: 'حریم امن، ابعاد چاپ و لینک ارائه.',
  },
];
