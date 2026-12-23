import { useState } from 'react';
import { LogoOption } from '../../data/brand';
import { MaskedLogo } from '../MaskedLogo';
import { SlideShell } from '../SlideShell';

interface OptionShowcaseSlideProps {
  slideNumber: string;
  option: LogoOption;
}

export function OptionShowcaseSlide({ slideNumber, option }: OptionShowcaseSlideProps) {
  const [surface, setSurface] = useState<'cherry' | 'paper'>('cherry');

  return (
    <SlideShell
      number={slideNumber}
      chapter="Logo Concepts"
      title={`${option.code} — ${option.title}`}
      subtitle={option.tagline}
      action={
        <div className="inline-flex items-center p-1 bg-[#F2EDE6] border border-[#E2DBD2] rounded-md">
          <button
            type="button"
            onClick={() => setSurface('cherry')}
            className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 ${
              surface === 'cherry'
                ? 'bg-[#6B0F1A] text-[#FAF6F0]'
                : 'text-[#5C534E] hover:text-[#1C1917]'
            }`}
          >
            On Cherry
          </button>
          <button
            type="button"
            onClick={() => setSurface('paper')}
            className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 ${
              surface === 'paper'
                ? 'bg-[#FBF9F5] text-[#6B0F1A] shadow-xs'
                : 'text-[#5C534E] hover:text-[#1C1917]'
            }`}
          >
            On Paper
          </button>
        </div>
      }
    >
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch min-h-0">
        <div
          className={`lg:col-span-7 rounded-md border flex items-center justify-center p-10 sm:p-14 transition-colors duration-200 min-h-[260px] ${
            surface === 'cherry'
              ? 'bg-[#6B0F1A] border-[#560B14]'
              : 'bg-[#FBF9F5] border-[#E2DBD2]'
          }`}
        >
          <div className="w-full max-w-[380px] aspect-[4/3] flex items-center justify-center">
            <MaskedLogo
              src={option.src}
              alt={`${option.code}: ${option.title} logo`}
              color={surface === 'cherry' ? '#FFFFFF' : '#6B0F1A'}
              className="max-h-full max-w-full object-contain"
            />
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col justify-between gap-6">
          <div className="space-y-6">
            <div>
              <p className="text-xs text-[#6B0F1A] font-medium mb-1.5">{option.visualFocus}</p>
              <p className="text-sm sm:text-[15px] leading-relaxed text-[#5C534E]">
                {option.description}
              </p>
            </div>

            <div className="pt-5 border-t border-[#E2DBD2]">
              <h2 className="text-xs font-semibold text-[#1C1917] tracking-wide mb-3">
                Key Visual Strengths
              </h2>
              <ul className="space-y-2.5 text-sm text-[#5C534E]">
                {option.traits.map((trait) => (
                  <li key={trait} className="leading-relaxed">
                    {trait}
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-5 border-t border-[#E2DBD2]">
              <h2 className="text-xs font-semibold text-[#1C1917] tracking-wide mb-2">
                Strongest Applications
              </h2>
              <p className="text-sm text-[#5C534E] leading-relaxed">
                {option.bestFor.join(' · ')}
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-[#E2DBD2] flex items-center justify-between text-xs text-[#5C534E]">
            <span>Background</span>
            <span className="font-mono tabular-nums text-[#1C1917]">
              {surface === 'cherry' ? '#6B0F1A / White Ink' : '#FBF9F5 / Cherry Ink'}
            </span>
          </div>
        </div>
      </div>
    </SlideShell>
  );
}
