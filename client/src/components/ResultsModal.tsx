/*
 * ============================================================
 * ResultsModal — Результаты / Results
 * ============================================================
 *
 * Модальное окно с текстом + автоскроллящаяся галерея скриншотов.
 * Modal with text + auto-scrolling looping screenshot gallery.
 *
 * ГАЛЕРЕЯ / GALLERY:
 * Плавно автоматически прокручивается (зацикленно).
 * Можно кликнуть на скриншот для увеличения (lightbox).
 *
 * КАК ДОБАВИТЬ СКРИНШОТ / HOW TO ADD A SCREENSHOT:
 * Добавьте URL в массив GALLERY_IMAGES ниже.
 * ============================================================
 */

import { useState, useRef, useEffect, useCallback } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

/*
  СКРИНШОТЫ ОТЗЫВОВ / REVIEW SCREENSHOTS
  CDN URLs — замените на свои / replace with yours
*/
const GALLERY_IMAGES = [
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663290027541/coKLoSnr2CrCDtgNCHJiuL/IMG_2232_a3169da1.PNG",
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663290027541/coKLoSnr2CrCDtgNCHJiuL/IMG_2236_ad3ca5d1.PNG",
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663290027541/coKLoSnr2CrCDtgNCHJiuL/IMG_2234_7e5b0070.PNG",
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663290027541/coKLoSnr2CrCDtgNCHJiuL/IMG_2235_e5128e1d.PNG",
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663290027541/coKLoSnr2CrCDtgNCHJiuL/IMG_2233_1a038946.PNG",
];

/*
  ТЕКСТ / TEXT
*/
const RESULTS_TITLE = "Результаты";
const RESULTS_SUBTITLE = "Не обещаем. Показываем.";
const RESULTS_BODY =
  "Кто-то пришёл после лет неудачных попыток с другими преподавателями. Кто-то — с нуля. Кто-то готовился к экзамену и не верил, что сдаст. Вот что они написали, когда получилось:";

/* ─── Lightbox (completely redesigned for mobile) ─── */
function Lightbox({
  images,
  index,
  onClose,
  onPrev,
  onNext,
}: {
  images: string[];
  index: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  const touchStartX = useRef(0);
  const touchStartY = useRef(0);
  const touchStartTime = useRef(0);
  const hasMoved = useRef(false);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
    touchStartTime.current = Date.now();
    hasMoved.current = false;
  };

  const handleTouchMove = () => {
    hasMoved.current = true;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    const dy = e.changedTouches[0].clientY - touchStartY.current;
    const elapsed = Date.now() - touchStartTime.current;

    // Horizontal swipe to navigate
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      dx > 0 ? onPrev() : onNext();
      return;
    }

    // Vertical swipe down to close
    if (dy > 80 && Math.abs(dy) > Math.abs(dx) * 1.5) {
      onClose();
      return;
    }

    // Quick tap to close (didn't move much, short duration)
    if (!hasMoved.current && elapsed < 300) {
      onClose();
    }
  };

  /* keyboard */
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose, onPrev, onNext]);

  /* prevent body scroll when lightbox is open */
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-[200] bg-black/95 flex items-center justify-center select-none"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Close button — large touch target */}
      <button
        onClick={onClose}
        className="absolute top-3 right-3 sm:top-4 sm:right-4 text-white/80 hover:text-white transition-colors z-20 p-3 rounded-full bg-white/10 active:bg-white/20"
        aria-label="Закрыть"
      >
        <X className="w-6 h-6 sm:w-7 sm:h-7" />
      </button>

      {/* Hint for mobile */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 text-white/40 text-xs sm:hidden z-20 pointer-events-none">
        Свайп ← → листать · ↓ закрыть
      </div>

      {/* Prev button — large touch area */}
      <button
        onClick={(e) => { e.stopPropagation(); onPrev(); }}
        className="absolute left-0 top-0 bottom-0 w-16 sm:w-20 flex items-center justify-start pl-2 sm:pl-4 text-white/40 hover:text-white active:text-white transition-colors z-10"
        aria-label="Предыдущий"
      >
        <ChevronLeft className="w-8 h-8 sm:w-10 sm:h-10" />
      </button>

      {/* Image */}
      <div className="w-full h-full flex items-center justify-center px-14 sm:px-24 py-16">
        <img
          src={images[index]}
          alt={`Отзыв ${index + 1}`}
          className="max-w-full max-h-full rounded-xl object-contain pointer-events-none"
          draggable={false}
        />
      </div>

      {/* Next button — large touch area */}
      <button
        onClick={(e) => { e.stopPropagation(); onNext(); }}
        className="absolute right-0 top-0 bottom-0 w-16 sm:w-20 flex items-center justify-end pr-2 sm:pr-4 text-white/40 hover:text-white active:text-white transition-colors z-10"
        aria-label="Следующий"
      >
        <ChevronRight className="w-8 h-8 sm:w-10 sm:h-10" />
      </button>

      {/* Counter */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/50 text-sm font-sans z-20">
        {index + 1} / {images.length}
      </div>
    </div>
  );
}

/* ─── Auto-scrolling marquee gallery ─── */
function AutoScrollGallery({ onImageClick }: { onImageClick: (index: number) => void }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const animRef = useRef<number>(0);
  const isPaused = useRef(false);
  const speedRef = useRef(0.4); // px per frame — very slow

  /* Duplicate images for seamless loop */
  const loopImages = [...GALLERY_IMAGES, ...GALLERY_IMAGES, ...GALLERY_IMAGES];

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    /* Start from middle set so we can scroll both ways */
    const singleSetWidth = el.scrollWidth / 3;
    el.scrollLeft = singleSetWidth;

    const tick = () => {
      if (!isPaused.current && el) {
        el.scrollLeft += speedRef.current;

        /* Loop: if we've scrolled past the 2nd set, jump back to 1st */
        if (el.scrollLeft >= singleSetWidth * 2) {
          el.scrollLeft -= singleSetWidth;
        }
        /* If somehow scrolled before 1st set */
        if (el.scrollLeft <= 0) {
          el.scrollLeft += singleSetWidth;
        }
      }
      animRef.current = requestAnimationFrame(tick);
    };

    animRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animRef.current);
  }, []);

  return (
    <div
      className="relative mt-5"
      onMouseEnter={() => { isPaused.current = true; }}
      onMouseLeave={() => { isPaused.current = false; }}
      onTouchStart={() => { isPaused.current = true; }}
      onTouchEnd={() => { setTimeout(() => { isPaused.current = false; }, 2000); }}
    >
      {/* Fade edges */}
      <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-8 z-10 bg-gradient-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-8 z-10 bg-gradient-to-l from-background to-transparent" />

      <div
        ref={scrollRef}
        className="flex gap-3 overflow-x-auto scrollbar-hide"
        style={{ scrollBehavior: "auto" }}
      >
        {loopImages.map((src, i) => (
          <button
            key={i}
            onClick={() => onImageClick(i % GALLERY_IMAGES.length)}
            className="flex-shrink-0 rounded-xl overflow-hidden hover:ring-2 hover:ring-lingi-orange/50 transition-all duration-200 focus:outline-none active:scale-95"
          >
            <img
              src={src}
              alt={`Отзыв ${(i % GALLERY_IMAGES.length) + 1}`}
              className="h-48 sm:h-56 w-auto object-cover rounded-xl"
              loading="lazy"
            />
          </button>
        ))}
      </div>
    </div>
  );
}

/* ─── Main Modal ─── */
interface ResultsModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResultsModal({ open, onClose }: ResultsModalProps) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Скролл в самый верх при открытии модалки
  useEffect(() => {
    if (open) {
      requestAnimationFrame(() => {
        if (contentRef.current) {
          contentRef.current.scrollTop = 0;
        }
      });
    }
  }, [open]);

  const handlePrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? 0 : prev === 0 ? GALLERY_IMAGES.length - 1 : prev - 1
    );
  }, []);

  const handleNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? 0 : prev === GALLERY_IMAGES.length - 1 ? 0 : prev + 1
    );
  }, []);

  return (
    <>
      <Dialog open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
        <DialogContent ref={contentRef} onOpenAutoFocus={(e) => e.preventDefault()} className="sm:max-w-[640px] rounded-2xl p-6 sm:p-8 gap-0 max-h-[90vh] overflow-y-auto">
          <DialogHeader className="mb-4">
            <DialogTitle className="text-xl sm:text-2xl font-bold text-foreground">
              {RESULTS_TITLE}
            </DialogTitle>
            <p className="text-base text-muted-foreground font-medium mt-1">
              {RESULTS_SUBTITLE}
            </p>
          </DialogHeader>

          <p className="text-foreground/80 leading-relaxed text-sm sm:text-base">
            {RESULTS_BODY}
          </p>

          {/* Auto-scrolling gallery */}
          <AutoScrollGallery onImageClick={(i) => setLightboxIndex(i)} />

          <p className="text-xs text-muted-foreground/50 mt-3 text-center">
            Нажмите на скриншот, чтобы увеличить
          </p>
        </DialogContent>
      </Dialog>

      {lightboxIndex !== null && (
        <Lightbox
          images={GALLERY_IMAGES}
          index={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onPrev={handlePrev}
          onNext={handleNext}
        />
      )}
    </>
  );
}
