import { Maximize2, Minimize2 } from 'lucide-react';

interface TopBarProps {
  viewMode: 'deck' | 'overview';
  currentSlideIndex: number;
  isFullscreen: boolean;
  onGoHome: () => void;
  onToggleOverview: () => void;
  onJumpToSlide: (index: number) => void;
  onToggleFullscreen: () => void;
}

/**
 * Strict 3-zone Top Bar Contract:
 * [Brand wordmark] — [4 concise single-line nav links] — [1 primary action]
 */
export function TopBar({
  viewMode,
  currentSlideIndex,
  isFullscreen,
  onGoHome,
  onToggleOverview,
  onJumpToSlide,
  onToggleFullscreen,
}: TopBarProps) {
  const isOverview = viewMode === 'overview';
  const isPalette = !isOverview && currentSlideIndex === 2;
  const isVariations = !isOverview && currentSlideIndex === 6;
  const isMockups = !isOverview && (currentSlideIndex === 7 || currentSlideIndex === 8);

  return (
    <header className="h-14 sm:h-16 px-4 sm:px-8 flex items-center justify-between gap-8 bg-[#FBF9F5] border-b border-[#E2DBD2] shrink-0">
      <button
        type="button"
        onClick={onGoHome}
        className="font-display text-lg sm:text-xl font-semibold tracking-tight text-[#1C1917] hover:text-[#6B0F1A] transition-colors whitespace-nowrap shrink-0"
      >
        Reval Cafe
      </button>

      <nav
        aria-label="Presentation navigation"
        className="hidden md:flex items-center gap-7 text-sm font-medium"
      >
        <button
          type="button"
          onClick={onToggleOverview}
          className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
            isOverview
              ? 'border-[#6B0F1A] text-[#6B0F1A]'
              : 'border-transparent text-[#5C534E] hover:text-[#1C1917]'
          }`}
        >
          Overview
        </button>
        <button
          type="button"
          onClick={() => onJumpToSlide(2)}
          className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
            isPalette
              ? 'border-[#6B0F1A] text-[#6B0F1A]'
              : 'border-transparent text-[#5C534E] hover:text-[#1C1917]'
          }`}
        >
          Palette
        </button>
        <button
          type="button"
          onClick={() => onJumpToSlide(6)}
          className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
            isVariations
              ? 'border-[#6B0F1A] text-[#6B0F1A]'
              : 'border-transparent text-[#5C534E] hover:text-[#1C1917]'
          }`}
        >
          Variations
        </button>
        <button
          type="button"
          onClick={() => onJumpToSlide(7)}
          className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
            isMockups
              ? 'border-[#6B0F1A] text-[#6B0F1A]'
              : 'border-transparent text-[#5C534E] hover:text-[#1C1917]'
          }`}
        >
          Mockups
        </button>
      </nav>

      <div className="flex items-center shrink-0">
        <button
          type="button"
          onClick={onToggleFullscreen}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-[#FAF6F0] bg-[#6B0F1A] hover:bg-[#560B14] rounded-md transition-colors whitespace-nowrap shrink-0"
        >
          {isFullscreen ? (
            <>
              <Minimize2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Exit</span>
            </>
          ) : (
            <>
              <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Present</span>
            </>
          )}
        </button>
      </div>
    </header>
  );
}
