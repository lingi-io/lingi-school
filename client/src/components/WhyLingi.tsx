/*
 * ============================================================
 * WhyLingi — Почему LINGI / Why LINGI
 * ============================================================
 *
 * Сравнительная таблица: обычные курсы vs LINGI
 * Comparison table: regular courses vs LINGI
 *
 * КАК ИЗМЕНИТЬ ТЕКСТ / HOW TO CHANGE TEXT:
 * Замените строки в массиве COMPARISON_ROWS ниже.
 * Replace rows in the COMPARISON_ROWS array below.
 * ============================================================
 */

import { motion } from "framer-motion";

/*
  ДАННЫЕ ТАБЛИЦЫ / TABLE DATA
  Каждая строка: [критерий, обычные курсы, LINGI]
  Each row: [criteria, regular courses, LINGI]
*/
const COMPARISON_ROWS: [string, string, string][] = [
  ["Подход", "Шаблонные программы для всех", "Индивидуальный маршрут под ваши цели и ритм"],
  ["Преподаватели", "Случайное назначение", "Личный подбор по вашему стилю и задачам"],
  ["Методика", "Учебник → упражнения → тест", "Живой контекст, реальные ситуации, ваши интересы"],
  ["Результат", "Сертификат об окончании курса", "Уверенная речь в реальной жизни"],
  ["Контроль", "Раз в полгода тест", "Постоянная обратная связь и корректировка программы"],
  ["Гибкость", "Фиксированное расписание и темп", "Подстраиваемся под ваш график и прогресс"],
];

export function WhyLingi() {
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
        Почему LINGI
      </h2>

      {/* Таблица / Table — desktop */}
      <div className="hidden sm:block rounded-2xl overflow-hidden border border-border">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-lingi-navy text-white">
              <th className="text-left px-5 py-4 font-semibold w-[28%]"></th>
              <th className="text-left px-5 py-4 font-semibold w-[36%]">Обычные курсы</th>
              <th className="text-left px-5 py-4 font-semibold w-[36%]">LINGI</th>
            </tr>
          </thead>
          <tbody>
            {COMPARISON_ROWS.map(([criteria, regular, lingi], i) => (
              <tr
                key={i}
                className={`border-t border-border ${i % 2 === 0 ? "bg-background" : "bg-secondary/30"}`}
              >
                <td className="px-5 py-4 font-semibold text-foreground">{criteria}</td>
                <td className="px-5 py-4 text-muted-foreground">{regular}</td>
                <td className="px-5 py-4 text-foreground font-medium">{lingi}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Карточки / Cards — mobile */}
      <div className="sm:hidden space-y-3">
        {COMPARISON_ROWS.map(([criteria, regular, lingi], i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.4 }}
            className="rounded-xl border border-border p-4 bg-card"
          >
            <p className="font-semibold text-foreground text-sm mb-2">{criteria}</p>
            <div className="space-y-1.5">
              <div className="flex gap-2 items-start">
                <span className="text-muted-foreground/60 text-xs mt-0.5 shrink-0">обычно:</span>
                <span className="text-muted-foreground text-xs">{regular}</span>
              </div>
              <div className="flex gap-2 items-start">
                <span className="text-lingi-orange text-xs mt-0.5 shrink-0 font-semibold">LINGI:</span>
                <span className="text-foreground text-xs font-medium">{lingi}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
