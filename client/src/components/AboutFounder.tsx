/*
 * ============================================================
 * AboutFounder — Об основателе / About Founder
 * ============================================================
 *
 * Блок о создательнице школы Анастасии Доний.
 * Block about school founder Anastasia Doniy.
 *
 * КАК ИЗМЕНИТЬ ТЕКСТ / HOW TO CHANGE TEXT:
 * Замените текст в переменных ниже.
 * Replace text in variables below.
 *
 * КАК ИЗМЕНИТЬ ФОТО / HOW TO CHANGE PHOTO:
 * Замените URL в FOUNDER_IMAGE.
 * Replace URL in FOUNDER_IMAGE.
 * ============================================================
 */

import { motion } from "framer-motion";

/*
  ФОТО ОСНОВАТЕЛЯ / FOUNDER PHOTO
  Используем фото из карточки консалтинга
  Using photo from consulting card
*/
const FOUNDER_IMAGE =
  "https://files.manuscdn.com/user_upload_by_module/session_file/310519663290027541/GxFZlFEXCDAzAjfG.jpg";

/*
  ТЕКСТ / TEXT
  Замените на свой текст / Replace with your text
*/
const FOUNDER_NAME = "Анастасия Доний";
const FOUNDER_ROLE = "Основатель LINGI · Лингвокоуч · 12 лет в преподавании";

const FOUNDER_BIO = [
  "Образование — лингвист-переводчик и преподаватель. Переводила научные статьи, юридические документы, работала синхронистом для европейских делегаций. Открыла первую школу английского ещё в Украине в 18 лет. После переезда в Норвегию в 2022 году открыла свою школу здесь ещё раз.",
  "Здесь выучила норвежский на уровень B2, работала операционным директором в IT-стартапе. Основала свою компанию в Норвегии и стала сооснователем HR Tech компании в Великобритании. Сейчас живёт и работает на четырёх языках — русский, украинский, английский, норвежский. Пятый — японский — в процессе.",
  "Создала LINGI, потому что устала видеть, как люди годами учат английский и не могут на нём говорить. Здесь мы не проходим уровни — мы находим, что именно вас тормозит, и убираем это.",
  "Хотите попробовать? Запишитесь на бесплатную пробную встречу — мы подберём удобный формат и расскажем, как устроено обучение в LINGI.",
];

export function AboutFounder() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6 }}
      className="mt-12 sm:mt-16 max-w-[560px] md:max-w-[700px] lg:max-w-[820px] xl:max-w-[900px] mx-auto"
    >
      {/* Заголовок / Title */}
      <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-6 sm:mb-8 font-display">
        Об основателе
      </h2>

      <div className="flex flex-col sm:flex-row gap-6 sm:gap-8 items-start">
        {/* Фото / Photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="w-full sm:w-[240px] lg:w-[280px] shrink-0"
        >
          <div className="rounded-2xl overflow-hidden aspect-[3/4]">
            <img
              src={FOUNDER_IMAGE}
              alt={FOUNDER_NAME}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        </motion.div>

        {/* Текст / Text */}
        <div className="flex-1">
          <h3 className="text-xl sm:text-2xl font-bold text-foreground font-display">
            {FOUNDER_NAME}
          </h3>
          <p className="text-sm text-muted-foreground mt-1 mb-4">
            {FOUNDER_ROLE}
          </p>

          <div className="space-y-3">
            {FOUNDER_BIO.map((paragraph, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.4 }}
                className="text-foreground/80 leading-relaxed text-sm sm:text-base"
              >
                {paragraph}
              </motion.p>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
}
