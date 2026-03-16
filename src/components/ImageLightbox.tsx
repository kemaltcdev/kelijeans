import { useState, useEffect, useCallback, useRef } from 'react';
import { createPortal } from 'react-dom';
import { XIcon, ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';
import { useFocusTrap } from '../hooks/useFocusTrap';

interface ImageLightboxProps {
  images: string[];
  initialIndex: number;
  onClose: () => void;
}

export function ImageLightbox({ images, initialIndex, onClose }: ImageLightboxProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [zoomed, setZoomed] = useState(false);
  const [origin, setOrigin] = useState({ x: 50, y: 50 });
  const imageRef = useRef<HTMLImageElement>(null);
  const containerRef = useFocusTrap(true, onClose);
  const touchStart = useRef<{ x: number; y: number; time: number } | null>(null);
  const touchMoveRef = useRef<{ x: number; y: number } | null>(null);

  const goTo = useCallback((index: number) => {
    setCurrentIndex(index);
    setZoomed(false);
    setOrigin({ x: 50, y: 50 });
  }, []);

  const goPrev = useCallback(() => {
    goTo((currentIndex - 1 + images.length) % images.length);
  }, [currentIndex, images.length, goTo]);

  const goNext = useCallback(() => {
    goTo((currentIndex + 1) % images.length);
  }, [currentIndex, images.length, goTo]);

  // Keyboard navigation
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') goPrev();
      else if (e.key === 'ArrowRight') goNext();
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [goPrev, goNext]);

  // Body scroll lock
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  // Desktop click-to-zoom
  const handleImageClick = useCallback((e: React.MouseEvent<HTMLImageElement>) => {
    if (!zoomed) {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      setOrigin({ x, y });
      setZoomed(true);
    } else {
      setZoomed(false);
    }
  }, [zoomed]);

  // Desktop mouse-move pan
  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!zoomed || !imageRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setOrigin({ x, y });
  }, [zoomed]);

  // Touch handlers for swipe navigation + pan when zoomed
  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    const touch = e.touches[0];
    touchStart.current = { x: touch.clientX, y: touch.clientY, time: Date.now() };
    touchMoveRef.current = null;
  }, []);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    const touch = e.touches[0];
    touchMoveRef.current = { x: touch.clientX, y: touch.clientY };

    // Pan when zoomed
    if (zoomed && imageRef.current) {
      const container = imageRef.current.parentElement;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const x = ((touch.clientX - rect.left) / rect.width) * 100;
      const y = ((touch.clientY - rect.top) / rect.height) * 100;
      setOrigin({ x, y });
    }
  }, [zoomed]);

  const handleTouchEnd = useCallback(() => {
    if (!touchStart.current || !touchMoveRef.current) {
      touchStart.current = null;
      return;
    }

    // Don't swipe-navigate when zoomed
    if (zoomed) {
      touchStart.current = null;
      touchMoveRef.current = null;
      return;
    }

    const dx = touchMoveRef.current.x - touchStart.current.x;
    const dy = touchMoveRef.current.y - touchStart.current.y;
    const elapsed = Date.now() - touchStart.current.time;

    // Swipe threshold: 50px horizontal, more horizontal than vertical, within 400ms
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) && elapsed < 400) {
      if (dx < 0) goNext();
      else goPrev();
    }

    touchStart.current = null;
    touchMoveRef.current = null;
  }, [zoomed, goNext, goPrev]);

  // Double-tap to zoom on mobile
  const lastTap = useRef(0);
  const handleTap = useCallback((e: React.TouchEvent<HTMLImageElement>) => {
    const now = Date.now();
    if (now - lastTap.current < 300) {
      // Double tap
      if (!zoomed) {
        const touch = e.changedTouches[0];
        const rect = e.currentTarget.getBoundingClientRect();
        const x = ((touch.clientX - rect.left) / rect.width) * 100;
        const y = ((touch.clientY - rect.top) / rect.height) * 100;
        setOrigin({ x, y });
        setZoomed(true);
      } else {
        setZoomed(false);
      }
    }
    lastTap.current = now;
  }, [zoomed]);

  // Enhance URL for lightbox (higher quality)
  const enhancedSrc = images[currentIndex].replace(/[?&]w=\d+/, '?w=1920').replace(/[?&]q=\d+/, '&q=90');

  return createPortal(
    <div
      ref={containerRef}
      role="dialog"
      aria-modal="true"
      aria-label="Pregled slike"
      className="fixed inset-0 z-[200] bg-black/95 flex flex-col"
    >
      {/* Top bar */}
      <div className="flex items-center justify-between px-4 md:px-5 py-3 md:py-4 flex-shrink-0 relative z-10">
        <span className="text-white/60 text-[10px] md:text-xs font-bold uppercase tracking-[0.2em]">
          {currentIndex + 1} / {images.length}
        </span>
        <button
          onClick={onClose}
          className="text-white/60 hover:text-white transition-colors p-2 -mr-2"
          aria-label="Zatvori pregled"
        >
          <XIcon className="h-5 w-5" strokeWidth={1.5} />
        </button>
      </div>

      {/* Image area */}
      <div
        className="flex-1 flex items-center justify-center relative overflow-hidden px-2 md:px-16"
        onMouseMove={handleMouseMove}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {/* Previous — hidden on mobile, swipe replaces it */}
        {images.length > 1 && (
          <button
            onClick={goPrev}
            className="hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 z-10 w-11 h-11 bg-white/10 hover:bg-white/20 backdrop-blur-sm items-center justify-center text-white transition-colors"
            aria-label="Prethodna slika"
          >
            <ChevronLeftIcon className="h-5 w-5" strokeWidth={1.5} />
          </button>
        )}

        {/* Image */}
        <img
          ref={imageRef}
          src={enhancedSrc}
          alt={`Proizvod ${currentIndex + 1}`}
          onClick={handleImageClick}
          onTouchEnd={handleTap}
          draggable={false}
          className={`transition-transform duration-300 ease-out select-none touch-none ${
            zoomed
              ? 'cursor-zoom-out scale-[2] md:scale-[2.5]'
              : 'cursor-zoom-in object-contain'
          }`}
          style={{
            maxHeight: 'calc(100vh - 120px)',
            maxWidth: '100%',
            ...(zoomed ? { transformOrigin: `${origin.x}% ${origin.y}%` } : {}),
          }}
        />

        {/* Next — hidden on mobile */}
        {images.length > 1 && (
          <button
            onClick={goNext}
            className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 z-10 w-11 h-11 bg-white/10 hover:bg-white/20 backdrop-blur-sm items-center justify-center text-white transition-colors"
            aria-label="Sljedeća slika"
          >
            <ChevronRightIcon className="h-5 w-5" strokeWidth={1.5} />
          </button>
        )}
      </div>

      {/* Bottom: Dots on mobile, Thumbnails on desktop */}
      {images.length > 1 && (
        <>
          {/* Mobile dots */}
          <div className="flex md:hidden justify-center items-center gap-2 py-4 flex-shrink-0">
            {images.map((_, idx) => (
              <button
                key={idx}
                onClick={() => goTo(idx)}
                className={`transition-all ${
                  idx === currentIndex
                    ? 'w-6 h-1.5 bg-white'
                    : 'w-1.5 h-1.5 bg-white/40'
                }`}
                aria-label={`Slika ${idx + 1}`}
              />
            ))}
          </div>

          {/* Desktop thumbnails */}
          <div className="hidden md:flex justify-center gap-2 px-4 py-4 flex-shrink-0">
            {images.map((src, idx) => (
              <button
                key={idx}
                onClick={() => goTo(idx)}
                className={`w-16 h-16 flex-shrink-0 overflow-hidden border-2 transition-all ${
                  idx === currentIndex
                    ? 'border-white opacity-100'
                    : 'border-transparent opacity-40 hover:opacity-70'
                }`}
                aria-label={`Slika ${idx + 1}`}
              >
                <img
                  src={src}
                  alt=""
                  className="w-full h-full object-cover"
                  draggable={false}
                />
              </button>
            ))}
          </div>
        </>
      )}
    </div>,
    document.body,
  );
}
