# Сторінка Contact (`/contact`)

Опис Liudmyla, Dec 4, 2026. Тексти — [copy.md](copy.md), розділ «Сторінка Contact». Шапка, футер і рамка — [layout.md](layout.md). На сторінку ведуть пункт меню Contact (на цій сторінці він активний, `aria-current="page"`), посилання Contact у футері й посилання з секції Contacts на головній.

Сторінка: `src/app/contact/page.tsx`; секції — `ContactIntro.tsx` (`#contact-intro`), `ContactFormSection.tsx` (`#contact-form`, усередині — `ContactChannels.tsx`, `#contact-channels`) у `src/components/sections/`. Відступи `<main>` — як на головній і About.

## `#contact-intro` — заголовок

- Зміст: заголовок «Contact» (`h1`) і підзаголовок «Tell me about your project or just say hello. I reply within one business day.»
- Усі ширини: текст на всю ширину контенту (без `max-w-*`).
- Заголовок `text-heading`, від `md` — `text-display-tablet`, від `xl` — `text-display`; підзаголовок `text-body`, від `md` — `text-lead`; між ними `gap-3`.

## `#contact-channels` — канали

- Зміст: пошта lyudmila.et@gmail.com текстом (посилання `mailto:`, клік відкриває пошту), кнопка «Copy email», LinkedIn, Behance, посилання «Resume (PDF)» (англійське) і «Lebenslauf (PDF, Deutsch)» (німецьке, `lang="de"`).
- Заголовок секції «Ways to reach me» — лише для скрінрідера (`sr-only`).
- Канали — `text-body font-medium`, від `md` — `text-lead` (щоб на 375 пошта й кнопка вмістилися в один рядок), стиль текстових посилань секцій (`ink`, при наведенні `accent` з підкресленням). LinkedIn, Behance і резюме відкриваються в новій вкладці з прихованим «(opens in a new tab)»; адреси LinkedIn і Behance — спільні з футером (`links.ts`). Кожне посилання — `inline-block`, тож поле натискання дорівнює висоті рядка: 27 px на 375, 30 px від 768 (не менше 24 px; Dec 4, 2026).
- Кнопка «Copy email» — Button `secondary` `md`; після копіювання напис «Copied» на 3 с, скрінрідер чує «Email copied» (`role="status"`). Якщо копіювання не вдалося — під каналами рядок `text-caption text-ink-muted` з адресою.
- **Усі ширини (Dec 16, 2026, рішення Liudmyla):** канали стоять у лівій колонці секції `#contact-form`, під заголовком «Or write to me here» (`gap-8`), одне під одним (`gap-6`), щоб заповнити порожнє місце біля форми. Окремого рядка каналів над формою більше немає. Заголовок «Ways to reach me» тепер `h3` (`sr-only`), бо канали всередині секції форми. Раніше на 1440 і 1024 канали стояли в рядок над формою.
- **Кнопка «Copy email»:** поруч із поштою, за текстом (`gap-2`, від `md` — `gap-3`); під пошту переноситься лише якщо рядок завузький (`flex-wrap`). Рішення Liudmyla, Dec 4, 2026: кнопка не переноситься вниз і не розтягується (раніше на 768 і 375 була під поштою на всю ширину).
- Резюме (Dec 17, 2026): файли в `public/cv/` (`resumes` у `ContactChannels.tsx`), відкриваються в новій вкладці.

## `#contact-form` — форма

- Зміст: та сама форма заявки, що на головній (`#contacts`), без змін — компонент `ContactForm` у тій самій картці `bg-surface`, `rounded-card`, `p-6` на всіх ширинах (до Dec 16, 2026 від `md` — `p-8`), висота за вмістом (`self-start`).
- Заголовок «Or write to me here» (`h2`, `text-heading`, від `xl` — `text-display-tablet`); «write to me» — мідний `text-highlight` (Dec 17, 2026, рішення Liudmyla).
- Над секцією — лише проміжок `main` (`gap-section-48`, 48 від підзаголовка).
- **1440 і 1024:** ліворуч заголовок і під ним канали (`#contact-channels`), праворуч форма — дві рівні колонки (`lg:grid-cols-2`, `gap-section-96`), як у Contacts на головній.
- **768 і 375:** одна колонка: заголовок, канали, картка з формою (`gap-8`).
