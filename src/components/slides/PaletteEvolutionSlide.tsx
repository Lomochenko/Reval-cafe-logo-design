import { useState } from 'react';
import { Check, Copy, Download } from 'lucide-react';
import { BRAND_COLORS, FINAL_LOGO } from '../../data/brand';
import { downloadColorPaletteSheet } from '../../utils/assetExport';
import { MaskedLogo } from '../MaskedLogo';
import { SlideShell } from '../SlideShell';

export function PaletteEvolutionSlide() {
  const [showBaselineCompare, setShowBaselineCompare] = useState(false);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [sheetDownloaded, setSheetDownloaded] = useState(false);

  const handleCopy = (hex: string) => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(hex).catch(() => {});
    }
    setCopiedHex(hex);
    window.setTimeout(() => setCopiedHex((prev) => (prev === hex ? null : prev)), 1800);
  };

  const handleDownloadSheet = () => {
    downloadColorPaletteSheet();
    setSheetDownloaded(true);
    window.setTimeout(() => setSheetDownloaded(false), 1800);
  };

  return (
    <SlideShell
      number="۰۵"
      chapter="پالت رنگی"
      title="سیستم رنگی برند"
      subtitle="قرمز گیلاسی (#6B0F1A) رنگ اصلی و امضای کافه روال است؛ در کنار بسترهای خنثی گرم برای خوانایی و وقار در تمام نقاط تماس."
      action={
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center p-1 bg-[#F2EDE6] border border-[#E2DBD2] rounded-md">
            <button
              type="button"
              onClick={() => setShowBaselineCompare(false)}
              className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 ${
                !showBaselineCompare
                  ? 'bg-[#FBF9F5] text-[#6B0F1A] shadow-xs'
                  : 'text-[#5C534E] hover:text-[#1C1917]'
              }`}
            >
              پالت نهایی
            </button>
            <button
              type="button"
              onClick={() => setShowBaselineCompare(true)}
              className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 ${
                showBaselineCompare
                  ? 'bg-[#FBF9F5] text-[#6B0F1A] shadow-xs'
                  : 'text-[#5C534E] hover:text-[#1C1917]'
              }`}
            >
              مقایسه با مرجع
            </button>
          </div>

          <button
            type="button"
            onClick={handleDownloadSheet}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#1C1917] border border-[#E2DBD2] hover:bg-[#F2EDE6] rounded-md transition-colors whitespace-nowrap shrink-0"
          >
            {sheetDownloaded ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#6B0F1A]" aria-hidden="true" />
                <span className="text-[#6B0F1A]">برگه دانلود شد</span>
              </>
            ) : (
              <>
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>دانلود کد رنگ‌ها</span>
              </>
            )}
          </button>
        </div>
      }
    >
      <div className="flex-1 flex flex-col gap-6 justify-between">
        <div
          className={`grid gap-0 rounded-md overflow-hidden border border-[#E2DBD2] min-h-[210px] lg:min-h-[235px] ${
            showBaselineCompare ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'
          }`}
        >
          <div className="bg-[#6B0F1A] text-[#FAF6F0] p-6 sm:p-8 flex flex-col justify-between">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs text-[#F2D2D6]">رنگ اصلی برند کافه روال</p>
                <h2 className="mt-0.5 text-xl sm:text-2xl font-bold">قرمز گیلاسی روال</h2>
              </div>
              <button
                type="button"
                onClick={() => handleCopy('#6B0F1A')}
                className="inline-flex items-center gap-1.5 font-mono text-xs text-[#FAF6F0] hover:bg-[#FAF6F0]/10 px-2.5 py-1 border border-[#FAF6F0]/35 rounded-sm transition-colors whitespace-nowrap shrink-0"
              >
                {copiedHex === '#6B0F1A' ? (
                  <>
                    <Check className="w-3 h-3" aria-hidden="true" />
                    <span>کپی شد</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" aria-hidden="true" />
                    <span className="ltr-code">#6B0F1A</span>
                  </>
                )}
              </button>
            </div>

            <div className="my-4 h-24 sm:h-28 flex items-center justify-center">
              <MaskedLogo
                src={FINAL_LOGO.src}
                alt="نشان نهایی کافه روال روی قرمز گیلاسی"
                color="#FFFFFF"
                className="max-h-full max-w-[220px] object-contain"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#F2D2D6]">
              <span className="ltr-code font-mono">RGB 107, 15, 26</span>
              <span>کنتراست ۱۱.۴ به ۱ با کرم · استاندارد AAA</span>
            </div>
          </div>

          {showBaselineCompare && (
            <div className="bg-[#470206] text-[#FAF6F0] p-6 sm:p-8 flex flex-col justify-between border-t sm:border-t-0 sm:border-r border-[#FAF6F0]/12">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs text-[#D9B9BC]">تن تیره‌تر اولیه (مرجع مقایسه)</p>
                  <h2 className="mt-0.5 text-xl sm:text-2xl font-bold">آلبالویی تیره</h2>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('#470206')}
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-[#FAF6F0]/90 hover:text-white px-2.5 py-1 border border-[#FAF6F0]/25 rounded-sm transition-colors whitespace-nowrap shrink-0"
                >
                  {copiedHex === '#470206' ? (
                    <>
                      <Check className="w-3 h-3" aria-hidden="true" />
                      <span>کپی شد</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" aria-hidden="true" />
                      <span className="ltr-code">#470206</span>
                    </>
                  )}
                </button>
              </div>

              <div className="my-4 h-24 sm:h-28 flex items-center justify-center">
                <MaskedLogo
                  src={FINAL_LOGO.src}
                  alt="نشان نهایی کافه روال روی آلبالویی تیره"
                  color="#FFFFFF"
                  className="max-h-full max-w-[220px] object-contain"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#D9B9BC]">
                <span className="ltr-code font-mono">RGB 71, 2, 6</span>
                <span>در سایه و پارچه متمایل به مشکی</span>
              </div>
            </div>
          )}
        </div>

        <div>
          <p className="text-xs text-[#5C534E] mb-3">
            مجموعه کامل رنگ‌های برند · برای کپی کد رنگ روی هر نمونه کلیک کنید
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {BRAND_COLORS.map((swatch) => {
              const isCopied = copiedHex === swatch.hex;
              return (
                <button
                  key={swatch.id}
                  type="button"
                  onClick={() => handleCopy(swatch.hex)}
                  className="group text-right flex flex-col focus-visible:outline-2 focus-visible:outline-[#6B0F1A] rounded-md"
                >
                  <div
                    className="h-14 w-full rounded-sm border border-[#E2DBD2] flex items-end justify-start p-2 transition-transform duration-150 group-hover:-translate-y-0.5"
                    style={{ backgroundColor: swatch.hex }}
                  >
                    <span
                      className="text-[11px] font-medium"
                      style={{ color: swatch.textColor }}
                    >
                      {isCopied ? (
                        'کپی شد'
                      ) : (
                        <span className="ltr-code font-mono">{swatch.hex}</span>
                      )}
                    </span>
                  </div>
                  <span className="mt-2 text-xs font-bold text-[#1C1917]">{swatch.name}</span>
                  <span className="text-[11px] text-[#5C534E]">{swatch.role}</span>
                  <span className="ltr-code font-mono text-[10px] text-[#5C534E] mt-0.5 text-right">
                    RGB {swatch.rgb}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </SlideShell>
  );
}
