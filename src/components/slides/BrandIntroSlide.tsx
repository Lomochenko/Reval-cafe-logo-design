import { BRAND_PILLARS } from '../../data/brand';
import { SlideShell } from '../SlideShell';

const BRAND_ATTRIBUTES = [
  { label: 'لحن برند', value: 'صمیمی، بااعتمادبه‌نفس و خوش‌مشرب' },
  { label: 'سبک بصری', value: 'رتروی مدرن با تایپوگرافی قدرتمند' },
  { label: 'امضای رنگی', value: 'قرمز گیلاسی (#6B0F1A) در کنار کاغذ استخوانی' },
  { label: 'تجربه فضا', value: 'گرم، آراسته، صمیمی و به‌یادماندنی' },
];

export function BrandIntroSlide() {
  return (
    <SlideShell
      number="۰۲"
      chapter="شناخت برند"
      title="معرفی برند کافه روال"
      subtitle="پیش از بررسی دو اتود لوگو، ابتدا نگاه می‌کنیم که کافه روال چیست، چه حسی می‌خواهد بسازد و چرا این سبک طراحی انتخاب شده است."
    >
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-between gap-6">
          <div className="bg-[#6B0F1A] text-[#FAF6F0] rounded-md p-6 sm:p-8">
            <p className="text-xs text-[#E6CDD0] mb-2">ایده مرکزی برند</p>
            <p className="text-lg sm:text-xl lg:text-[1.45rem] font-semibold leading-[1.8]">
              «کافه روال یک عادت دلنشین روزانه است؛ جایی که کیفیت قهوه تخصصی با صمیمیت، شخصیت و لبخندی باوقار گره می‌خورد.»
            </p>
          </div>

          <div className="divide-y divide-[#E2DBD2]">
            {BRAND_PILLARS.map((pillar) => (
              <div key={pillar.number} className="py-4 first:pt-0 last:pb-0 flex gap-4 sm:gap-5">
                <span className="text-sm font-bold text-[#6B0F1A] pt-0.5 tabular-nums shrink-0">
                  {pillar.number}
                </span>
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-[#1C1917]">
                    {pillar.title}
                  </h2>
                  <p className="mt-1 text-sm leading-[1.8] text-[#5C534E]">
                    {pillar.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 bg-[#F2EDE6] border border-[#E2DBD2] rounded-md p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div>
            <p className="text-xs text-[#5C534E] mb-4">شناسنامه شخصیت برند</p>
            <dl className="divide-y divide-[#E2DBD2]">
              {BRAND_ATTRIBUTES.map((attr) => (
                <div key={attr.label} className="py-3.5 first:pt-0 last:pb-0">
                  <dt className="text-xs text-[#6B0F1A] font-medium">{attr.label}</dt>
                  <dd className="mt-1 text-sm sm:text-[15px] font-semibold text-[#1C1917] leading-relaxed">
                    {attr.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <p className="text-xs text-[#5C534E] leading-[1.8] pt-4 border-t border-[#E2DBD2]">
            هدف این طراحی آن است که وقتی مشتری نام «کافه روال» را می‌شنود یا از کنار مغازه عبور می‌کند، یک تصویر واحد، گرم و بی‌رقیب در ذهن او ثبت شود.
          </p>
        </div>
      </div>
    </SlideShell>
  );
}
