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
- Три групи з відступом 32 px (`gap-8`): Work preferences, Languages, Find me online. Заголовки груп — `text-caption font-medium text-ink-muted`, пункти — `text-body`, між пунктами `gap-2`.
- Посилання — як у меню: `ink`, при наведенні `accent` і `link-underline`, фокус `outline-offset-4`. LinkedIn і Behance — у новій вкладці з прихованим «(opens in a new tab)»; пошта — `mailto:`.

## Навігація, перший екран і футер

Затверджено Liudmyla, Nov 30, 2026 (з опису головної курсу взято лише ці пункти; тексти й секції сайту лишаються як затверджено).

- **`id` секцій по порядку:** `nav` (хедер), `hero` (перший екран), `cases` (кейси), `areas` (біжучий рядок), `about`, `contacts`, `footer`. Кожна секція — компонент у `src/components/sections/`.
- **Кнопки першого екрана і кнопка форми:** на телефоні (до `md`) одна під одною на всю ширину (Button `fullWidth="mobile"`), від `md` — за текстом.
- **Футер (`#footer`):** ім'я, рік, LinkedIn і Behance (у новій вкладці). Межа зверху `border-line`, `py-8`, `text-body`. На телефоні — усе одне під одним, від `md` — в один рядок: ім'я з роком ліворуч, посилання праворуч.

## About me (`#about`, блок 4)

Рішення Liudmyla, Nov 30, 2026 (варіант B «картка»): пігулок і хвилі немає. Заголовок «About me» над карткою; текст і цифри — у світлій картці, як обкладинки кейсів.

- **Картка:** `bg-surface`, `rounded-card`, відступ `p-6` (від `md` — `p-8`), між текстом і цифрами `gap-8`.
- **Текст:** на всю ширину картки; від 1024 — по абзацу в колонці (`gap-x-8`). `text-body`, від `md` — `text-lead`, колір `ink` (на `surface` — 11,7:1).
- **Цифри:** плитки `bg-canvas` з `rounded-card` і `p-6`; на телефоні одна під одною (`gap-3`), від 768 — три в рядок (`gap-6`). Число `text-heading` (від `md` — `text-display-tablet`), підпис `text-caption text-ink-muted`.
