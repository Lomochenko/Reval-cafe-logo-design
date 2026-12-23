import { COMPARISON_ROWS, LOGO_OPTIONS } from '../../data/brand';
import { MaskedLogo } from '../MaskedLogo';
import { SlideShell } from '../SlideShell';

export function ComparisonSlide() {
  return (
    <SlideShell
      number="06"
      chapter="Evaluation"
      title="Head-to-Head Comparison"
      subtitle="Both mascot options presented at equal visual weight to support an objective team discussion."
    >
      <div className="flex-1 flex flex-col gap-6 justify-between">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {(['option-a', 'option-b'] as const).map((key) => {
            const option = LOGO_OPTIONS[key];
            return (
              <div
                key={option.id}
                className="bg-[#6B0F1A] rounded-md p-6 sm:p-8 flex flex-col items-center justify-center text-center min-h-[190px]"
              >
                <div className="h-28 sm:h-32 w-full max-w-[260px] flex items-center justify-center">
                  <MaskedLogo
                    src={option.src}
                    alt={`${option.code}: ${option.title}`}
                    color="#FFFFFF"
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
                <p className="mt-4 text-xs text-[#F2D2D6]">
                  {option.code} · {option.title}
                </p>
              </div>
            );
          })}
        </div>

        <div className="border-t border-[#E2DBD2] overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[540px]">
            <thead>
              <tr className="border-b border-[#E2DBD2] text-xs text-[#5C534E]">
                <th className="py-2.5 pr-4 font-medium w-[26%]">Criteria</th>
                <th className="py-2.5 px-4 font-semibold text-[#1C1917] w-[37%]">
                  Option A · Scarfed Woman
                </th>
                <th className="py-2.5 pl-4 font-semibold text-[#1C1917] w-[37%]">
                  Option B · Retro Grandma
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2DBD2] text-sm">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.dimension}>
                  <td className="py-2.5 pr-4 font-medium text-[#1C1917]">{row.dimension}</td>
                  <td className="py-2.5 px-4 text-[#5C534E]">{row.optionA}</td>
                  <td className="py-2.5 pl-4 text-[#5C534E]">{row.optionB}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </SlideShell>
  );
}
