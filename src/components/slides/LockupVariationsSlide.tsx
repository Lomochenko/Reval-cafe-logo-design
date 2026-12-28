import { useState } from 'react';
import { Check, Download } from 'lucide-react';
import { FINAL_LOGO, SURFACE_PRESETS, SurfacePreset } from '../../data/brand';
import { downloadLogoPng, downloadLogoSvg } from '../../utils/assetExport';
import { MaskedLogo } from '../MaskedLogo';
import { SlideShell } from '../SlideShell';

export function LockupVariationsSlide() {
  const [downloadedId, setDownloadedId] = useState<string | null>(null);

  const markDone = (key: string) => {
    setDownloadedId(key);
    window.setTimeout(() => setDownloadedId((prev) => (prev === key ? null : prev)), 1800);
  };

  const handleDownloadPng = async (preset: SurfacePreset) => {
    try {
      const isTransparent = preset.id === 'transparent';
      await downloadLogoPng({
        src: FINAL_LOGO.src,
        color: preset.logoHex,
        filename: preset.downloadFilename,
        backgroundHex: isTransparent ? undefined : preset.bgHex,
        minWidth: 2400,
      });
      markDone(`${preset.id}-png`);
    } catch {
      setDownloadedId(null);
    }
  };

  const handleDownloadSvg = async (preset: SurfacePreset) => {
    try {
      const isTransparent = preset.id === 'transparent';
      const svgFilename =
        preset.id === 'cherry'
          ? 'reval-logo-cherry-bg.svg'
          : preset.id === 'charcoal'
            ? 'reval-logo-charcoal-bg.svg'
            : 'reval-logo-print-cut-vector.svg';
      await downloadLogoSvg({
        src: FINAL_LOGO.src,
        color: preset.logoHex,
        filename: svgFilename,
        backgroundHex: isTransparent ? undefined : preset.bgHex,
      });
      markDone(`${preset.id}-svg`);
    } catch {
      setDownloadedId(null);
    }
  };

  return (
    <SlideShell
      number="۰۶"
      chapter="فایل‌ها"
      title="نسخه‌های قابل دانلود لوگو"
      subtitle="PNG با وضوح بالا و وکتور SVG آماده چاپ و برش."
    >
      <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch lg:min-h-0">
        {SURFACE_PRESETS.map((preset) => {
          const isTransparent = preset.id === 'transparent';
          const isPngDone = downloadedId === `${preset.id}-png`;
          const isSvgDone = downloadedId === `${preset.id}-svg`;

          return (
            <div
              key={preset.id}
              className={`rounded-md p-6 flex flex-col justify-between gap-4 border overflow-hidden lg:min-h-0 ${
                isTransparent
                  ? 'bg-[#FBF9F5] bg-[conic-gradient(#EBE5DC_90deg,#FBF9F5_90deg_180deg,#EBE5DC_180deg_270deg,#FBF9F5_270deg)] bg-[length:16px_16px]'
                  : ''
              }`}
              style={{
                backgroundColor: isTransparent ? undefined : preset.bgHex,
                borderColor: preset.borderHex,
                color: preset.textHex,
              }}
            >
              <div className="shrink-0">
                <h2 className="text-lg font-bold leading-snug">{preset.label}</h2>
                <p className="text-xs mt-1" style={{ color: preset.mutedHex }}>
                  {preset.subtitle}
                  {!isTransparent && (
                    <>
                      {' · '}
                      <span className="ltr-code font-mono">{preset.bgHex}</span>
                    </>
                  )}
                </p>
              </div>

              <div className="flex-1 min-h-[140px] lg:min-h-0 flex items-center justify-center py-2 overflow-hidden">
                <div className="w-full h-full max-w-[260px] max-h-[190px] flex items-center justify-center overflow-hidden">
                  <MaskedLogo
                    src={FINAL_LOGO.src}
                    alt={`نشان نهایی کافه روال — ${preset.label}`}
                    color={preset.logoHex}
                    onDarkFallback={!isTransparent}
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>

              <div
                className="space-y-3 pt-3 border-t shrink-0"
                style={{ borderColor: preset.borderHex }}
              >
                <p className="text-xs leading-relaxed" style={{ color: preset.mutedHex }}>
                  {preset.usageNote}
                </p>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => handleDownloadPng(preset)}
                    className={`inline-flex items-center justify-center gap-1.5 px-2.5 py-2 text-xs font-medium rounded-sm border transition-colors whitespace-nowrap ${
                      isTransparent
                        ? 'bg-[#FBF9F5] border-[#D4CBC0] text-[#1C1917] hover:bg-[#F2EDE6]'
                        : 'border-[#FAF6F0]/30 text-[#FAF6F0] hover:bg-[#FAF6F0]/10'
                    }`}
                  >
                    {isPngDone ? (
                      <>
                        <Check
                          className={`w-3.5 h-3.5 ${isTransparent ? 'text-[#6B0F1A]' : ''}`}
                          aria-hidden="true"
                        />
                        <span className={isTransparent ? 'text-[#6B0F1A]' : ''}>دانلود شد</span>
                      </>
                    ) : (
                      <>
                        <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{preset.downloadLabel}</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDownloadSvg(preset)}
                    className={`inline-flex items-center justify-center gap-1.5 px-2.5 py-2 text-xs font-semibold rounded-sm border transition-colors whitespace-nowrap ${
                      isTransparent
                        ? 'bg-[#6B0F1A] border-[#6B0F1A] text-[#FAF6F0] hover:bg-[#560B14]'
                        : 'bg-[#FAF6F0] border-[#FAF6F0] text-[#1C1917] hover:bg-white'
                    }`}
                  >
                    {isSvgDone ? (
                      <>
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>دانلود شد</span>
                      </>
                    ) : (
                      <>
                        <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{isTransparent ? 'SVG چاپ و برش' : 'دانلود SVG'}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </SlideShell>
  );
}
