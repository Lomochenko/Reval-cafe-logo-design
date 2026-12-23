import { LOGO_OPTIONS } from '../../data/brand';
import { MaskedLogo } from '../MaskedLogo';
import { SlideShell } from '../SlideShell';

const OBJECTIVES = [
  {
    number: '01',
    title: 'Refine the Cherry Tone',
    body: 'Lift our original deep maroon (#470206) slightly upward to Rich Cherry (#6B0F1A) so painted facades, printed menus, and embroidered aprons read unmistakably red even in natural morning shade.',
  },
  {
    number: '02',
    title: 'Evaluate Both Mascots Equally',
    body: 'Present Option A (Young Scarfed Woman) and Option B (Retro Grandma) at identical scale, across matching backgrounds and real architectural mockups, so employees can react honestly to each mark.',
  },
  {
    number: '03',
    title: 'Standardize Team Rollout',
    body: 'Provide a single, clean reference deck that every team member can revisit before ordering exterior signage, frosted glass decals, staff aprons, tote bags, and crew uniform shirts.',
  },
];

export function ExecutiveContextSlide() {
  return (
    <SlideShell
      number="02"
      chapter="Introduction"
      title="Executive Context"
      subtitle="Why we are introducing a lighter cherry red and presenting both logo directions side by side for internal review."
    >
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-center divide-y divide-[#E2DBD2]">
          {OBJECTIVES.map((item) => (
            <div key={item.number} className="py-5 first:pt-0 last:pb-0 flex gap-5">
              <span className="font-mono text-sm tabular-nums text-[#6B0F1A] pt-0.5 shrink-0">
                {item.number}
              </span>
              <div>
                <h2 className="font-display text-xl font-semibold text-[#1C1917]">
                  {item.title}
                </h2>
                <p className="mt-1.5 text-sm sm:text-[15px] leading-relaxed text-[#5C534E] max-w-xl">
                  {item.body}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-5 bg-[#F2EDE6] border border-[#E2DBD2] rounded-md p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div>
            <p className="text-xs text-[#5C534E] tracking-wide">Palette Lift at a Glance</p>
            <div className="mt-4 grid grid-cols-2 rounded-md overflow-hidden border border-[#E2DBD2]">
              <div className="bg-[#470206] h-28 p-3.5 flex flex-col justify-end text-[#FAF6F0]">
                <span className="text-xs text-[#E0C3C6]">Original</span>
                <span className="font-mono text-sm tabular-nums">#470206</span>
              </div>
              <div className="bg-[#6B0F1A] h-28 p-3.5 flex flex-col justify-end text-[#FAF6F0]">
                <span className="text-xs text-[#F0D5D8]">Refined</span>
                <span className="font-mono text-sm tabular-nums font-medium">#6B0F1A</span>
              </div>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-[#5C534E]">
              Retains the warmth and heritage authority of the original mark while increasing perceived lightness across outdoor and textile surfaces.
            </p>
          </div>

          <div className="pt-5 border-t border-[#E2DBD2] flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-sm bg-[#6B0F1A] p-1.5 flex items-center justify-center">
                <MaskedLogo
                  src={LOGO_OPTIONS['option-a'].src}
                  alt="Option A preview"
                  color="#FFFFFF"
                />
              </div>
              <div className="w-12 h-12 rounded-sm bg-[#6B0F1A] p-1.5 flex items-center justify-center">
                <MaskedLogo
                  src={LOGO_OPTIONS['option-b'].src}
                  alt="Option B preview"
                  color="#FFFFFF"
                />
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs font-medium text-[#1C1917]">Two Equal Candidates</p>
              <p className="text-xs text-[#5C534E]">Slides 04–09</p>
            </div>
          </div>
        </div>
      </div>
    </SlideShell>
  );
}
