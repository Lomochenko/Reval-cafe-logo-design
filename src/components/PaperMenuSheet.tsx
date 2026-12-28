import { toFaDigits } from '../data/brand';
import {
  MENU_CATEGORIES,
  MENU_THEMES,
  MenuCategory,
  MenuPriceMap,
  MenuTheme,
} from '../data/menu';
import { MaskedLogo } from './MaskedLogo';

const MENU_FOOTER_LOGO_SRC = '/assets/aistudio/reval-logo-cherry-bg_1__be5507e0.png';

interface PaperMenuSheetProps {
  prices: MenuPriceMap;
  theme?: MenuTheme;
  isEditing?: boolean;
  onPriceChange?: (id: string, value: string) => void;
  size?: 'compact' | 'expanded' | 'print';
  className?: string;
}

function MenuCategoryBlock({
  category,
  prices,
  isEditing,
  onPriceChange,
  size,
}: {
  category: MenuCategory;
  prices: MenuPriceMap;
  isEditing: boolean;
  onPriceChange?: (id: string, value: string) => void;
  size: 'compact' | 'expanded' | 'print';
}) {
  const isCompact = size === 'compact';
  const isPrint = size === 'print';

  return (
    <section
      className={
        isPrint
          ? 'mb-[9.5mm] last:mb-0'
          : 'mb-[4.52cqw] last:mb-0'
      }
    >
      <h3
        className={`font-menu-fa font-bold text-[var(--menu-primary)] border-b border-[var(--menu-divider)] leading-[1.2] ${
          isPrint
            ? 'text-[20.5pt] pb-[2.6mm] mb-[3.2mm]'
            : 'text-[3.44cqw] pb-[1.24cqw] mb-[1.52cqw]'
        }`}
      >
        {category.title}
      </h3>

      <ul>
        {category.items.map((item) => {
          const rawPrice = prices[item.id] ?? String(item.demoPrice);
          return (
            <li
              key={item.id}
              className={`flex items-center justify-between gap-[1.4cqw] text-[var(--menu-primary)] leading-[1.2] ${
                isPrint
                  ? 'h-[7.6mm] text-[14.5pt] gap-[3mm]'
                  : 'h-[3.62cqw] text-[2.44cqw]'
              }`}
            >
              <span className="font-menu-fa whitespace-nowrap">{item.name}</span>

              <span
                aria-hidden="true"
                className="flex-1 border-b border-dotted border-[var(--menu-dotted)] translate-y-[0.15em] min-w-[6px]"
              />

              {isEditing && onPriceChange ? (
                <input
                  type="text"
                  inputMode="numeric"
                  aria-label={`قیمت ${item.name}`}
                  value={rawPrice}
                  onChange={(event) => onPriceChange(item.id, event.target.value)}
                  className={`font-sans tabular-nums text-left bg-white/80 text-[var(--menu-primary)] border border-[var(--menu-primary)]/40 rounded-[2px] focus-visible:outline-2 focus-visible:outline-[var(--menu-primary)] ${
                    isCompact
                      ? 'w-10 px-1 py-0 text-[9px]'
                      : 'w-14 px-1.5 py-0.5 text-xs sm:text-sm'
                  }`}
                />
              ) : (
                <span className="font-menu-fa tabular-nums shrink-0 text-[var(--menu-primary)]">
                  {toFaDigits(rawPrice)}
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export function PaperMenuSheet({
  prices,
  theme = MENU_THEMES[0],
  isEditing = false,
  onPriceChange,
  size = 'compact',
  className = '',
}: PaperMenuSheetProps) {
  const rightCategories = MENU_CATEGORIES.filter((cat) => cat.column === 'right');
  const leftCategories = MENU_CATEGORIES.filter((cat) => cat.column === 'left');
  const isCompact = size === 'compact';
  const isPrint = size === 'print';

  return (
    <article
      dir="rtl"
      data-menu-theme={theme.id}
      aria-label={`منوی چاپی کافه روال — ${theme.name}`}
      className={`@container aspect-[210/297] bg-[var(--menu-paper)] text-[var(--menu-primary)] flex flex-col justify-between select-none overflow-hidden box-border ${
        isPrint
          ? 'w-[210mm] h-[297mm] px-[16mm] pt-[14mm] pb-[14mm] rounded-[7mm] border border-[var(--menu-border)]'
          : isCompact
            ? 'w-full h-full px-[7.62cqw] pt-[6.67cqw] pb-[6.67cqw] rounded-xl shadow-[0_18px_48px_rgba(28,8,10,0.42)]'
            : 'w-full px-[7.62cqw] pt-[6.67cqw] pb-[6.67cqw] rounded-2xl shadow-[0_24px_60px_rgba(28,8,10,0.4)]'
      } ${className}`}
    >
      {/* Full-width bold condensed English MENU wordmark cropped tightly to glyph cap+baseline so top margin is exact */}
      <div
        dir="ltr"
        className={`w-full flex items-center justify-center shrink-0 ${
          isPrint ? 'mb-[9mm]' : 'mb-[4.29cqw]'
        }`}
      >
        <svg
          viewBox="0 0 600 176"
          className="w-full h-auto block overflow-visible"
          role="img"
          aria-label="MENU"
        >
          <text
            x="300"
            y="174"
            textAnchor="middle"
            fill="var(--menu-primary)"
            fontFamily="Barlow Condensed, Impact, sans-serif"
            fontWeight="800"
            fontSize="248"
            letterSpacing="4"
          >
            MENU
          </text>
        </svg>
      </div>

      {/* Balanced 2-column RTL menu grid (15 items right, 15 items left, 14mm standard gutter) */}
      <div
        className={`flex-1 grid grid-cols-2 items-start ${
          isPrint ? 'gap-x-[14mm]' : 'gap-x-[6.67cqw]'
        }`}
      >
        <div className="min-w-0">
          {rightCategories.map((cat) => (
            <MenuCategoryBlock
              key={cat.id}
              category={cat}
              prices={prices}
              isEditing={isEditing}
              onPriceChange={onPriceChange}
              size={size}
            />
          ))}
        </div>

        <div className="min-w-0">
          {leftCategories.map((cat) => (
            <MenuCategoryBlock
              key={cat.id}
              category={cat}
              prices={prices}
              isEditing={isEditing}
              onPriceChange={onPriceChange}
              size={size}
            />
          ))}
        </div>
      </div>

      {/* Compact rounded primary-color pill sitting at exact same 14mm bottom margin as top MENU */}
      <footer
        className={`w-fit mx-auto bg-[var(--menu-primary)] text-[var(--menu-on-primary)] flex items-center justify-center shrink-0 ${
          isPrint
            ? 'px-[8.5mm] py-[4.5mm] gap-[7.5mm] rounded-[5.5mm]'
            : 'px-[4.05cqw] py-[2.14cqw] gap-[3.57cqw] rounded-[2.62cqw]'
        }`}
      >
        <div
          className={`font-menu-fa flex flex-col items-center justify-center text-center whitespace-nowrap shrink-0 ${
            isPrint
              ? 'text-[19pt] leading-[1.16]'
              : 'text-[3.19cqw] leading-[1.16]'
          }`}
        >
          <span>با کافه روال</span>
          <span>همه چی رواله</span>
        </div>

        <div
          className={`flex items-center justify-center shrink-0 ${
            isPrint ? 'h-[16mm]' : 'h-[7.62cqw]'
          }`}
        >
          <MaskedLogo
            src={MENU_FOOTER_LOGO_SRC}
            alt="لوگوی کافه روال"
            color={theme.onPrimaryHex}
            onDarkFallback={false}
            className="h-full w-auto object-contain"
          />
        </div>
      </footer>
    </article>
  );
}
