import { Maximize2 } from 'lucide-react';
import { APPAREL_MOCKUPS, MockupAsset } from '../../data/brand';
import { MockupImage } from '../MockupImage';
import { SlideShell } from '../SlideShell';

interface ApparelMockupsSlideProps {
  onOpenLightbox: (asset: MockupAsset) => void;
}

export function ApparelMockupsSlide({ onOpenLightbox }: ApparelMockupsSlideProps) {
  return (
    <SlideShell
      number="09"
      chapter="In Context"
      title="Staff Aprons, Tote Bags & Uniforms"
      subtitle="Embroidery and screen-printing applications across cream canvas and rich cherry (#6B0F1A) textiles. Click any photo to zoom."
    >
      <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch min-h-0">
        {APPAREL_MOCKUPS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onOpenLightbox(item)}
            className="group rounded-md overflow-hidden border border-[#E2DBD2] bg-[#FBF9F5] text-left flex flex-col min-h-[300px] focus-visible:outline-2 focus-visible:outline-[#6B0F1A]"
          >
            <div className="flex-1 min-h-0 relative overflow-hidden bg-[#F2EDE6]">
              <MockupImage
                src={item.src}
                alt={item.title}
                fallbackTitle={item.title}
                className="transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </div>
            <div className="p-4 border-t border-[#E2DBD2] shrink-0">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <h2 className="text-sm font-semibold text-[#1C1917] leading-snug">
                    {item.title}
                  </h2>
                  <p className="text-xs text-[#5C534E] mt-0.5 truncate">
                    {item.optionLabel}
                  </p>
                </div>
                <Maximize2
                  className="w-3.5 h-3.5 text-[#5C534E] group-hover:text-[#6B0F1A] mt-0.5 shrink-0"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-2 text-xs text-[#5C534E] leading-relaxed">
                {item.surfaceLabel}
              </p>
            </div>
          </button>
        ))}
      </div>
    </SlideShell>
  );
}
