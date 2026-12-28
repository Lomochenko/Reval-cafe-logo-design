import { Maximize2 } from 'lucide-react';
import { CUP_MOCKUP, MockupAsset } from '../../data/brand';
import { MockupImage } from '../MockupImage';
import { SlideShell } from '../SlideShell';

interface CupMockupSlideProps {
  onOpenLightbox: (asset: MockupAsset) => void;
}

const CUP_SPECS = [
  { label: 'بدنه لیوان', value: 'کاغذ مات استخوانی' },
  { label: 'اسلیو', value: '#6B0F1A' },
  { label: 'چاپ لوگو', value: 'سفید خالص تک‌رنگ' },
  { label: 'درب', value: 'مشکی مات' },
];

export function CupMockupSlide({ onOpenLightbox }: CupMockupSlideProps) {
  return (
    <SlideShell
      number="۰۸"
      chapter="بسته‌بندی"
      title="لیوان و اسلیو بیرون‌بر"
      subtitle="چاپ سفید روی اسلیو قرمز گیلاسی (#6B0F1A)."
    >
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch min-h-0">
        <button
          type="button"
          onClick={() => onOpenLightbox(CUP_MOCKUP)}
          className="lg:col-span-8 group relative rounded-md overflow-hidden border border-[#E2DBD2] text-right bg-[#F2EDE6] min-h-[280px] focus-visible:outline-2 focus-visible:outline-[#6B0F1A]"
        >
          <MockupImage
            src={CUP_MOCKUP.src}
            alt={CUP_MOCKUP.title}
            fallbackTitle={CUP_MOCKUP.title}
            className="transition-transform duration-300 group-hover:scale-[1.02]"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent px-5 pt-10 pb-4 flex items-end justify-between gap-4">
            <div>
              <h2 className="text-base font-bold text-[#FAF6F0]">{CUP_MOCKUP.title}</h2>
              <p className="text-xs text-[#E6DDD8] mt-0.5">{CUP_MOCKUP.surfaceLabel}</p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs text-[#FAF6F0]/90 whitespace-nowrap shrink-0">
              <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>بزرگ‌نمایی</span>
            </span>
          </div>
        </button>

        <div className="lg:col-span-4 bg-[#F2EDE6] border border-[#E2DBD2] rounded-md p-6 flex flex-col justify-between gap-6">
          <div>
            <p className="text-xs text-[#6B0F1A] font-semibold mb-4">مشخصات چاپ</p>
            <dl className="divide-y divide-[#E2DBD2]">
              {CUP_SPECS.map((item) => (
                <div key={item.label} className="py-3 first:pt-0 last:pb-0">
                  <dt className="text-xs text-[#5C534E]">{item.label}</dt>
                  <dd className="mt-0.5 text-sm font-semibold text-[#1C1917]">
                    {item.value === '#6B0F1A' ? (
                      <>
                        <span className="ltr-code font-mono text-[#6B0F1A]">#6B0F1A</span> · قرمز گیلاسی
                      </>
                    ) : (
                      item.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <p className="text-xs text-[#5C534E] pt-3 border-t border-[#E2DBD2] leading-relaxed">
            {CUP_MOCKUP.specNote}
          </p>
        </div>
      </div>
    </SlideShell>
  );
}
