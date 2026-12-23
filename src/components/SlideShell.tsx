import { ReactNode } from 'react';

interface SlideShellProps {
  number: string;
  chapter: string;
  title: string;
  subtitle?: string;
  action?: ReactNode;
  children: ReactNode;
  tone?: 'paper' | 'cherry';
}

/**
 * Shared editorial layout frame enforcing consistent spacing, hairline structure,
 * unboxed metadata separators, and calm visual cadence across slides.
 */
export function SlideShell({
  number,
  chapter,
  title,
  subtitle,
  action,
  children,
  tone = 'paper',
}: SlideShellProps) {
  const isCherry = tone === 'cherry';

  return (
    <div
      className={`w-full h-full flex flex-col px-6 sm:px-10 lg:px-12 py-6 lg:py-8 overflow-y-auto ${
        isCherry ? 'bg-[#6B0F1A] text-[#FAF6F0]' : 'bg-[#FBF9F5] text-[#1C1917]'
      }`}
    >
      <div
        className={`flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 lg:pb-5 border-b shrink-0 ${
          isCherry ? 'border-[#FAF6F0]/15' : 'border-[#E2DBD2]'
        }`}
      >
        <div className="min-w-0">
          <div
            className={`flex items-center gap-2 text-xs tracking-wide mb-1.5 ${
              isCherry ? 'text-[#E6CDD0]' : 'text-[#5C534E]'
            }`}
          >
            <span className="font-mono tabular-nums">{number}</span>
            <span aria-hidden="true">·</span>
            <span>{chapter}</span>
          </div>
          <h1
            className={`font-display text-2xl sm:text-3xl lg:text-[2.15rem] font-semibold leading-tight tracking-tight ${
              isCherry ? 'text-[#FAF6F0]' : 'text-[#1C1917]'
            }`}
          >
            {title}
          </h1>
          {subtitle && (
            <p
              className={`mt-1.5 text-sm sm:text-[15px] leading-relaxed max-w-2xl ${
                isCherry ? 'text-[#E6CDD0]' : 'text-[#5C534E]'
              }`}
            >
              {subtitle}
            </p>
          )}
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>

      <div className="flex-1 min-h-0 pt-5 lg:pt-6 flex flex-col">{children}</div>
    </div>
  );
}
