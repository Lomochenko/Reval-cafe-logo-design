import { Check, ChevronLeft, ChevronRight, LayoutGrid, Link2 } from 'lucide-react';

interface BottomRailProps {
  currentIndex: number;
  totalSlides: number;
  viewMode: 'deck' | 'overview';
  linkCopied: boolean;
  onPrev: () => void;
  onNext: () => void;
  onToggleOverview: () => void;
  onCopyLink: () => void;
}

export function BottomRail({
  currentIndex,
  totalSlides,
  viewMode,
  linkCopied,
  onPrev,
  onNext,
  onToggleOverview,
  onCopyLink,
}: BottomRailProps) {
  const progressPercent = ((currentIndex + 1) / totalSlides) * 100;
  const formattedCurrent = String(currentIndex + 1).padStart(2, '0');
  const formattedTotal = String(totalSlides).padStart(2, '0');

  return (
    <footer className="relative h-14 px-4 sm:px-8 bg-[#FBF9F5] border-t border-[#E2DBD2] shrink-0 flex items-center justify-between gap-4">
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 h-[2px] bg-[#6B0F1A] transition-all duration-200 ease-out"
        style={{ width: viewMode === 'overview' ? '100%' : `${progressPercent}%` }}
      />

      <div className="flex items-center gap-3 shrink-0">
        <button
          type="button"
          onClick={onToggleOverview}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-[#5C534E] hover:text-[#1C1917] rounded-md hover:bg-[#F2EDE6] transition-colors whitespace-nowrap shrink-0 md:hidden"
        >
          <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{viewMode === 'overview' ? 'Deck' : 'Overview'}</span>
        </button>

        <button
          type="button"
          onClick={onCopyLink}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#5C534E] hover:text-[#1C1917] rounded-md hover:bg-[#F2EDE6] transition-colors whitespace-nowrap shrink-0"
        >
          {linkCopied ? (
            <>
              <Check className="w-3.5 h-3.5 text-[#6B0F1A]" aria-hidden="true" />
              <span className="text-[#6B0F1A]">Link copied</span>
            </>
          ) : (
            <>
              <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Copy link</span>
            </>
          )}
        </button>

        <span className="hidden lg:inline text-xs text-[#5C534E]">
          Use arrow keys to advance · Press G for overview
        </span>
      </div>

      <div className="flex items-center gap-2 sm:gap-4 shrink-0">
        <span className="font-mono text-xs tabular-nums text-[#5C534E] whitespace-nowrap">
          {formattedCurrent} / {formattedTotal}
        </span>

        {viewMode === 'deck' && (
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onPrev}
              disabled={currentIndex === 0}
              aria-label="Previous slide"
              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-[#1C1917] border border-[#E2DBD2] rounded-md hover:bg-[#F2EDE6] disabled:opacity-35 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0"
            >
              <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Previous</span>
            </button>
            <button
              type="button"
              onClick={onNext}
              disabled={currentIndex === totalSlides - 1}
              aria-label="Next slide"
              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-[#1C1917] border border-[#E2DBD2] rounded-md hover:bg-[#F2EDE6] disabled:opacity-35 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0"
            >
              <span className="hidden sm:inline">Next</span>
              <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </footer>
  );
}
