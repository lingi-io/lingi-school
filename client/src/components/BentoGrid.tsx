/*
 * ============================================================
 * BentoGrid — Сетка карточек / Card Grid
 * ============================================================
 *
 * ПОРЯДОК КАРТОЧЕК / CARD ORDER (рекомендованный):
 * 1. LINGI (лого)
 * 2. Почему LINGI
 * 3. Об основателе
 * 4. Результаты
 * 5. Коуч-сессии
 * 6. Преподаватели школы
 * 7. Личный консалтинг
 * 8. Запись на первую встречу
 * 9. Бонусный TG-канал
 * 10. Офлайн выезды
 * 11. Условия
 *
 * Раскладка по колонкам (зигзаг сверху вниз):
 * Левая:  1-Logo, 3-Founder, 5-Coaching, 7-Consulting, 9-Telegram, 11-Conditions
 * Правая: 2-WhyLingi, 4-Results, 6-Teachers, 8-FirstMeeting, 10-Trips
 * ============================================================
 */

import { motion } from "framer-motion";
import { Send, ArrowRight, FileText, Bell } from "lucide-react";

const FALLBACK = {
  images: {
    logo: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663290027541/EPURDaGtuaUnRqMM.PNG",
    firstMeeting:
      "https://files.manuscdn.com/user_upload_by_module/session_file/310519663290027541/sFQyxeXhhoMIBuFH.PNG",
    consulting:
      "https://files.manuscdn.com/user_upload_by_module/session_file/310519663290027541/GxFZlFEXCDAzAjfG.jpg",
    coaching:
      "https://files.manuscdn.com/user_upload_by_module/session_file/310519663290027541/NgCQxZhISmNYPpam.JPG",
    teachers:
      "https://d2xsxph8kpxj0f.cloudfront.net/310519663290027541/coKLoSnr2CrCDtgNCHJiuL/IMG_2271_3b1ec5c8.jpeg",
    telegram:
      "https://d2xsxph8kpxj0f.cloudfront.net/310519663290027541/coKLoSnr2CrCDtgNCHJiuL/IMG_2276_35e37610.JPG",
    conditions:
      "https://d2xsxph8kpxj0f.cloudfront.net/310519663290027541/coKLoSnr2CrCDtgNCHJiuL/lingi_envelope_clean_6b07fc5c.png",
    tripsWaitlist:
      "https://files.manuscdn.com/user_upload_by_module/session_file/310519663290027541/qQGEjHzRrugYlnqp.JPG",
    whyLingi:
      "https://d2xsxph8kpxj0f.cloudfront.net/310519663290027541/coKLoSnr2CrCDtgNCHJiuL/IMG_2272_whylingi_d2521e99.jpeg",
    aboutFounder:
      "https://d2xsxph8kpxj0f.cloudfront.net/310519663290027541/coKLoSnr2CrCDtgNCHJiuL/founder_portrait_2f65329f.jpeg",
    results:
      "https://d2xsxph8kpxj0f.cloudfront.net/310519663290027541/coKLoSnr2CrCDtgNCHJiuL/IMG_2268_fc5d8272.JPG",
  },
  titles: {
    logo: "",
    "first-meeting": "Запись на первую встречу со школой",
    consulting: "Личный консалтинг с Анастасией",
    coaching: "Коуч сессии",
    teachers: "Преподаватели школы",
    telegram: "Бонусный тг канал",
    conditions: "Условия",
    "trips-waitlist": "Офлайн выезды",
    "why-lingi": "Почему LINGI",
    "about-founder": "Об основателе",
    results: "Результаты",
  },
  aspectRatios: {
    /* LEFT COLUMN: Logo, Founder, Coaching, Consulting, Telegram, Conditions */
    /* Left total: 0.88+1.5+1.25+1.4+0.95+0.9 = 6.88 */
    logo: "1 / 0.88",
    "about-founder": "1 / 1.5",
    coaching: "1 / 1.05",
    consulting: "1 / 1.4",
    telegram: "1 / 0.95",
    conditions: "1 / 1.08",
    /* RIGHT COLUMN: WhyLingi, Results, Teachers, FirstMeeting, Trips */
    /* Left has 6 cards (5 gaps), Right has 5 cards (4 gaps). Extra gap compensated. */
    "why-lingi": "1 / 1.5",
    results: "1 / 1.25",
    teachers: "1 / 1.35",
    "first-meeting": "1 / 1.55",
    "trips-waitlist": "1 / 1.38",
  },
} as const;

const CARD_ID_TO_IMAGE_KEY: Record<string, keyof typeof FALLBACK.images> = {
  logo: "logo",
  "first-meeting": "firstMeeting",
  consulting: "consulting",
  coaching: "coaching",
  teachers: "teachers",
  telegram: "telegram",
  conditions: "conditions",
  "trips-waitlist": "tripsWaitlist",
  "why-lingi": "whyLingi",
  "about-founder": "aboutFounder",
  results: "results",
};

export interface BentoCardContent {
  title: string;
  imageUrl: string;
  subtitle?: string;
  hintText?: string;
  linkUrl?: string;
  aspectRatio?: string;
}

interface BentoGridProps {
  onCardClick: (id: string) => void;
  onConditionsClick: () => void;
  contentByCardId?: Record<string, BentoCardContent>;
}

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { delay: delay * 0.09, duration: 0.5 },
});

function ClickHint({ text = "Подробнее" }: { text?: string }) {
  return (
    <div className="mt-2 flex items-center gap-1 text-white/60 group-hover:text-white/90 transition-colors duration-300">
      <span className="text-xs font-medium tracking-wide font-sans">
        {text}
      </span>
      <ArrowRight className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-0.5" />
    </div>
  );
}

function CardTitle({ children }: { children: React.ReactNode }) {
  return (
    <span className="text-white text-lg sm:text-xl lg:text-2xl font-normal leading-tight block font-display">
      {children}
    </span>
  );
}

function useCardContent(
  contentByCardId: Record<string, BentoCardContent> | undefined,
  cardId: string
): BentoCardContent {
  const imageKey = CARD_ID_TO_IMAGE_KEY[cardId];
  const fallbackImage = imageKey ? FALLBACK.images[imageKey] : "";
  const content = contentByCardId?.[cardId];
  return {
    title:
      content?.title ??
      FALLBACK.titles[cardId as keyof typeof FALLBACK.titles] ??
      "",
    imageUrl: content?.imageUrl ?? fallbackImage,
    subtitle: content?.subtitle,
    hintText: content?.hintText,
    linkUrl: content?.linkUrl,
    aspectRatio:
      content?.aspectRatio ??
      FALLBACK.aspectRatios[cardId as keyof typeof FALLBACK.aspectRatios],
  };
}

export function BentoGrid({
  onCardClick,
  onConditionsClick,
  contentByCardId,
}: BentoGridProps) {
  const logo = useCardContent(contentByCardId, "logo");
  const whyLingi = useCardContent(contentByCardId, "why-lingi");
  const aboutFounder = useCardContent(contentByCardId, "about-founder");
  const results = useCardContent(contentByCardId, "results");
  const coaching = useCardContent(contentByCardId, "coaching");
  const teachers = useCardContent(contentByCardId, "teachers");
  const consulting = useCardContent(contentByCardId, "consulting");
  const firstMeeting = useCardContent(contentByCardId, "first-meeting");
  const telegram = useCardContent(contentByCardId, "telegram");
  const tripsWaitlist = useCardContent(contentByCardId, "trips-waitlist");
  const conditions = useCardContent(contentByCardId, "conditions");

  return (
    <div className="max-w-[560px] md:max-w-[700px] lg:max-w-[820px] xl:max-w-[900px] mx-auto">
      <div className="flex gap-3 sm:gap-4 lg:gap-5">
        {/* ═══════════════ ЛЕВАЯ КОЛОНКА ═══════════════ */}
        {/* 1-Logo, 3-Founder, 5-Coaching, 7-Consulting, 9-Telegram, 11-Conditions */}
        <div className="flex-1 flex flex-col gap-3 sm:gap-4 lg:gap-5">
          {/* 1. CARD: logo */}
          <motion.div
            {...fadeUp(0)}
            className="rounded-2xl lg:rounded-3xl overflow-hidden"
          >
            <div
              className="w-full bg-cover bg-center"
              style={{
                backgroundImage: `url(${logo.imageUrl})`,
                aspectRatio: logo.aspectRatio ?? "1 / 1.0",
              }}
            />
          </motion.div>

          {/* 3. CARD: about-founder */}
          <motion.div
            {...fadeUp(2)}
            className="rounded-2xl lg:rounded-3xl overflow-hidden cursor-pointer group"
            onClick={() => onCardClick("about-founder")}
          >
            <div
              className="w-full bg-cover bg-center relative transition-all duration-300 group-hover:scale-[1.02]"
              style={{
                backgroundImage: `url(${aboutFounder.imageUrl})`,
                aspectRatio: aboutFounder.aspectRatio ?? "1 / 1.5",
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5 lg:p-7">
                <CardTitle>{aboutFounder.title}</CardTitle>
                <ClickHint text={aboutFounder.hintText} />
              </div>
            </div>
          </motion.div>

          {/* 5. CARD: coaching */}
          <motion.div
            {...fadeUp(4)}
            className="rounded-2xl lg:rounded-3xl overflow-hidden cursor-pointer group"
            onClick={() => onCardClick("coaching")}
          >
            <div
              className="w-full bg-cover bg-center relative transition-all duration-300 group-hover:scale-[1.02]"
              style={{
                backgroundImage: `url(${coaching.imageUrl})`,
                aspectRatio: coaching.aspectRatio ?? "1 / 1.05",
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5 lg:p-7">
                <CardTitle>{coaching.title}</CardTitle>
                <ClickHint text={coaching.hintText} />
              </div>
            </div>
          </motion.div>

          {/* 7. CARD: consulting */}
          <motion.div
            {...fadeUp(6)}
            className="rounded-2xl lg:rounded-3xl overflow-hidden cursor-pointer group"
            onClick={() => onCardClick("consulting")}
          >
            <div
              className="w-full bg-cover bg-center relative transition-all duration-300 group-hover:scale-[1.02]"
              style={{
                backgroundImage: `url(${consulting.imageUrl})`,
                aspectRatio: consulting.aspectRatio ?? "1 / 1.4",
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5 lg:p-7">
                <CardTitle>{consulting.title}</CardTitle>
                <ClickHint text={consulting.hintText} />
              </div>
            </div>
          </motion.div>

          {/* 9. CARD: telegram */}
          <motion.div
            {...fadeUp(8)}
            className="rounded-2xl lg:rounded-3xl overflow-hidden group"
          >
            <a
              href={telegram.linkUrl ?? "https://t.me/Lingi_io"}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full"
            >
              <div
                className="w-full bg-cover bg-center relative transition-all duration-300 group-hover:scale-[1.02]"
                style={{
                  backgroundImage: `url(${telegram.imageUrl})`,
                  aspectRatio: telegram.aspectRatio ?? "1 / 0.95",
                }}
              >
                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5 lg:p-7">
                  <span className="text-white text-lg sm:text-xl lg:text-2xl font-normal leading-tight block font-display mb-1">
                    {telegram.subtitle ?? "Полезные материалы для учеников"}
                  </span>
                  <div className="mt-2 flex items-center gap-1.5 text-white/60 group-hover:text-white/90 transition-colors duration-300">
                    <Send className="w-4 h-4" />
                    <span className="text-xs font-medium font-sans">
                      Перейти в Telegram
                    </span>
                    <ArrowRight className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </div>
                </div>
              </div>
            </a>
          </motion.div>

          {/* 11. CARD: conditions */}
          <motion.div
            {...fadeUp(10)}
            className="rounded-2xl lg:rounded-3xl overflow-hidden cursor-pointer group"
            onClick={onConditionsClick}
          >
            <div
              className="w-full bg-cover bg-center relative transition-all duration-300 group-hover:scale-[1.02]"
              style={{
                backgroundImage: `url(${conditions.imageUrl})`,
                aspectRatio: conditions.aspectRatio ?? "1 / 1.08",
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5 lg:p-7">
                <CardTitle>{conditions.title}</CardTitle>
                <div className="mt-2 flex items-center gap-1 text-white/60 group-hover:text-white/90 transition-colors duration-300">
                  <FileText className="w-3 h-3" />
                  <span className="text-xs font-medium tracking-wide font-sans">
                    Читать
                  </span>
                  <ArrowRight className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-0.5" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* ═══════════════ ПРАВАЯ КОЛОНКА ═══════════════ */}
        {/* 2-WhyLingi, 4-Results, 6-Teachers, 8-FirstMeeting, 10-Trips */}
        <div className="flex-1 flex flex-col gap-3 sm:gap-4 lg:gap-5">
          {/* 2. CARD: why-lingi — neutral clean card, no photo */}
          <motion.div
            {...fadeUp(1)}
            className="rounded-2xl lg:rounded-3xl overflow-hidden cursor-pointer group"
            onClick={() => onCardClick("why-lingi")}
          >
            <div
              className="w-full bg-[#1a3a6b] relative flex flex-col justify-end transition-all duration-300 group-hover:scale-[1.02]"
              style={{
                aspectRatio: whyLingi.aspectRatio ?? "1 / 1.5",
                backgroundImage: "url(mountain.GIF)",
                backgroundSize: "contain",
                backgroundRepeat: "no-repeat",
                aspectRatio: results.aspectRatio ?? "1 / 1.25",
              }}
            >
              <div className="p-6 sm:p-7 lg:p-9 flex flex-col justify-between h-full">
                <p className="text-sm sm:text-base text-white/60 leading-relaxed max-w-[90%] font-sans">
                  Мы не учим английский. Мы убираем то, что мешает вам на нём
                  говорить.
                </p>
                <div className="mt-auto">
                  <CardTitle>{whyLingi.title}</CardTitle>
                  <ClickHint text={whyLingi.hintText} />
                </div>
              </div>
            </div>
          </motion.div>

          {/* 4. CARD: results */}
          <motion.div
            {...fadeUp(3)}
            className="rounded-2xl lg:rounded-3xl overflow-hidden cursor-pointer group"
            onClick={() => onCardClick("results")}
          >
            <div
              className="w-full bg-cover bg-center relative transition-all duration-300 group-hover:scale-[1.02]"
              style={{
                backgroundImage: `url(${results.imageUrl})`,
                aspectRatio: results.aspectRatio ?? "1 / 1.25",
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5 lg:p-7">
                <CardTitle>{results.title}</CardTitle>
                <ClickHint text={results.hintText} />
              </div>
            </div>
          </motion.div>

          {/* 6. CARD: teachers */}
          <motion.div
            {...fadeUp(5)}
            className="rounded-2xl lg:rounded-3xl overflow-hidden cursor-pointer group"
            onClick={() => onCardClick("teachers")}
          >
            <div
              className="w-full bg-cover bg-center relative transition-all duration-300 group-hover:scale-[1.02]"
              style={{
                backgroundImage: `url(${teachers.imageUrl})`,
                aspectRatio: teachers.aspectRatio ?? "1 / 1.35",
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5 lg:p-7">
                <CardTitle>{teachers.title}</CardTitle>
                <ClickHint text={teachers.hintText} />
              </div>
            </div>
          </motion.div>

          {/* 8. CARD: first-meeting */}
          <motion.div
            {...fadeUp(7)}
            className="rounded-2xl lg:rounded-3xl overflow-hidden cursor-pointer group"
            onClick={() => onCardClick("first-meeting")}
          >
            <div
              className="w-full bg-cover bg-center relative transition-all duration-300 group-hover:scale-[1.02]"
              style={{
                backgroundImage: `url(${firstMeeting.imageUrl})`,
                aspectRatio: firstMeeting.aspectRatio ?? "1 / 1.55",
              }}
            >
              <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5 lg:p-7">
                <CardTitle>{firstMeeting.title}</CardTitle>
                <ClickHint text={firstMeeting.hintText ?? "Записаться"} />
              </div>
            </div>
          </motion.div>

          {/* 10. CARD: trips-waitlist */}
          <motion.div
            {...fadeUp(9)}
            className="rounded-2xl lg:rounded-3xl overflow-hidden cursor-pointer group"
            onClick={() => onCardClick("trips-waitlist")}
          >
            <div
              className="w-full bg-cover bg-center relative transition-all duration-300 group-hover:scale-[1.02]"
              style={{
                backgroundImage: `url(${tripsWaitlist.imageUrl})`,
                aspectRatio: tripsWaitlist.aspectRatio ?? "1 / 1.38",
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5 lg:p-7">
                <CardTitle>{tripsWaitlist.title}</CardTitle>
                <span className="text-white/50 text-sm mt-1 block italic font-sans">
                  soon
                </span>
                <div className="mt-2 flex items-center gap-1 text-white/60 group-hover:text-white/90 transition-colors duration-300">
                  <Bell className="w-3 h-3" />
                  <span className="text-xs font-medium tracking-wide font-sans">
                    {tripsWaitlist.hintText ?? "Хочу узнать"}
                  </span>
                  <ArrowRight className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-0.5" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
