import { useState } from 'react';
import { LOGO_OPTIONS, SURFACE_PRESETS } from '../../data/brand';
import { MaskedLogo } from '../MaskedLogo';
import { SlideShell } from '../SlideShell';

type FilterMode = 'both' | 'option-a' | 'option-b';

export function LockupVariationsSlide() {
  const [filter, setFilter] = useState<FilterMode>('both');

  return (
    <SlideShell
      number="07"
      chapter="System Flexibility"
      title="Logo Variations & Lockups"
      subtitle="Seamless monochrome renders masked directly from your original artwork across approved brand grounds."
      action={
        <div
          role="tablist"
          aria-label="Select logo option"
          className="inline-flex items-center p-1 bg-[#F2EDE6] border border-[#E2DBD2] rounded-md"
        >
          {(
            [
              { id: 'both', label: 'Compare Both' },
              { id: 'option-a', label: 'Option A' },
              { id: 'option-b', label: 'Option B' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              role="tab"
              aria-selected={filter === tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 ${
                filter === tab.id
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
      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
        {SURFACE_PRESETS.map((preset) => (
          <div
            key={preset.id}
            className="rounded-md p-6 flex flex-col justify-between gap-4 border min-h-[190px]"
            style={{
              backgroundColor: preset.bgHex,
              borderColor: preset.borderHex,
              color: preset.textHex,
            }}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="font-display text-lg font-semibold leading-snug">
                  {preset.label}
                </h2>
                <p className="text-xs mt-0.5" style={{ color: preset.mutedHex }}>
                  {preset.subtitle} · <span className="font-mono">{preset.bgHex}</span>
                </p>
              </div>
              <span
                className="font-mono text-[11px] tabular-nums shrink-0"
                style={{ color: preset.mutedHex }}
              >
                Ink {preset.logoHex}
              </span>
            </div>

            <div
              className={`flex-1 flex items-center justify-center gap-6 sm:gap-10 py-2 ${
                filter === 'both' ? '' : 'max-w-[260px] mx-auto w-full'
              }`}
            >
              {filter !== 'option-b' && (
                <div className="flex-1 h-24 sm:h-28 flex items-center justify-center">
                  <MaskedLogo
                    src={LOGO_OPTIONS['option-a'].src}
                    alt={`Option A on ${preset.label}`}
                    color={preset.logoHex}
                    onDarkFallback={preset.id !== 'paper'}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
              )}
              {filter !== 'option-a' && (
                <div className="flex-1 h-24 sm:h-28 flex items-center justify-center">
                  <MaskedLogo
                    src={LOGO_OPTIONS['option-b'].src}
                    alt={`Option B on ${preset.label}`}
                    color={preset.logoHex}
                    onDarkFallback={preset.id !== 'paper'}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
              )}
            </div>

            <p className="text-xs leading-relaxed" style={{ color: preset.mutedHex }}>
              {preset.usageNote}
            </p>
          </div>
        ))}
      </div>
    </SlideShell>
  );
}
