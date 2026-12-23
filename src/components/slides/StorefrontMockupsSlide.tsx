import { Maximize2 } from 'lucide-react';
import { MockupAsset, STOREFRONT_MOCKUPS } from '../../data/brand';
import { MockupImage } from '../MockupImage';
import { SlideShell } from '../SlideShell';

interface StorefrontMockupsSlideProps {
  onOpenLightbox: (asset: MockupAsset) => void;
}

export function StorefrontMockupsSlide({ onOpenLightbox }: StorefrontMockupsSlideProps) {
  const [storefrontA, storefrontB, windowDecal] = STOREFRONT_MOCKUPS;

  return (
    <SlideShell
      number="08"
      chapter="In Context"
      title="Storefront Signage & Window Decals"
      subtitle="Refined cherry (#6B0F1A) exterior fascia, blade signs, and contour-cut white vinyl glazing. Click any photo to zoom."
    >
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch min-h-0">
        <div className="lg:col-span-8 flex flex-col gap-5">
          {[storefrontA, storefrontB].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onOpenLightbox(item)}
              className="group relative flex-1 min-h-[180px] rounded-md overflow-hidden border border-[#E2DBD2] text-left bg-[#F2EDE6] focus-visible:outline-2 focus-visible:outline-[#6B0F1A]"
            >
              <MockupImage
                src={item.src}
                alt={item.title}
                fallbackTitle={item.title}
                className="transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent px-4 pt-8 pb-3 flex items-end justify-between gap-4">
                <div>
                  <h2 className="text-sm font-semibold text-[#FAF6F0]">{item.title}</h2>
                  <p className="text-xs text-[#E6DDD8]">{item.surfaceLabel}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs text-[#FAF6F0]/90 whitespace-nowrap shrink-0">
                  <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Inspect</span>
                </span>
              </div>
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => onOpenLightbox(windowDecal)}
          className="lg:col-span-4 group relative rounded-md overflow-hidden border border-[#E2DBD2] text-left bg-[#F2EDE6] flex flex-col min-h-[260px] focus-visible:outline-2 focus-visible:outline-[#6B0F1A]"
        >
          <div className="flex-1 min-h-0 relative overflow-hidden">
            <MockupImage
              src={windowDecal.src}
              alt={windowDecal.title}
              fallbackTitle={windowDecal.title}
              className="transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </div>
          <div className="p-4 bg-[#FBF9F5] border-t border-[#E2DBD2] shrink-0">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-sm font-semibold text-[#1C1917]">{windowDecal.title}</h2>
                <p className="text-xs text-[#5C534E] mt-0.5">{windowDecal.surfaceLabel}</p>
              </div>
              <Maximize2
                className="w-3.5 h-3.5 text-[#5C534E] group-hover:text-[#6B0F1A] mt-0.5 shrink-0"
                aria-hidden="true"
              />
            </div>
            <p className="mt-2 text-xs text-[#5C534E] leading-relaxed">
              {windowDecal.specNote}
            </p>
          </div>
        </button>
      </div>
    </SlideShell>
  );
}
