import React, { useEffect, useRef } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

interface LightboxProps {
  isOpen: boolean;
  images: { url: string; caption: string }[];
  currentIndex: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export const Lightbox: React.FC<LightboxProps> = ({
  isOpen,
  images,
  currentIndex,
  onClose,
  onPrev,
  onNext,
}) => {
  const touchStartXRef = useRef<number | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === 'Escape') {
        e.stopPropagation();
        e.stopImmediatePropagation();
        onClose();
      }
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown, { capture: true });
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown, { capture: true });
    };
  }, [isOpen, onClose, onPrev, onNext]);

  if (!isOpen || images.length === 0) return null;

  const currentImage = images[currentIndex] || images[0];

  // Touch Swipe Handling for iOS & Android
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartXRef.current - touchEndX;

    if (Math.abs(diff) > 45) {
      if (diff > 0) {
        onNext(); // Swiped left -> next image
      } else {
        onPrev(); // Swiped right -> prev image
      }
    }
    touchStartXRef.current = null;
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-8 pt-[max(1rem,env(safe-area-inset-top,0px))] pb-[max(1rem,env(safe-area-inset-bottom,0px))] animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label="Photo Lightbox"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between text-white z-10 px-2">
        <div className="font-mono text-xs text-beige tracking-widest uppercase">
          Image {currentIndex + 1} of {images.length}
        </div>
        <button
          onClick={onClose}
          aria-label="Close Lightbox"
          className="min-w-[44px] min-h-[44px] flex items-center justify-center p-2 text-white/80 hover:text-white transition-colors rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
        >
          <X className="w-7 h-7" />
        </button>
      </div>

      {/* Main Image Stage */}
      <div className="relative flex-1 flex items-center justify-center my-2 sm:my-4 overflow-hidden">
        {/* Previous Button (Touch Target >= 44x44) */}
        {images.length > 1 && (
          <button
            onClick={onPrev}
            aria-label="Previous Image"
            className="absolute left-2 sm:left-6 z-20 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-black/70 hover:bg-black text-white flex items-center justify-center border border-white/20 transition-all hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
        )}

        {/* High-Resolution Photograph */}
        <div className="max-w-5xl max-h-[75vh] sm:max-h-[80vh] flex flex-col items-center justify-center px-2">
          <img
            src={currentImage.url}
            alt={currentImage.caption}
            className="max-w-full max-h-[70vh] sm:max-h-[75vh] object-contain shadow-2xl transition-all duration-300 select-none"
            decoding="async"
          />
        </div>

        {/* Next Button (Touch Target >= 44x44) */}
        {images.length > 1 && (
          <button
            onClick={onNext}
            aria-label="Next Image"
            className="absolute right-2 sm:right-6 z-20 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-black/70 hover:bg-black text-white flex items-center justify-center border border-white/20 transition-all hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        )}
      </div>

      {/* Bottom Caption */}
      <div className="text-center max-w-3xl mx-auto text-white/90 pb-2 px-4">
        <p className="text-xs sm:text-base font-light text-beige/95 leading-relaxed">
          {currentImage.caption}
        </p>
        <span className="text-[10px] text-white/50 font-mono tracking-widest uppercase block mt-1">
          Swipe or use arrows to navigate
        </span>
      </div>
    </div>
  );
};