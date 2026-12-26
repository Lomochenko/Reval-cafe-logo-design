import { FINAL_LOGO, SURFACE_PRESETS } from '../../data/brand';
import { MaskedLogo } from '../MaskedLogo';
import { SlideShell } from '../SlideShell';

export function LockupVariationsSlide() {
  return (
    <SlideShell
      number="۰۶"
      chapter="انعطاف هویت"
      title="تنوع اجرا و پس‌زمینه‌ها"
      subtitle="پیش‌نمایش یکپارچه و بدون کادر اضافه نشان نهایی کافه روال روی چهار سطح رنگی مصوب برند."
    >
      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
        {SURFACE_PRESETS.map((preset) => (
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
              <span className="text-[11px] shrink-0" style={{ color: preset.mutedHex }}>
                رنگ لوگو <span className="ltr-code font-mono">{preset.logoHex}</span>
              </span>
            </div>

            <div className="flex-1 flex items-center justify-center py-2">
              <div className="w-full max-w-[240px] h-28 flex items-center justify-center">
                <MaskedLogo
                  src={FINAL_LOGO.src}
                  alt={`نشان نهایی کافه روال روی ${preset.label}`}
                  color={preset.logoHex}
                  onDarkFallback={preset.id !== 'paper'}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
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
