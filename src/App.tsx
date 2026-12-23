/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { BottomRail } from './components/BottomRail';
import { LightboxModal } from './components/LightboxModal';
import { OverviewGrid } from './components/OverviewGrid';
import { TopBar } from './components/TopBar';
import { ApparelMockupsSlide } from './components/slides/ApparelMockupsSlide';
import { BrandIntroSlide } from './components/slides/BrandIntroSlide';
import { ClosingSlide } from './components/slides/ClosingSlide';
import { ComparisonSlide } from './components/slides/ComparisonSlide';
import { CoverSlide } from './components/slides/CoverSlide';
import { GuidelinesSlide } from './components/slides/GuidelinesSlide';
import { LockupVariationsSlide } from './components/slides/LockupVariationsSlide';
import { LogoConceptSlide } from './components/slides/LogoConceptSlide';
import { OptionShowcaseSlide } from './components/slides/OptionShowcaseSlide';
import { PaletteEvolutionSlide } from './components/slides/PaletteEvolutionSlide';
import { StorefrontMockupsSlide } from './components/slides/StorefrontMockupsSlide';
import { LOGO_OPTIONS, MockupAsset, SLIDES } from './data/brand';

function parseSlideFromHash(): number {
  const match = window.location.hash.match(/^#slide-(\d+)$/);
  if (!match) return 0;
  const num = parseInt(match[1], 10);
  if (Number.isNaN(num) || num < 1 || num > SLIDES.length) return 0;
  return num - 1;
}

export default function App() {
  const [currentSlideIndex, setCurrentSlideIndex] = useState<number>(() => parseSlideFromHash());
  const [viewMode, setViewMode] = useState<'deck' | 'overview'>('deck');
  const [lightboxAsset, setLightboxAsset] = useState<MockupAsset | null>(null);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [linkCopied, setLinkCopied] = useState<boolean>(false);

  const goToSlide = useCallback((index: number) => {
    const clamped = Math.max(0, Math.min(SLIDES.length - 1, index));
    setCurrentSlideIndex(clamped);
    setViewMode('deck');
    window.history.replaceState(null, '', `#slide-${clamped + 1}`);
  }, []);

  const handleNext = useCallback(() => {
    setCurrentSlideIndex((prev) => {
      const next = Math.min(SLIDES.length - 1, prev + 1);
      window.history.replaceState(null, '', `#slide-${next + 1}`);
      return next;
    });
  }, []);

  const handlePrev = useCallback(() => {
    setCurrentSlideIndex((prev) => {
      const prevIdx = Math.max(0, prev - 1);
      window.history.replaceState(null, '', `#slide-${prevIdx + 1}`);
      return prevIdx;
    });
  }, []);

  const toggleOverview = useCallback(() => {
    setViewMode((prev) => (prev === 'deck' ? 'overview' : 'deck'));
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  const handleCopyLink = useCallback(() => {
    const shareUrl = `${window.location.origin}${window.location.pathname}#slide-${currentSlideIndex + 1}`;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(shareUrl).catch(() => {});
    }
    setLinkCopied(true);
    window.setTimeout(() => setLinkCopied(false), 2000);
  }, [currentSlideIndex]);

  useEffect(() => {
    const onFullscreenChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    const onHashChange = () => setCurrentSlideIndex(parseSlideFromHash());

    document.addEventListener('fullscreenchange', onFullscreenChange);
    window.addEventListener('hashchange', onHashChange);
    return () => {
      document.removeEventListener('fullscreenchange', onFullscreenChange);
      window.removeEventListener('hashchange', onHashChange);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isFormElement =
        target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT');
      if (isFormElement) return;

      if (event.key === 'Escape') {
        if (lightboxAsset) {
          setLightboxAsset(null);
        } else if (viewMode === 'overview') {
          setViewMode('deck');
        }
        return;
      }

      if (lightboxAsset) return;

      if (event.key === 'g' || event.key === 'G' || event.key === 'ل') {
        event.preventDefault();
        toggleOverview();
        return;
      }

      if (viewMode === 'overview') return;

      // In RTL reading flow, ArrowLeft moves forward and ArrowRight moves backward.
      if (event.key === 'ArrowLeft' || event.key === 'PageDown') {
        event.preventDefault();
        handleNext();
      } else if (event.key === 'ArrowRight' || event.key === 'PageUp') {
        event.preventDefault();
        handlePrev();
      } else if (event.key === ' ' && target?.tagName !== 'BUTTON') {
        event.preventDefault();
        handleNext();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxAsset, viewMode, toggleOverview, handleNext, handlePrev]);

  const renderSlide = () => {
    const slide = SLIDES[currentSlideIndex];
    switch (slide.id) {
      case 'cover':
        return (
          <CoverSlide
            onStart={() => goToSlide(1)}
            onOpenOverview={() => setViewMode('overview')}
          />
        );
      case 'brand-intro':
        return <BrandIntroSlide />;
      case 'logo-concept':
        return <LogoConceptSlide />;
      case 'option-a':
        return <OptionShowcaseSlide slideNumber="۰۴" option={LOGO_OPTIONS['option-a']} />;
      case 'option-b':
        return <OptionShowcaseSlide slideNumber="۰۵" option={LOGO_OPTIONS['option-b']} />;
      case 'comparison':
        return <ComparisonSlide />;
      case 'palette':
        return <PaletteEvolutionSlide />;
      case 'variations':
        return <LockupVariationsSlide />;
      case 'storefronts':
        return <StorefrontMockupsSlide onOpenLightbox={setLightboxAsset} />;
      case 'apparel':
        return <ApparelMockupsSlide onOpenLightbox={setLightboxAsset} />;
      case 'guidelines':
        return <GuidelinesSlide />;
      case 'closing':
        return (
          <ClosingSlide
            linkCopied={linkCopied}
            onCopyLink={handleCopyLink}
            onOpenOverview={() => setViewMode('overview')}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div dir="rtl" className="h-screen w-screen flex flex-col overflow-hidden bg-[#F2EDE6] text-[#1C1917]">
      <TopBar
        viewMode={viewMode}
        currentSlideIndex={currentSlideIndex}
        isFullscreen={isFullscreen}
        onGoHome={() => goToSlide(0)}
        onToggleOverview={toggleOverview}
        onJumpToSlide={goToSlide}
        onToggleFullscreen={toggleFullscreen}
      />

      <main className="flex-1 min-h-0 flex items-center justify-center overflow-hidden">
        {viewMode === 'overview' ? (
          <OverviewGrid
            currentIndex={currentSlideIndex}
            onSelectSlide={goToSlide}
            onClose={() => setViewMode('deck')}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center p-0 sm:p-4 lg:p-6">
            <div
              key={SLIDES[currentSlideIndex].id}
              className="w-full h-full max-w-[1360px] max-h-[820px] bg-[#FBF9F5] sm:rounded-lg sm:border sm:border-[#E2DBD2] sm:shadow-[0_12px_40px_rgba(28,25,23,0.06)] overflow-hidden slide-enter"
            >
              {renderSlide()}
            </div>
          </div>
        )}
      </main>

      <BottomRail
        currentIndex={currentSlideIndex}
        totalSlides={SLIDES.length}
        viewMode={viewMode}
        linkCopied={linkCopied}
        onPrev={handlePrev}
        onNext={handleNext}
        onToggleOverview={toggleOverview}
        onCopyLink={handleCopyLink}
      />

      <LightboxModal asset={lightboxAsset} onClose={() => setLightboxAsset(null)} />
    </div>
  );
}
