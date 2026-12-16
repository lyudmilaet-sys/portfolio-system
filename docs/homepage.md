# Головна — розкладка блоків

Опис розкладки на ширинах для блоків, яких немає в макеті Figma. Тексти — [copy.md](copy.md), порядок блоків — [plan.md](plan.md), розділ 3.

## Форма заявки (`#contacts`, блок 9)

Затверджено Liudmyla, Nov 29, 2026.

**Секція.** `id="contacts"` (на неї веде пункт меню Contacts). Під «About me» з відступом 96 px (`pt-section-48` + проміжок `main`). Заголовок «Contacts» — `text-heading`.

**Комп'ютер (від `lg`).** Як у «About me»: ліворуч колонка `max-w-lead` з формою; права колонка (`w-photo`) поки порожня — пізніше туди ляже решта блоку 9 (Work Preferences, LinkedIn, Behance, email).

**Форма зверху вниз:**

1. Зведення помилок — лише після натискання кнопки, якщо є помилки: рамка `border-2 border-danger`, `rounded-card`, `p-6`; заголовок `text-body font-medium`; список посилань на поля `text-danger`, `link-underline`. Фокус переходить на зведення.
2. Name, Email — одне під одним на всіх ширинах (`gap-6`), як і Message (зміна Liudmyla, Nov 30, 2026).
3. Message — на всю ширину колонки, 6 рядків; під полем підказка «Up to 1000 characters» (`text-caption text-ink-muted`), поки є помилка — замість неї текст помилки.
4. Кнопка «Send message» — Button `primary` `md`; під нею з відступом 12 px (`gap-3`) рядок «I reply within one business day.» (`text-caption text-ink-muted`).

Між полями — `gap-6`, від полів до кнопки — `gap-8`.

**Після надсилання.** Форма зникає; повідомлення про успіх (`text-lead`) з'являється в контейнері `role="status"`, який є на сторінці завжди.

**Телефон.** Одна колонка на всю ширину: заголовок, зведення, Name, Email, Message (поля одне під одним, як і на комп'ютері), кнопка, рядок під нею.

### Права колонка: заклик і контакти

Затверджено Liudmyla, Nov 30, 2026. Від `lg` — праворуч від форми, ширина `w-photo` (як цифри в «About me»); нижче `lg` — під формою.

- Заклик — `text-lead font-semibold`, під ним рядок `text-body` (відступ `gap-3`).
- Дві групи з відступом 32 px (`gap-8`): Work preferences, Languages. Заголовки груп — `text-caption font-medium text-ink-muted`, пункти — `text-body`, між пунктами `gap-2`.
- «Find me online» прибрано (Nov 30, 2026): колонка має закінчуватися не нижче за кнопку форми. LinkedIn і Behance — у футері.

## Перший екран і порядок секцій

Затверджено Liudmyla, Nov 30, 2026 (з опису головної курсу взято лише ці пункти; тексти й секції сайту лишаються як затверджено).

Навігація (`#nav`) і футер (`#footer`) спільні для всіх сторінок і описані в [layout.md](layout.md).

- **`id` секцій головної по порядку:** `hero` (перший екран), `cases` (кейси), `areas` (біжучий рядок), `about`, `contacts`. Кожна секція — компонент у `src/components/sections/`.
- **Кнопки першого екрана і кнопка форми:** на телефоні (до `md`) одна під одною на всю ширину (Button `fullWidth="mobile"`), від `md` — за текстом.

## About me (`#about`, блок 4)

Рішення Liudmyla, Nov 30, 2026 (варіант B «картка»): пігулок і хвилі немає. Заголовок «About me» над карткою; текст і цифри — у світлій картці, як обкладинки кейсів.

- **Картка:** `bg-surface`, `rounded-card`, відступ `p-6` (від `md` — `p-8`), між текстом і цифрами `gap-8`.
- **Текст:** один абзац (другий, про викладання, прибрано Dec 3, 2026 — тепер це сторінка `/about`, [about.md](about.md)), на всю ширину картки (рішення Liudmyla, Dec 3, 2026). `text-body`, від `md` — `text-lead`, колір `ink` (на `surface` — 11,7:1).
- **Read more:** під абзацом з `gap-3` — текстове посилання «Read more →» на `/about` (стиль посилань секцій: `ink`, при наведенні `accent` з підкресленням, `font-medium`; стрілка `accent`; для скрінрідера — «Read more about me»). Не кнопка `secondary`: її наведення `bg-surface` на картці не видно.
- **Цифри:** плитки `bg-canvas` з `rounded-card` і `p-6`; на телефоні одна під одною (`gap-3`), від 768 — три в рядок (`gap-6`). Число `text-heading` (від `md` — `text-display-tablet`), підпис `text-caption text-ink-muted`.

## Contacts — варіант B (Nov 30, 2026)

Рішення Liudmyla: заклик великим шрифтом ліворуч, форма в картці праворуч. Замінює попередній опис розкладки форми й правої колонки вище (тексти й поведінка форми — без змін).

- **1024 і 1440:** дві рівні колонки (`lg:grid-cols-2`, між ними `gap-section-96`). Ліворуч заклик «Open to full-time roles…» (`text-heading`, від 1280 — `text-display-tablet`), під ним «From startups to large tech companies.» (`text-lead`), далі Work preferences і Languages одна під одною. Праворуч форма в картці `bg-surface` з `rounded-card` і `p-8`, висота — за вмістом (`self-start`).
- **768:** заклик на всю ширину, Work preferences і Languages одна під одною (кожна одним рядком фактів, див. «Оновлення» нижче; раніше — у дві колонки, виправлено Dec 4, 2026), під ними картка з формою на всю ширину.
- **375:** усе одне під одним; картка з `p-6`, кнопка на всю ширину.
- На `surface` читаються всі стани форми: підказки `ink-muted` 4,87:1, помилки `danger` ≈ 5,3:1; поля лишаються `canvas`.
- **Посилання на сторінку Contact (Dec 4, 2026, рішення Liudmyla):** під карткою з формою (`gap-6`) рядок «Other ways to reach me are on the Contact page →» (`text-body`); «Contact page →» — посилання (`next/link`) на `/contact`, стиль як у «Read more →» в About me (`font-medium`, `ink`, при наведенні `accent` з підкресленням, стрілка `accent`). Саму форму не змінено. Рядок і картка — одна колонка: від 1024 праворуч, нижче — під Work preferences і Languages, як і була картка.
- **Оновлення (Nov 30, 2026):** над закликом — підпис «Get in touch» (`h2`, `text-lead font-semibold`, колір `ink`), пункт меню — «Contact»; ролі в заклику — `text-highlight`. Work preferences і Languages — кожні одним рядком фактів через «·» (крапки `ink-muted`, приховані від скрінрідера), між групами `gap-6`.
