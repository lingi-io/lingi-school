/*
 * ============================================================
 * Home — Главная страница / Home Page
 * ============================================================
 *
 * Содержит: Bento-сетку карточек (все блоки — карточки в сетке)
 * Contains: Bento card grid (all blocks are cards in the grid)
 *
 * КАРТОЧКИ С МОДАЛКАМИ / CARDS WITH MODALS:
 * - Запись на первую встречу / First meeting
 * - Личный консалтинг / Personal consulting
 * - Преподаватели / Teachers
 * - Почему LINGI / Why LINGI (NEW)
 * - Об основателе / About Founder (NEW)
 * - Результаты / Results (NEW) — с автоскроллящейся галереей
 * - Офлайн выезды / Offline trips
 * ============================================================
 */

import { useEffect, useState } from "react";
import { BentoGrid } from "@/components/BentoGrid";
import { CardModal } from "@/components/CardModal";
import { CoachingModal } from "@/components/CoachingModal";
import { ConditionsModal } from "@/components/ConditionsModal";
import { ResultsModal } from "@/components/ResultsModal";
import type { BentoCardContent } from "@/components/BentoGrid";
import {
  fetchHomePage,
  sanityImageUrl,
  type SanityHomePage,
  type SanityModalContent,
} from "@/lib/sanity";

const MODAL_CARD_IDS = [
  "first-meeting",
  "consulting",
  "teachers",
  "trips-waitlist",
  "why-lingi",
  "about-founder",
] as const;

/*
 * ТЕКСТЫ МОДАЛЬНЫХ ОКОН / MODAL TEXTS
 * Тексты от клиента — без изменений / Client texts — unchanged
 */
const FALLBACK_MODALS: Record<string, { title: string; subtitle: string; body: React.ReactNode }> = {
  /* ─── Запись на первую встречу / First meeting ─── */
  "first-meeting": {
    title: "Запись на первую встречу со школой",
    subtitle: "Бесплатно · 30 минут · Онлайн",
    body: (
      <>
        <p className="text-foreground/80 leading-relaxed">
          Это не тест на уровень. Это 30 минут, за которые мы поймём, что вам действительно нужно.
        </p>
        <p className="text-foreground/80 leading-relaxed mt-3 font-semibold">
          Что мы сделаем:
        </p>
        <p className="text-foreground/80 leading-relaxed mt-2">
          <strong>Определим точку А</strong> — ваш текущий уровень и главные задачи. Не через тесты, а через живой разговор.
        </p>
        <p className="text-foreground/80 leading-relaxed mt-2">
          <strong>Подберём преподавателя</strong> — в нашей команде разные эксперты. Нам важно найти того, с кем вам будет комфортно и по темпу, и по интересам.
        </p>
        <p className="text-foreground/80 leading-relaxed mt-2">
          <strong>Покажем формат</strong> — вы увидите, как проходят занятия, на каких платформах мы работаем и чем наш подход отличается от обычных курсов.
        </p>
        <p className="text-foreground/60 leading-relaxed mt-3 text-sm italic">
          Это возможность задать все вопросы и понять, подходит ли вам наш подход. Без обязательств.
        </p>
      </>
    ),
  },
  /* ─── Личный консалтинг / Personal consulting ─── */
  consulting: {
    title: "Личный консалтинг с Анастасией",
    subtitle: "Путь к вашей языковой свободе начинается здесь",
    body: (
      <>
        <p className="text-foreground/80 leading-relaxed">
          Вы годами учите английский, но результата нет. Меняете репетиторов, покупаете курсы, скачиваете приложения — а воз и ныне там. Проблема не в усилиях. Проблема в том, что никто не разобрался, что именно не работает у вас.
        </p>
        <p className="text-foreground/80 leading-relaxed mt-3">
          Консалтинг — это две сессии, после которых вы точно знаете, что делать дальше.
        </p>
        <p className="text-foreground/80 leading-relaxed mt-3 font-semibold">
          Что мы делаем:
        </p>
        <ul className="text-foreground/80 leading-relaxed mt-1 space-y-1 text-sm list-none">
          <li>• Первая сессия: глубокий разбор — ваша история с английским, что пробовали, где застряли, что тормозит прогресс</li>
          <li>• Вторая сессия: конкретный план — методики, материалы, инструменты, книги, шаги. Всё под вас</li>
        </ul>
        <p className="text-foreground/80 leading-relaxed mt-3">
          Вы уходите с чётким маршрутом, по которому можете двигаться самостоятельно.
        </p>
        <p className="text-foreground/80 leading-relaxed mt-3 font-semibold">
          Для кого:
        </p>
        <ul className="text-foreground/80 leading-relaxed mt-1 space-y-1 text-sm list-none">
          <li>• Вы дисциплинированы и готовы работать сами, но не знаете как</li>
          <li>• Перепробовали курсы, приложения, репетиторов — ничего не сработало</li>
          <li>• Хотите разобраться раз и навсегда, что именно мешает, и получить план</li>
        </ul>
        <p className="text-foreground mt-4 font-semibold">
          $200 (2 сессии)
        </p>
        <p className="text-foreground/80 leading-relaxed mt-2">
          Хотите разобраться в своей ситуации? Оставьте заявку.
        </p>
      </>
    ),
  },
  /* ─── Преподаватели / Teachers ─── */
  teachers: {
    title: "Преподаватели школы",
    subtitle: "Ваш путь к уверенности под руководством профессионалов",
    body: (
      <>
        <p className="text-foreground/80 leading-relaxed">
          Не все задачи требуют работы с основателем. Для регулярных занятий в LINGI есть преподаватели, которых мы отобрали и обучили сами.
        </p>
        <p className="text-foreground/80 leading-relaxed mt-3">
          Они работают по методологии школы — через ваши реальные задачи, без зубрёжки и учебников из 2005 года. Каждый преподаватель проходит обучение внутри LINGI и работает по нашим стандартам.
        </p>
        <p className="text-foreground/80 leading-relaxed mt-3">
          Анастасия лично контролирует прогресс каждого ученика школы. Даже если вы занимаетесь с преподавателем, она следит за вашим маршрутом, корректирует программу и остаётся на связи. Вы не остаётесь один на один с преподавателем — за вашим результатом стоит вся школа.
        </p>
        <p className="text-foreground/80 leading-relaxed mt-3">
          Мы подберём преподавателя под ваш уровень, цели и расписание.
        </p>
        <p className="text-foreground mt-4 font-semibold">
          $20/час
        </p>
      </>
    ),
  },
  /* ─── Офлайн выезды / Offline trips ─── */
  "trips-waitlist": {
    title: "Офлайн выезды",
    subtitle: "Offline trips — coming soon",
    body: (
      <>
        <p className="text-foreground/80 leading-relaxed">
          Мы готовим уникальные оффлайн-выезды, где вы сможете практиковать язык в живой среде,
          путешествовать и заводить новые знакомства.
        </p>
        <p className="text-foreground/80 leading-relaxed mt-3">
          Оставьте свои контакты, и мы сообщим вам первыми, когда откроется запись на ближайший
          выезд.
        </p>
      </>
    ),
  },
  /* ─── Почему LINGI / Why LINGI (NEW) ─── */
  "why-lingi": {
    title: "Почему LINGI",
    subtitle: "Мы не учим английский. Мы убираем то, что мешает вам на нём говорить.",
    body: (
      <>
        <p className="text-foreground/80 leading-relaxed">
          У каждого своя причина, почему английский не двигается. Кто-то знает грамматику, но замирает в разговоре. Кто-то учился годами, а на созвоне с коллегами переключается на русский. Кто-то сдал тест, но не может заказать кофе без Google Translate.
        </p>
        <p className="text-foreground/80 leading-relaxed mt-3">
          Мы начинаем с диагностики — не теста по грамматике, а живого разговора. Понимаем, где вы сейчас, что вас тормозит, и что для вас значит «говорить на английском». А потом строим маршрут под вас.
        </p>
        <p className="text-foreground/80 leading-relaxed mt-3">
          На обычных курсах — один метод для всех, цель «пройти уровень», грамматика из учебника. В LINGI — разбор вашей конкретной ситуации, язык через ваши реальные задачи, и цель одна: вы говорите. Не когда-нибудь. В первые недели.
        </p>
        <p className="text-foreground/80 leading-relaxed mt-3">
          Английский — это не предмет. Это инструмент. Он либо работает в вашей жизни, либо пылится в голове рядом со школьными формулами. Разница — в том, кто вам его дал и как.
        </p>
        <p className="text-foreground/80 leading-relaxed mt-3">
          Хотите проверить, как это работает? Оставьте заявку — первая встреча бесплатная.
        </p>
      </>
    ),
  },
  /* ─── Об основателе / About Founder ─── */
  "about-founder": {
    title: "Об основателе",
    subtitle: "Анастасия Доний",
    body: (
      <>
        <p className="text-foreground/60 leading-relaxed text-sm mb-3">
          Основатель LINGI · Лингвокоуч · 12 лет в преподавании
        </p>
        <p className="text-foreground/80 leading-relaxed">
          Образование — лингвист-переводчик и преподаватель. Переводила научные статьи, юридические документы, работала синхронистом для европейских делегаций. Открыла первую школу английского ещё в Украине в 18 лет. После переезда в Норвегию в 2022 году открыла свою школу здесь ещё раз.
        </p>
        <p className="text-foreground/80 leading-relaxed mt-3">
          Здесь выучила норвежский на уровень B2, работала операционным директором в IT-стартапе. Основала свою компанию в Норвегии и стала сооснователем HR Tech компании в Великобритании. Сейчас живёт и работает на четырёх языках — русский, украинский, английский, норвежский. Пятый — японский — в процессе.
        </p>
        <p className="text-foreground/80 leading-relaxed mt-3">
          Создала LINGI, потому что устала видеть, как люди годами учат английский и не могут на нём говорить. Здесь мы не проходим уровни — мы находим, что именно вас тормозит, и убираем это.
        </p>
        <p className="text-foreground/80 leading-relaxed mt-3">
          Хотите попробовать? Запишитесь на бесплатную пробную встречу — мы подберём удобный формат и расскажем, как устроено обучение в LINGI.
        </p>
      </>
    ),
  },
};

function buildContentByCardId(page: SanityHomePage | null): Record<string, BentoCardContent> | undefined {
  if (!page?.cards?.length) return undefined;
  const map: Record<string, BentoCardContent> = {};
  for (const card of page.cards) {
    if (!card.cardId) continue;
    map[card.cardId] = {
      title: card.title ?? "",
      imageUrl: sanityImageUrl(card.image),
      subtitle: card.subtitle,
      hintText: card.hintText,
      linkUrl: card.linkUrl,
      aspectRatio: card.aspectRatio,
    };
  }
  return Object.keys(map).length > 0 ? map : undefined;
}

function buildModalContentsByCardId(
  page: SanityHomePage | null
): Record<string, SanityModalContent> | undefined {
  if (!page?.modalContents?.length) return undefined;
  const map: Record<string, SanityModalContent> = {};
  for (const m of page.modalContents) {
    if (m.cardId) map[m.cardId] = m;
  }
  return Object.keys(map).length > 0 ? map : undefined;
}

export default function Home() {
  const [activeModal, setActiveModal] = useState<string | null>(null);
  const [conditionsOpen, setConditionsOpen] = useState(false);
  const [coachingOpen, setCoachingOpen] = useState(false);
  const [resultsOpen, setResultsOpen] = useState(false);
  const [page, setPage] = useState<SanityHomePage | null>(null);

  useEffect(() => {
    fetchHomePage().then(setPage);
  }, []);

  const contentByCardId = buildContentByCardId(page);
  const modalContentsByCardId = buildModalContentsByCardId(page);
  const footer = page?.footer;

  return (
    <div className="min-h-screen bg-background">
      <main className="container py-6 sm:py-10">
        {/* ─── Bento-сетка карточек / Bento Card Grid ─── */}
        <BentoGrid
          onCardClick={(id) => {
            if (id === "coaching") setCoachingOpen(true);
            else if (id === "results") setResultsOpen(true);
            else setActiveModal(id);
          }}
          onConditionsClick={() => setConditionsOpen(true)}
          contentByCardId={contentByCardId}
        />

        {/* ─── Подвал / Footer ─── */}
        <footer className="mt-12 pb-8 text-center space-y-4">
          {/* Social icons */}
          <div className="flex items-center justify-center gap-5">
            <a href="https://www.instagram.com/lingi.io" target="_blank" rel="noopener noreferrer" aria-label="Instagram"
              className="text-muted-foreground/50 hover:text-muted-foreground transition-colors duration-200">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
              </svg>
            </a>
            <a href="https://www.threads.net/@lingi.io" target="_blank" rel="noopener noreferrer" aria-label="Threads"
              className="text-muted-foreground/50 hover:text-muted-foreground transition-colors duration-200">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 192 192" fill="currentColor">
                <path d="M141.537 88.988a66.667 66.667 0 0 0-2.518-1.143c-1.482-27.307-16.403-42.94-41.457-43.1h-.34c-14.986 0-27.449 6.396-35.12 18.036l13.779 9.452c5.73-8.695 14.724-10.548 21.348-10.548h.229c8.249.053 14.474 2.452 18.503 7.129 2.932 3.405 4.893 8.111 5.864 14.05-7.314-1.243-15.224-1.626-23.68-1.14-23.82 1.371-39.134 15.264-38.105 34.568.522 9.792 5.4 18.216 13.735 23.719 7.047 4.652 16.124 6.927 25.557 6.412 12.458-.683 22.231-5.436 29.049-14.127 5.178-6.6 8.453-15.153 9.899-25.93 5.937 3.583 10.337 8.298 12.767 13.966 4.132 9.635 4.373 25.468-8.546 38.376-11.319 11.308-24.925 16.2-45.488 16.351-22.809-.169-40.06-7.484-51.275-21.742C35.236 139.966 29.808 120.682 29.605 96c.203-24.682 5.63-43.966 16.133-57.317C56.954 24.425 74.204 17.11 97.013 16.94c22.975.17 40.526 7.52 52.171 21.847 5.71 7.026 10.015 15.86 12.853 26.162l16.147-4.308c-3.44-12.68-8.853-23.606-16.219-32.668C147.036 9.607 125.202.195 97.07 0h-.113C68.882.195 47.292 9.643 32.788 28.08 19.882 44.485 13.224 67.315 13.001 95.932L13 96v.067c.224 28.617 6.882 51.447 19.788 67.854C47.292 182.358 68.882 191.806 96.957 192h.113c24.96-.173 42.554-6.708 57.048-21.189 18.963-18.945 18.392-42.692 12.142-57.27-4.484-10.454-13.033-18.945-24.723-24.553ZM98.44 129.507c-10.44.588-21.286-4.098-21.82-14.135-.397-7.442 5.296-15.746 22.461-16.735 1.966-.113 3.895-.169 5.79-.169 6.235 0 12.068.606 17.371 1.765-1.978 24.702-13.58 28.713-23.802 29.274Z"/>
              </svg>
            </a>
            <a href="https://www.youtube.com/@lingi_io" target="_blank" rel="noopener noreferrer" aria-label="YouTube"
              className="text-muted-foreground/50 hover:text-muted-foreground transition-colors duration-200">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/>
                <path d="m10 15 5-3-5-3z"/>
              </svg>
            </a>
            <a href="https://www.tiktok.com/@lingi.io" target="_blank" rel="noopener noreferrer" aria-label="TikTok"
              className="text-muted-foreground/50 hover:text-muted-foreground transition-colors duration-200">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.75a4.85 4.85 0 0 1-1.01-.06z"/>
              </svg>
            </a>
            <a href="https://t.me/Lingi_io" target="_blank" rel="noopener noreferrer" aria-label="Telegram"
              className="text-muted-foreground/50 hover:text-muted-foreground transition-colors duration-200">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
              </svg>
            </a>
          </div>
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground tracking-wide">
              {footer?.orgNumber ?? "LINGI AS org nr 833520342"}
            </p>
            <p className="text-xs text-muted-foreground/60 tracking-wide">
              {footer?.copyright ?? "All rights reserved © 2026"}
            </p>
          </div>
        </footer>
      </main>

      {/* ─── Модальные окна / Modals ─── */}
      {MODAL_CARD_IDS.map((cardId) => {
        const sanityModal = modalContentsByCardId?.[cardId];
        const fallback = FALLBACK_MODALS[cardId];
        const title = sanityModal?.title ?? fallback?.title ?? cardId;
        const subtitle = sanityModal?.subtitle ?? fallback?.subtitle;
        const body = sanityModal?.body ? (
          <p className="text-foreground/80 leading-relaxed whitespace-pre-wrap">{sanityModal.body}</p>
        ) : (
          fallback?.body ?? null
        );
        return (
          <CardModal
            key={cardId}
            open={activeModal === cardId}
            onClose={() => setActiveModal(null)}
            title={title}
            subtitle={subtitle}
            cardId={cardId}
          >
            {body}
          </CardModal>
        );
      })}

      {/* Results modal with auto-scrolling gallery */}
      <ResultsModal
        open={resultsOpen}
        onClose={() => setResultsOpen(false)}
      />

      <CoachingModal
        open={coachingOpen}
        onClose={() => setCoachingOpen(false)}
        content={page?.coachingModal}
      />
      <ConditionsModal
        open={conditionsOpen}
        onClose={() => setConditionsOpen(false)}
        content={page?.conditionsModal}
      />
    </div>
  );
}
