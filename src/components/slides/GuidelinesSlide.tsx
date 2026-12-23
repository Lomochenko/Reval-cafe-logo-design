import { LOGO_OPTIONS } from '../../data/brand';
import { MaskedLogo } from '../MaskedLogo';
import { SlideShell } from '../SlideShell';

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
  'همیشه اطراف لوگو حریم امن معادل ارتفاع حروف «RE» را خالی نگه دارید.',
  'نشان تجاری را بدون کادر مربعی تیره، به‌صورت شفاف روی پس‌زمینه‌های مصوب بنشانید.',
  'کد رنگ #6B0F1A را پیش از تولید انبوه با نمونه چاپ و نخ گلدوزی تطبیق دهید.',
];

export function GuidelinesSlide() {
  return (
    <SlideShell
      number="۱۱"
      chapter="راهنمای کاربرد"
      title="استانداردهای اجرایی لوگو"
      subtitle="اصول ساده برای حفظ زیبایی، خوانایی و یکپارچگی هویت بصری کافه روال در چاپ، محیط و فضای دیجیتال."
    >
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-5 bg-[#F2EDE6] border border-[#E2DBD2] rounded-md p-6 sm:p-8 flex flex-col items-center justify-center">
          <div className="relative p-8 sm:p-10 border border-dashed border-[#6B0F1A]/65 rounded-sm bg-[#6B0F1A]">
            <span className="absolute top-1.5 left-1/2 -translate-x-1/2 text-[10px] text-[#F2D2D6] whitespace-nowrap">
              حریم امن ۱ برابر
            </span>
            <span className="absolute bottom-1.5 left-1/2 -translate-x-1/2 text-[10px] text-[#F2D2D6] whitespace-nowrap">
              بدون برش یا تغییر تناسب
            </span>
            <div className="h-28 w-52 flex items-center justify-center">
              <MaskedLogo
                src={LOGO_OPTIONS['option-a'].src}
                alt="نمودار حریم امن لوگو کافه روال"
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
                    <td className="py-3 pl-4 font-semibold text-[#1C1917]">{row.channel}</td>
                    <td className="py-3 px-4 text-xs font-semibold text-[#6B0F1A] whitespace-nowrap">
                      {row.size}
                    </td>
                    <td className="py-3 pr-4 text-xs sm:text-sm text-[#5C534E]">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="pt-5 border-t border-[#E2DBD2]">
            <h2 className="text-xs font-bold text-[#1C1917] mb-3">
              سه اصل طلایی اجرا
            </h2>
            <ol className="space-y-2.5 text-sm text-[#5C534E] leading-[1.8]">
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
        </div>
      </div>
    </SlideShell>
  );
}
