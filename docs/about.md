# Сторінка About (`/about`)

Рішення Liudmyla, Dec 3, 2026: сторінка продовжує розповідь з About me на головній — туди веде посилання «Read more». Попередній варіант із секціями з Figma (My path, Expertise, Let's talk) замінено. Тексти — [copy.md](copy.md), розділ «Сторінка About». Шапка, футер і рамка — [layout.md](layout.md).

Сторінка: `src/app/about/page.tsx`; секція — `src/components/sections/AboutStory.tsx`. Відступи `<main>` — як на головній. На сторінку ведуть пункт меню About і «Read more» з About me на головній (рішення Liudmyla, Dec 3, 2026).

## `#story`

Варіант B «Шлях у чотири кроки» з великою фразою-тезою (рішення Liudmyla, Dec 3, 2026).

- **Вступ** (`gap-3`): малий підпис `h1` «About me» (`text-lead`, `font-semibold`, як «Get in touch» у Contacts); під ним теза (`text-heading`, від `md` — `text-display-tablet`, від `xl` — `text-display`; `max-w-headline`, колір `ink`, без мідного); під тезою з `pt-3` рядок шляху «Teaching → UX/UI → Growth → Life» (`text-body`, `font-medium`, стрілки `accent` і приховане для скрінрідера «, then», як підпис під фото на першому екрані; `gap-2`, від `md` — `gap-3`).
- Від вступу до кроків — `gap-section-48`. Без картки.
- **Кроки** — нумерований список (`ol`) із чотирьох пунктів; кожен — підпис `h2` (`text-body`, `font-medium`, `ink-muted`) і абзац (`text-body`, від `md` — `text-lead`). Між кроками й по краях — лінії `border-line` (1 px), у кроці `py-6`. На 375 підпис над текстом (`gap-2`); від 768 — сітка на 4 колонки: підпис у першій, текст у трьох (`gap-6`). Підписи кроків і рядка шляху однакові.
- **Фото** (рішення Liudmyla, Dec 3, 2026): одне — Liudmyla на природі, на оглядовому майданчику над лісом (`src/assets/about-hike.jpg`, `alt` англійською в `AboutStory.tsx`). Колаж із чотирьох фото пробували й відмовилися.
- `aspect-portrait`, `rounded-card`, `object-cover object-left` (фото горизонтальне, Liudmyla ліворуч у кадрі), фон `surface` під час завантаження; ширина до `max-w-photo` (320). Файл замінено на кадр з меншим небом (Dec 3, 2026).
- **375, 768:** фото під кроками (`gap-8`). **Від 1024:** кроки ліворуч, фото праворуч (`w-photo`, `gap-section-96`, `self-start`), закріплене при прокручуванні (`sticky top-8`).
