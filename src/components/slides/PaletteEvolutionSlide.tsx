import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { BRAND_COLORS, LOGO_OPTIONS } from '../../data/brand';
import { MaskedLogo } from '../MaskedLogo';
import { SlideShell } from '../SlideShell';

type CompareMode = 'split' | 'refined' | 'original';

export function PaletteEvolutionSlide() {
  const [compareMode, setCompareMode] = useState<CompareMode>('split');
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const handleCopy = (hex: string) => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(hex).catch(() => {});
    }
    setCopiedHex(hex);
    window.setTimeout(() => setCopiedHex((prev) => (prev === hex ? null : prev)), 1800);
  };

  return (
    <SlideShell
      number="03"
      chapter="Color System"
      title="Refined Cherry Palette"
      subtitle="A measured tonal shift from ultra-deep maroon (#470206) to rich cherry (#6B0F1A) for improved clarity and warmth."
      action={
        <div
          role="tablist"
          aria-label="Color comparison view"
          className="inline-flex items-center p-1 bg-[#F2EDE6] border border-[#E2DBD2] rounded-md"
        >
          {(
            [
              { id: 'split', label: 'Split View' },
              { id: 'refined', label: 'Refined #6B0F1A' },
              { id: 'original', label: 'Original #470206' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              role="tab"
              aria-selected={compareMode === tab.id}
              type="button"
              onClick={() => setCompareMode(tab.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 ${
                compareMode === tab.id
                  ? 'bg-[#FBF9F5] text-[#6B0F1A] shadow-xs'
                  : 'text-[#5C534E] hover:text-[#1C1917]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      }
    >
      <div className="flex-1 flex flex-col gap-6 justify-between">
        <div
          className={`grid gap-0 rounded-md overflow-hidden border border-[#E2DBD2] min-h-[210px] lg:min-h-[240px] ${
            compareMode === 'split' ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'
          }`}
        >
          {compareMode !== 'refined' && (
            <div className="bg-[#470206] text-[#FAF6F0] p-6 sm:p-7 flex flex-col justify-between">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs text-[#D9B9BC]">Previous Baseline</p>
                  <h2 className="mt-0.5 font-display text-xl font-semibold">Original Maroon</h2>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('#470206')}
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-[#FAF6F0]/90 hover:text-white px-2.5 py-1 border border-[#FAF6F0]/25 rounded-sm transition-colors whitespace-nowrap shrink-0"
                >
                  {copiedHex === '#470206' ? (
                    <>
                      <Check className="w-3 h-3" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" aria-hidden="true" />
                      <span>#470206</span>
                    </>
                  )}
                </button>
              </div>

              <div className="my-4 h-24 sm:h-28 flex items-center justify-center">
                <MaskedLogo
                  src={LOGO_OPTIONS['option-a'].src}
                  alt="Option A on original maroon background"
                  color="#FFFFFF"
                  className="max-h-full max-w-full object-contain"
                />
              </div>

              <div className="flex items-center justify-between text-xs text-[#D9B9BC] font-mono tabular-nums">
                <span>RGB 71, 2, 6</span>
                <span>Reads darker in shade</span>
              </div>
            </div>
          )}

          {compareMode !== 'original' && (
            <div className="bg-[#6B0F1A] text-[#FAF6F0] p-6 sm:p-7 flex flex-col justify-between">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs text-[#F2D2D6]">Recommended Brand Accent</p>
                  <h2 className="mt-0.5 font-display text-xl font-semibold">Refined Cherry</h2>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('#6B0F1A')}
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-[#FAF6F0] hover:bg-[#FAF6F0]/10 px-2.5 py-1 border border-[#FAF6F0]/35 rounded-sm transition-colors whitespace-nowrap shrink-0"
                >
                  {copiedHex === '#6B0F1A' ? (
                    <>
                      <Check className="w-3 h-3" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" aria-hidden="true" />
                      <span>#6B0F1A</span>
                    </>
                  )}
                </button>
              </div>

              <div className="my-4 h-24 sm:h-28 flex items-center justify-center">
                <MaskedLogo
                  src={LOGO_OPTIONS['option-a'].src}
                  alt="Option A on refined cherry background"
                  color="#FFFFFF"
                  className="max-h-full max-w-full object-contain"
                />
              </div>

              <div className="flex items-center justify-between text-xs text-[#F2D2D6] font-mono tabular-nums">
                <span>RGB 107, 15, 26</span>
                <span>11.4:1 contrast · AAA</span>
              </div>
            </div>
          )}
        </div>

        <div>
          <p className="text-xs text-[#5C534E] mb-3">
            Full Supporting Palette · Click any swatch to copy hex
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {BRAND_COLORS.map((swatch) => {
              const isCopied = copiedHex === swatch.hex;
              return (
                <button
                  key={swatch.id}
                  type="button"
                  onClick={() => handleCopy(swatch.hex)}
                  className="group text-left flex flex-col focus-visible:outline-2 focus-visible:outline-[#6B0F1A] rounded-md"
                >
                  <div
                    className="h-14 w-full rounded-sm border border-[#E2DBD2] flex items-end justify-end p-2 transition-transform duration-150 group-hover:-translate-y-0.5"
                    style={{ backgroundColor: swatch.hex }}
                  >
                    <span
                      className="font-mono text-[11px] tabular-nums"
                      style={{ color: swatch.textColor }}
                    >
                      {isCopied ? 'Copied' : swatch.hex}
                    </span>
                  </div>
                  <span className="mt-2 text-xs font-semibold text-[#1C1917]">{swatch.name}</span>
                  <span className="text-[11px] text-[#5C534E]">{swatch.role}</span>
                  <span className="font-mono text-[10px] tabular-nums text-[#5C534E] mt-0.5">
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
