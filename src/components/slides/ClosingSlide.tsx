import { Check, LayoutGrid, Link2 } from 'lucide-react';
import { LOGO_OPTIONS } from '../../data/brand';
import { MaskedLogo } from '../MaskedLogo';

interface ClosingSlideProps {
  linkCopied: boolean;
  onCopyLink: () => void;
  onOpenOverview: () => void;
}

const NEXT_STEPS = [
  {
    number: '۰۱',
    title: 'اشتراک‌گذاری با تیم',
    body: 'ارسال این لینک واحد برای همه مدیران و همکاران کافه روال جهت بررسی راحت روی موبایل و دسکتاپ.',
  },
  {
    number: '۰۲',
    title: 'انتخاب نشان اصلی',
    body: 'جمع‌بندی درباره انتخاب اتود الف (بانوی جوان) یا اتود ب (مادربزرگ رترو) یا استفاده ترکیبی از هر دو در مرچ.',
  },
  {
    number: '۰۳',
    title: 'تایید رنگ و آغاز تولید',
    body: 'تطبیق نهایی کد رنگ #6B0F1A با پیمانکار تابلو و کارگاه گلدوزی و شروع تولید اقلام رسمی.',
  },
];

export function ClosingSlide({
  linkCopied,
  onCopyLink,
  onOpenOverview,
}: ClosingSlideProps) {
  return (
    <div className="w-full h-full bg-[#6B0F1A] text-[#FAF6F0] px-6 sm:px-10 lg:px-16 py-8 lg:py-12 flex flex-col justify-between overflow-y-auto">
      <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#FAF6F0]/15 text-xs text-[#E6CDD0]">
        <span>۱۲ · جمع‌بندی و گام‌های بعدی</span>
        <span className="ltr-code font-medium">Reval Cafe</span>
      </div>

      <div className="my-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7">
          <h1 className="text-3xl sm:text-4xl lg:text-[2.7rem] font-extrabold leading-[1.25] text-[#FAF6F0]">
            انتخاب نهایی با صدای تیم کافه روال
          </h1>
          <p className="mt-4 text-sm sm:text-base leading-[1.9] text-[#EED9DC] max-w-xl">
            هر دو اتود هویت بصری کافه روال آماده اجرا در تمام نقاط تماس فیزیکی و دیجیتال هستند. دیدگاه شما درباره شخصیت و حس هر نشان، مسیر آینده برند را شکل می‌دهد.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onCopyLink}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-[#FAF6F0] text-[#6B0F1A] hover:bg-white rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              {linkCopied ? (
                <>
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>لینک ارائه کپی شد</span>
                </>
              ) : (
                <>
                  <Link2 className="w-4 h-4" aria-hidden="true" />
                  <span>کپی لینک اشتراک‌گذاری</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onOpenOverview}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#FAF6F0] border border-[#FAF6F0]/35 hover:bg-[#FAF6F0]/10 rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              <LayoutGrid className="w-4 h-4" aria-hidden="true" />
              <span>مرور دوباره اسلایدها</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 grid grid-cols-2 gap-4">
          <div className="bg-[#560B14] border border-[#FAF6F0]/12 rounded-md p-5 flex flex-col items-center text-center">
            <div className="h-24 w-full flex items-center justify-center">
              <MaskedLogo
                src={LOGO_OPTIONS['option-a'].src}
                alt="اتود الف"
                color="#FFFFFF"
                className="max-h-full max-w-full object-contain"
              />
            </div>
            <span className="mt-3 text-xs text-[#E6CDD0]">اتود الف · بانوی جوان</span>
          </div>
          <div className="bg-[#560B14] border border-[#FAF6F0]/12 rounded-md p-5 flex flex-col items-center text-center">
            <div className="h-24 w-full flex items-center justify-center">
              <MaskedLogo
                src={LOGO_OPTIONS['option-b'].src}
                alt="اتود ب"
                color="#FFFFFF"
                className="max-h-full max-w-full object-contain"
              />
            </div>
            <span className="mt-3 text-xs text-[#E6CDD0]">اتود ب · مادربزرگ رترو</span>
          </div>
        </div>
      </div>

      <div className="pt-6 border-t border-[#FAF6F0]/15 grid grid-cols-1 md:grid-cols-3 gap-6">
        {NEXT_STEPS.map((step) => (
          <div key={step.number}>
            <div className="flex items-center gap-2 text-xs text-[#E6CDD0]">
              <span className="font-bold text-[#FAF6F0]">{step.number}</span>
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-[#FAF6F0]">{step.title}</span>
            </div>
            <p className="mt-1.5 text-xs sm:text-sm leading-[1.8] text-[#EED9DC]">
              {step.body}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
