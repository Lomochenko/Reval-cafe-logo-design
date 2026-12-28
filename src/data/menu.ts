export interface MenuItem {
  id: string;
  name: string;
  demoPrice: number;
}

export interface MenuCategory {
  id: string;
  title: string;
  column: 'right' | 'left';
  items: MenuItem[];
}

export type MenuThemeId = 'cherry' | 'tomato';

export interface MenuTheme {
  id: MenuThemeId;
  optionLabel: string;
  name: string;
  subtitle: string;
  primaryHex: string;
  paperHex: string;
  onPrimaryHex: string;
  matHex: string;
  dividerRgba: string;
  dottedRgba: string;
  borderRgba: string;
  filename: string;
}

export const MENU_THEME_STORAGE_KEY = 'reval-cafe-menu-theme-v1';

export const MENU_THEMES: MenuTheme[] = [
  {
    id: 'cherry',
    optionLabel: 'گزینه ۱',
    name: 'قرمز گیلاسی روال',
    subtitle: 'پالت اصلی برند کافه روال',
    primaryHex: '#6B0F1A',
    paperHex: '#FBF9F5',
    onPrimaryHex: '#FAF6F0',
    matHex: '#6B0F1A',
    dividerRgba: 'rgba(107, 15, 26, 0.22)',
    dottedRgba: 'rgba(107, 15, 26, 0.26)',
    borderRgba: 'rgba(107, 15, 26, 0.14)',
    filename: 'reval-cafe-menu-a4-cherry.png',
  },
  {
    id: 'tomato',
    optionLabel: 'گزینه ۲',
    name: 'قرمز گوجه‌ای و کرم',
    subtitle: 'رنگ دقیق تصویر مرجع',
    primaryHex: '#B41E1D',
    paperHex: '#FCE8D2',
    onPrimaryHex: '#FCE8D2',
    matHex: '#8F1614',
    dividerRgba: 'rgba(180, 30, 29, 0.24)',
    dottedRgba: 'rgba(180, 30, 29, 0.28)',
    borderRgba: 'rgba(180, 30, 29, 0.16)',
    filename: 'reval-cafe-menu-a4-tomato.png',
  },
];

export function getMenuTheme(id: MenuThemeId): MenuTheme {
  return MENU_THEMES.find((theme) => theme.id === id) ?? MENU_THEMES[0];
}

export function loadMenuTheme(): MenuThemeId {
  try {
    const raw = window.localStorage.getItem(MENU_THEME_STORAGE_KEY);
    if (raw === 'cherry' || raw === 'tomato') return raw;
    return 'cherry';
  } catch {
    return 'cherry';
  }
}

export function saveMenuTheme(id: MenuThemeId): void {
  try {
    window.localStorage.setItem(MENU_THEME_STORAGE_KEY, id);
  } catch {
    // Ignore storage failures.
  }
}

export const MENU_PRICE_STORAGE_KEY = 'reval-cafe-menu-prices-v1';

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'coffee-based',
    title: 'بر پایه قهوه',
    column: 'right',
    items: [
      { id: 'single-espresso', name: 'سینگل اسپرسو', demoPrice: 75 },
      { id: 'double-espresso', name: 'دبل اسپرسو', demoPrice: 90 },
      { id: 'americano', name: 'آمریکانو', demoPrice: 100 },
      { id: 'latte', name: 'لاته', demoPrice: 130 },
      { id: 'cortado', name: 'کورتادو', demoPrice: 115 },
      { id: 'cappuccino', name: 'کاپوچینو', demoPrice: 125 },
      { id: 'masala', name: 'ماسالا', demoPrice: 115 },
      { id: 'hot-chocolate', name: 'هات چاکلت', demoPrice: 120 },
    ],
  },
  {
    id: 'cold',
    title: 'سرد',
    column: 'right',
    items: [
      { id: 'iced-latte', name: 'آیس لته', demoPrice: 140 },
      { id: 'iced-mocha', name: 'آیس موکا', demoPrice: 155 },
      { id: 'iced-americano', name: 'آیس آمریکانو', demoPrice: 110 },
    ],
  },
  {
    id: 'syrups',
    title: 'سیروپ ها',
    column: 'right',
    items: [
      { id: 'caramel', name: 'کارامل', demoPrice: 35 },
      { id: 'hazelnut', name: 'فندوق', demoPrice: 35 },
      { id: 'vanilla', name: 'وانیل', demoPrice: 35 },
      { id: 'chocolate', name: 'شکلات', demoPrice: 35 },
    ],
  },
  {
    id: 'omelettes',
    title: 'املت ها',
    column: 'left',
    items: [
      { id: 'tomato-omelette', name: 'املت گوجه فرنگی', demoPrice: 145 },
      { id: 'french-omelette', name: 'املت فرانسه', demoPrice: 165 },
      { id: 'bacon-omelette', name: 'املت بیکن', demoPrice: 210 },
      { id: 'sausage-omelette', name: 'املت سوسیس', demoPrice: 195 },
      { id: 'shapouri-omelette', name: 'املت شاپوری', demoPrice: 175 },
    ],
  },
  {
    id: 'fried-eggs',
    title: 'نیمرو ها',
    column: 'left',
    items: [
      { id: 'plain-egg', name: 'نیمرو ساده', demoPrice: 110 },
      { id: 'french-egg', name: 'نیمرو فرانسه', demoPrice: 145 },
      { id: 'spinach-egg', name: 'نیمرو اسفناج', demoPrice: 165 },
      { id: 'reval-special', name: 'ویژه روال', demoPrice: 225 },
      { id: 'roasted-cheese-omelette', name: 'املت پنیر براشته', demoPrice: 185 },
    ],
  },
  {
    id: 'snacks',
    title: 'میان وعده',
    column: 'left',
    items: [
      { id: 'bacon-snack', name: 'اسنک بیکن', demoPrice: 195 },
      { id: 'ham-snack', name: 'اسنک ژامبون', demoPrice: 175 },
      { id: 'chicken-snack', name: 'اسنک مرغ', demoPrice: 185 },
      { id: 'lentil-soup', name: 'عدسی', demoPrice: 120 },
      { id: 'beans', name: 'لوبیا', demoPrice: 125 },
    ],
  },
];

export type MenuPriceMap = Record<string, string>;

export function getDefaultMenuPrices(): MenuPriceMap {
  const map: MenuPriceMap = {};
  for (const cat of MENU_CATEGORIES) {
    for (const item of cat.items) {
      map[item.id] = String(item.demoPrice);
    }
  }
  return map;
}

export function loadMenuPrices(): MenuPriceMap {
  const defaults = getDefaultMenuPrices();
  try {
    const raw = window.localStorage.getItem(MENU_PRICE_STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object') return defaults;
    const merged: MenuPriceMap = { ...defaults };
    for (const [id, value] of Object.entries(parsed as Record<string, unknown>)) {
      if (id in merged && (typeof value === 'string' || typeof value === 'number')) {
        const clean = String(value).trim();
        if (clean.length > 0) merged[id] = clean;
      }
    }
    return merged;
  } catch {
    return defaults;
  }
}

export function saveMenuPrices(prices: MenuPriceMap): void {
  try {
    window.localStorage.setItem(MENU_PRICE_STORAGE_KEY, JSON.stringify(prices));
  } catch {
    // Ignore storage quota or private-mode failures.
  }
}

export function clearMenuPrices(): void {
  try {
    window.localStorage.removeItem(MENU_PRICE_STORAGE_KEY);
  } catch {
    // Ignore storage failures.
  }
}
