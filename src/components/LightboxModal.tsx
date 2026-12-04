import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { PdfImageAsset } from '../data/foodshareData';

interface LightboxModalProps {
  activeImage: PdfImageAsset | null;
  images: PdfImageAsset[];
  onClose: () => void;
  onSelect: (image: PdfImageAsset) => void;
}

export function LightboxModal({ activeImage, images, onClose, onSelect }: LightboxModalProps) {
  useEffect(() => {
    if (!activeImage) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        const idx = images.findIndex((i) => i.id === activeImage.id);
        if (idx >= 0) onSelect(images[(idx + 1) % images.length]);
      }
      if (e.key === 'ArrowLeft') {
        const idx = images.findIndex((i) => i.id === activeImage.id);
        if (idx >= 0) onSelect(images[(idx - 1 + images.length) % images.length]);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeImage, images, onClose, onSelect]);

  if (!activeImage) return null;

  const currentIndex = images.findIndex((i) => i.id === activeImage.id);
  const handlePrev = () => {
    if (currentIndex >= 0) {
      onSelect(images[(currentIndex - 1 + images.length) % images.length]);
    }
  };
  const handleNext = () => {
    if (currentIndex >= 0) {
      onSelect(images[(currentIndex + 1) % images.length]);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#091710]/90 p-4 sm:p-8 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={activeImage.title}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-[#10261B] border border-white/10 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <div className="flex items-center gap-3 text-xs text-white/70 font-mono">
            <span>Field Photography</span>
            <span aria-hidden="true">·</span>
            <span>{activeImage.section}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close lightbox"
            className="flex h-10 w-10 items-center justify-center rounded-lg text-white/80 hover:bg-white/10 hover:text-white transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="relative flex items-center justify-center bg-[#091710] p-4 sm:p-8">
          <img
            src={activeImage.src}
            alt={activeImage.title}
            referrerPolicy="no-referrer"
            className="max-h-[62vh] w-auto rounded-lg object-contain"
          />
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-lg font-semibold text-white">{activeImage.title}</h3>
            <p className="mt-1 text-sm text-white/75 leading-relaxed max-w-2xl">
              {activeImage.caption}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous image"
              className="flex h-10 items-center gap-1.5 rounded-lg border border-white/15 px-3 text-xs font-medium text-white hover:bg-white/10 transition-colors whitespace-nowrap shrink-0"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>Previous</span>
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next image"
              className="flex h-10 items-center gap-1.5 rounded-lg border border-white/15 px-3 text-xs font-medium text-white hover:bg-white/10 transition-colors whitespace-nowrap shrink-0"
            >
              <span>Next</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
