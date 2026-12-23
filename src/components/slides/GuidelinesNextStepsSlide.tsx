import { Check, LayoutGrid, Link2 } from 'lucide-react';
import { LOGO_OPTIONS } from '../../data/brand';
import { MaskedLogo } from '../MaskedLogo';
import { SlideShell } from '../SlideShell';

interface GuidelinesNextStepsSlideProps {
  linkCopied: boolean;
  onCopyLink: () => void;
  onOpenOverview: () => void;
}

const MINIMUM_SIZES = [
  { channel: 'Exterior Signage & Fascia', size: '600 mm width min', note: 'Solid cut acrylic or painted aluminum' },
  { channel: 'Window Decal Vinyl', size: '240 mm width min', note: 'Contour-cut matte white, no box' },
  { channel: 'Barista Apron Embroidery', size: '95 mm width min', note: 'High-density stitch, direct on canvas' },
  { channel: 'Digital Profile / Favicon', size: '48 px width min', note: 'Use high-contrast #6B0F1A or white' },
];

const REVIEW_STEPS = [
  'Share this single presentation link with store managers and team members.',
  'Confirm whether Option A or Option B leads as primary mark—or reserve the alternate for merch.',
  'Approve the #6B0F1A Refined Cherry paint swatch and embroidery thread match before printing.',
];

export function GuidelinesNextStepsSlide({
  linkCopied,
  onCopyLink,
  onOpenOverview,
}: GuidelinesNextStepsSlideProps) {
  return (
    <SlideShell
      number="10"
      chapter="Rollout"
      title="Usage Guidelines & Next Steps"
      subtitle="Simple production safeguards to keep Reval Cafe consistent across signage, textiles, and digital channels."
    >
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-between gap-6">
          <div className="bg-[#F2EDE6] border border-[#E2DBD2] rounded-md p-6 flex flex-col items-center justify-center">
            <div className="relative p-7 sm:p-9 border border-dashed border-[#6B0F1A]/60 rounded-sm bg-[#6B0F1A]">
              <span className="absolute top-1.5 left-1/2 -translate-x-1/2 font-mono text-[10px] text-[#F2D2D6]">
                1× Clearspace
              </span>
              <span className="absolute bottom-1.5 left-1/2 -translate-x-1/2 font-mono text-[10px] text-[#F2D2D6]">
                No cropping
              </span>
              <div className="h-24 w-48 flex items-center justify-center">
                <MaskedLogo
                  src={LOGO_OPTIONS['option-a'].src}
                  alt="Clearspace reference diagram"
                  color="#FFFFFF"
                  className="max-h-full max-w-full object-contain"
                />
              </div>
            </div>
            <p className="mt-3 text-xs text-[#5C534E] text-center max-w-sm leading-relaxed">
              Maintain clearspace equal to at least the height of the <span className="font-medium text-[#1C1917]">“RE”</span> letterforms on all four sides. Always place logos cleanly without dark rectangular patch borders.
            </p>
          </div>

          <div className="border-t border-[#E2DBD2]">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[#E2DBD2] text-xs text-[#5C534E]">
                  <th className="py-2 pr-3 font-medium">Application</th>
                  <th className="py-2 px-3 font-medium">Minimum Width</th>
                  <th className="py-2 pl-3 font-medium">Finish Note</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2DBD2]">
                {MINIMUM_SIZES.map((row) => (
                  <tr key={row.channel}>
                    <td className="py-2.5 pr-3 font-medium text-[#1C1917]">{row.channel}</td>
                    <td className="py-2.5 px-3 font-mono text-xs tabular-nums text-[#6B0F1A] whitespace-nowrap">
                      {row.size}
                    </td>
                    <td className="py-2.5 pl-3 text-[#5C534E]">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="lg:col-span-6 flex flex-col justify-between gap-6">
          <div className="bg-[#6B0F1A] text-[#FAF6F0] rounded-md p-6 sm:p-8 flex-1 flex flex-col justify-between">
            <div>
              <p className="text-xs text-[#E6CDD0] tracking-wide">Team Alignment</p>
              <h2 className="mt-1.5 font-display text-2xl font-semibold leading-snug">
                Ready for Employee Review
              </h2>
              <ol className="mt-5 space-y-4 divide-y divide-[#FAF6F0]/12">
                {REVIEW_STEPS.map((step, idx) => (
                  <li key={step} className="pt-4 first:pt-0 flex gap-3.5 text-sm leading-relaxed text-[#F2E3E5]">
                    <span className="font-mono text-xs tabular-nums text-[#FAF6F0] pt-0.5 shrink-0">
                      0{idx + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-8 pt-5 border-t border-[#FAF6F0]/15 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onCopyLink}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium bg-[#FAF6F0] text-[#6B0F1A] hover:bg-white rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                {linkCopied ? (
                  <>
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>Link Copied</span>
                  </>
                ) : (
                  <>
                    <Link2 className="w-4 h-4" aria-hidden="true" />
                    <span>Copy Presentation Link</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={onOpenOverview}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-[#FAF6F0] border border-[#FAF6F0]/35 hover:bg-[#FAF6F0]/10 rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                <LayoutGrid className="w-4 h-4" aria-hidden="true" />
                <span>Slide Overview</span>
              </button>
            </div>
          </div>

          <p className="text-xs text-[#5C534E] leading-relaxed">
            Reval Cafe Brand Identity Deck · Refined Cherry <span className="font-mono text-[#6B0F1A]">#6B0F1A</span> · Equal showcase of Option A (Young Scarfed Woman) and Option B (Retro Grandma).
          </p>
        </div>
      </div>
    </SlideShell>
  );
}
