/*
 * ============================================================
 * CoachingModal — Лингвокоучинг / Coaching Sessions
 * ============================================================
 * 
 * Два раздела / Two sections:
 * 1. Общий английский / General English
 * 2. Бизнес английский / Business English
 * 
 * КАК ИЗМЕНИТЬ ТЕКСТ / HOW TO CHANGE TEXT:
 * Найдите FALLBACK_SECTIONS и замените body.
 * Find FALLBACK_SECTIONS and replace body.
 * 
 * TELEGRAM BOT / ТЕЛЕГРАМ БОТ:
 * Токен и Chat ID настроены ниже в константах.
 * Token and Chat ID are configured below in constants.
 * ============================================================
 */

import { useState, useEffect, useRef } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { CheckCircle, Loader2 } from "lucide-react";
import type { SanityCoachingModal } from "@/lib/sanity";

/*
  TELEGRAM НАСТРОЙКИ / TELEGRAM SETTINGS
  Замените токен и chat_id на свои, если нужно
  Replace token and chat_id with yours if needed
*/
const TELEGRAM_BOT_TOKEN = "8467368243:AAE8xZdBz6n31600swcfWJH4IU02D9rCfGI";
const TELEGRAM_CHAT_ID = "209345178";

type Tab = "general" | "business";

interface CoachingModalProps {
  open: boolean;
  onClose: () => void;
  content?: SanityCoachingModal | null;
}

/*
  ТЕКСТЫ РАЗДЕЛОВ / SECTION TEXTS
  Обновлённые тексты из pasted_content.txt
  Updated texts from pasted_content.txt
*/
const FALLBACK_SECTIONS: Record<Tab, { tabLabel: string; body: string }> = {
  /* ─── Общий английский / General English ─── */
  general: {
    tabLabel: "Общий английский",
    body: `Лингвокоучинг с Анастасией — Общий английский

Вы знаете слова. Вы учили грамматику. Но когда нужно заговорить — всё исчезает. Замираете, переключаетесь на русский или просто молчите. Знакомо?

Мы не будем проходить все правила подряд по учебнику. Из миллиона правил мы возьмём только те, которые нужны именно вам. И я честно покажу, какие ошибки действительно важны, а какие можно спокойно себе простить — вас всё равно поймут.

Это работа с человеком, который сам прошёл путь от нуля в новой стране до свободного общения на четырёх языках.

Что мы делаем:
• Диагностика — не тест, а живой разговор, чтобы понять вашу реальную точку
• Убираем языковой барьер через ситуации из вашей жизни, а не из учебника
• Работаем с произношением, уверенностью и навыком думать на английском

Для кого:
• Живёте за рубежом, но английский не двигается
• Понимаете, но не можете свободно говорить
• Стесняетесь акцента или боитесь ошибок

$80/час`,
  },
  /* ─── Бизнес английский / Business English ─── */
  business: {
    tabLabel: "Бизнес английский",
    body: `Лингвокоучинг с Анастасией — Бизнес английский

Для тех, кому английский нужен для работы, а не для галочки. Переговоры, презентации, переписка, собеседования, созвоны с международной командой.

Это не курс делового английского из учебника. Это работа с вашими реальными рабочими задачами — от email клиенту до выступления перед инвесторами.

Что мы делаем:
• Разбираем вашу рабочую коммуникацию и находим слабые места
• Строим уверенность в переговорах и деловой переписке
• Работаем с профессиональной лексикой вашей сферы

Для кого:
• Предприниматели, которые выходят на международный рынок
• Руководители и специалисты в международных командах
• Те, кто готовится к собеседованию или новой должности на английском

$100/час`,
  },
};

export function CoachingModal({ open, onClose, content }: CoachingModalProps) {
  const [activeTab, setActiveTab] = useState<Tab>("general");
  const contentRef = useRef<HTMLDivElement>(null);
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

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

  const sectionsByTab = (content?.sections ?? []).reduce(
    (acc, s) => {
      if (s.tabId === "general" || s.tabId === "business") acc[s.tabId] = s;
      return acc;
    },
    {} as Record<Tab, { tabLabel: string; body?: string }>
  );
  const tabLabel =
    sectionsByTab[activeTab]?.tabLabel ?? FALLBACK_SECTIONS[activeTab].tabLabel;
  const bodyText =
    sectionsByTab[activeTab]?.body ?? FALLBACK_SECTIONS[activeTab].body;
  const modalTitle = content?.title ?? "Коуч сессии";
  const formTitlePrefix = content?.formTitle ?? "Оставить заявку —";
  const successTitle = content?.successTitle ?? "Заявка отправлена!";
  const successMessage = content?.successMessage ?? "Мы свяжемся с вами в ближайшее время";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !contact.trim()) {
      toast.error("Пожалуйста, заполните имя и контакт");
      return;
    }

    setSending(true);

    const text = `📩 Новая заявка с сайта LINGI!\n\n📌 Раздел: Коуч сессии — ${tabLabel}\n👤 Имя: ${name}\n📱 Контакт: ${contact}${message ? `\n💬 Сообщение: ${message}` : ""}\n\n⏰ ${new Date().toLocaleString("ru-RU")}`;

    try {
      const response = await fetch(
        `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: TELEGRAM_CHAT_ID,
            text,
            parse_mode: "HTML",
          }),
        }
      );

      if (response.ok) {
        setSent(true);
        toast.success("Заявка отправлена!");
        setTimeout(() => {
          setName("");
          setContact("");
          setMessage("");
          setSent(false);
          onClose();
        }, 2000);
      } else {
        toast.error("Ошибка отправки. Попробуйте позже.");
      }
    } catch {
      toast.error("Ошибка сети. Проверьте подключение.");
    } finally {
      setSending(false);
    }
  };

  const handleOpenChange = (isOpen: boolean) => {
    if (!isOpen) {
      onClose();
      setTimeout(() => {
        setSent(false);
        setName("");
        setContact("");
        setMessage("");
      }, 300);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent ref={contentRef} onOpenAutoFocus={(e) => e.preventDefault()} className="sm:max-w-[540px] rounded-2xl p-6 sm:p-8 gap-0 max-h-[90vh] overflow-y-auto">
        <DialogHeader className="mb-5">
          <DialogTitle className="text-xl sm:text-2xl font-bold text-foreground">
            {modalTitle}
          </DialogTitle>
        </DialogHeader>

        {/* Табы / Tabs */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setActiveTab("general")}
            className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
              activeTab === "general"
                ? "bg-lingi-navy text-white"
                : "bg-secondary text-muted-foreground hover:bg-secondary/80"
            }`}
          >
            {sectionsByTab.general?.tabLabel ?? "Общий английский"}
          </button>
          <button
            onClick={() => setActiveTab("business")}
            className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
              activeTab === "business"
                ? "bg-lingi-navy text-white"
                : "bg-secondary text-muted-foreground hover:bg-secondary/80"
            }`}
          >
            {sectionsByTab.business?.tabLabel ?? "Бизнес английский"}
          </button>
        </div>

        {/* Текст раздела / Section text */}
        <div className="space-y-4 text-foreground/80 leading-relaxed">
          <div className="space-y-3 text-sm">
            {bodyText.split(/\n\n+/).map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </div>

        {/* Разделитель / Divider */}
        <div className="h-px bg-border my-6" />

        {sent ? (
          <div className="flex flex-col items-center py-6 gap-3">
            <CheckCircle className="w-12 h-12 text-green-500" />
            <p className="text-lg font-semibold text-foreground">{successTitle}</p>
            <p className="text-sm text-muted-foreground">{successMessage}</p>
          </div>
        ) : (
          /* ФОРМА ЗАЯВКИ / APPLICATION FORM */
          <form onSubmit={handleSubmit} className="space-y-4">
            <h3 className="text-base font-semibold text-foreground">
              {formTitlePrefix} {tabLabel}
            </h3>

            <div className="space-y-2">
              <Label htmlFor="coaching-name" className="text-sm font-medium">
                Ваше имя
              </Label>
              <Input
                id="coaching-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder=""
                className="rounded-xl h-11"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="coaching-contact" className="text-sm font-medium">
                Telegram / Email / Телефон
              </Label>
              <Input
                id="coaching-contact"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="@username или email"
                className="rounded-xl h-11"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="coaching-message" className="text-sm font-medium">
                Комментарий (необязательно)
              </Label>
              <Textarea
                id="coaching-message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Было бы здорово, если бы вы поделились своими целями"
                className="rounded-xl min-h-[80px] resize-none"
              />
            </div>

            <Button
              type="submit"
              disabled={sending}
              className="w-full h-12 rounded-xl text-base font-semibold bg-lingi-navy hover:bg-lingi-navy/90 text-white transition-all duration-200"
            >
              {sending ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Отправка...
                </>
              ) : (
                "Отправить заявку"
              )}
            </Button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
