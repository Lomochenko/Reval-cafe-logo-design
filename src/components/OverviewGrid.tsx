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
          <span className="text-[10px] tracking-wide text-[#E6CDD0]">Corporate Identity</span>
          <div className="flex items-center justify-center gap-3 flex-1 min-h-0">
            <MaskedLogo
              src={LOGO_OPTIONS['option-a'].src}
              alt=""
              color="#FFFFFF"
              className="h-14 w-auto object-contain"
            />
            <MaskedLogo
              src={LOGO_OPTIONS['option-b'].src}
              alt=""
              color="#FFFFFF"
              className="h-14 w-auto object-contain"
            />
          </div>
          <span className="font-display text-sm font-semibold">Reval Cafe</span>
        </div>
      );
    case 'context':
      return (
        <div className="w-full h-full bg-[#FBF9F5] p-4 flex flex-col justify-between">
          <div className="h-2 w-16 bg-[#6B0F1A]/80 rounded-[1px]" />
          <div className="grid grid-cols-3 gap-2 my-2">
            <div className="h-10 bg-[#F2EDE6] border border-[#E2DBD2]" />
            <div className="h-10 bg-[#F2EDE6] border border-[#E2DBD2]" />
            <div className="h-10 bg-[#F2EDE6] border border-[#E2DBD2]" />
          </div>
          <span className="text-[11px] text-[#5C534E]">Objectives & Scope</span>
        </div>
      );
    case 'palette':
      return (
        <div className="w-full h-full grid grid-cols-2">
          <div className="bg-[#470206] p-3 flex flex-col justify-end">
            <span className="font-mono text-[10px] text-[#FAF6F0]/80">#470206</span>
            <span className="text-[10px] text-[#FAF6F0]">Original</span>
          </div>
          <div className="bg-[#6B0F1A] p-3 flex flex-col justify-end">
            <span className="font-mono text-[10px] text-[#FAF6F0]/90">#6B0F1A</span>
            <span className="text-[10px] text-[#FAF6F0] font-medium">Refined</span>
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
            className="h-20 w-auto object-contain"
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
            className="h-20 w-auto object-contain"
          />
        </div>
      );
    case 'comparison':
      return (
        <div className="w-full h-full bg-[#FBF9F5] p-3 grid grid-cols-2 gap-2 items-center">
          <div className="h-full bg-[#6B0F1A] flex items-center justify-center p-2 rounded-sm">
            <MaskedLogo
              src={LOGO_OPTIONS['option-a'].src}
              alt=""
              color="#FFFFFF"
              className="h-12 w-auto object-contain"
            />
          </div>
          <div className="h-full bg-[#6B0F1A] flex items-center justify-center p-2 rounded-sm">
            <MaskedLogo
              src={LOGO_OPTIONS['option-b'].src}
              alt=""
              color="#FFFFFF"
              className="h-12 w-auto object-contain"
            />
          </div>
        </div>
      );
    case 'variations':
      return (
        <div className="w-full h-full grid grid-cols-2 grid-rows-2">
          <div className="bg-[#6B0F1A]" />
          <div className="bg-[#470206]" />
          <div className="bg-[#FBF9F5] border-t border-r border-[#E2DBD2]" />
          <div className="bg-[#1C1917]" />
        </div>
      );
    case 'storefronts':
      return (
        <div className="w-full h-full grid grid-cols-2 gap-0.5 bg-[#E2DBD2]">
          <MockupImage
            src={STOREFRONT_MOCKUPS[0].src}
            alt=""
            fallbackTitle="Option A Storefront"
          />
          <MockupImage
            src={STOREFRONT_MOCKUPS[1].src}
            alt=""
            fallbackTitle="Option B Storefront"
          />
        </div>
      );
    case 'apparel':
      return (
        <div className="w-full h-full grid grid-cols-3 gap-0.5 bg-[#E2DBD2]">
          <MockupImage src={APPAREL_MOCKUPS[0].src} alt="" fallbackTitle="Apron A" />
          <MockupImage src={APPAREL_MOCKUPS[1].src} alt="" fallbackTitle="Apron B" />
          <MockupImage src={APPAREL_MOCKUPS[2].src} alt="" fallbackTitle="Tote & Tee" />
        </div>
      );
    default:
      return (
        <div className="w-full h-full bg-[#F2EDE6] p-4 flex flex-col justify-between">
          <div className="flex gap-2">
            <div className="w-6 h-6 border border-dashed border-[#6B0F1A]" />
            <div className="flex-1 h-6 bg-[#E2DBD2]/70" />
          </div>
          <div className="space-y-1.5">
            <div className="h-2 w-4/5 bg-[#1C1917]/20" />
            <div className="h-2 w-3/5 bg-[#1C1917]/15" />
          </div>
          <span className="text-[10px] text-[#6B0F1A] font-medium">Rollout Ready</span>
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
            <p className="text-xs text-[#5C534E] tracking-wide mb-1">
              Reval Cafe · 10 Slides
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#1C1917]">
              Presentation Overview
            </h1>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#1C1917] border border-[#E2DBD2] rounded-md hover:bg-[#F2EDE6] transition-colors whitespace-nowrap shrink-0"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Slide</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-x-5 gap-y-7 pt-7">
          {SLIDES.map((slide, index) => {
            const isActive = index === currentIndex;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => onSelectSlide(index)}
                className="group text-left flex flex-col focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6B0F1A] rounded-md"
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
                    className={`font-mono text-xs tabular-nums ${
                      isActive ? 'text-[#6B0F1A] font-medium' : 'text-[#5C534E]'
                    }`}
                  >
                    {slide.number}
                  </span>
                  <span
                    className={`text-sm font-medium leading-snug transition-colors ${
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
