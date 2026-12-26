import { Check, LayoutGrid, Link2 } from 'lucide-react';
import { FINAL_LOGO } from '../../data/brand';
import { MaskedLogo } from '../MaskedLogo';
import { SlideShell } from '../SlideShell';

interface GuidelinesSlideProps {
  linkCopied: boolean;
  onCopyLink: () => void;
  onOpenOverview: () => void;
}

const MINIMUM_SIZES = [
  {
    channel: 'تابلو سردر و نمای اصلی',
    size: 'حداقل ۶۰ سانتی‌متر',
    note: 'حروف برجسته سفید یا آلومینیوم مات',
  },
  {
    channel: 'استیکر وینیل شیشه',
    size: 'حداقل ۲۴ سانتی‌متر',
    note: 'برش دقیق وینیل مات سفید بدون کادر',
  },
  {
    channel: 'گلدوزی پیشبند باریستا',
    size: 'حداقل ۹.۵ سانتی‌متر',
    note: 'دوخت متراکم مستقیم روی پارچه کتان',
  },
  {
    channel: 'پروفایل دیجیتال و آیکون',
    size: 'حداقل ۴۸ پیکسل',
    note: 'فقط با کنتراست کامل روی گیلاسی یا سفید',
  },
];

const DO_RULES = [
  'همیشه اطراف نشان رسمی حریم امن معادل ارتفاع حروف «RE» را خالی نگه دارید.',
  'نشان تجاری را بدون کادر مربعی تیره، به‌صورت شفاف روی پس‌زمینه‌های مصوب بنشانید.',
  'کد رنگ #6B0F1A را پیش از تولید انبوه با نمونه چاپ و نخ گلدوزی تطبیق دهید.',
];

export function GuidelinesSlide({
  linkCopied,
  onCopyLink,
  onOpenOverview,
}: GuidelinesSlideProps) {
  return (
    <SlideShell
      number="۰۹"
      chapter="راهنمای تولید"
      title="استانداردها و جمع‌بندی نهایی"
      subtitle="اصول اجرایی نشان رسمی کافه روال در چاپ، محیط و فضای دیجیتال؛ آماده اشتراک‌گذاری و شروع تولید."
    >
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-5 flex flex-col justify-between gap-5">
          <div className="flex-1 bg-[#F2EDE6] border border-[#E2DBD2] rounded-md p-6 sm:p-8 flex flex-col items-center justify-center">
            <div className="relative p-8 sm:p-9 border border-dashed border-[#6B0F1A]/65 rounded-sm bg-[#6B0F1A]">
              <span className="absolute top-1.5 left-1/2 -translate-x-1/2 text-[10px] text-[#F2D2D6] whitespace-nowrap">
                حریم امن ۱ برابر
              </span>
              <span className="absolute bottom-1.5 left-1/2 -translate-x-1/2 text-[10px] text-[#F2D2D6] whitespace-nowrap">
                بدون برش یا تغییر تناسب
              </span>
              <div className="h-28 w-52 flex items-center justify-center">
                <MaskedLogo
                  src={FINAL_LOGO.src}
                  alt="نمودار حریم امن نشان رسمی کافه روال"
                  color="#FFFFFF"
                  className="max-h-full max-w-full object-contain"
                />
              </div>
            </div>
            <p className="mt-4 text-xs sm:text-sm text-[#5C534E] text-center max-w-sm leading-[1.8]">
              فاصله خالی در چهار طرف نشان تجاری نباید از ارتفاع حروف{' '}
              <span className="ltr-code font-bold text-[#1C1917]">RE</span> کمتر باشد.
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col justify-between gap-6">
          <div className="border-t border-[#E2DBD2] overflow-x-auto">
            <table className="w-full text-right border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#E2DBD2] text-xs text-[#5C534E]">
                  <th className="py-2.5 pl-4 font-medium">محل اجرا</th>
                  <th className="py-2.5 px-4 font-medium">حداقل عرض مجاز</th>
                  <th className="py-2.5 pr-4 font-medium">توصیه فنی</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2DBD2]">
                {MINIMUM_SIZES.map((row) => (
                  <tr key={row.channel}>
                    <td className="py-2.5 pl-4 font-semibold text-[#1C1917]">{row.channel}</td>
                    <td className="py-2.5 px-4 text-xs font-semibold text-[#6B0F1A] whitespace-nowrap">
                      {row.size}
                    </td>
                    <td className="py-2.5 pr-4 text-xs sm:text-sm text-[#5C534E]">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="pt-4 border-t border-[#E2DBD2]">
            <h2 className="text-xs font-bold text-[#1C1917] mb-2.5">
              سه اصل طلایی اجرا
            </h2>
            <ol className="space-y-2 text-sm text-[#5C534E] leading-[1.75]">
              {DO_RULES.map((rule, index) => (
                <li key={rule} className="flex gap-3">
                  <span className="font-bold text-[#6B0F1A] tabular-nums shrink-0">
                    ۰{index + 1}
                  </span>
                  <span>{rule}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="bg-[#6B0F1A] text-[#FAF6F0] rounded-md p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-sm font-bold">هویت بصری کافه روال آماده تولید است</h3>
              <p className="text-xs text-[#E6CDD0] mt-0.5">
                لینک این ارائه نهایی را مستقیماً با تیم و مجریان چاپ به اشتراک بگذارید.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={onCopyLink}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-[#FAF6F0] text-[#6B0F1A] hover:bg-white rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                {linkCopied ? (
                  <>
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>لینک کپی شد</span>
                  </>
                ) : (
                  <>
                    <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>کپی لینک</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={onOpenOverview}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#FAF6F0] border border-[#FAF6F0]/35 hover:bg-[#FAF6F0]/10 rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
                <span>مرور اسلایدها</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </SlideShell>
  );
}
