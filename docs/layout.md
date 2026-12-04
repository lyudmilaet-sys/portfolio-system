# Спільне для всіх сторінок

Рамка, навігація й футер, які є на кожній сторінці сайту. Вони стоять лише в `src/app/layout.tsx`; сторінки (`src/app/**/page.tsx`) їх не повторюють і рендерять тільки свій `<main>`. Секції головної — [homepage.md](homepage.md), тексти — [copy.md](copy.md).

## Рамка сторінки

- Обгортка `id="top"`: фон `bg-canvas`, текст `text-ink`, шрифт `font-sans`; бічні поля `px-4`, від `lg` — `px-8`, від `xl` — `px-section-80`.
- Усередині — колонка `max-w-content` по центру (`mx-auto`): навігація, `<main>` сторінки, футер.
- Відступи `<main>` (зверху, знизу, між секціями) задає сама сторінка.

## Навігація (`#nav`)

Затверджено Liudmyla, Nov 30, 2026. Компонент — `src/components/sections/SiteHeader.tsx`.

- Зліва — ім'я «Liudmyla Khlystun» (`text-heading`), посилання нагору головної (`/#top`).
- Справа — меню (компонент Navigation): About, Works, Contact; і перемикач мов EN / DE (LanguageSwitch). Від `md` — рядок посилань, нижче — кнопка Menu з панеллю поверх контенту.
- About веде на сторінку `/about` (Dec 3, 2026, [about.md](about.md)); Contact — на сторінку `/contact` (рішення Liudmyla, Dec 4, 2026, [contact.md](contact.md); раніше — на форму `/#contacts`); Works — на секцію головної `/#cases`. Якорі пишемо з `/`, щоб вони працювали з будь-якої сторінки.
- Німецької версії ще немає: обидві мови ведуть на `/`.
- Відступ зверху `pt-6`, від `xl` — `pt-section-40`; між меню й перемикачем мов `gap-6`, від `xl` — `gap-section-96`.

## Футер (`#footer`)

Затверджено Liudmyla, Nov 30, 2026. Компонент — `src/components/sections/SiteFooter.tsx`.

- Ім'я, рік, LinkedIn і Behance (у новій вкладці, з прихованим для очей «(opens in a new tab)»). Посилання — спільні з `src/components/sections/links.ts`.
- Межа зверху `border-line`, `py-8`, `text-body`.
- На телефоні — усе одне під одним, від `md` — в один рядок: ім'я з роком ліворуч, посилання праворуч.
