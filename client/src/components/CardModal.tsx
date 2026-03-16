/*
 * ============================================================
 * CardModal — Модальное окно карточки / Card Modal
 * ============================================================
 * 
 * Это окно открывается при клике на карточку.
 * Содержит описание + форму заявки.
 * This modal opens when a card is clicked.
 * Contains description + application form.
 * 
 * TELEGRAM BOT / ТЕЛЕГРАМ БОТ:
 * Токен и Chat ID настроены ниже в константах.
 * Token and Chat ID are configured below in constants.
 * ============================================================
 */

import { useState, useEffect, useRef, type ReactNode } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { CheckCircle, Loader2 } from "lucide-react";

/*
  TELEGRAM НАСТРОЙКИ / TELEGRAM SETTINGS
  Замените токен и chat_id на свои, если нужно
  Replace token and chat_id with yours if needed
*/
const TELEGRAM_BOT_TOKEN = "8467368243:AAE8xZdBz6n31600swcfWJH4IU02D9rCfGI";
const TELEGRAM_CHAT_ID = "209345178";

/* 
  Названия карточек для уведомлений / Card names for notifications
*/
const CARD_NAMES: Record<string, string> = {
  "first-meeting": "Запись на первую встречу со школой",
  "consulting": "Личный консалтинг с Анастасией",
  "coaching": "Коуч сессии",
  "teachers": "Преподаватели школы",
  "trips-waitlist": "Офлайн выезды — лист ожидания",
};

interface CardModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  cardId: string;
  children: ReactNode;
}

export function CardModal({
  open,
  onClose,
  title,
  subtitle,
  cardId,
  children,
}: CardModalProps) {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  // Скролл в самый верх при открытии модалки
  useEffect(() => {
    if (open) {
      // Небольшая задержка, чтобы контент успел отрендериться
      requestAnimationFrame(() => {
        if (contentRef.current) {
          contentRef.current.scrollTop = 0;
        }
      });
    }
  }, [open]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !contact.trim()) {
      toast.error("Пожалуйста, заполните имя и контакт");
      return;
    }

    setSending(true);

    /*
      ФОРМАТ СООБЩЕНИЯ В TELEGRAM / TELEGRAM MESSAGE FORMAT
      Измените текст ниже, чтобы изменить формат уведомления
      Change text below to modify notification format
    */
    const text = `📩 Новая заявка с сайта LINGI!\n\n📌 Раздел: ${CARD_NAMES[cardId] || cardId}\n👤 Имя: ${name}\n📱 Контакт: ${contact}${message ? `\n💬 Сообщение: ${message}` : ""}\n\n⏰ ${new Date().toLocaleString("ru-RU")}`;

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
        // Сброс формы через 2 секунды / Reset form after 2 seconds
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
      // Сброс состояния при закрытии / Reset state on close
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
      <DialogContent ref={contentRef} onOpenAutoFocus={(e) => e.preventDefault()} className="sm:max-w-[480px] rounded-2xl p-6 sm:p-8 gap-0 max-h-[90vh] overflow-y-auto">
        <DialogHeader className="mb-4">
          <DialogTitle className="text-xl sm:text-2xl font-bold text-foreground leading-tight">
            {title}
          </DialogTitle>
          {subtitle && (
            <DialogDescription className="text-sm text-muted-foreground mt-1">
              {subtitle}
            </DialogDescription>
          )}
        </DialogHeader>

        {/* Контент карточки / Card content */}
        <div className="mb-6">{children}</div>

        {/* Разделитель / Divider */}
        <div className="h-px bg-border mb-6" />

        {sent ? (
          /* Успешная отправка / Success state */
          <div className="flex flex-col items-center py-6 gap-3">
            <CheckCircle className="w-12 h-12 text-green-500" />
            <p className="text-lg font-semibold text-foreground">Заявка отправлена!</p>
            <p className="text-sm text-muted-foreground">Мы свяжемся с вами в ближайшее время</p>
          </div>
        ) : (
          /* 
            ФОРМА ЗАЯВКИ / APPLICATION FORM
            Чтобы добавить/убрать поля — измените форму ниже
            To add/remove fields — modify the form below
          */
          <form onSubmit={handleSubmit} className="space-y-4">
            <h3 className="text-base font-semibold text-foreground">
              Оставить заявку
            </h3>

            <div className="space-y-2">
              {/* ПОЛЕ: Имя / FIELD: Name */}
              <Label htmlFor={`name-${cardId}`} className="text-sm font-medium">
                Ваше имя
              </Label>
              <Input
                id={`name-${cardId}`}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder=""
                className="rounded-xl h-11"
                required
              />
            </div>

            <div className="space-y-2">
              {/* ПОЛЕ: Контакт / FIELD: Contact */}
              <Label htmlFor={`contact-${cardId}`} className="text-sm font-medium">
                Telegram / Email / Телефон
              </Label>
              <Input
                id={`contact-${cardId}`}
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="@username или email"
                className="rounded-xl h-11"
                required
              />
            </div>

            <div className="space-y-2">
              {/* ПОЛЕ: Сообщение / FIELD: Message (необязательно / optional) */}
              <Label htmlFor={`message-${cardId}`} className="text-sm font-medium">
                Комментарий (необязательно)
              </Label>
              <Textarea
                id={`message-${cardId}`}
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
