/*
 * ============================================================
 * ResultsGallery — Результаты / Results
 * ============================================================
 *
 * Блок с отзывами учеников + галерея скриншотов.
 * Block with student testimonials + screenshot gallery.
 *
 * ГАЛЕРЕЯ / GALLERY:
 * Кликабельная + свайпабельная на мобильных.
 * Clickable + swipeable on mobile.
 *
 * КАК ДОБАВИТЬ СКРИНШОТ / HOW TO ADD A SCREENSHOT:
 * Добавьте URL в массив GALLERY_IMAGES ниже.
 * Add URL to the GALLERY_IMAGES array below.
 *
 * КАК ИЗМЕНИТЬ ТЕКСТ / HOW TO CHANGE TEXT:
 * Замените текст в RESULTS_TEXT.
 * Replace text in RESULTS_TEXT.
 * ============================================================
 */

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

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
  ТЕКСТ РЕЗУЛЬТАТОВ / RESULTS TEXT
  Замените на свой / Replace with yours
*/
const RESULTS_SUBTITLE = "Не обещаем. Показываем.";
const RESULTS_TEXT = [
  "Кто-то пришёл после лет неудачных попыток с другими преподавателями. Кто-то — с нуля. Кто-то готовился к экзамену и не верил, что сдаст. Вот что они написали, когда получилось:",
];

/*
 * Lightbox — полноэкранный просмотр / Fullscreen viewer
 * Поддерживает свайп на мобильных / Supports swipe on mobile
 */
function Lightbox({
  images,
  currentIndex,
  onClose,
  onPrev,
  onNext,
}: {
  images: string[];
  currentIndex: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  /* Свайп на мобильных / Swipe on mobile */
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    const diff = touchStartX.current - touchEndX.current;
    if (Math.abs(diff) > 50) {
      if (diff > 0) onNext();
      else onPrev();
    }
  };

  /* Клавиатурная навигация / Keyboard navigation */
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    },
    [onClose, onPrev, onNext]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [handleKeyDown]);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/90"
        onClick={onClose}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {/* Кнопка закрытия / Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          aria-label="Закрыть / Close"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Стрелка влево / Left arrow */}
        {images.length > 1 && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onPrev();
            }}
            className="absolute left-2 sm:left-4 z-10 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            aria-label="Предыдущее / Previous"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
        )}

        {/* Изображение / Image */}
        <motion.img
          key={currentIndex}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.2 }}
          src={images[currentIndex]}
          alt={`Отзыв ${currentIndex + 1}`}
          className="max-h-[85vh] max-w-[90vw] object-contain rounded-lg"
          onClick={(e) => e.stopPropagation()}
        />

        {/* Стрелка вправо / Right arrow */}
        {images.length > 1 && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onNext();
            }}
            className="absolute right-2 sm:right-4 z-10 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            aria-label="Следующее / Next"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        )}

        {/* Счётчик / Counter */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/70 text-sm">
          {currentIndex + 1} / {images.length}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

export function ResultsGallery() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);

  const goPrev = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex(lightboxIndex === 0 ? GALLERY_IMAGES.length - 1 : lightboxIndex - 1);
  };

  const goNext = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex(lightboxIndex === GALLERY_IMAGES.length - 1 ? 0 : lightboxIndex + 1);
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6 }}
      className="mt-12 sm:mt-16 max-w-[560px] md:max-w-[700px] lg:max-w-[820px] xl:max-w-[900px] mx-auto"
    >
      {/* Заголовок / Title */}
      <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-2 font-display">
        Результаты
      </h2>
      <p className="text-lg sm:text-xl text-muted-foreground font-medium mb-6 sm:mb-8">
        {RESULTS_SUBTITLE}
      </p>

      {/* Текст / Text */}
      <div className="space-y-3 mb-8">
        {RESULTS_TEXT.map((paragraph, i) => (
          <motion.p
            key={i}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.4 }}
            className="text-foreground/80 leading-relaxed text-sm sm:text-base"
          >
            {paragraph}
          </motion.p>
        ))}
      </div>

      {/* Галерея / Gallery — горизонтальный скролл / horizontal scroll */}
      <div
        ref={scrollRef}
        className="flex gap-3 sm:gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide"
        style={{
          scrollbarWidth: "none",
          msOverflowStyle: "none",
          WebkitOverflowScrolling: "touch",
        }}
      >
        {GALLERY_IMAGES.map((src, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.4 }}
            className="shrink-0 snap-center cursor-pointer group"
            onClick={() => openLightbox(i)}
          >
            <div className="w-[200px] sm:w-[220px] lg:w-[240px] rounded-xl overflow-hidden border border-border shadow-sm group-hover:shadow-md transition-shadow duration-300">
              <img
                src={src}
                alt={`Отзыв ученика ${i + 1}`}
                className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                loading="lazy"
              />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Подсказка свайпа / Swipe hint — только мобильные / mobile only */}
      <p className="sm:hidden text-center text-xs text-muted-foreground/50 mt-2">
        ← свайпните для просмотра →
      </p>

      {/* Lightbox / Полноэкранный просмотр */}
      {lightboxIndex !== null && (
        <Lightbox
          images={GALLERY_IMAGES}
          currentIndex={lightboxIndex}
          onClose={closeLightbox}
          onPrev={goPrev}
          onNext={goNext}
        />
      )}
    </motion.section>
  );
}
