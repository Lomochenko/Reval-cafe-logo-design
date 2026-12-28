import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Check,
  Columns2,
  Download,
  Maximize2,
  Pencil,
  Printer,
  RotateCcw,
  Square,
  X,
} from 'lucide-react';
import {
  MENU_CATEGORIES,
  MENU_THEMES,
  MenuPriceMap,
  MenuThemeId,
  clearMenuPrices,
  getDefaultMenuPrices,
  getMenuTheme,
  loadMenuPrices,
  loadMenuTheme,
  saveMenuPrices,
  saveMenuTheme,
} from '../../data/menu';
import { downloadMenuA4Pdf, downloadMenuA4Png } from '../../utils/menuExport';
import { PaperMenuSheet } from '../PaperMenuSheet';
import { SlideShell } from '../SlideShell';

export function MenuSlide() {
  const [prices, setPrices] = useState<MenuPriceMap>(() => loadMenuPrices());
  const [selectedThemeId, setSelectedThemeId] = useState<MenuThemeId>(() => loadMenuTheme());
  const [viewMode, setViewMode] = useState<'compare' | 'single'>('compare');
  const [isEditing, setIsEditing] = useState(false);
  const [isZoomOpen, setIsZoomOpen] = useState(false);
  const [isDownloadingPng, setIsDownloadingPng] = useState(false);
  const [downloadedPng, setDownloadedPng] = useState(false);
  const [isDownloadingPdf, setIsDownloadingPdf] = useState(false);
  const [downloadedPdf, setDownloadedPdf] = useState(false);
  const [portalRoot, setPortalRoot] = useState<HTMLElement | null>(null);

  const activeTheme = getMenuTheme(selectedThemeId);

  useEffect(() => {
    setPortalRoot(document.getElementById('root'));
  }, []);

  useEffect(() => {
    if (!isZoomOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        setIsZoomOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [isZoomOpen]);

  const handleSelectTheme = (id: MenuThemeId) => {
    setSelectedThemeId(id);
    saveMenuTheme(id);
  };

  const handlePriceChange = (id: string, value: string) => {
    const cleaned = value.replace(/[^\d۰-۹]/g, '');
    setPrices((prev) => {
      const next = { ...prev, [id]: cleaned };
      saveMenuPrices(next);
      return next;
    });
  };

  const handleResetPrices = () => {
    clearMenuPrices();
    setPrices(getDefaultMenuPrices());
  };

  const handleToggleEdit = () => {
    if (!isEditing) {
      setIsEditing(true);
      setIsZoomOpen(true);
    } else {
      setIsEditing(false);
    }
  };

  const handleDownloadPng = async () => {
    setIsDownloadingPng(true);
    try {
      await downloadMenuA4Png(prices, activeTheme);
      setDownloadedPng(true);
      window.setTimeout(() => setDownloadedPng(false), 1800);
    } catch {
      setDownloadedPng(false);
    } finally {
      setIsDownloadingPng(false);
    }
  };

  const handleDownloadPdf = async () => {
    setIsDownloadingPdf(true);
    try {
      await downloadMenuA4Pdf(prices, activeTheme);
      setDownloadedPdf(true);
      window.setTimeout(() => setDownloadedPdf(false), 1800);
    } catch {
      setDownloadedPdf(false);
    } finally {
      setIsDownloadingPdf(false);
    }
  };

  const totalItems = MENU_CATEGORIES.reduce((sum, cat) => sum + cat.items.length, 0);

  return (
    <SlideShell
      number="۱۰"
      chapter="منو"
      title="منوی چاپی کافه روال"
      subtitle="دو گزینه رنگی A4 با قابلیت ویرایش قیمت و دانلود فایل چاپ."
      action={
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setViewMode((prev) => (prev === 'compare' ? 'single' : 'compare'))}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-[#E2DBD2] text-[#1C1917] hover:bg-[#F2EDE6] rounded-md transition-colors whitespace-nowrap shrink-0"
          >
            {viewMode === 'compare' ? (
              <>
                <Square className="w-3.5 h-3.5" aria-hidden="true" />
                <span>نمای تکی</span>
              </>
            ) : (
              <>
                <Columns2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>مقایسه دو رنگ</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleToggleEdit}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 ${
              isEditing
                ? 'bg-[#6B0F1A] border-[#6B0F1A] text-[#FAF6F0]'
                : 'border-[#E2DBD2] text-[#1C1917] hover:bg-[#F2EDE6]'
            }`}
          >
            {isEditing ? (
              <>
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                <span>اتمام ویرایش</span>
              </>
            ) : (
              <>
                <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                <span>ویرایش قیمت‌ها</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleDownloadPng}
            disabled={isDownloadingPng}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-[#E2DBD2] text-[#1C1917] hover:bg-[#F2EDE6] disabled:opacity-60 rounded-md transition-colors whitespace-nowrap shrink-0"
          >
            {downloadedPng ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#6B0F1A]" aria-hidden="true" />
                <span className="text-[#6B0F1A]">PNG دانلود شد</span>
              </>
            ) : (
              <>
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{isDownloadingPng ? 'در حال ساخت…' : 'دانلود PNG A4'}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleDownloadPdf}
            disabled={isDownloadingPdf}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-[#6B0F1A] text-[#FAF6F0] hover:bg-[#560B14] disabled:opacity-60 rounded-md transition-colors whitespace-nowrap shrink-0"
          >
            {downloadedPdf ? (
              <>
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                <span>فایل چاپ دانلود شد</span>
              </>
            ) : (
              <>
                <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{isDownloadingPdf ? 'در حال ساخت…' : 'فایل چاپ (PDF)'}</span>
              </>
            )}
          </button>
        </div>
      }
    >
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-stretch lg:min-h-0">
        {/* Menu stage: side-by-side comparison of Option 1 & Option 2, or single focused view */}
        {viewMode === 'compare' ? (
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5 min-h-[340px] lg:min-h-0">
            {MENU_THEMES.map((theme) => {
              const isSelected = theme.id === selectedThemeId;
              const matClass = theme.id === 'cherry' ? 'bg-[#6B0F1A]' : 'bg-[#8F1614]';
              return (
                <div
                  key={theme.id}
                  onClick={() => handleSelectTheme(theme.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault();
                      handleSelectTheme(theme.id);
                    }
                  }}
                  aria-pressed={isSelected}
                  aria-label={`انتخاب ${theme.optionLabel}: ${theme.name}`}
                  className={`${matClass} rounded-md p-3 sm:p-4 flex flex-col items-center justify-between gap-2.5 relative overflow-hidden cursor-pointer transition-all ${
                    isSelected
                      ? 'ring-2 ring-offset-2 ring-[#1C1917] shadow-md'
                      : 'opacity-90 hover:opacity-100'
                  }`}
                >
                  <div className="flex-1 w-full min-h-0 flex items-center justify-center">
                    <div className="h-full max-h-full max-w-full aspect-[210/297] flex items-center justify-center">
                      <PaperMenuSheet prices={prices} theme={theme} size="compact" />
                    </div>
                  </div>

                  <div className="w-full flex items-center justify-between gap-2 text-[#FAF6F0] shrink-0">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span
                        className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${
                          isSelected
                            ? 'bg-[#FAF6F0] text-[#1C1917]'
                            : 'border border-[#FAF6F0]/55'
                        }`}
                      >
                        {isSelected && <Check className="w-2.5 h-2.5 stroke-[3]" aria-hidden="true" />}
                      </span>
                      <span className="text-[11px] font-semibold truncate">
                        {theme.optionLabel}: {theme.name}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={(event) => {
                        event.stopPropagation();
                        handleSelectTheme(theme.id);
                        setIsZoomOpen(true);
                      }}
                      className="inline-flex items-center gap-1 px-2 py-1 text-[10px] font-medium bg-[#1C1917]/55 hover:bg-[#1C1917]/80 text-[#FAF6F0] rounded-sm transition-colors shrink-0"
                    >
                      <Maximize2 className="w-3 h-3" aria-hidden="true" />
                      <span>بزرگ‌نمایی</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div
            className={`lg:col-span-8 ${
              activeTheme.id === 'cherry' ? 'bg-[#6B0F1A]' : 'bg-[#8F1614]'
            } rounded-md p-4 sm:p-6 flex items-center justify-center relative overflow-hidden min-h-[340px] lg:min-h-0 transition-colors`}
          >
            <button
              type="button"
              onClick={() => setIsZoomOpen(true)}
              aria-label={`بزرگ‌نمایی و بررسی کامل منوی چاپی — ${activeTheme.name}`}
              className="group relative h-full max-h-full aspect-[210/297] rounded-xl flex items-center justify-center transition-transform duration-200 hover:scale-[1.015] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FAF6F0]"
            >
              <PaperMenuSheet prices={prices} theme={activeTheme} size="compact" />
            </button>

            <button
              type="button"
              onClick={() => setIsZoomOpen(true)}
              className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium bg-[#1C1917]/75 text-[#FAF6F0] hover:bg-[#1C1917] rounded-sm transition-colors whitespace-nowrap"
            >
              <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>بزرگ‌نمایی</span>
            </button>
          </div>
        )}

        {/* Minimal two-option color selector letting the menu designs stay prominent */}
        <div className="lg:col-span-4 flex flex-col justify-center gap-5">
          <div className="bg-[#F2EDE6] border border-[#E2DBD2] rounded-md p-5 space-y-3">
            <p className="text-xs text-[#6B0F1A] font-semibold">انتخاب نسخه رنگی</p>
            <div className="space-y-2.5" role="radiogroup" aria-label="انتخاب پالت رنگی منوی چاپی">
              {MENU_THEMES.map((theme) => {
                const isSelected = theme.id === selectedThemeId;
                const primarySwatch =
                  theme.id === 'cherry' ? 'bg-[#6B0F1A]' : 'bg-[#B41E1D]';
                const paperSwatch =
                  theme.id === 'cherry' ? 'bg-[#FBF9F5]' : 'bg-[#FCE8D2]';
                return (
                  <button
                    key={theme.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => handleSelectTheme(theme.id)}
                    className={`w-full text-right p-3 rounded-md border flex items-center justify-between gap-3 transition-colors ${
                      isSelected
                        ? 'bg-[#FBF9F5] border-[#6B0F1A] ring-1 ring-[#6B0F1A]/25'
                        : 'bg-[#FBF9F5]/55 border-[#E2DBD2] hover:bg-[#FBF9F5]'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="inline-flex overflow-hidden rounded-sm border border-[#1C1917]/15 shrink-0">
                        <span className={`w-4 h-7 ${primarySwatch}`} aria-hidden="true" />
                        <span className={`w-4 h-7 ${paperSwatch}`} aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-[#1C1917] truncate">
                          {theme.optionLabel} · {theme.name}
                        </p>
                        <p className="text-xs text-[#5C534E] font-mono ltr-code truncate">
                          {theme.paperHex} / {theme.primaryHex}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                        isSelected
                          ? 'bg-[#6B0F1A] text-[#FAF6F0]'
                          : 'border border-[#5C534E]/40'
                      }`}
                    >
                      {isSelected && <Check className="w-3 h-3 stroke-[2.5]" aria-hidden="true" />}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <p className="text-xs text-[#5C534E] tabular-nums px-1">
            ۶ دسته · {totalItems === 30 ? '۳۰' : totalItems} آیتم · فرمت استاندارد <span className="ltr-code font-mono">A4</span>
          </p>
        </div>
      </div>

      {/* Fullscreen interactive zoom & price-editing modal */}
      {isZoomOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`پیش‌نمایش کامل منوی چاپی کافه روال — ${activeTheme.name}`}
          className="fixed inset-0 z-50 bg-[#1C1917]/85 flex flex-col items-center p-4 sm:p-6 overflow-y-auto modal-enter"
          onClick={() => setIsZoomOpen(false)}
        >
          <div
            className="w-full max-w-[780px] flex flex-wrap items-center justify-between gap-3 mb-4 shrink-0"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex flex-wrap items-center gap-2">
              <div
                className="inline-flex items-center p-0.5 rounded-sm bg-[#FAF6F0]/10 border border-[#FAF6F0]/25"
                role="radiogroup"
                aria-label="تغییر رنگ منو"
              >
                {MENU_THEMES.map((theme) => {
                  const isSelected = theme.id === selectedThemeId;
                  return (
                    <button
                      key={theme.id}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => handleSelectTheme(theme.id)}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-[2px] transition-colors whitespace-nowrap ${
                        isSelected
                          ? 'bg-[#FAF6F0] text-[#1C1917]'
                          : 'text-[#FAF6F0]/85 hover:text-[#FAF6F0]'
                      }`}
                    >
                      <span
                        className={`w-2.5 h-2.5 rounded-full ${
                          theme.id === 'cherry' ? 'bg-[#6B0F1A]' : 'bg-[#B41E1D]'
                        }`}
                        aria-hidden="true"
                      />
                      <span>{theme.optionLabel}: {theme.name}</span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setIsEditing((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-sm border transition-colors whitespace-nowrap ${
                  isEditing
                    ? 'bg-[#6B0F1A] border-[#6B0F1A] text-[#FAF6F0]'
                    : 'bg-[#FAF6F0]/10 border-[#FAF6F0]/30 text-[#FAF6F0] hover:bg-[#FAF6F0]/20'
                }`}
              >
                <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{isEditing ? 'حالت ویرایش فعال' : 'ویرایش قیمت‌ها'}</span>
              </button>

              {isEditing && (
                <button
                  type="button"
                  onClick={handleResetPrices}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-sm border border-[#FAF6F0]/30 text-[#FAF6F0] hover:bg-[#FAF6F0]/15 transition-colors whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>بازنشانی قیمت‌های دمو</span>
                </button>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleDownloadPng}
                disabled={isDownloadingPng}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-sm border border-[#FAF6F0]/30 text-[#FAF6F0] hover:bg-[#FAF6F0]/15 disabled:opacity-60 transition-colors whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{downloadedPng ? 'دانلود شد' : isDownloadingPng ? 'در حال ساخت…' : 'PNG A4'}</span>
              </button>
              <button
                type="button"
                onClick={handleDownloadPdf}
                disabled={isDownloadingPdf}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-sm bg-[#6B0F1A] text-[#FAF6F0] hover:bg-[#560B14] disabled:opacity-60 transition-colors whitespace-nowrap"
              >
                <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{downloadedPdf ? 'دانلود شد' : isDownloadingPdf ? 'در حال ساخت…' : 'فایل چاپ (PDF)'}</span>
              </button>
              <button
                type="button"
                onClick={() => setIsZoomOpen(false)}
                aria-label="بستن پیش‌نمایش"
                className="p-1.5 text-[#FAF6F0] hover:bg-[#FAF6F0]/15 rounded-sm transition-colors"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div
            className="w-full max-w-[780px] shrink-0 pb-8"
            onClick={(event) => event.stopPropagation()}
          >
            <PaperMenuSheet
              prices={prices}
              theme={activeTheme}
              isEditing={isEditing}
              onPriceChange={handlePriceChange}
              size="expanded"
            />
          </div>
        </div>
      )}

      {/* Hidden isolated A4 print portal rendered directly under #root */}
      {portalRoot &&
        createPortal(
          <div id="reval-print-menu-root">
            <PaperMenuSheet prices={prices} theme={activeTheme} size="print" />
          </div>,
          portalRoot
        )}
    </SlideShell>
  );
}
