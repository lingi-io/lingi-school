/*
 * ============================================================
 * ConditionsModal — Условия / Conditions
 * ============================================================
 * 
 * Два раздела / Two sections:
 * 1. Правила для учеников / Rules for students
 * 2. Terms and Conditions (общие)
 * 
 * КАК ИЗМЕНИТЬ ТЕКСТ / HOW TO CHANGE TEXT:
 * Найдите нужный раздел по комментарию и замените текст.
 * Find the section by comment and replace text.
 * ============================================================
 */

import { useState, useEffect, useRef } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { SanityConditionsModal } from "@/lib/sanity";

type Tab = "rules" | "terms";

interface ConditionsModalProps {
  open: boolean;
  onClose: () => void;
  content?: SanityConditionsModal | null;
}

const FALLBACK_RULES_TITLE = "Правила в школе LINGI";
const FALLBACK_TERMS_TITLE = "Пользовательское соглашение";
const FALLBACK_RULES_BODY = `1. Отмена и перенос. Если не можете прийти на занятие — предупредите за 24 часа. Занятие, отменённое позже, считается проведённым и не переносится.

2. Оплата. Оплата производится до начала занятий. Актуальные цены — на сайте и у вашего преподавателя.

3. Возврат. Возврат возможен в течение 14 дней с момента оплаты, если ни одно занятие не проведено. После первого занятия — возврат пропорционально оставшимся занятиям.

4. Пробная встреча. Первая встреча — бесплатная, 20–30 минут. Мы знакомимся, определяем ваш уровень и подбираем формат.

5. Домашние задания. Мы рекомендуем выполнять задания между занятиями. Это не обязательно, но без практики между сессиями прогресс будет медленнее.

6. Материалы. Все учебные материалы являются собственностью LINGI AS и не подлежат распространению.

7. Уважение. Мы создаём комфортную среду. Просим относиться с уважением к преподавателям и другим ученикам.`;
const FALLBACK_TERMS_BODY = `1. Оператор сайта. Данный сайт принадлежит и управляется LINGI AS, org nr 833520342, зарегистрированной в Норвегии.

2. Услуги. LINGI AS предоставляет услуги онлайн-обучения английскому языку: индивидуальные занятия, коуч-сессии, консалтинг и групповые форматы. Все услуги оказываются дистанционно, если не указано иное.

3. Заключение договора. Договор считается заключённым с момента подтверждения заявки со стороны LINGI AS. Подтверждение направляется через мессенджер или электронную почту.

4. Оплата. Оплата производится до начала занятий. Цены указаны на сайте в долларах США. Способ оплаты согласовывается индивидуально.

5. Право на отказ (angrerett). В соответствии с Angrerettloven (Закон о праве на отказ), вы имеете право отказаться от услуги в течение 14 дней с момента оплаты без объяснения причин — при условии, что услуга не была начата. Если занятие уже проведено, возврат рассчитывается пропорционально.

6. Отмена и перенос. Отмена занятия менее чем за 24 часа до начала — занятие считается проведённым и оплате не подлежит возврату.

7. Ответственность. LINGI AS не гарантирует конкретных результатов обучения. Результат зависит от вовлечённости ученика. Школа обязуется предоставить качественные услуги в соответствии с описанием на сайте.

8. Сбор данных. При заполнении формы на сайте мы собираем только те данные, которые вы указали добровольно (имя, контакт для связи). Данные используются исключительно для обработки вашей заявки и связи с вами.

9. Передача третьим лицам. Ваши персональные данные никогда не передаются третьим лицам. Мы не продаём, не обмениваем и не предоставляем ваши данные кому-либо за пределами LINGI AS.

10. Хранение и удаление данных. Данные хранятся в защищённом виде и используются только в рамках работы школы. Вы можете запросить удаление своих данных в любой момент.

11. Ваши права. В соответствии с Personopplysningsloven и GDPR, вы имеете право на доступ к своим данным, их исправление, ограничение обработки и удаление.

12. Интеллектуальная собственность. Все учебные материалы, методики и контент, предоставленные в рамках обучения, являются собственностью LINGI AS и не подлежат копированию или распространению.

13. Изменение условий. LINGI AS оставляет за собой право вносить изменения в условия. Актуальная версия всегда доступна на сайте.

14. Применимое право. Настоящее соглашение регулируется законодательством Норвегии. Споры решаются в соответствии с норвежским законодательством.

15. Контакт. По любым вопросам вы можете обратиться через форму на сайте, Telegram (@AnastasyaDoniy) или по электронной почте lingi.post@gmail.com.`;

export function ConditionsModal({ open, onClose, content }: ConditionsModalProps) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState<Tab>("rules");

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

  const modalTitle = content?.title ?? "Условия";
  const rulesTabLabel = content?.rulesTabLabel ?? "Правила в школе LINGI";
  const termsTabLabel = content?.termsTabLabel ?? "Пользовательское соглашение";
  const rulesTitle = content?.rulesTitle ?? FALLBACK_RULES_TITLE;
  const termsTitle = content?.termsTitle ?? FALLBACK_TERMS_TITLE;
  const rulesBody = content?.rulesBody ?? FALLBACK_RULES_BODY;
  const termsBody = content?.termsBody ?? FALLBACK_TERMS_BODY;

  const body = activeTab === "rules" ? rulesBody : termsBody;
  const sectionTitle = activeTab === "rules" ? rulesTitle : termsTitle;

  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <DialogContent ref={contentRef} onOpenAutoFocus={(e) => e.preventDefault()} className="sm:max-w-[540px] rounded-2xl p-6 sm:p-8 gap-0 max-h-[90vh] overflow-y-auto">
        <DialogHeader className="mb-5">
          <DialogTitle className="text-xl sm:text-2xl font-bold text-foreground">
            {modalTitle}
          </DialogTitle>
        </DialogHeader>

        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setActiveTab("rules")}
            className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
              activeTab === "rules"
                ? "bg-lingi-navy text-white"
                : "bg-secondary text-muted-foreground hover:bg-secondary/80"
            }`}
          >
            {rulesTabLabel}
          </button>
          <button
            onClick={() => setActiveTab("terms")}
            className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
              activeTab === "terms"
                ? "bg-lingi-navy text-white"
                : "bg-secondary text-muted-foreground hover:bg-secondary/80"
            }`}
          >
            {termsTabLabel}
          </button>
        </div>

        <div className="space-y-4 text-foreground/80 leading-relaxed">
          <h3 className="text-base font-semibold text-foreground">{sectionTitle}</h3>
          <div className="space-y-3 text-sm">
            {body.split(/\n\n+/).map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
