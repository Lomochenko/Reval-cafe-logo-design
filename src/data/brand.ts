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

export interface LogoOption {
  id: 'option-a' | 'option-b';
  code: string;
  title: string;
  shortTitle: string;
  src: string;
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
  optionLabel: string;
  surfaceLabel: string;
  specNote: string;
  src: string;
  aspectClass: string;
}

export interface ComparisonRow {
  dimension: string;
  optionA: string;
  optionB: string;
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
    title: 'اصالت روزمره و مهمان‌نوازی گرم',
    body: 'کافه روال صرفاً یک ایستگاه فروش قهوه نیست؛ فضایی است برای مکث در میانه شلوغی شهر، با حال‌وهوایی صمیمی، باوقار و به‌یادماندنی.',
  },
  {
    number: '۰۲',
    title: 'شخصیت متمایز و داستان‌گو',
    body: 'به‌جای تکیه بر نشانه‌های تکراری مثل دانه قهوه، برند با یک شخصیت مصور رترو و با‌وقار تعریف می‌شود که در همان نگاه اول ارتباط انسانی برقرار می‌کند.',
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
    title: 'شخصیت رترو با روسری خال‌دار و عینک آفتابی',
    description:
      'چهره‌ای با اعتمادبه‌نفس، کمی شوخ‌طبع و کاملاً متمایز که به کافه روال چهره و هویت زنده می‌بخشد و برند را در ذهن مخاطب ماندگار می‌کند.',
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

export const LOGO_OPTIONS: Record<'option-a' | 'option-b', LogoOption> = {
  'option-a': {
    id: 'option-a',
    code: 'اتود الف',
    title: 'بانوی جوان با روسری',
    shortTitle: 'بانوی جوان',
    src: '/assets/aistudio/Retro_Scarfed_Coffee_Shop_Logo_8f35d45e.png',
    tagline: 'وقار مدرن با چاشنی نوستالژی و جذابیت امروزی.',
    description:
      'شخصیتی جوان، خوش‌استایل و مصمم با روسری خال‌دار، عینک آفتابی و یقه پیراهن کلاسیک که فنجان داغ قهوه را در کنار نوشتار متراکم RE VAL نگه داشته است.',
    traits: [
      'خطوط بازتر و خلوت‌تر که در اندازه‌های کوچک و پروفایل دیجیتال به‌خوبی خوانا می‌مانند.',
      'حس‌و‌حال مدرن و شهری که به‌طور ویژه با مخاطبان جوان، خلاق و شاغل ارتباط می‌گیرد.',
      'هندسه تمیز یقه و گوشواره‌ها اجرای بسیار دقیقی روی گلدوزی پارچه و برش وینیل ایجاد می‌کند.',
    ],
    bestFor: ['استیکر شیشه وینیل', 'ساک پارچه‌ای مینیمال', 'هویت دیجیتال و شبکه‌های اجتماعی'],
    visualFocus: 'اصالت معاصر',
  },
  'option-b': {
    id: 'option-b',
    code: 'اتود ب',
    title: 'مادربزرگ رترو',
    shortTitle: 'مادربزرگ رترو',
    src: '/assets/aistudio/Retro_Grandma_Coffee_Shop_Logo_7923ac90.png',
    tagline: 'شخصیتی فراموش‌نشدنی، گرم و ریشه‌دار در فرهنگ کافه‌نشینی.',
    description:
      'کاراکتری باحال و بااعتمادبه‌نفس از یک مادربزرگ رترو با روسری گره‌زده خال‌دار و عینک تیره که گرمی مهمان‌نوازی سنتی را با طنز و جسارت مدرن پیوند می‌دهد.',
    traits: [
      'به‌شدت به‌یادماندنی است و قدرت بالای وایرال‌شدن و معرفی دهان‌به‌دهان میان مشتریان دارد.',
      'جزئیات شخصیتی پرانرژی که روی تابلوهای پرچمی و سردر خیابان نگاه رهگذران را متوقف می‌کند.',
      'حس تجربه، صمیمیت بین‌نسلی و پایبندی به یک روتین دلنشین روزانه را تداعی می‌کند.',
    ],
    bestFor: ['تابلو پرچمی خیابانی', 'پیشبند قرمز گیلاسی باریستا', 'تیشرت و یونیفرم کلکسیونری تیم'],
    visualFocus: 'داستان‌گویی کاراکترمحور',
  },
};

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    dimension: 'شخصیت برند',
    optionA: 'شیک، باوقار، رتروی امروزی',
    optionB: 'جسور، صمیمی، شوخ‌طبع و ماندگار',
  },
  {
    dimension: 'مخاطب هدف غالب',
    optionA: 'متخصصان خلاق و مشتریان روزانه شهری',
    optionB: 'مخاطبان متنوع محلی و خانوادگی',
  },
  {
    dimension: 'خوانایی در تابلو سردر',
    optionA: 'بسیار تمیز در فواصل متوسط و دور',
    optionB: 'سیلوئت قدرتمند با نقطه کانونی جذاب',
  },
  {
    dimension: 'اجرا در ابعاد کوچک و دیجیتال',
    optionA: 'جزئیات صورت ساده‌تر و بازتر',
    optionB: 'خطوط چهره کمی متراکم‌تر زیر ۲۴ میلی‌متر',
  },
  {
    dimension: 'جذابیت روی پوشاک و مرچ',
    optionA: 'ظاهر ادیتوریال و مینیمال روی کتان کرم',
    optionB: 'جلوه کلکسیونری و متمایز روی پارچه گیلاسی',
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
    id: 'storefront-a',
    category: 'storefront',
    title: 'اتود الف — تابلو سردر و پرچمی',
    optionLabel: 'اتود الف · بانوی جوان با روسری',
    surfaceLabel: 'نمای آلومینیومی مات با رنگ #6B0F1A',
    specNote: 'ترکیب سنگ‌آهکی روشن، قاب برنزی تیره و حروف سفید برجسته روی پس‌زمینه قرمز گیلاسی در نور طبیعی صبح.',
    src: '/src/assets/images/mockup_storefront_a_1798011484507.jpg',
    aspectClass: 'aspect-[16/9]',
  },
  {
    id: 'storefront-b',
    category: 'storefront',
    title: 'اتود ب — تابلو سردر و پرچمی',
    optionLabel: 'اتود ب · مادربزرگ رترو',
    surfaceLabel: 'نمای آلومینیومی مات با رنگ #6B0F1A',
    specNote: 'اجرای کاملاً هم‌سنگ در همان قاب معماری برای سنجش قدرت جذب مخاطب و خوانایی تابلو پرچمی عمودی.',
    src: '/src/assets/images/mockup_storefront_b_1798011485718.jpg',
    aspectClass: 'aspect-[16/9]',
  },
  {
    id: 'window-decal',
    category: 'storefront',
    title: 'استیکر شیشه وینیل مات',
    optionLabel: 'اجرای بیرونی روی شیشه نما',
    surfaceLabel: 'برش وینیل سفید بدون کادر',
    specNote: 'اجرای تمیز و برش‌خورده دور تا دور کاراکتر بدون پس‌زمینه مربعی که دید به فضای گرم داخلی کافه را حفظ می‌کند.',
    src: '/src/assets/images/mockup_window_decal_1798011486566.jpg',
    aspectClass: 'aspect-[4/3]',
  },
];

export const APPAREL_MOCKUPS: MockupAsset[] = [
  {
    id: 'apron-a',
    category: 'apparel',
    title: 'پیشبند باریستا — کتان کرم',
    optionLabel: 'اتود الف · بانوی جوان با روسری',
    surfaceLabel: 'گلدوزی قرمز گیلاسی #6B0F1A روی کتان طبیعی',
    specNote: 'پارچه ضخیم کتان با یراق برنزی مات، بند کمر گیلاسی و گلدوزی مستقیم لوگو بدون هیچ وصله یا پس‌زمینه اضافه.',
    src: '/src/assets/images/mockup_apron_a_1798011488819.jpg',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'apron-b',
    category: 'apparel',
    title: 'پیشبند باریستا — قرمز گیلاسی',
    optionLabel: 'اتود ب · مادربزرگ رترو',
    surfaceLabel: 'گلدوزی سفید خالص روی پارچه #6B0F1A',
    specNote: 'پارچه تمام‌رنگ قرمز گیلاسی با قفل‌های برنجی و نخ سفید پرکنتراست برای بیشترین دید پشت بار قهوه.',
    src: '/src/assets/images/mockup_apron_b_1798011489292.jpg',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'tote-uniform',
    category: 'apparel',
    title: 'ساک پارچه‌ای و تیشرت یونیفرم',
    optionLabel: 'ساک اتود الف · تیشرت اتود ب',
    surfaceLabel: 'چاپ سیلک تک‌رنگ روی کتان سنگین',
    specNote: 'پک هماهنگ فروشگاهی و یونیفرم کارکنان که هر دو کاراکتر را در چاپ تک‌رنگ روی کتان کرم و گیلاسی به نمایش می‌گذارد.',
    src: '/src/assets/images/mockup_tote_uniform_1798011487006.jpg',
    aspectClass: 'aspect-[4/3]',
  },
];

export const SLIDES: SlideDefinition[] = [
  {
    id: 'cover',
    number: '۰۱',
    title: 'هویت بصری کافه روال',
    chapter: 'آغاز ارائه',
    summary: 'معرفی برند، فلسفه طراحی لوگو و دو اتود پیشنهادی.',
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
    id: 'option-a',
    number: '۰۴',
    title: 'اتود الف — بانوی جوان با روسری',
    chapter: 'اتودهای لوگو',
    summary: 'معرفی کامل ویژگی‌ها، لحن و بهترین کاربردهای اتود الف.',
  },
  {
    id: 'option-b',
    number: '۰۵',
    title: 'اتود ب — مادربزرگ رترو',
    chapter: 'اتودهای لوگو',
    summary: 'معرفی کامل ویژگی‌ها، لحن و بهترین کاربردهای اتود ب.',
  },
  {
    id: 'comparison',
    number: '۰۶',
    title: 'مقایسه دو اتود لوگو',
    chapter: 'ارزیابی برابر',
    summary: 'بررسی هم‌وزن دو اتود در معیارهای کلیدی تابلو، دیجیتال و پوشاک.',
  },
  {
    id: 'palette',
    number: '۰۷',
    title: 'سیستم رنگی برند',
    chapter: 'پالت رنگی',
    summary: 'معرفی قرمز گیلاسی #6B0F1A، رنگ‌های مکمل و مقایسه با تن مرجع.',
  },
  {
    id: 'variations',
    number: '۰۸',
    title: 'تنوع اجرا و پس‌زمینه‌ها',
    chapter: 'انعطاف هویت',
    summary: 'پیش‌نمایش تعاملی هر دو لوگو روی چهار بستر رنگی مصوب.',
  },
  {
    id: 'storefronts',
    number: '۰۹',
    title: 'ماکاپ سردر و شیشه مغازه',
    chapter: 'اجرای محیطی',
    summary: 'تصویر واقعی تابلو نما، تابلو پرچمی و استیکر وینیل شیشه.',
  },
  {
    id: 'apparel',
    number: '۱۰',
    title: 'ماکاپ پیشبند، ساک و یونیفرم',
    chapter: 'اجرای محیطی',
    summary: 'گلدوزی پیشبند باریستا، ساک پارچه‌ای کتان و تیشرت تیم.',
  },
  {
    id: 'guidelines',
    number: '۱۱',
    title: 'استانداردهای اجرایی لوگو',
    chapter: 'راهنمای کاربرد',
    summary: 'قانون حریم امن و حداقل ابعاد مجاز در چاپ و دیجیتال.',
  },
  {
    id: 'closing',
    number: '۱۲',
    title: 'جمع‌بندی و گام‌های بعدی',
    chapter: 'پایان ارائه',
    summary: 'مسیر انتخاب نهایی و اشتراک‌گذاری با تمام اعضای تیم.',
  },
];
