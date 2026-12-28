import { useState } from 'react';
import { Check, Copy, Download } from 'lucide-react';
import { BRAND_COLORS, FINAL_LOGO } from '../../data/brand';
import { downloadColorPaletteSheet } from '../../utils/assetExport';
import { MaskedLogo } from '../MaskedLogo';
import { SlideShell } from '../SlideShell';

export function PaletteEvolutionSlide() {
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
      chapter="رنگ‌ها"
      title="سیستم رنگی برند"
      subtitle="قرمز گیلاسی (#6B0F1A) در کنار رنگ‌های گرم مکمل."
      action={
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
      }
    >
      <div className="flex-1 flex flex-col gap-6 justify-between lg:min-h-0">
        <div className="flex-1 rounded-md overflow-hidden border border-[#E2DBD2] bg-[#6B0F1A] text-[#FAF6F0] p-6 sm:p-8 flex flex-col justify-between min-h-[200px] lg:min-h-0">
          <div className="flex items-start justify-between gap-4 shrink-0">
            <div>
              <p className="text-xs text-[#F2D2D6]">رنگ اصلی برند</p>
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

          <div className="my-3 flex-1 min-h-0 flex items-center justify-center overflow-hidden">
            <MaskedLogo
              src={FINAL_LOGO.src}
              alt="نشان نهایی کافه روال روی قرمز گیلاسی"
              color="#FFFFFF"
              className="w-full h-full max-w-[240px] max-h-[140px] object-contain"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#F2D2D6] shrink-0">
            <span className="ltr-code font-mono">RGB 107, 15, 26</span>
            <span>کنتراست ۱۱.۴ به ۱ · AAA</span>
          </div>
        </div>

        <div className="shrink-0">
          <p className="text-xs text-[#5C534E] mb-3">
            برای کپی کد رنگ روی هر نمونه کلیک کنید
          </p>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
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
