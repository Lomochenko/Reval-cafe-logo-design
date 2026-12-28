import { useState } from 'react';
import { Check, Download } from 'lucide-react';
import { FINAL_LOGO } from '../../data/brand';
import { downloadLogoPng } from '../../utils/assetExport';
import { MaskedLogo } from '../MaskedLogo';
import { SlideShell } from '../SlideShell';

type SurfaceMode = 'cherry' | 'paper' | 'charcoal';

export function FinalLogoSlide() {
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
      ? 'reval-logo-cherry-bg.png'
      : surface === 'paper'
        ? 'reval-logo-cherry-transparent.png'
        : 'reval-logo-charcoal-bg.png';

  const handleDownloadCurrent = async () => {
    try {
      await downloadLogoPng({
        src: FINAL_LOGO.src,
        color: inkColor,
        filename: currentFilename,
        backgroundHex:
          surface === 'cherry' ? '#6B0F1A' : surface === 'charcoal' ? '#1C1917' : undefined,
        minWidth: 2400,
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
      chapter="لوگو"
      title="نشان رسمی کافه روال"
    >
      <div className="flex-1 flex flex-col gap-4 lg:min-h-0">
        <div
          className={`flex-1 rounded-md border flex items-center justify-center p-8 sm:p-12 transition-colors duration-200 overflow-hidden min-h-[260px] lg:min-h-0 ${bgClass}`}
        >
          <div className="w-full h-full max-w-[460px] max-h-[340px] flex items-center justify-center overflow-hidden">
            <MaskedLogo
              src={FINAL_LOGO.src}
              alt="نشان رسمی کافه روال"
              color={inkColor}
              onDarkFallback={surface !== 'paper'}
              className="w-full h-full object-contain"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 shrink-0">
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
                className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 ${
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
                <span>دانلود PNG</span>
              </>
            )}
          </button>
        </div>
      </div>
    </SlideShell>
  );
}
