import { useState } from 'react';
import { Check, Download } from 'lucide-react';
import { FINAL_LOGO } from '../../data/brand';
import { downloadLogoPng } from '../../utils/assetExport';
import { MaskedLogo } from '../MaskedLogo';
import { SlideShell } from '../SlideShell';

type ViewMode = 'final' | 'compare';
type SurfaceMode = 'cherry' | 'paper' | 'charcoal';

export function FinalLogoSlide() {
  const [viewMode, setViewMode] = useState<ViewMode>('final');
  const [surface, setSurface] = useState<SurfaceMode>('cherry');
  const [downloaded, setDownloaded] = useState<boolean>(false);

  const bgClass =
    surface === 'cherry'
      ? 'bg-[#6B0F1A] border-[#560B14] text-[#FAF6F0]'
      : surface === 'paper'
        ? 'bg-[#FBF9F5] border-[#E2DBD2] text-[#1C1917]'
        : 'bg-[#1C1917] border-[#1C1917] text-[#FAF6F0]';

  const inkColor = surface === 'paper' ? '#6B0F1A' : '#FFFFFF';
  const currentFilename =
    surface === 'cherry'
      ? 'reval-logo-white-transparent.png'
      : surface === 'paper'
        ? 'reval-logo-cherry-transparent.png'
        : 'reval-logo-charcoal-transparent.png';

  const handleDownloadCurrent = async () => {
    try {
      await downloadLogoPng({
        src: FINAL_LOGO.src,
        color: surface === 'charcoal' ? '#1C1917' : inkColor,
        filename: currentFilename,
      });
      setDownloaded(true);
      window.setTimeout(() => setDownloaded(false), 1800);
    } catch {
      setDownloaded(false);
    }
  };

  return (
    <SlideShell
      number="۰۴"
      chapter="لوگوی رسمی"
      title={`${FINAL_LOGO.title} — نسخه نهایی`}
      subtitle={FINAL_LOGO.tagline}
      action={
        <div className="inline-flex items-center p-1 bg-[#F2EDE6] border border-[#E2DBD2] rounded-md">
          <button
            type="button"
            onClick={() => setViewMode('final')}
            className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 ${
              viewMode === 'final'
                ? 'bg-[#FBF9F5] text-[#6B0F1A] shadow-xs'
                : 'text-[#5C534E] hover:text-[#1C1917]'
            }`}
          >
            نشان نهایی
          </button>
          <button
            type="button"
            onClick={() => setViewMode('compare')}
            className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 ${
              viewMode === 'compare'
                ? 'bg-[#FBF9F5] text-[#6B0F1A] shadow-xs'
                : 'text-[#5C534E] hover:text-[#1C1917]'
            }`}
          >
            مقایسه قبل و بعد
          </button>
        </div>
      }
    >
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch lg:min-h-0">
        <div className="lg:col-span-7 flex flex-col gap-3 lg:min-h-0">
          {viewMode === 'final' ? (
            <div
              className={`flex-1 rounded-md border flex items-center justify-center p-6 sm:p-10 transition-colors duration-200 overflow-hidden h-[240px] sm:h-[280px] lg:h-auto lg:min-h-0 ${bgClass}`}
            >
              <div className="w-full h-full max-w-[400px] max-h-[300px] flex items-center justify-center overflow-hidden">
                <MaskedLogo
                  src={FINAL_LOGO.src}
                  alt="نشان نهایی کافه روال با لبخند طبیعی و آرام"
                  color={inkColor}
                  onDarkFallback={surface !== 'paper'}
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
          ) : (
            <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4 lg:min-h-0">
              <div
                className={`rounded-md border p-4 sm:p-5 flex flex-col items-center gap-3 text-center transition-colors duration-200 overflow-hidden h-[240px] sm:h-[260px] lg:h-auto lg:min-h-0 ${bgClass}`}
              >
                <span className="text-xs opacity-75 shrink-0">قبل · نسخه اولیه</span>
                <div className="flex-1 w-full min-h-0 flex items-center justify-center overflow-hidden">
                  <MaskedLogo
                    src={FINAL_LOGO.previousSrc}
                    alt="نسخه اولیه بدون اصلاح لب"
                    color={inkColor}
                    onDarkFallback={surface !== 'paper'}
                    className="w-full h-full max-w-[240px] max-h-[200px] object-contain"
                  />
                </div>
                <span className="text-[11px] opacity-70 shrink-0">خط لب رو به پایین</span>
              </div>

              <div
                className={`rounded-md border p-4 sm:p-5 flex flex-col items-center gap-3 text-center transition-colors duration-200 overflow-hidden h-[240px] sm:h-[260px] lg:h-auto lg:min-h-0 ${bgClass}`}
              >
                <span className="text-xs font-semibold shrink-0">بعد · نسخه نهایی مصوب</span>
                <div className="flex-1 w-full min-h-0 flex items-center justify-center overflow-hidden">
                  <MaskedLogo
                    src={FINAL_LOGO.src}
                    alt="نسخه نهایی با لبخند طبیعی و آرام"
                    color={inkColor}
                    onDarkFallback={surface !== 'paper'}
                    className="w-full h-full max-w-[240px] max-h-[200px] object-contain"
                  />
                </div>
                <span className="text-[11px] opacity-90 shrink-0">لبخند طبیعی و آرام «روال»</span>
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1 shrink-0">
            <div className="inline-flex items-center gap-1 p-1 bg-[#F2EDE6] border border-[#E2DBD2] rounded-md">
              {(
                [
                  { id: 'cherry', label: 'قرمز گیلاسی' },
                  { id: 'paper', label: 'کاغذ روشن' },
                  { id: 'charcoal', label: 'زغالی' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSurface(item.id)}
                  className={`px-2.5 py-1 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 ${
                    surface === item.id
                      ? 'bg-[#FBF9F5] text-[#6B0F1A] shadow-xs'
                      : 'text-[#5C534E] hover:text-[#1C1917]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleDownloadCurrent}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-[#1C1917] border border-[#E2DBD2] hover:bg-[#F2EDE6] rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              {downloaded ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#6B0F1A]" aria-hidden="true" />
                  <span className="text-[#6B0F1A]">فایل PNG دانلود شد</span>
                </>
              ) : (
                <>
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>دانلود PNG شفاف</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col justify-between gap-6">
          <div className="space-y-5">
            <div>
              <p className="text-xs text-[#6B0F1A] font-semibold mb-1.5">
                {FINAL_LOGO.visualFocus}
              </p>
              <p className="text-sm sm:text-[15px] leading-[1.85] text-[#5C534E]">
                {FINAL_LOGO.description}
              </p>
            </div>

            <div className="pt-5 border-t border-[#E2DBD2]">
              <h2 className="text-xs font-bold text-[#1C1917] mb-3">
                ویژگی‌های نسخه نهایی
              </h2>
              <ul className="space-y-2.5 text-sm text-[#5C534E] leading-[1.75]">
                {FINAL_LOGO.traits.map((trait) => (
                  <li key={trait}>{trait}</li>
                ))}
              </ul>
            </div>

            <div className="pt-5 border-t border-[#E2DBD2]">
              <h2 className="text-xs font-bold text-[#1C1917] mb-2">
                کاربردهای کلیدی
              </h2>
              <p className="text-sm text-[#5C534E] leading-relaxed">
                {FINAL_LOGO.bestFor.join(' · ')}
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-[#E2DBD2] flex items-center justify-between text-xs text-[#5C534E]">
            <span>وضعیت نشان تجاری</span>
            <span className="text-[#6B0F1A] font-semibold">نشان رسمی نهایی</span>
          </div>
        </div>
      </div>
    </SlideShell>
  );
}
