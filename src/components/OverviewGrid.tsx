import { X } from 'lucide-react';
import {
  APPAREL_MOCKUPS,
  LOGO_OPTIONS,
  SLIDES,
  STOREFRONT_MOCKUPS,
  SlideDefinition,
} from '../data/brand';
import { MaskedLogo } from './MaskedLogo';
import { MockupImage } from './MockupImage';

interface OverviewGridProps {
  currentIndex: number;
  onSelectSlide: (index: number) => void;
  onClose: () => void;
}

function SlideThumbnailVisual({ slide }: { slide: SlideDefinition }) {
  switch (slide.id) {
    case 'cover':
      return (
        <div className="w-full h-full bg-[#6B0F1A] p-4 flex flex-col justify-between text-[#FAF6F0]">
          <span className="text-[10px] text-[#E6CDD0]">هویت بصری و طراحی لوگو</span>
          <div className="flex items-center justify-center gap-3 flex-1 min-h-0">
            <MaskedLogo
              src={LOGO_OPTIONS['option-a'].src}
              alt=""
              color="#FFFFFF"
              className="h-12 w-auto object-contain"
            />
            <MaskedLogo
              src={LOGO_OPTIONS['option-b'].src}
              alt=""
              color="#FFFFFF"
              className="h-12 w-auto object-contain"
            />
          </div>
          <span className="text-xs font-bold">کافه روال</span>
        </div>
      );
    case 'brand-intro':
      return (
        <div className="w-full h-full bg-[#FBF9F5] p-3.5 flex flex-col justify-between">
          <div className="h-2 w-16 bg-[#6B0F1A]/85 rounded-[1px]" />
          <div className="grid grid-cols-3 gap-1.5 my-2">
            <div className="h-10 bg-[#F2EDE6] border border-[#E2DBD2] rounded-[2px]" />
            <div className="h-10 bg-[#F2EDE6] border border-[#E2DBD2] rounded-[2px]" />
            <div className="h-10 bg-[#F2EDE6] border border-[#E2DBD2] rounded-[2px]" />
          </div>
          <span className="text-[10px] text-[#5C534E]">اصالت · شخصیت · گرمی</span>
        </div>
      );
    case 'logo-concept':
      return (
        <div className="w-full h-full bg-[#F2EDE6] p-3.5 grid grid-cols-2 gap-2 items-center">
          <div className="space-y-1.5">
            <div className="h-2 w-4/5 bg-[#6B0F1A]/70 rounded-[1px]" />
            <div className="h-2 w-full bg-[#1C1917]/20 rounded-[1px]" />
            <div className="h-2 w-3/4 bg-[#1C1917]/15 rounded-[1px]" />
          </div>
          <div className="h-full bg-[#6B0F1A] rounded-[2px] flex items-center justify-center p-2">
            <MaskedLogo
              src={LOGO_OPTIONS['option-a'].src}
              alt=""
              color="#FFFFFF"
              className="h-12 w-auto object-contain"
            />
          </div>
        </div>
      );
    case 'option-a':
      return (
        <div className="w-full h-full bg-[#6B0F1A] flex items-center justify-center p-4">
          <MaskedLogo
            src={LOGO_OPTIONS['option-a'].src}
            alt=""
            color="#FFFFFF"
            className="h-16 w-auto object-contain"
          />
        </div>
      );
    case 'option-b':
      return (
        <div className="w-full h-full bg-[#6B0F1A] flex items-center justify-center p-4">
          <MaskedLogo
            src={LOGO_OPTIONS['option-b'].src}
            alt=""
            color="#FFFFFF"
            className="h-16 w-auto object-contain"
          />
        </div>
      );
    case 'comparison':
      return (
        <div className="w-full h-full bg-[#FBF9F5] p-3 grid grid-cols-2 gap-2 items-center">
          <div className="h-full bg-[#6B0F1A] flex items-center justify-center p-2 rounded-[2px]">
            <MaskedLogo
              src={LOGO_OPTIONS['option-a'].src}
              alt=""
              color="#FFFFFF"
              className="h-11 w-auto object-contain"
            />
          </div>
          <div className="h-full bg-[#6B0F1A] flex items-center justify-center p-2 rounded-[2px]">
            <MaskedLogo
              src={LOGO_OPTIONS['option-b'].src}
              alt=""
              color="#FFFFFF"
              className="h-11 w-auto object-contain"
            />
          </div>
        </div>
      );
    case 'palette':
      return (
        <div className="w-full h-full grid grid-cols-5">
          <div className="col-span-2 bg-[#6B0F1A] p-2.5 flex items-end">
            <span className="ltr-code font-mono text-[9px] text-[#FAF6F0]">#6B0F1A</span>
          </div>
          <div className="bg-[#FBF9F5] border-l border-[#E2DBD2]" />
          <div className="bg-[#F2EDE6] border-l border-[#E2DBD2]" />
          <div className="bg-[#1C1917]" />
        </div>
      );
    case 'variations':
      return (
        <div className="w-full h-full grid grid-cols-2 grid-rows-2">
          <div className="bg-[#6B0F1A]" />
          <div className="bg-[#FBF9F5] border-b border-r border-[#E2DBD2]" />
          <div className="bg-[#1C1917]" />
          <div className="bg-[#470206]" />
        </div>
      );
    case 'storefronts':
      return (
        <div className="w-full h-full grid grid-cols-2 gap-0.5 bg-[#E2DBD2]">
          <MockupImage src={STOREFRONT_MOCKUPS[0].src} alt="" fallbackTitle="سردر اتود الف" />
          <MockupImage src={STOREFRONT_MOCKUPS[1].src} alt="" fallbackTitle="سردر اتود ب" />
        </div>
      );
    case 'apparel':
      return (
        <div className="w-full h-full grid grid-cols-3 gap-0.5 bg-[#E2DBD2]">
          <MockupImage src={APPAREL_MOCKUPS[0].src} alt="" fallbackTitle="پیشبند الف" />
          <MockupImage src={APPAREL_MOCKUPS[1].src} alt="" fallbackTitle="پیشبند ب" />
          <MockupImage src={APPAREL_MOCKUPS[2].src} alt="" fallbackTitle="ساک و یونیفرم" />
        </div>
      );
    case 'guidelines':
      return (
        <div className="w-full h-full bg-[#F2EDE6] p-3.5 flex flex-col justify-between">
          <div className="flex items-center gap-2">
            <div className="w-9 h-7 border border-dashed border-[#6B0F1A] bg-[#6B0F1A]/10" />
            <div className="flex-1 space-y-1">
              <div className="h-1.5 w-full bg-[#1C1917]/20" />
              <div className="h-1.5 w-2/3 bg-[#1C1917]/15" />
            </div>
          </div>
          <span className="text-[10px] text-[#5C534E]">حریم امن و ابعاد</span>
        </div>
      );
    default:
      return (
        <div className="w-full h-full bg-[#6B0F1A] p-3.5 flex flex-col justify-center items-center text-center text-[#FAF6F0]">
          <span className="text-xs font-bold">جمع‌بندی نهایی</span>
          <span className="text-[10px] text-[#E6CDD0] mt-1">انتخاب اتود الف یا ب</span>
        </div>
      );
  }
}

export function OverviewGrid({ currentIndex, onSelectSlide, onClose }: OverviewGridProps) {
  return (
    <div className="w-full h-full overflow-y-auto bg-[#FBF9F5] px-6 sm:px-10 lg:px-12 py-8 slide-enter">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between gap-4 pb-5 border-b border-[#E2DBD2]">
          <div>
            <p className="text-xs text-[#5C534E] mb-1">کافه روال · ۱۲ اسلاید</p>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#1C1917]">
              نمای کلی ارائه
            </h1>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#1C1917] border border-[#E2DBD2] rounded-md hover:bg-[#F2EDE6] transition-colors whitespace-nowrap shrink-0"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
            <span>بازگشت به اسلاید</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-7 pt-7">
          {SLIDES.map((slide, index) => {
            const isActive = index === currentIndex;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => onSelectSlide(index)}
                className="group text-right flex flex-col focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6B0F1A] rounded-md"
              >
                <div
                  className={`w-full aspect-[16/10] overflow-hidden rounded-md border transition-all duration-200 ${
                    isActive
                      ? 'border-[#6B0F1A] ring-2 ring-[#6B0F1A]/20'
                      : 'border-[#E2DBD2] group-hover:border-[#6B0F1A]/60'
                  }`}
                >
                  <SlideThumbnailVisual slide={slide} />
                </div>
                <div className="mt-2.5 flex items-baseline gap-2">
                  <span
                    className={`text-xs tabular-nums ${
                      isActive ? 'text-[#6B0F1A] font-bold' : 'text-[#5C534E]'
                    }`}
                  >
                    {slide.number}
                  </span>
                  <span
                    className={`text-sm font-semibold leading-snug transition-colors ${
                      isActive
                        ? 'text-[#6B0F1A]'
                        : 'text-[#1C1917] group-hover:text-[#6B0F1A]'
                    }`}
                  >
                    {slide.title}
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-[#5C534E] leading-relaxed line-clamp-2">
                  {slide.chapter} · {slide.summary}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
