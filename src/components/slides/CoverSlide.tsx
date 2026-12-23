import { ArrowRight } from 'lucide-react';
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
        <div className="flex items-center gap-2 text-xs tracking-wide text-[#E6CDD0]">
          <span>Reval Cafe</span>
          <span aria-hidden="true">·</span>
          <span>Brand Identity Presentation</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums">2026</span>
        </div>

        <div className="py-10 lg:py-0 max-w-xl">
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold leading-[1.08] tracking-tight text-[#FAF6F0]">
            A Refined Cherry Identity for Reval Cafe
          </h1>
          <p className="mt-5 text-base sm:text-[17px] leading-relaxed text-[#EED9DC]">
            Introducing our lifted rich cherry palette alongside two equal mascot logo directions, presented across real-world cafe signage, window decals, and team uniforms.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onStart}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-[#FAF6F0] text-[#6B0F1A] hover:bg-white rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              <span>Begin Presentation</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onOpenOverview}
              className="px-2 py-2 text-sm font-medium text-[#FAF6F0] border-b border-[#FAF6F0]/40 hover:border-[#FAF6F0] transition-colors whitespace-nowrap shrink-0"
            >
              View All 10 Slides
            </button>
          </div>
        </div>

        <div className="pt-6 border-t border-[#FAF6F0]/15 grid grid-cols-3 gap-6 max-w-lg text-xs">
          <div>
            <p className="text-[#E6CDD0]">Primary Accent</p>
            <p className="mt-1 font-mono tabular-nums text-sm text-[#FAF6F0]">#6B0F1A</p>
          </div>
          <div>
            <p className="text-[#E6CDD0]">Logo Directions</p>
            <p className="mt-1 text-sm text-[#FAF6F0]">Option A &amp; B</p>
          </div>
          <div>
            <p className="text-[#E6CDD0]">Audience</p>
            <p className="mt-1 text-sm text-[#FAF6F0]">Internal Team</p>
          </div>
        </div>
      </div>

      <div className="lg:col-span-5 bg-[#560B14] border-t lg:border-t-0 lg:border-l border-[#FAF6F0]/12 p-8 sm:p-12 flex flex-col justify-center gap-8">
        <div className="flex flex-col items-center text-center pb-8 border-b border-[#FAF6F0]/12">
          <div className="h-32 sm:h-36 w-full max-w-[260px] flex items-center justify-center">
            <MaskedLogo
              src={LOGO_OPTIONS['option-a'].src}
              alt="Reval Cafe Option A — Young Scarfed Woman logo"
              color="#FFFFFF"
              className="max-h-full max-w-full object-contain"
            />
          </div>
          <p className="mt-4 text-xs tracking-wide text-[#E6CDD0]">
            Option A · Young Scarfed Woman
          </p>
        </div>

        <div className="flex flex-col items-center text-center">
          <div className="h-32 sm:h-36 w-full max-w-[260px] flex items-center justify-center">
            <MaskedLogo
              src={LOGO_OPTIONS['option-b'].src}
              alt="Reval Cafe Option B — Retro Grandma logo"
              color="#FFFFFF"
              className="max-h-full max-w-full object-contain"
            />
          </div>
          <p className="mt-4 text-xs tracking-wide text-[#E6CDD0]">
            Option B · Retro Grandma
          </p>
        </div>
      </div>
    </div>
  );
}
