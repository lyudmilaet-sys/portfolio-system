# Спільне для всіх сторінок

Рамка, навігація й футер, які є на кожній сторінці сайту. Вони стоять лише в `src/app/(site)/layout.tsx`; сторінки (`src/app/(site)/**/page.tsx`) їх не повторюють і рендерять тільки свій `<main>`. Секції головної — [homepage.md](homepage.md), тексти — [copy.md](copy.md).

## Рамка сторінки

- Обгортка `id="top"`: фон `bg-canvas`, текст `text-ink`, шрифт `font-sans`; бічні поля `px-4`, від `lg` — `px-8`, від `xl` — `px-section-80`.
- Усередині — колонка `max-w-content` по центру (`mx-auto`): навігація, `<main>` сторінки, футер.
- Відступи `<main>` (зверху, знизу, між секціями) задає сама сторінка.

## Навігація (`#nav`)

Затверджено Liudmyla, Nov 30, 2026; оновлено Dec 4, 2026. Секція — `src/components/sections/SiteHeader.tsx`, усередині — компонент Navigation (`src/components/Navigation/Navigation.tsx`). Пункти — `pageLinks` у `src/components/sections/links.ts`.

- Зліва — логотип (компонент Logo): знак-«кишеня» з «LK» і ім'я «Liudmyla Khlystun» (`text-nav`, від `lg` — `text-heading`); посилання на головну (`/`). Варіант P з порівняння логотипів (кишеня D у темних кольорах: задня стінка `ink`, передня `accent`), рішення Liudmyla, Dec 4, 2026; замінив варіанти B (мідна крапка) і D (світла кишеня). Favicon — той самий знак, `src/app/icon.svg`; файли з контурами для резюме й соцмереж — `docs/logo/`.
- Пункти: ім'я → `/`, About → `/about`, Works → `/work`, Contact → `/contact`; переходи через `next/link`.
- Активний пункт визначається через `usePathname`: на `/` — ім'я, на `/about` — About, на `/contact` — Contact; він має `aria-current="page"` і постійне підкреслення `accent`.
- Від `lg` (1024, 1440) — ім'я зліва, пункти й перемикач мов EN / DE (LanguageSwitch) в рядок праворуч. До `lg` (375, 768) — ім'я зліва, кнопка меню (іконка, доступна назва «Menu») справа; меню з пунктами й перемикачем мов відкривається поверх сторінки.
- Кнопка меню — патерн disclosure (W3C APG): `aria-expanded`, `aria-controls` на список пунктів, іконка перемикається за `aria-expanded`; закрите меню — `display: none`. Escape закриває меню й повертає фокус на кнопку; меню закривається при зміні адреси, після натискання будь-якого пункту й після кліку поза навігацією.
- Поле натискання: кнопка меню 48 × 48 px, пункти відкритого меню 44,8 px заввишки, EN і DE не менше 44 × 44 px.
- About веде на сторінку `/about` (Dec 3, 2026, [about.md](about.md)); Contact — на сторінку `/contact` (рішення Liudmyla, Dec 4, 2026, [contact.md](contact.md); раніше — на форму `/#contacts`); Works — на сторінку списку кейсів `/work` (Dec 11, 2026). Якорі пишемо з `/`, щоб вони працювали з будь-якої сторінки.
- Німецької версії ще немає: обидві мови ведуть на `/`.
- Відступ зверху `pt-6`, від `xl` — `pt-section-40`; між пунктами й перемикачем мов 32 px (`gap-8` навігації), від `xl` — 96 px (ще `pl-section-64` у хедері).
- `'use client'` — лише у файлі Navigation; `SiteHeader` і `app/(site)/layout.tsx` серверні.

## Футер (`#footer`)

Затверджено Liudmyla, Nov 30, 2026. Компонент — `src/components/sections/SiteFooter.tsx`.

- Знак логотипа (`LogoMark` з `src/components/Logo/Logo.tsx`, 32 px, `size-8`, декоративний, не посилання) перед ім'ям з відступом 12 px (`gap-3`), по центру рядка; додано Dec 16, 2026 на прохання Liudmyla.
- Ім'я, рік; посилання About (`/about`) і Contact (`/contact`) — ті самі сторінки, що в меню, через `next/link`; LinkedIn і Behance (у новій вкладці, з прихованим для очей «(opens in a new tab)»). Посилання — спільні з `src/components/sections/links.ts`.
- Кожне посилання — `inline-block`, тож поле натискання дорівнює висоті рядка `text-body`: 27 px (не менше 24 px).
- Межа зверху `border-line`, `py-8`, `text-body`.
- На телефоні — усе одне під одним, від `md` — в один рядок: ім'я з роком ліворуч, посилання праворуч.
