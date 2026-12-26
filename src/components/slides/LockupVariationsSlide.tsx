import { useState } from 'react';
import { Check, Download } from 'lucide-react';
import { FINAL_LOGO, SURFACE_PRESETS, SurfacePreset } from '../../data/brand';
import { downloadLogoPng } from '../../utils/assetExport';
import { MaskedLogo } from '../MaskedLogo';
import { SlideShell } from '../SlideShell';

export function LockupVariationsSlide() {
  const [downloadedId, setDownloadedId] = useState<string | null>(null);

  const handleDownload = async (preset: SurfacePreset) => {
    try {
      const exportColor = preset.id === 'charcoal' ? '#1C1917' : preset.logoHex;
      await downloadLogoPng({
        src: FINAL_LOGO.src,
        color: exportColor,
        filename: preset.downloadFilename,
        backgroundHex: preset.downloadSquareSize ? preset.bgHex : undefined,
        squareSize: preset.downloadSquareSize,
      });
      setDownloadedId(preset.id);
      window.setTimeout(() => setDownloadedId((prev) => (prev === preset.id ? null : prev)), 1800);
    } catch {
      setDownloadedId(null);
    }
  };

  return (
    <SlideShell
      number="۰۶"
      chapter="بسته برند"
      title="تنوع اجرا و دانلود لوگو"
      subtitle="نسخه‌های آماده چاپ و دیجیتال نشان نهایی کافه روال. هر فایل با یک کلیک با کیفیت بالا ذخیره می‌شود."
    >
      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
        {SURFACE_PRESETS.map((preset) => {
          const isPaper = preset.id === 'paper';
          const isDownloaded = downloadedId === preset.id;
          return (
            <div
              key={preset.id}
              className="rounded-md p-6 flex flex-col justify-between gap-4 border min-h-[195px]"
              style={{
                backgroundColor: preset.bgHex,
                borderColor: preset.borderHex,
                color: preset.textHex,
              }}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-lg font-bold leading-snug">{preset.label}</h2>
                  <p className="text-xs mt-0.5" style={{ color: preset.mutedHex }}>
                    {preset.subtitle} · <span className="ltr-code font-mono">{preset.bgHex}</span>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleDownload(preset)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-sm border transition-colors whitespace-nowrap shrink-0 ${
                    isPaper
                      ? 'border-[#E2DBD2] text-[#1C1917] hover:bg-[#F2EDE6]'
                      : 'border-[#FAF6F0]/30 text-[#FAF6F0] hover:bg-[#FAF6F0]/10'
                  }`}
                >
                  {isDownloaded ? (
                    <>
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>دانلود شد</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{preset.downloadLabel}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex-1 flex items-center justify-center py-2">
                <div className="w-full max-w-[240px] h-28 flex items-center justify-center">
                  <MaskedLogo
                    src={FINAL_LOGO.src}
                    alt={`نشان نهایی کافه روال روی ${preset.label}`}
                    color={preset.logoHex}
                    onDarkFallback={!isPaper}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
              </div>

              <p className="text-xs leading-relaxed" style={{ color: preset.mutedHex }}>
                {preset.usageNote}
              </p>
            </div>
          );
        })}
      </div>
    </SlideShell>
  );
}
