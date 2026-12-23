import { ArrowLeft } from 'lucide-react';
import { LOGO_OPTIONS } from '../../data/brand';
import { MaskedLogo } from '../MaskedLogo';

interface CoverSlideProps {
  onStart: () => void;
  onOpenOverview: () => void;
}

export function CoverSlide({ onStart, onOpenOverview }: CoverSlideProps) {
  return (
    <div className="w-full h-full grid grid-cols-1 lg:grid-cols-12 bg-[#6B0F1A] text-[#FAF6F0] overflow-y-auto">
      <div className="lg:col-span-7 flex flex-col justify-between p-8 sm:p-12 lg:p-16">
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#E6CDD0]">
          <span>کافه روال</span>
          <span aria-hidden="true">·</span>
          <span className="ltr-code font-medium">Reval Cafe</span>
          <span aria-hidden="true">·</span>
          <span>معرفی برند و طراحی لوگو</span>
        </div>

        <div className="py-10 lg:py-0 max-w-xl">
          <h1 className="text-3xl sm:text-5xl lg:text-[3.1rem] font-extrabold leading-[1.2] tracking-tight text-[#FAF6F0]">
            هویت بصری و طراحی لوگو کافه روال
          </h1>
          <p className="mt-5 text-base sm:text-[17px] leading-[1.85] text-[#EED9DC]">
            آشنایی با شخصیت برند کافه روال، فلسفه طراحی نشان تجاری، بررسی برابر دو اتود پیشنهادی لوگو و مشاهده اجرای واقعی آن‌ها روی سردر، شیشه، پیشبند و یونیفرم تیم.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onStart}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-[#FAF6F0] text-[#6B0F1A] hover:bg-white rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              <span>شروع ارائه</span>
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onOpenOverview}
              className="px-2 py-2 text-sm font-medium text-[#FAF6F0] border-b border-[#FAF6F0]/40 hover:border-[#FAF6F0] transition-colors whitespace-nowrap shrink-0"
            >
              مشاهده ۱۲ اسلاید
            </button>
          </div>
        </div>

        <div className="pt-6 border-t border-[#FAF6F0]/15 grid grid-cols-3 gap-6 max-w-lg text-xs">
          <div>
            <p className="text-[#E6CDD0]">اتودهای نهایی</p>
            <p className="mt-1 text-sm font-semibold text-[#FAF6F0]">اتود الف و ب</p>
          </div>
          <div>
            <p className="text-[#E6CDD0]">رنگ امضا</p>
            <p className="mt-1 ltr-code font-mono text-sm text-[#FAF6F0]">#6B0F1A</p>
          </div>
          <div>
            <p className="text-[#E6CDD0]">مخاطب ارائه</p>
            <p className="mt-1 text-sm font-semibold text-[#FAF6F0]">تیم کافه روال</p>
          </div>
        </div>
      </div>

      <div className="lg:col-span-5 bg-[#560B14] border-t lg:border-t-0 lg:border-r border-[#FAF6F0]/12 p-8 sm:p-12 flex flex-col justify-center gap-8">
        <div className="flex flex-col items-center text-center pb-8 border-b border-[#FAF6F0]/12">
          <div className="h-32 sm:h-36 w-full max-w-[260px] flex items-center justify-center">
            <MaskedLogo
              src={LOGO_OPTIONS['option-a'].src}
              alt="اتود الف کافه روال — بانوی جوان با روسری"
              color="#FFFFFF"
              className="max-h-full max-w-full object-contain"
            />
          </div>
          <p className="mt-4 text-xs text-[#E6CDD0]">
            اتود الف · بانوی جوان با روسری
          </p>
        </div>

        <div className="flex flex-col items-center text-center">
          <div className="h-32 sm:h-36 w-full max-w-[260px] flex items-center justify-center">
            <MaskedLogo
              src={LOGO_OPTIONS['option-b'].src}
              alt="اتود ب کافه روال — مادربزرگ رترو"
              color="#FFFFFF"
              className="max-h-full max-w-full object-contain"
            />
          </div>
          <p className="mt-4 text-xs text-[#E6CDD0]">
            اتود ب · مادربزرگ رترو
          </p>
        </div>
      </div>
    </div>
  );
}
