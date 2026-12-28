# Сторінка About (`/about`)

Рішення Liudmyla, Dec 3, 2026: сторінка продовжує розповідь з About me на головній — туди веде посилання «Read more». Попередній варіант із секціями з Figma (My path, Expertise, Let's talk) замінено. Тексти — [copy.md](copy.md), розділ «Сторінка About». Шапка, футер і рамка — [layout.md](layout.md).

Сторінка: `src/app/about/page.tsx`; секції — `AboutStory.tsx` (`#story`), `AboutAI.tsx` (`#ai`), `AboutCta.tsx` (`#next`) у `src/components/sections/`. Відступи `<main>` — як на головній. На сторінку ведуть пункт меню About (на цій сторінці він активний, `aria-current="page"`), посилання About у футері і «Read more» з About me на головній (рішення Liudmyla, Dec 3, 2026).

## `#story`

Варіант B «Шлях у чотири кроки» з великою фразою-тезою (рішення Liudmyla, Dec 3, 2026).

- **Вступ** (`gap-3`): малий підпис `h1` «About me» (`text-lead`, `font-semibold`, як «Get in touch» у Contacts); під ним теза (`text-heading`, від `md` — `text-display-tablet`, від `xl` — `text-display`; `max-w-headline`, колір `ink`; «teaching» і «clear digital products» — `highlight`, мідний, як виділення на першому екрані, рішення Liudmyla, Dec 3, 2026); під тезою з `pt-3` рядок шляху «Teaching → UX/UI → Growth → Life» (`text-body`, `font-medium`, стрілки `accent` і приховане для скрінрідера «, then», як підпис під фото на першому екрані; `gap-2`, від `md` — `gap-3`).
- Від вступу до кроків — `gap-section-48`. Без картки.
- Великі номери кроків «01»–«04» (`accent`) пробували й прибрали (рішення Liudmyla, Dec 3, 2026).
- **Кроки** — нумерований список (`ol`) із чотирьох пунктів; кожен — підпис `h2` (`text-body`, `font-medium`, `ink-muted`) і абзац (`text-body`, від `md` — `text-lead`). Між кроками й по краях — лінії `border-line` (1 px), у кроці `py-6`. На 375 підпис над текстом (`gap-2`); від 768 — сітка на 4 колонки: підпис у першій, текст у трьох (`gap-6`). Підписи кроків і рядка шляху однакові.
- **Фото** (рішення Liudmyla, Dec 3, 2026): одне — Liudmyla на природі, на оглядовому майданчику над лісом (`src/assets/about-hike.jpg`, `alt` англійською в `AboutStory.tsx`). Колаж із чотирьох фото пробували й відмовилися.
- `aspect-portrait`, `rounded-card`, `object-cover object-left` (фото горизонтальне, Liudmyla ліворуч у кадрі), фон `surface` під час завантаження. Файл замінено на кадр з меншим небом (Dec 3, 2026).
- **Аркуш за фото** (рішення Liudmyla, Dec 3, 2026): декоративна пластина `bg-line`, `rounded-card`, розміром із фото, зсунута на 16 px вправо й униз (`translate-x-4 translate-y-4`), `aria-hidden` — фото ніби лежить на аркуші, як аркуш у кишені обкладинки кейсу. Закріплюється при прокручуванні разом із фото.
- Фото в розмітці стоїть перед кроками (рішення Liudmyla, Dec 4, 2026). **375:** фото з аркушем на всю ширину — саме фото на 16 px вужче (`pr-4`), щоб зсунутий аркуш закінчувався на краю контенту, а не екрана (Dec 4, 2026); кроки під ним (`gap-section-40`). **768:** фото над кроками, ширина — половина контенту (`md:w-1/2`). **Від 1024:** фото ліворуч (`w-photo`), кроки праворуч (`gap-section-96`, `self-start`); фото закріплене при прокручуванні (`sticky top-8`).

## `#ai`

«How I work with AI» на прикладі Old Lion (рішення Liudmyla, Dec 3, 2026). Секція: `src/components/sections/AboutAI.tsx`.

- `pt-section-48` (з `gap-section-48` у `<main>` — 96 від `#story`), як секції головної.
- Заголовок `h2` (`text-heading`) і вступ (`text-body`, від `md` — `text-lead`; `max-w-lead`), `gap-3`; до списку — `gap-8`.
- Оформлення — варіант A «Картки інструментів» (рішення Liudmyla, Dec 3, 2026), щоб секція не повторювала рядки `#story`.
- Етапи — нумерований список (`ol`) карток зі світлою заливкою `bg-surface` (світлий мокко, без рамки; рішення Liudmyla, Dec 17, 2026 — раніше рамка `border-line` без заливки), `rounded-card`, `p-6`, `gap-3`. У картці: етап — «пігулка» (`rounded-control`, `bg-canvas`, `px-3 py-2`, `text-caption`, `font-medium`, колір `ink`, 14:1), інструмент `h3` (`text-heading`), речення (`text-body`; `ink` на `surface` — 11,7:1). Між ними й суцільною карткою заклику `#next` стоять відгуки з рамкою, тож заливка й рамка чергуються. Темний мокко (`accent`) відхилено: забирав би увагу від кнопки «Get in touch».
- **375:** одна колонка (`gap-3`). **Від 768:** дві (`gap-6`), п'ята картка — на весь ряд, щоб не стояла сама (Dec 27, 2026). **Від 1280:** п'ять у ряд.

## `#testimonials` — відгуки (тексти додано Dec 25, 2026)

Розкладку затвердила Liudmyla, Dec 17, 2026, за макетом із заглушками (замінює попередній план — дві картки `surface`). Секція — `src/components/sections/AboutTestimonials.tsx`, між `#ai` і `#next`.

- **Три однакові картки** (рішення Liudmyla, Dec 28, 2026; варіант з великою першою карткою відхилено). Тексти — у словниках (`about.testimonials.items`), Keystatic не потрібен. Позначку перекладу й посилання на кейси під відгуками прибрано (рішення Liudmyla, Dec 28, 2026). Цитата іншою мовою, ніж сторінка, — з `lang`.
- Заголовок «What people say» (`h2`, `text-heading`) — у [copy.md](copy.md).
- **Картка — кишеня, як на картках робіт** (рішення Liudmyla, Dec 28, 2026). Аркуш `canvas` з рамкою `border-line` (1 px), `rounded-t-card`, поля `p-4`, від `md` — `p-6`, з боків вужчий за кишеню (`mx-3`, від `md` — `mx-4`), на 48 px заходить за передню стінку. Задня стінка `line` виступає над передньою на 24 px (`-z-10` у межах картки з `isolate`), передня — `surface`, `rounded-t-pocket rounded-b-card`, з пунктирним швом (`rounded-t-seam rounded-b-sheet`). Без руху при наведенні: картка не посилання. На аркуші зверху декоративна лапка «“» `text-display-tablet text-accent` (`aria-hidden`).
- Розмітка: `figure` → `blockquote` → `figcaption` (ім'я `text-body font-medium`, посада й компанія `text-caption text-ink-muted`, `gap-2`). Цитата — `text-body text-pretty` на всіх ширинах (без одного слова в останньому рядку). Підпис притиснутий до низу картки (`mt-auto`): це передня стінка кишені, тож кишені й імена в ряду на одному рівні.
- **Мідна фраза** (`text-highlight`) — по одній у кожному відгуку, частина `{ highlight }` у словнику; вони лише на аркуші, бо мідний дозволений лише на `canvas`.
- Одна колонка, від 1280 — три в ряд (`gap-6`) (на 1024 три вузькі картки вищі за екран).
- Порядок: Olya Khodakovska (видавництво), Kyrylo Tarasenko, Liliia Pipiia.
- Фото автора — за згодою: маленький круглий аватар біля імені (ще не зроблено).

## `#next`

Заклик у кінці сторінки (рішення Liudmyla, Dec 3, 2026). Секція: `src/components/sections/AboutCta.tsx`.

- Картка `surface`, `rounded-card`, `p-6`, від `md` — `p-8`; `pt-section-48` над нею.
- Заголовок `h2` (`text-heading`) і рядок умов (`text-body`, від `md` — `text-lead`), `gap-3`.
- Кнопка Button `primary`, `lg`, `fullWidth="mobile"`, веде на сторінку `/contact` ([contact.md](contact.md); до Dec 4, 2026 — на форму `/#contacts`).
- **375, 768:** кнопка під текстом (`gap-6`); на 375 — на всю ширину, від 768 — за текстом (`items-start`, щоб колонка не розтягувала кнопку). **Від 1024:** текст ліворуч, кнопка праворуч, по центру по вертикалі.
