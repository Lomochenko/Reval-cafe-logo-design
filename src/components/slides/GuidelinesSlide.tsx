import { useState } from 'react';
import { Check, Download, LayoutGrid, Link2 } from 'lucide-react';
import { FINAL_LOGO } from '../../data/brand';
import { downloadColorPaletteSheet, downloadLogoPng } from '../../utils/assetExport';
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
    channel: 'اسلیو لیوان بیرون‌بر',
    size: 'حداقل ۴.۵ سانتی‌متر',
    note: 'چاپ سفید خالص روی اسلیو کرافت #6B0F1A',
  },
  {
    channel: 'گلدوزی پیشبند باریستا',
    size: 'حداقل ۹.۵ سانتی‌متر',
    note: 'دوخت متراکم مستقیم روی پارچه کتان',
  },
];

const DOWNLOAD_ITEMS = [
  {
    id: 'white',
    label: 'PNG سفید (شفاف)',
    color: '#FFFFFF',
    filename: 'reval-logo-white-transparent.png',
  },
  {
    id: 'cherry',
    label: 'PNG گیلاسی (شفاف)',
    color: '#6B0F1A',
    filename: 'reval-logo-cherry-transparent.png',
  },
  {
    id: 'charcoal',
    label: 'PNG زغالی (شفاف)',
    color: '#1C1917',
    filename: 'reval-logo-charcoal-transparent.png',
  },
  {
    id: 'avatar',
    label: 'آواتار ۱۰۸۰×۱۰۸۰',
    color: '#FFFFFF',
    backgroundHex: '#6B0F1A',
    squareSize: 1080,
    filename: 'reval-avatar-cherry-1080.png',
  },
];

export function GuidelinesSlide({
  linkCopied,
  onCopyLink,
  onOpenOverview,
}: GuidelinesSlideProps) {
  const [doneKey, setDoneKey] = useState<string | null>(null);

  const triggerDownload = async (item: (typeof DOWNLOAD_ITEMS)[number]) => {
    try {
      await downloadLogoPng({
        src: FINAL_LOGO.src,
        color: item.color,
        filename: item.filename,
        backgroundHex: item.backgroundHex,
        squareSize: item.squareSize,
      });
      setDoneKey(item.id);
      window.setTimeout(() => setDoneKey((prev) => (prev === item.id ? null : prev)), 1800);
    } catch {
      setDoneKey(null);
    }
  };

  const triggerPaletteDownload = () => {
    downloadColorPaletteSheet();
    setDoneKey('palette');
    window.setTimeout(() => setDoneKey((prev) => (prev === 'palette' ? null : prev)), 1800);
  };

  return (
    <SlideShell
      number="۱۰"
      chapter="تحویل نهایی"
      title="استانداردها و دانلود فایل‌های برند"
      subtitle="حریم امن، حداقل ابعاد تولید و دانلود مستقیم تمام فایل‌های مورد نیاز چاپ، تابلو و تیم کافه روال."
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

        <div className="lg:col-span-7 flex flex-col justify-between gap-5">
          <div className="border-t border-[#E2DBD2] overflow-x-auto">
            <table className="w-full text-right border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#E2DBD2] text-xs text-[#5C534E]">
                  <th className="py-2 pl-4 font-medium">محل اجرا</th>
                  <th className="py-2 px-4 font-medium">حداقل عرض مجاز</th>
                  <th className="py-2 pr-4 font-medium">توصیه فنی</th>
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
            <h2 className="text-xs font-bold text-[#1C1917] mb-3">
              بسته دانلود مستقیم برای مشتری و چاپخانه
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {DOWNLOAD_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => triggerDownload(item)}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium text-[#1C1917] bg-[#F2EDE6] hover:bg-[#E9E2D8] border border-[#E2DBD2] rounded-md transition-colors whitespace-nowrap"
                >
                  {doneKey === item.id ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#6B0F1A]" aria-hidden="true" />
                      <span className="text-[#6B0F1A]">دانلود شد</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span className="truncate">{item.label}</span>
                    </>
                  )}
                </button>
              ))}
              <button
                type="button"
                onClick={triggerPaletteDownload}
                className="col-span-2 sm:col-span-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium text-[#1C1917] bg-[#F2EDE6] hover:bg-[#E9E2D8] border border-[#E2DBD2] rounded-md transition-colors whitespace-nowrap"
              >
                {doneKey === 'palette' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#6B0F1A]" aria-hidden="true" />
                    <span className="text-[#6B0F1A]">دانلود شد</span>
                  </>
                ) : (
                  <>
                    <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>برگه کد رنگ‌ها</span>
                  </>
                )}
              </button>
            </div>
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
