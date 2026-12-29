@AGENTS.md

# portfolio-system

Сайт-портфоліо Liudmyla Khlystun, зібраний на дизайн-системі: спершу токени й компоненти, потім сторінки. Головна — `HomeView` у `src/app/_views/views.tsx`: збирає секції з `src/components/sections/` у порядку з [docs/homepage.md](docs/homepage.md).

## Мови (EN / DE)

Подробиці й рішення — [docs/i18n.md](docs/i18n.md).

- Англійська — на `/`, `/about`, `/contact`, `/work`, `/work/<slug>` (route group `src/app/(site)/`); німецька — ті самі назви з `/de` (`src/app/(de)/de/`). У кожної мови свій кореневий layout з `<html lang>` (`src/app/(site)/layout.tsx`, `src/app/(de)/layout.tsx`), обидва рендерять `SiteDocument` з `src/app/_views/SiteDocument.tsx` (рамка, шапка, футер).
- Сторінки описані один раз у `src/app/_views/views.tsx` (`HomeView`, `AboutView`, `ContactView`, `WorkView`, `CaseView` і їхні `…Metadata`); файли `page.tsx` обох мов лише передають мову. Нова сторінка — вид у `views.tsx` і по тонкому `page.tsx` в обох групах.
- Тексти — словники `src/app/lib/dictionaries/en.ts` і `de.ts` (однакова форма, `getDictionary(locale)`); секції отримують `locale` і беруть тексти звідти. Фрази мідним — частини `{ highlight }`, їх показує `Rich` (`src/components/sections/Rich.tsx`). Тексти форми — `contactTexts` у `src/app/(site)/contact/validation.ts`. Англійські тексти — з [docs/copy.md](docs/copy.md), німецькі — з [docs/copy-de.md](docs/copy-de.md); правити разом.
- Адреси — через `localePath(locale, "/about")` з `src/app/lib/i18n.ts`, не рядком. Перемикач мов (`LanguageLinks`) веде на ту саму сторінку іншою мовою.
- Мову браузера не враховуємо, автоматичного переходу немає.

## Проєкт і стек

- Next.js (App Router), TypeScript, Tailwind CSS v4, Storybook 10 (`@storybook/nextjs-vite`, аддони docs і a11y), GSAP для анімацій (див. «Анімації»).
- Публікація: Vercel, проєкт `portfolio-system`, підключений до GitHub-репозиторію `lyudmilaet-sys/portfolio-system`.
- Скрипти: `npm run dev` (сайт, localhost:3000), `npm run build` (спершу Storybook у `public/storybook`, потім сайт), `npm run lint`, `npm run storybook` (localhost:6006), `npm run build-storybook`. Storybook публікується разом із сайтом за адресою `/storybook` (редирект на `/storybook/index.html` у `next.config.ts`).
- Токени — блок `@theme` у [src/app/globals.css](src/app/globals.css); це єдине джерело значень. Стандартні кольори (`--color-*`) і розміри тексту (`--text-*`) Tailwind скинуто.
- Шрифт — Inter (латиниця й кирилиця) у [src/app/fonts.ts](src/app/fonts.ts), насиченості `font-normal` (400), `font-medium` (500), `font-semibold` (600). Клас `font-sans`.

## CMS (Keystatic)

- Режим зберігання Keystatic: на живому сайті (production-збірка) — **GitHub** (`lyudmilaet-sys/portfolio-system`): кожне збереження в адмінці — коміт у `main`, і Vercel публікує його, як будь-який пуш. При `npm run dev` — **локальний** (записи пишуться у файли теки). Локально GitHub-режим вмикає змінна `NEXT_PUBLIC_KEYSTATIC_GITHUB=1` при окремому запуску dev (потрібно один раз, щоб створити GitHub App з екрана налаштування адмінки на http://127.0.0.1:3000/keystatic; для цього в `next.config.ts` є `allowedDevOrigins: ["127.0.0.1"]`). Змінні GitHub-режиму — `KEYSTATIC_GITHUB_CLIENT_ID`, `KEYSTATIC_GITHUB_CLIENT_SECRET`, `KEYSTATIC_SECRET`, `NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG` — лише у Vercel (Production) і локальному `.env` (його записав екран налаштування Keystatic), не в коді. GitHub App уже створено й встановлено на репозиторій. API Keystatic створюється при першому запиті, тож збірка проходить і без цих змінних. Сайт завжди читає кейси з файлів репозиторію.
- Конфіг — [keystatic.config.ts](keystatic.config.ts) у корені проєкту. Колекція **Work** (кейси): назва, адреса (slug, вписується вручну, лише `a-z`, цифри й дефіс — перевіряє регулярний вираз), роль, рік, порядок (обов'язкове число), теги, короткий опис, обкладинка + alt, картинка для шерингу (OG), «картинки відкривають розділи» (`imagesAboveHeadings`, за замовчуванням вимкнено: розділ — заголовок, текст, картинка; увімкнено — кожен розділ «картинка → заголовок → текст» стає окремим блоком: до `lg` картинка над текстом, від `lg` поруч зигзагом (картинка 3/5, текст 2/5, сторони чергуються), між розділами `section-80`; так зроблено HealthMate), чернетка (за замовчуванням вимкнена), текст кейсу (`fields.markdoc`, текст і картинки впереміш). Редактор — `entryLayout: "content"` (документ по центру, поля збоку); у списку — назва, порядок, чернетка.
- Кейси — `src/content/work/<slug>.mdoc` (поля у frontmatter, текст кейсу — тіло файлу).
- Картинки кейсів — `public/images/work/<slug>/` (теку зі slug Keystatic додає сам), на сайті — `/images/work/<slug>/…`.
- **Кейси німецькою** — колекція **Work (Deutsch)** (`workDe`, файли `src/content/work-de/<slug>.mdoc`) з тим самим slug, що й англійський кейс: лише слова (назва, короткий опис, роль, теги, alt обкладинки, текст кейсу з тими самими картинками). Картинки, рік, порядок, «чернетка» й інші налаштування беруться з англійського запису. Англійський кейс без німецького запису на `/de` не показується. Превʼю німецького запису — `/api/preview?slug=…&lang=de`.
- Сторінки кейсів: вид `WorkView` (список `/work`, `/de/work`) і `CaseView` (кейс) у `src/app/_views/views.tsx`. Дані — `src/app/lib/work.ts` (`getPublishedWork(locale)`, `getPublishedCase(slug, locale)`, з `"use cache"`): на сайт потрапляють лише кейси без позначки «чернетка», порядок — за полем «порядок», далі за назвою. Чернетка не входить у `generateStaticParams`, а за прямою адресою отримує `notFound()` (`dynamicParams` з Cache Components недоступний). `generateStaticParams` не може бути порожнім — хоч один кейс має бути опублікований, інакше збірка впаде.
- **Файли кейсів на сервері:** `outputFileTracingIncludes` у `next.config.ts` кладе `src/content` у серверну збірку — не прибирати. Сторінки раз на добу оновлюються на сервері (через рік у футері), і без цих файлів кейси зникали з сайту через день після деплою. Запобіжник — `assertContentFound` у `src/app/lib/work.ts`: якщо файлів немає, оновлення падає з помилкою, і на сайті лишається остання робоча сторінка.
- Розміри картинок (обкладинки й картинок у тексті кейсу) читає `image-size` з файлу в `public/`, тож для `next/image` завжди справжні width і height. Текст кейсу — Markdoc; `@markdoc/markdoc` тримаємо на `^0.4.0`, як у Keystatic (дві копії ламають типи). Вузли Markdoc відображаються компонентами з `src/components/sections/CaseContent.tsx`.
- **SEO і шеринг:** `metadataBase` (адреса живого сайту) і спільна картинка `public/og-default.jpg` (1200 × 630) — у `siteMetadata(locale)` з `src/app/lib/seo.ts`, яку ставлять обидва кореневі layout сайту, не адмінки. Кожна сторінка задає свої title, description, og:title, og:description, og:url, og:locale (`en_US` / `de_DE`), og:image і hreflang-посилання на обидві мови (`alternates`, `x-default` — англійська) через `pageMetadata` з `src/app/lib/seo.ts` (Next.js замінює `openGraph` батька цілком, тому картинку передаємо щоразу). Кейс: title — назва, description — короткий опис, og:image — поле «Sharing image» в адмінці, без нього — спільна картинка.
- **Превʼю чернеток** (Next.js Draft Mode): пункт **Preview** у меню «...» кейсу в адмінці (`previewUrl` колекції) веде на `/api/preview?slug=…` (`src/app/api/preview/route.ts`). На живому сайті превʼю вмикається лише тому, хто увійшов в адмінку через GitHub і має право писати в репозиторій (токен з cookie `keystatic-gh-access-token`, окремого токена немає); локально при звичайному `npm run dev` — без перевірки. У превʼю сторінка кейсу показує й чернетки й читає запис і картинки з GitHub (останній коміт `main`), тож зміни видно до деплою (`getPreviewCase` у `src/app/lib/work.ts`, `src/app/lib/preview.ts`); картинки з GitHub — без оптимізації (`unoptimized`). Плашка з кнопкою «Вийти з превʼю» — `src/components/sections/PreviewBanner.tsx` (`#preview`, у layout сайту). Без превʼю все як було: чернеток не видно, сторінки статичні.
- Секції сторінок кейсів: `WorkList` (`#work`), `WorkGrid`, `CaseHeader` (`#case`), `CaseContent` (`#case-content`), `MoreWork` (`#more-work`, «More work»; ховається, якщо інших кейсів немає).
- Адмінка — http://localhost:3000/keystatic (локально) і https://portfolio-system-psi.vercel.app/keystatic (живий сайт, вхід через GitHub). Файли: `src/app/(admin)/layout.tsx` (окремий кореневий layout без шапки, футера, фону й `globals.css`), `src/app/(admin)/keystatic/`, API — `src/app/api/keystatic/[...params]/route.ts`.

## Робота з Git

- Уся робота йде в гілці `main`.
- Нових гілок не створюй, поки я прямо не попрошу.
- Пуш у `main` публікує сайт (Vercel деплоїть кожен пуш автоматично), тому перед кожним пушем питай мене.

## Кольори

Вісім токенів, назви — за роллю. Класи: `bg-*`, `text-*`, `border-*`, `ring-*`, `outline-*`, `decoration-*`.

| Токен | Для чого | Приклад |
| --- | --- | --- |
| `canvas` | фон сторінки; аркуш у кишені; текст на акцентній кнопці | `bg-canvas`, `text-canvas` |
| `surface` | передня стінка кишені (і знака у футері), фон фото, другорядний текст на смузі `accent`, наведення на кнопку без заливки, вимкнені кнопки й поля | `bg-surface` |
| `line` | лише декор: рамки карток і панелі меню, задня стінка кишені; не для тексту й не для меж полів | `bg-line`, `border-line` |
| `accent` | головна кнопка, текст другорядної кнопки, наведення на посилання, стрілки; смуга `#contacts`; задня стінка знака у футері | `bg-accent`, `text-accent`, `decoration-accent` |
| `ink` | основний текст; наведення на головну кнопку; контур фокусу; фон футера й під сторінкою (`body`) | `text-ink`, `bg-ink`, `outline-ink` |
| `ink-muted` | другорядний текст, підказка в полі; межа поля й кнопки без заливки | `text-ink-muted`, `border-ink-muted`, `ring-ink-muted` |
| `danger` | помилка в полі форми: текст, іконка й межа | `text-danger`, `border-danger` |
| `highlight` | мідний (copper): лише виділені фрази, без підкреслення — на першому екрані (результат «people like», «work for business»; відмінність «teaching background», «clear digital products»), у тезі сторінки About («teaching», «clear digital products») і в заголовку біля форми на сторінці Contact («write to me»), а також по одній фразі в кожному відгуку на About (Dec 28, 2026). Лише текст на `canvas` (5,03:1), не на `surface` і не на `accent` | `text-highlight` |

**Смуга `accent`** (лише остання секція головної `#contacts`, Dec 17, 2026): фон `bg-accent` на всю ширину вікна. На ній текст `canvas` (5,83:1), другорядний текст і крапки `surface` (4,86:1), без `highlight`, `ink`, `ink-muted` і `accent`; посилання — `bandLinkClass` з `src/components/sections/links.ts`: `canvas` з підкресленням `decoration-canvas` при наведенні й контуром фокусу `outline-canvas`; картка з формою — `bg-surface` зі звичайними кольорами сторінки всередині; якщо на смузі колись стоятиме кнопка `secondary`, — з `on="accent"` (межа, текст і контур фокусу `canvas`, при наведенні заливка `canvas` з текстом `accent`). Подробиці — [docs/homepage.md](docs/homepage.md), «Смуга `accent`».

**Футер на `ink`** (усі сторінки, Dec 17, 2026): фон `bg-ink` на всю ширину вікна, під сторінкою (`body`) теж `ink`. Текст `canvas` (14:1), посилання — `bandLinkClass`, як на смузі `accent`; знак логотипа — лише `LogoMark tone="light"` (задня стінка `accent`, передня `surface`, «LK» `accent`). На головній його відділяє від смуги `accent` сама зміна відтінку, без лінії. Подробиці — [docs/layout.md](docs/layout.md), «Футер».

У Figma `ink` і `ink-muted` поки звуться `color/text` і `color/text-muted`.

## Типографіка

Вісім стилів; висота рядка, трекінг і жирність задані в `@theme` разом із розміром.

| Клас | Розмір / рядок | Жирність | Де |
| --- | --- | --- | --- |
| `text-caption` | 14 / 1.5 | — | опис кейсу, підпис поля, текст помилки, пояснення під кнопкою |
| `text-body` | 18 / 1.5 | — | значення поля, підпис під фото (+ `font-medium`), текст на телефоні |
| `text-lead` | 20 / 1.5 | — | лід першого екрана; назва кейсу (+ `font-semibold`); кнопка `lg` (+ `font-medium`) |
| `text-heading` | 32 / 1.2 | 500 | ім'я в логотипі (від `lg`), заголовок на телефоні |
| `text-display` | 56 / 1.15, −0.01em | 600 | головний заголовок (від `xl`) |
| `text-display-tablet` | 44 / 1.15, −0.01em | 600 | головний заголовок (`md`–`lg`) |
| `text-nav` | 24 / 1.2 | 500 | пункти меню, EN / DE, ім'я в логотипі (до `lg`) |
| `text-button` | 16 / 1 | 500 | кнопка `md` |

## Відступи, радіуси й пропорції

- **Відступи в компонентах:** кроки 2, 3, 4, 6, 8 у класах = 8, 12, 16, 24, 32 px (`gap-2`, `px-6`, `py-3`, `p-8`).
- **Розкладка сторінки** (лише в `src/app/_views/*` і секціях `src/components/sections/*`; не в компонентах системи): ширини `max-w-content` (1280), `max-w-headline` (660), `max-w-lead` (640), `w-photo` / `max-w-photo` (320); секційні відступи `section-40`, `section-48`, `section-64`, `section-80`, `section-96`, `section-120` (`pt-section-64`, `gap-section-96`, `px-section-80`). Брейкпоінти — стандартні `md`, `lg`, `xl`.
- **Радіуси:** `rounded-control` (пігулка: кнопки, поля, контур фокусу посилань), `rounded-card` (24: картки, фото, панель меню).
- **Форма кишені** (WorkCard; низ карток відгуків `AboutTestimonials` — та сама стінка зі швом, висота за текстом): `rounded-sheet` (12, аркуш), `rounded-t-pocket` (48, верх передньої стінки), `rounded-t-seam` (40, верх пунктирного шва на ній), `inset-x-sheet-inset` (12%), `h-pocket-front` (58%).
- **Пропорції:** `aspect-cover` (2:1, обкладинка кейсу), `aspect-portrait` (5:6, фото).
- **Підкреслення посилань:** утиліта `link-underline` у `globals.css` (2 px, відступ 8 px), колір через `decoration-*`.
- **Рух:** `animate-marquee` (оберт біжучого рядка) лише з `motion-safe:`; утиліта `animation-paused` у `globals.css` зупиняє анімацію. Кожен рух довше 5 с має кнопку паузи й вимикається для «зменшити рух».

## Компоненти

Лежать у `src/components/<Назва>/`: компонент + одна історія `<Назва>.stories.tsx` (Playground з Controls) з документацією на сторінці Docs. Перш ніж брати компонент, читай його Docs.

| Компонент | Варіанти | Стани |
| --- | --- | --- |
| **Button** | `primary` / `secondary`; `md` / `lg`; фон під кнопкою `on` (`canvas` / `surface` / `accent`, лише для `secondary`); ширина `fullWidth` (`auto` / `mobile` / `always`); без `href` — `<button>`, з `href` — `<a>` (`download` для файлу) | default, hover, focus, disabled (`aria-disabled` + `disabledReason`) |
| **FormField** | поле з підписом над ним; `multiline` — багаторядкове (`rounded-card`); `hint` — підказка під полем; `errorPrefix` — прихований префікс помилки мовою сторінки (за замовчуванням «Error:», німецькою «Fehler:») | default, hover, focus, заповнене, помилка (`error` + `errorMessage`, іконка, прихований префікс «Error:», `aria-invalid`; підказку заміняє текст помилки), disabled (атрибут `disabled`) |
| **Navigation** | ім'я (Logo) → `homeHref` (за замовчуванням `/`, німецькою `/de`), пункти (`items`, `next/link`) і `extra` (перемикач мов); від `lg` (1024, 1440) — рядок, кнопки меню немає; до `lg` (375, 768) — ім'я зліва, кнопка меню справа (disclosure: `aria-expanded`, `aria-controls`, іконка за `aria-expanded`), меню поверх сторінки; закрите — `display: none`; Escape закриває й повертає фокус, меню закривається при зміні адреси й після натискання пункту. Поле кнопки 48 × 48, пункту меню 44,8 px заввишки. `'use client'` лише в цьому файлі | default, hover, focus, активний (за `usePathname`, `aria-current="page"`) |
| **LanguageSwitch** | EN / DE через скісну риску; у хедері — через `extra` навігації; відступ `p-2` дає поле 44 × 44 | поточна (`current`, `aria-current`), інша, hover, focus |
| **WorkCard** | обкладинка-кишеня (`image` з `src/assets` або `{src, width, height}` з Keystatic, або порожній аркуш; на передній стінці пунктирний шов і, за потреби, наклейка `label` — тип продукту, лише на головній), назва, `details` (роль · рік), `tags`, опис; уся картка — посилання | default, hover і focus (аркуш висувається, назва `accent`) |
| **Logo** | темний знак-«кишеня» з «LK» (задня стінка `ink`, передня `accent`, аркуш і «LK» `canvas`; як обкладинка WorkCard, `size-10` / від `lg` `size-12`) і ім'я живим текстом; `href` (за замовчуванням `/`), `current` (на поточній сторінці: `aria-current="page"` і підкреслення); рендерить його Navigation. Лише знак — `LogoMark` (без імені й посилання, розмір через `className`; `tone`: `dark` для `canvas`, `light` для фону `ink` — задня стінка `accent`, передня `surface`, «LK» `accent`): у футері перед ім'ям, 32 px, `tone="light"`, разом з іменем — посилання на головну. Favicon — `src/app/icon.svg`, файли з контурами — `docs/logo/` | default, hover і focus (аркуш висувається, ім'я `accent` + підкреслення), поточна сторінка |
| **Marquee** | біжучий рядок напрямів (`items`), друга копія для безшовного кола; фон `on` (`canvas` — між лініями `line`, `surface`, `accent` — смуга без ліній); кнопка Pause / Play (Button `secondary`, підписи `pauseLabel` / `playLabel`) | рух, пауза (кнопка; наведення лише на сам рядок, не на кнопку), без руху для «зменшити рух» (пункти в кілька рядків, без кнопки) |

Сторінка токенів у Storybook: `Foundations/Tokens` ([src/foundations/Tokens.mdx](src/foundations/Tokens.mdx)).

## Анімації (GSAP)

Анімації сайту робимо на **GSAP** (пакети `gsap` і `@gsap/react`, плагін ScrollTrigger), не на інших бібліотеках. **Перед будь-якою зміною руху читай скіл проєкту `site-motion`** (`.claude/skills/site-motion/SKILL.md`): у ньому всі наші правила руху разом — де код і `"use client"`, `data-intro` / `data-reveal`, сітка кейсів, мікровзаємодії на Tailwind, перехід через ViewTransition, «зменшити рух», тривалості, правило «після переходу й повернення всі блоки видно» і як це перевіряти. Підказки щодо самого GSAP — офіційні скіли `gsap-react`, `gsap-scrolltrigger`, `gsap-core`, `gsap-timeline`, `gsap-performance` (`.claude/skills/`). Простий рух при наведенні й фокусі (колір, висування аркуша) лишається на класах Tailwind (`transition-*`, `motion-safe:`).

- **Підключення — лише `src/app/lib/gsap.ts`:** реєструє `useGSAP` і `ScrollTrigger`, експортує `gsap`, `ScrollTrigger`, `SplitText`, `useGSAP` і `motionModes`. Імпортувати звідти, не з `"gsap"` напряму.
- **Код анімацій — клієнтські компоненти в `src/components/motion/`** (`"use client"`, одна анімація — один файл, наприклад обгортка «поява при скролі» чи «картки по черзі»). Секції лишаються серверними: вони лише обгортають свій вміст таким компонентом. GSAP не викликати в секціях, видах сторінок і компонентах системи напряму.
- **Як писати:** лише в `useGSAP` зі `scope` (ref контейнера), без `useEffect` і без селекторів поза scope; прибирання — автоматичне.
- **«Зменшити рух»** (Dec 20, 2026; системне налаштування `prefers-reduced-motion: reduce` — частині людей рух на екрані шкодить): сайт **не рухається**, але плавне проявлення й перехід між сторінками лишаються. Тобто прибираємо все, що зсуває, масштабує, обертає чи розкриває: підйом блоків, заголовок по словах (виходить цілим), малювання ліній, розкриття фото `clip-path`, паралакс, зменшення при натисканні й висування аркуша (класи лише з `motion-safe:`), біжучий рядок (стоїть). Лишаємо зміну прозорості: кожен блок проявляється на своєму місці в тому ж порядку й за той самий час, crossfade між сторінками 250 мс, зміна кольору при наведенні. Як писати: кожна GSAP-анімація — у `gsap.matchMedia().add(motionModes, (context) => …)`, а з `context.conditions.calm` — лише `opacity`, без `y`, `x`, `scale`, `clipPath` і SplitText. У CSS рух (`translate`, `scale`, `rotate`, `animate-*`) — лише з `motion-safe:`; прозорість і колір — без префікса.
- **Без JavaScript усе видно:** у розмітці блоки не приховані; ховає й показує їх лише анімація (`gsap.from`), тож якщо скрипт не завантажився, сторінка повна. Виняток — позначені частини (`data-intro`, `data-reveal`, нижче): їх ховає CSS, щоб не блимали, і показує сам, якщо скрипт спізнюється: перший екран (`data-intro`) через 1 с, решту (`data-reveal`) через 3 с.
- **Тривалість і плавність** — однакові для всього сайту: `motion` у `src/app/lib/gsap.ts` (`duration` 0,6 с, `ease` `power3.out`, зсув `shift` 24 px), а не числами в кожному компоненті. Рух довше 5 с — з кнопкою паузи.

**Поява першого екрана** (`src/components/motion/IntroReveal.tsx`, Dec 20, 2026) — на всіх сторінках обома мовами: Hero, AboutStory, ContactIntro, WorkList, CaseHeader. Секція обгортає себе в `<IntroReveal>` і позначає частини атрибутом `data-intro`: `label` (мітка: «About me», «← All works»), `title` (заголовок, з'являється по словах — SplitText, мідні фрази зберігаються; після анімації заголовок знову звичайний текст), `text`, `actions` (група кнопок, по черзі), `media` (фото розкривається згори вниз через `clip-path`, кути лишаються `rounded-card`). Порядок: мітка → заголовок → текст → кнопки, фото — паралельно; уся поява закінчується до 1,5 с (~1,3 с). Без блимання: `globals.css` ховає `[data-intro]` з першого кадру лише при `scripting: enabled` (також із «зменшити рух», де частини лише проявляються), а через 1 с показує сам без руху (якщо скрипт спізнюється, як на повільному телефоні; Dec 29, 2026); якщо частини вже видно, анімація не грає. Перший екран виходить після кожного переходу, також на сторінку, де відвідувач уже був, — разом із crossfade (див. «Перехід між сторінками»).

**Поява при скролі** (`src/components/motion/ScrollReveal.tsx`, Dec 20, 2026) — рухається кожен елемент, а не секція цілим блоком. `ScrollReveal` обгортає `<main>` кожного виду в `src/app/_views/views.tsx` (одна обгортка на сторінку), а секції лише позначають частини атрибутом `data-reveal`: `title` (заголовок по словах), `text` (абзац, посилання, підпис), `block` (картка чи панель цілком), `items` (список: кожен рядок виходить, коли доходить до вікна, ті, що прийшли разом, — по черзі), `sequence` (сітка карток кейсів на головній і `/work`: коли сітка заходить в екран, усі її картки виходять одна за одною з кроком 0,2 с — `reveal.sequence`, навіть ті, що ще нижче краю вікна), `line` (лінія-роздільник малюється зліва направо), `media` (рамка фото розкривається згори вниз); `data-parallax` на картинці всередині рамки (`overflow-hidden`) — фото трохи зсувається за скролом (лише фото: Hero і About; картинки кейсів без нього, бо паралакс збільшує картинку на 12% і зрізає краї з написами). Налаштування — `reveal` у `src/app/lib/gsap.ts`: одна поява 0,7 с (лінія й фото 0,8 с), підйом 48 px, старт — коли верх елемента доходить до 88% висоти вікна, пауза між сусідами 0,12 с (черга не довша за 0,6 с), між картками сітки 0,2 с, паралакс ±5%. Кожен елемент з’являється один раз за перегляд сторінки (прокрутка вгору появу не повторює); після переходу на сторінку, навіть уже бачену, її секції з’являються знову. **Лінії-роздільники, які мають малюватися, — окремі елементи** `<span aria-hidden="true" data-reveal="line" className="absolute inset-x-0 top-0 h-px bg-line" />` у батька з `relative`, а не `border` (так зроблено кроки на About і лінію над More work). Нова секція — одразу з `data-reveal` на своїх частинах. Футер і шапка без руху.

**Перехід між сторінками** (Dec 20, 2026) — легкий crossfade 250 мс усього екрана, коли відвідувач переходить за посиланням: те, що було на екрані, згасає, нова сторінка проявляється на своєму місці. Не GSAP, а вбудований `<ViewTransition>` з React (браузерний View Transitions API): `src/components/motion/PageTransition.tsx` (у `SiteDocument`, після `{children}`) за кожної зміни адреси міняє порожню мітку, і браузер робить перехід знімка всього екрана (`root`); сама мітка прихована. Окремо сторінку не обгортаємо в `<ViewTransition>`: її знімок переноситься на нове місце й стрибає (особливо з прокрученої сторінки), а шапка й футер блимають. Тривалість — правила `::view-transition-*(root)` у кінці `globals.css`. Лише сайт обома мовами; адмінка (`(admin)`) без переходу. З «зменшити рух» crossfade лишається (це лише прозорість; група `root` при цьому не рухається); у браузері без підтримки сторінка просто змінюється. Перемикач мови відкриває сторінку заново (інший кореневий layout), без переходу.

## Правила

- **Кольори, розміри тексту, радіуси й пропорції — тільки з токенів `@theme`.** Нових кольорів не додавати.
- **Класи, яких немає в `@theme`, не використовувати:** `text-white`, `bg-white`, `bg-black`, `text-sm`, `rounded-md`, `bg-blue-600` тощо. Tailwind не повідомляє про невідомий клас — вони мовчки не працюють.
- **Довільні значення в квадратних дужках заборонені:** `p-[13px]`, `h-[150px]`, `text-[#2B4BDB]`, `rounded-[10px]`. Також без hex і rgb у компонентах та історіях.
- **Відступи в компонентах — тільки кроки 8, 12, 16, 24, 32 px** (числа 2, 3, 4, 6, 8 у класах). Токени розкладки (`section-*`, `max-w-content`, `max-w-headline`, `max-w-lead`, `w-photo`) — тільки на сторінках і в секціях. Ширина контенту — лише `max-w-content`, відстань між секціями — лише `section-*`; бічні поля на вузьких екранах — кроки системи (`px-4`, `lg:px-8`).
- **Ширини курсу → префікси Tailwind:** 375 — без префікса, 768 — `md:`, 1024 — `lg:`, 1440 — `xl:` (діє від 1280). `sm:` і `2xl:` не використовуємо.
- **Шапка і футер — лише в `SiteDocument` (`src/app/_views/SiteDocument.tsx`), сторінки їх не повторюють.** Сайт англійською, сайт німецькою й адмінка мають окремі кореневі layout (route groups `(site)`, `(de)` і `(admin)`): сторінки сайту — види в `src/app/_views/views.tsx` і тонкі `page.tsx` у `src/app/(site)/` та `src/app/(de)/de/`, назва групи в адресу не входить.
- **Жодного тексту сайту прямо в секції:** лише зі словника мови сторінки (див. «Мови»). Новий текст — в обидва словники одразу.
- **Секції сторінки** — у `src/components/sections/` (одна секція — один файл, з `id` з [docs/homepage.md](docs/homepage.md)). Це не компоненти системи, історій у Storybook вони не потребують; будуються лише з токенів і компонентів системи. Історія потрібна лише новим або зміненим компонентам системи.
- **Готові компоненти замість нових.** Якщо потрібного елемента в системі немає — не вигадувати, а перелічити, чого бракує, і запитати.
- **Стани:** кожен інтерактивний елемент має default, hover, focus і disabled (якщо дію можна вимкнути); поле форми — ще й помилку. Вимкнена кнопка — через `aria-disabled` з поясненням `disabledReason`, не атрибут `disabled`.
- **Контур фокусу:** `outline-ink` стоїть постійно (на смузі `accent` — `outline-canvas`), при фокусі вмикається лише товщина `outline-2`. Відступ `outline-offset-2` для кнопок і полів, `outline-offset-4` для текстових посилань і карток. Кнопки й посилання — `focus-visible:`, поля — `focus:`.
- **Межі:** декоративна `border-line` — 1 px (виняток — пунктирний шов кишені, 2 px); межа контролів `ink-muted` — 2 px (`border-2` або `ring-2 ring-inset`).
- **Дозволені винятки без токена:** `z-10` для панелі меню; `-z-10` для задньої стінки кишені у відгуках (у межах картки з `isolate`).
- **Картинки** лежать у `src/assets` і імпортуються (`import cover from "@/assets/cover-old-lion.png"`); не з `public`. Виняток — картинки кейсів з Keystatic: їх кладе сама CMS у `public/images/work/<slug>/`. Перевіряти справжній формат файлу.
- **Посилання на сторінки, яких ще немає,** — якорі на секції (`#cases`), без 404.
- **Після змін у компоненті** в тому ж кроці оновлювати його історію (`argTypes`, `args`) і Docs; після змін `@theme` — сторінку `Foundations/Tokens`. Якщо Storybook не бачить нових класів — повторно зберегти `src/app/globals.css`.

## Посилання

- План сайту: [docs/plan.md](docs/plan.md)
- Чернетка токенів з макета першого екрана: [docs/tokens.md](docs/tokens.md)
- Факти для текстів головної (з відповідей Liudmyla): [docs/facts.md](docs/facts.md)
- Затверджені тексти сайту: [docs/copy.md](docs/copy.md)
- Німецька версія сайту (рішення й план): [docs/i18n.md](docs/i18n.md); німецькі тексти — [docs/copy-de.md](docs/copy-de.md)
- Розкладка блоків головної поза макетом (форма заявки): [docs/homepage.md](docs/homepage.md)
- Спільне для всіх сторінок (рамка, навігація, футер, сторінка 404): [docs/layout.md](docs/layout.md)
- Сторінка About (`/about`): [docs/about.md](docs/about.md)
- Сторінка Contact (`/contact`): [docs/contact.md](docs/contact.md)
- Форма заявки: `src/app/(site)/contact/` — тексти й перевірки `validation.ts` (спільні для браузера й сервера), Server Action `actions.ts` (лист через `src/app/lib/mail.ts` і Resend на lyudmila.et@gmail.com, Reply-To — пошта відвідувача; ключ `RESEND_API_KEY` лише у Vercel і `.env.local`, не в коді), `ContactForm.tsx`
- Storybook: https://portfolio-system-psi.vercel.app/storybook (локально — `npm run storybook` → http://localhost:6006)
- Живий сайт: https://portfolio-system-psi.vercel.app
