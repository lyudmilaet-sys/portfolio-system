# План сайту-портфоліо — чернетка

Nov 5, 2026 · @Liudmyla · оновлено Dec 4, 2026 під фактичну структуру проєкту (головна, About, Contact)

Дизайн: Figma, файл «HW-1», фрейм «Home — First screen (Mocha)». Сайт: https://portfolio-system-psi.vercel.app/ (Storybook — `/storybook`). Затверджені тексти — [copy.md](copy.md), розкладка блоків поза макетом — [homepage.md](homepage.md).

## 1. Позиціонування одним реченням

**UX/UI Designer та AI UX/UI Engineer з досвідом викладання, яка перетворює складну інформацію на інтуїтивні цифрові продукти — на перетині технологій, дизайну та AI.**

Заголовок першого екрана (затверджено Nov 29, 2026, див. [copy.md](copy.md)): «I design intuitive products that people like and that work for business.» Позиціонування з цього розділу стоїть під ним підзаголовком.

Чому так: усі чотири кейси (здоров’я, мови, книги з лояльністю, сайт готелю) — продукти зі складною інформацією, тож речення одразу підтверджується роботами. Викладання тут не «минуле», а пояснення, звідки вміння робити складне простим.

## 2. Сторінки сайту

Сім сторінок — як у першому референсі (About / Works / Contact), без зайвого: рекрутер має дійти до кейсу за один клік.

| Сторінка | Адреса | Призначення | Опис | Стан (Dec 4, 2026) |
| --- | --- | --- | --- | --- |
| Головна | `/` | За 30 секунд показати, хто ви, що вмієте, і привести до одного з чотирьох кейсів. | [homepage.md](homepage.md), розділ 3 нижче | Є |
| About | `/about` | Розповісти шлях «викладання → UX/UI → AI» і як ви працюєте з AI-інструментами. | [about.md](about.md) | Є |
| Contact | `/contact` | Дати всі способи зв'язатися: email із кнопкою «Copy email», LinkedIn, Behance і форму заявки. | [contact.md](contact.md) | Є; резюме EN і DE (PDF) |
| Кейс: HealthMate: Simple Health Tracking — веб-сервіс управління здоров’ям | — | Показати, як ви структуруєте чутливу й складну інформацію у веб-продукті. | — | Пізніше |
| Кейс: Fluentia: Learn by Live Practice — застосунок для вивчення мов | — | Показати, як досвід викладання перетворюється на продуктові рішення в навчальному мобільному застосунку. | — | Пізніше |
| Кейс: Old Lion: One App for Every Book — книжковий e-commerce застосунок | — | Показати роботу з кількома сценаріями в одному продукті (купівля, читання, слухання) і системою лояльності. | — | Пізніше |
| Кейс: Hotel Nostalgia: A Clearer, Warmer Website — редизайн сайту бутик-готелю | — | Показати редизайн наявного продукту: аналіз конкурентів, навігацію, довіру через social proof і атмосферну галерею. | — | Не буде на сайті (рішення Liudmyla, Dec 14, 2026) |

Шапка, футер і рамка спільні для всіх сторінок — [layout.md](layout.md). Адреси кейсів ще не вибрано.

Структура сторінки кожного кейсу (з матеріалів, що є): Competitive Analysis → Persona → JTBD → User Flow → Wireframes → UI Design. Метрик немає, тому показуємо процес і рішення.

Меню: ім'я → `/`, About → `/about` (Dec 3, 2026), Works → `/work` (Dec 11, 2026), Contact → `/contact` (Dec 4, 2026); у футері — About, Works, Contact, LinkedIn і Behance. Сторінки кейсів — `/work` (список) і `/work/<slug>` (кейс), дані з Keystatic.

**Як головна пов'язана з іншими сторінками:**

- About: на головній — коротко (шлях під фото, один абзац і цифри в About me) і посилання «Read more →» на `/about`. Сторінка `/about` — шлях у чотири кроки з фото, секція How I work with AI на прикладі Old Lion і заклик із кнопкою на `/contact`. Відгуки на About заплановано, чекаємо тексти й згоду авторів.
- Contact: форма заявки стоїть і на головній (`#contacts`), і на `/contact` — це той самий компонент ContactForm (лист приходить на пошту). Під формою на головній — посилання «Contact page →». Email (з кнопкою «Copy email») показано лише на `/contact`.
- CV (Dec 17, 2026): два файли в `public/cv/` — англійською `CV_Liudmyla_Khlystun.pdf` і німецькою `Lebenslauf_Liudmyla_Khlystun.pdf`. Кнопка «Download CV» на першому екрані завантажує англійське; на `/contact` — обидва посилання, «Resume (PDF)» і «Lebenslauf (PDF, Deutsch)».

## 3. Блоки головної сторінки

Зроблено. Порядок на сайті: хедер → перший екран → кейси → біжучий рядок → About me → Contacts → футер (`id`: `nav`, `hero`, `cases`, `areas`, `about`, `contacts`, `footer`). Номери блоків нижче — історичні, з першої версії плану; блоки 6, 7 і 8 прибрано. Структура з першого референсу, кольори — світла палітра «Мокко» (див. розділ 4).

1. **Хедер** (спільний для всіх сторінок, [layout.md](layout.md)). Зліва логотип — знак-«кишеня» з «LK» і ім'я Liudmyla Khlystun, посилання на головну `/`; справа — About, Works, Contact і перемикач мов EN / DE (поточна мова — `ink`, інша — `ink-muted`). Пункт поточної сторінки позначений підкресленням. Від `lg` (1024) — рядок посилань, нижче — кнопка меню з панеллю поверх сторінки. Перемикач веде на ту саму сторінку іншою мовою (німецька — з `/de`, [i18n.md](i18n.md)).
2. **Перший екран (hero).** Ліворуч: заголовок «I design intuitive products that people like and that work for business.» (`text-display`, на планшеті `text-display-tablet`, на телефоні `text-heading`; «people like» і «work for business» — мідний `highlight`), під ним підзаголовок «UX/UI Designer & AI UX/UI Engineer with a teaching background, turning complex information into clear digital products for startups and tech companies.» (`text-lead`; «teaching background» і «clear digital products» — `highlight`) і дві кнопки: «Get in touch» (`primary`, веде на `/contact`; до Dec 27, 2026 — «View case studies» на `#cases`) і «Download CV» (`secondary`, завантажує англійське резюме `/cv/CV_Liudmyla_Khlystun.pdf`). Праворуч — фото на фоні `surface` (5:6, 320×384), під ним підпис-таймлайн «20 years of teaching → UX/UI → AI» (стрілки `accent`). На телефоні: заголовок → текст → кнопки на всю ширину → фото з підписом → кейси.
3. **Біжучий рядок напрямів** (`#areas`, компонент Marquee): UX/UI Design · AI UX/UI Engineering · UX Research · Competitor Analysis · User Flow · Information Architecture · Wireframing · Prototyping · UI Design · Design Systems · Interaction Design · Figma · AI Tools (Claude). Стоїть під кейсами. Є кнопка Pause / Play; для «зменшити рух» рядок не крутиться, пункти стоять у кілька рядків.
4. **About me** (`#about`). Заголовок «About me», текст і цифри — у картці `surface`. Один абзац: хто ви і що робите з AI-інструментами (другий, про викладання, з Dec 3, 2026 — на сторінці `/about`); під ним посилання «Read more →» на `/about`. Цифри: «20 — years of teaching English», «2026 — in UX/UI design since March», «4 — case studies» (3 з Dec 14, 2026, коли прибрали Hotel Nostalgia, до Dec 27, 2026, коли додали кейс про портфоліо).
5. **Вибрані роботи** (`#cases`). Одразу під першим екраном; на ноутбуці 1440×900 назви видно без прокрутки. Чотири картки WorkCard (від 1280 px — чотири в ряд, на планшеті й невеликому ноутбуці — по дві, на телефоні — одна під одною): «Old Lion: One App for Every Book», «Fluentia: Learn by Live Practice», «HealthMate: Simple Health Tracking», «Portfolio: Meet Me at a Glance» (кейс про цей сайт, Dec 27, 2026). Hotel Nostalgia прибрано з сайту за рішенням Liudmyla (Dec 14, 2026). Обкладинка — «кишеня» 2:1 (задня стінка `line`, аркуш `canvas` з мокапом кейсу, передня стінка `surface` зі швом і наклейкою з типом продукту: «Mobile app», «Web service», «Website»); при наведенні аркуш висувається. Під обкладинкою — назва (`text-lead`, 600) і рядок «контекст · період» (`text-caption`, `ink-muted`): «GoIT School internship for Old Lion Publishing House · Oct–Nov 2026», «GoIT School course project · Aug–Sep 2026», «GoIT School course project · Jun–Jul 2026», «GoIT School course project · Nov–Dec 2026». Роль і результат на картці не показані. Картка опублікованого в Keystatic кейсу веде на `/work/<slug>` (усі чотири опубліковані). Під картками — посилання «All works →» на `/work`.
6. ~~Що я вмію~~ — прибрано за рішенням Liudmyla (Nov 30, 2026): пігулки повторювали біжучий рядок і текст «Коротко про мене».
7. ~~Як я працюю з AI~~ — прибрано з головної за рішенням Liudmyla (Nov 30, 2026).
8. ~~Відгуки~~ — прибрано за рішенням Liudmyla (Nov 30, 2026): окремої секції не буде. Відгуки — текстом там, де доречно (наприклад, у кейсі), або посиланням на рекомендації в LinkedIn.
9. **Contacts** (`#contacts`). Ліворуч: підпис «Get in touch», заклик «Open to full-time roles as a UX/UI Designer or AI UX/UI Engineer» (без «Junior»; з Dec 17, 2026 секція на темній смузі `accent`, ролі без мідного — [homepage.md](homepage.md)), під ним «From startups to large tech companies.»; Work preferences одним рядком: Full-time · Remote or hybrid · Open to international opportunities · From January 2027 (без contract / freelance); Languages: English C1 · German C1 · Ukrainian and Russian native. Праворуч — форма заявки в картці `surface` (Name, Email, Message, «Send message»; лист приходить на пошту Liudmyla, «Reply-To» — пошта відвідувача). Під формою — рядок «Other ways to reach me are on the Contact page →» з посиланням на `/contact` (Dec 4, 2026). Email на головній не показано — він на `/contact`.
10. **Футер** (`#footer`, спільний для всіх сторінок). Ім’я, рік, посилання About і Contact, LinkedIn і Behance (у новій вкладці): [linkedin.com/in/liudmyla-khlystun-72532641b](https://www.linkedin.com/in/liudmyla-khlystun-72532641b/), [behance.net/531cddc8](https://www.behance.net/531cddc8).

**Картки блоку 5 — ваші дані:**

| Проєкт | Тип продукту | Роль | Період | Результат |
| --- | --- | --- | --- | --- |
| HealthMate: Simple Health Tracking | Веб-сервіс управління здоров’ям; навчальний проєкт в GoIT School | UX/UI Designer, самостійно | June – July 2026 | A modern and user‑friendly web service focused on simplicity and personalization, helping users effectively monitor their health and maintain motivation. |
| Fluentia: Learn by Live Practice | Мобільний застосунок для вивчення мов; навчальний проєкт в GoIT School | UX/UI Designer, самостійно | August – September 2026 | A language learning app blends live communication, games, and group learning, giving users flexible ways to practice with native speakers. |
| Old Lion: One App for Every Book | Мобільний e-commerce застосунок для купівлі, читання та слухання книг із програмою лояльності; створено під час стажування в GoIT School для Видавництва Старого Лева | UX/UI Designer, самостійно | October – November 2026 | Designed the UX/UI of a mobile application for purchasing, reading, and listening to books. Created user flows, wireframes, a UI kit, and high-fidelity prototypes of key screens. Integrated a loyalty program into the user journey to streamline the path from book discovery to content consumption. Delivered a consistent, accessible, and user-centred experience. |
| Hotel Nostalgia: A Clearer, Warmer Website | Редизайн сайту бутик-готелю в Тьонг Бару (Сінгапур); навчальний проєкт в GoIT School; обкладинка — мокап із проєкту на [Behance](https://www.behance.net/gallery/251195555/Hotel-Website-Redesign) | UX/UI Designer | May 2026 | The goal was to refresh Hotel Nostalgia’s digital identity and create a more intuitive, atmospheric experience for users. Analyzed competitors, built wireframes and high‑fidelity layouts, and developed a clean UI with strong social proof and an engaging gallery. |

Блок «Worked with» з логотипами з першого референсу не додаю: немає даних про клієнтів чи компанії.

## 4. Візуальний стиль

Настрій: світлий, теплий і спокійний — «розмова за кавою», а не технічний продукт; тепло мокко підтримує історію з викладанням. Мінімалізм: лише ролі, без зайвих кольорів і розмірів. Ті самі токени є у Figma (колекції змінних «Mocha» і «Spacing & Radius») і в коді (блок `@theme` у `src/app/globals.css`, сторінка `Foundations/Tokens` у Storybook). Назви — за роллю, а не за кольором.

**Кольори (8)**

| Токен | Значення | Для чого |
| --- | --- | --- |
| `color/canvas` | `#F6F1EC` | фон сторінки; аркуш у кишені; текст на акцентній кнопці |
| `color/surface` | `#E8DCD2` | передня стінка кишені, фон фото, картки About me і форми, наведення на кнопку без заливки, вимкнені кнопки й поля |
| `color/line` | `#D9C6B8` | лише декор: рамки карток, межа над футером, задня стінка кишені |
| `color/accent` | `#7A5543` | головна кнопка, текст другорядної кнопки, наведення на посилання, стрілки в підписі під фото (5.8:1 до фону) |
| `color/text` | `#2B211C` | основний текст; наведення на головну кнопку; контур фокусу (14:1 до фону) |
| `color/text-muted` | `#6B5A50` | другорядний текст; межа кнопок і полів без заливки (5.8:1 до фону) |
| `color/danger` | `#A8174B` | помилки у формах (відтінок 338° проти 20° в акценту, 6.5:1 до фону) |
| `color/highlight` | `#A3501E` | мідний: лише виділені фрази на першому екрані, у тезі й відгуках сторінки About і в заголовку форми на Contact; лише текст на `canvas` (5.03:1), не на `surface` і не на `accent` (з Dec 17, 2026 ролі в заклику Contacts — без мідного, бо секція на смузі `accent`) |

У коді `color/text` і `color/text-muted` звуться `ink` і `ink-muted` (класи `text-ink`, `text-ink-muted`, `border-ink-muted`): з `text` вийшли б класи на кшталт `text-text`. У Figma змінні варто перейменувати так само.

Увесь текст на фоні й поверхнях має контраст не нижче 4.5:1. Не класти `text-muted` на `line` (3.97:1); `line` — не для тексту й не для рамок полів.

**Типографіка (Inter, 8 розмірів, насиченості 400 / 500 / 600)**

| Токен | Розмір / висота рядка | Для чого |
| --- | --- | --- |
| `font/caption` | 14 / 1.5 | опис кейсу, підпис поля, помилка, підписи груп у Contacts |
| `font/body` | 18 / 1.5 | підпис під фото, значення поля, текст на телефоні, футер |
| `font/lead` | 20 / 1.5 | підзаголовок першого екрана; назва кейсу (600); «Get in touch» (600) |
| `font/heading` | 32 / 1.2 | ім’я в хедері, заголовки розділів, головний заголовок на телефоні |
| `font/display` | 56 / 1.15, трекінг −0.01em, 600 | головний заголовок |
| `font/display-tablet` | 44 / 1.15 | головний заголовок на планшеті; цифри в About me; заклик Contacts від 1280 |
| `font/nav` | 24 / 1.2, 500 | меню, EN / DE |
| `font/button` | 16 / 1, 500 | кнопки |

**Відступи.** Токени — лише 8, 12, 16, 24 і 32 px. Для ритму між великими блоками — окремі секційні відступи 40, 48, 64, 80, 96 і 120 px. На телефоні відступи не більші, ніж на комп’ютері. Ширина контенту — до 1280 px; бічні поля від 16 px (телефон, планшет) до 80 px (1440 px).

**Радіуси (5).** `radius/control` — «пігулка» (кнопки, поля); `radius/card` — 24 px (картки, фото); `radius/sheet` — 12 px (аркуш у кишені); `radius/pocket` — 48 px (верхні кути передньої стінки кишені); `radius/seam` — 40 px (верхні кути шва на ній, Dec 27, 2026).

**Форма кишені (2).** `sheet-inset` — 12% (бічний відступ аркуша від країв кишені); `pocket-front` — 58% (висота передньої стінки, частка висоти обкладинки). Ці токени й `radius/sheet`, `radius/pocket` — лише для обкладинки кейсу.

**Пропорції картинок (2).** `ratio/cover` 2:1 — обкладинка кейсу; `ratio/portrait` 5:6 — фото.

**Рух.** Біжучий рядок крутиться лише для тих, хто не вимкнув рух у системі, і має кнопку паузи.

## 5. Питання до вас

Найважливіші — перші в кожній групі.

**Відкриті — для сторінок About і Contact**

- [x] «Контакти»: сторінка `/contact` поруч із блоком на головній чи замість нього? Поруч: форма лишається на головній, під нею посилання на `/contact`; пункт меню Contact веде на `/contact` (рішення Liudmyla, Dec 4, 2026).
- [x] «Про мене»: чи розповідаємо на сторінці, як ви працюєте з AI? Так: секція How I work with AI на прикладі Old Lion (рішення Liudmyla, Dec 3, 2026).
- [x] CV: додано обидва, EN і DE (Dec 17, 2026), у `public/cv/`.
- [x] Чи показуємо email на сторінці «Контакти» поруч із формою? Так: email із кнопкою «Copy email» над формою (Dec 4, 2026).
- [ ] Чи ставимо на «Про мене» відгуки або посилання на рекомендації в LinkedIn? Місце для двох відгуків на `/about` заплановано ([about.md](about.md)); потрібні тексти, підписи й згода авторів.

**Про вас**

- [x] Яке ім’я ставимо на сайт і в якій формі (латиницею, з прізвищем)? Відповідь є: Liudmyla Khlystun.
- [x] Що саме означає «AI UX/UI Engineer» у вашій практиці: ви пишете код, робите прототипи з AI, будуєте AI-фічі в продуктах? Відповідь є: усе три.
- [x] AI-інструменти та етапи (Old Lion, як у [facts.md](facts.md); підтверджено Liudmyla, Dec 3, 2026): Copilot — аналіз відгуків конкурентів і болі користувачів; Claude — інтерфейси застосунку; ChatGPT і Recraft — ілюстрації; Figma Make — анімації.
- [x] Викладання: 20 років англійська, діти 6–18 років; формати — школа, приватно й онлайн.
- [x] Навички: 15 hard skills, 7 tools, 6 soft skills. Окремого блоку навичок на головній немає (блок 6 прибрано); напрями — у біжучому рядку.
- [x] Чи є професійне фото, і чи хочете ви його на першому екрані? Відповідь є: так, фото на першому екрані.

**Про кейси**

- [x] Кожен проєкт — реальний продукт, комерційне замовлення, навчальний чи власний концепт? Old Lion — стажування в GoIT School для Видавництва Старого Лева; HealthMate, Fluentia і Hotel Nostalgia — навчальні проєкти в GoIT School.
- [x] Роль: UX/UI Designer; HealthMate, Fluentia, Old Lion — самостійно.
- [x] Періоди: Hotel Nostalgia — May 2026, HealthMate — June – July 2026, Fluentia — August – September 2026, Old Lion — October – November 2026 (виправлено Liudmyla, Dec 11, 2026; раніше стояло September – November). Назва книжкового застосунку — Old Lion | Book Mobile App; на сайті «Old Lion: One App for Every Book».
- [x] Чи є результати: метрики, тести з користувачами, фідбек, запуск? Відповідь: ні. Тому в кейсах показуємо не метрики, а процес і рішення: яку проблему розв’язували, чому обрали саме таке рішення, що вийшло на фінальних екранах.
- [x] Які матеріали є? Competitive Analysis, Persona, JTBD, User Flow, Wireframes, UI Design — це структура сторінки кожного кейсу в такому порядку.
- [x] Який кейс найсильніший і має стояти першим? Old Lion.

**Про пошук роботи**

- [x] На які компанії та рівень ролі ви цілитесь? Junior, передусім великі техкомпанії, але відкрита й до інших. На сайті — «From startups to large tech companies», без слова «Junior» (рішення Nov 30, 2026).
- [x] Формат роботи: Full-time, Remote or hybrid, відкрита до міжнародних можливостей, з January 2027. Contract і freelance на сайті не згадуємо (рішення Nov 30, 2026). Місто й часовий пояс не вказуємо.
- [x] Мова сайту: англійська та німецька. Зараз є англійська; німецькі тексти перекладено в [copy.md](copy.md), але ще не затверджено й на сайт не додано.
- [x] Чи є відгуки? Будуть; окремої секції немає (див. блок 8).
- [x] Посилання: LinkedIn, Behance, email lyudmila.et@gmail.com. CV готове, але файлу на сайті ще немає (див. відкриті питання).

**Про сам сайт**

- [x] Тема: світла, палітра «Мокко» без фіолетового (див. розділ 4). Темної теми поки немає.
- [x] На чому збираєте сайт? Код: Next.js (App Router), TypeScript, Tailwind CSS v4, Storybook; репозиторій на GitHub, публікація на Vercel (кожен пуш у `main`).
- [x] Чи є вже домен? Власного домену немає; сайт на https://portfolio-system-psi.vercel.app/
