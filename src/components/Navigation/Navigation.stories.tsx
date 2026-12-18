import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, userEvent, within } from "storybook/test";
import { LanguageSwitch } from "@/components/LanguageSwitch/LanguageSwitch";
import { Navigation } from "./Navigation";

const description = `
Навігація сайту в хедері: ім'я (логотип) веде на головну, далі пункти About, Works, Contact. Активний пункт показує, на якій сторінці людина зараз.

### Параметри
| Проп | Тип | За замовчуванням | Що робить |
| --- | --- | --- | --- |
| \`items\` | масив \`{ label, href }\` | About \`/about\`, Works \`/#cases\`, Contact \`/contact\` | пункти меню після імені, зліва направо |
| \`extra\` | елемент | — | блок після пунктів, наприклад перемикач мов LanguageSwitch |
| \`menuLabel\` | текст | \`Menu\` | доступна назва кнопки меню (на кнопці лише іконка) |
| \`ariaLabel\` | текст | \`Main\` | назва навігації для скрінрідера |
| \`homeHref\` | текст | \`/\` | куди веде ім'я: головна мовою сайту (\`/\` або \`/de\`); на цій адресі ім'я активне |

Німецька версія сайту передає пункти, \`menuLabel\` («Menü»), \`ariaLabel\` і \`homeHref="/de"\` зі словника (\`src/app/lib/dictionaries\`), див. історію «German (/de/about)».

Ім'я — компонент Logo з \`href={homeHref}\`. Пункти — посилання \`next/link\`. Works веде на секцію головної \`/#cases\`, бо окремої сторінки робіт ще немає; якір починається з \`/\`, щоб працювати з будь-якої сторінки.

### Активний пункт
Поточна сторінка визначається через \`usePathname\` з \`next/navigation\`: пункт, чий \`href\` збігається з адресою, отримує \`aria-current="page"\` і постійне підкреслення \`accent\`. На головній (\`/\`) активне ім'я, на \`/about\` — About, на \`/contact\` — Contact. Якір Works активним не буває.

### Варіанти за шириною
- **від \`lg\`** (1024 і 1440): ім'я зліва, пункти й \`extra\` в рядок праворуч; кнопки меню немає.
- **до \`lg\`** (375 і 768): ім'я зліва, кнопка меню справа. Меню відкривається поверх сторінки (панель \`canvas\` з рамкою \`line\`, кути \`rounded-card\`, \`z-10\`) і не зсуває її; \`extra\` — у меню під пунктами.

Вузький екран дивіться історіями «Menu closed» і «Menu open» або кнопкою **Viewport** у тулбарі Storybook.

### Кнопка меню (патерн disclosure, W3C APG)
- елемент \`button\` з доступною назвою \`menuLabel\` («Menu»), без \`role="menu"\` і \`role="menuitem"\`;
- \`aria-expanded\` \`false\` / \`true\`; іконка перемикається за цим атрибутом: три лінії — закрите, хрестик — відкрите;
- \`aria-controls\` — id списку пунктів. Закрите меню сховане повністю (\`display: none\`), тож Tab не заходить у пункти, а сам список лишається в коді сторінки;
- Enter і пробіл відкривають і закривають меню, Tab і Shift+Tab ходять по пунктах, **Escape** закриває меню й повертає фокус на кнопку;
- меню закривається, коли змінюється адреса, після натискання будь-якого пункту (зокрема пункту поточної сторінки) і після кліку поза навігацією.

### Розміри поля натискання
- кнопка меню — іконка 24 px і відступ \`p-3\`: 48 × 48 px;
- пункт відкритого меню — блок на всю ширину панелі, \`text-nav\` і \`py-2\`: 44,8 px заввишки.

### Стани
- **пункт, default** — текст \`ink\` (14:1 до \`canvas\`); **hover** — \`accent\` (5,83:1) і підкреслення товщиною 2; **активний** — \`ink\` з постійним підкресленням \`accent\` і \`aria-current="page"\`, тож він відрізняється не лише кольором.
- **кнопка, default** — іконка \`ink\`, межа \`ink-muted\` товщиною 2 (як Button \`secondary\`); **hover** — фон \`surface\`.
- **focus** (лише з клавіатури, \`focus-visible\`) — контур \`ink\` товщиною 2: у пунктів з відступом 4, у кнопки з відступом 2.

### Токени
\`ink\`, \`ink-muted\`, \`accent\`, \`surface\`, \`canvas\` (фон панелі), \`line\` (рамка панелі — декоративна), \`text-nav\`, \`rounded-control\`, \`rounded-card\`; відступи кроками 2, 3, 6 і 8; брейкпоінт \`lg\`; \`z-10\` для панелі.

### Коли використовувати
- Один раз у хедері кожної сторінки (\`src/components/sections/SiteHeader.tsx\`).
- 3–5 коротких пунктів.

### Коли не використовувати
- Не додавайте пунктів на сторінки, яких ще немає: ведіть на секцію головної якорем з \`/\`.
- Для дій (відправити, завантажити): пункти — це завжди посилання.
- Перемикач мов — не пункт меню: передавайте LanguageSwitch через \`extra\`.

### Як брати в код
\`'use client'\` стоїть лише у файлі навігації; хедер і \`app/(site)/layout.tsx\` лишаються серверними.
\`\`\`tsx
import { Navigation } from "@/components/Navigation/Navigation";
import { LanguageSwitch } from "@/components/LanguageSwitch/LanguageSwitch";

<header>
  <Navigation extra={<LanguageSwitch current="en" />} />
</header>
\`\`\`
`;

const meta = {
  title: "Components/Navigation",
  component: Navigation,
  tags: ["autodocs"],
  parameters: {
    // usePathname works in stories only with the App Router mode on.
    nextjs: { appDirectory: true, navigation: { pathname: "/" } },
    docs: { description: { component: description } },
    viewport: {
      options: {
        phone: { name: "Phone 375", styles: { width: "375px", height: "812px" }, type: "mobile" },
        tablet: { name: "Tablet 768", styles: { width: "768px", height: "1024px" }, type: "tablet" },
      },
    },
  },
  argTypes: {
    items: { control: false },
    extra: { control: false },
    menuLabel: { control: "text" },
    ariaLabel: { control: false },
    homeHref: { control: "text" },
  },
  args: {
    menuLabel: "Menu",
    homeHref: "/",
    extra: <LanguageSwitch current="en" languages={[
      { code: "en", label: "EN", name: "English", href: "/" },
      { code: "de", label: "DE", name: "Deutsch", href: "/" },
    ]} />,
  },
  // Page content below the header, to show that the open menu lies over the content.
  decorators: [
    (Story) => (
      <div className="flex flex-col gap-8 text-ink">
        <Story />
        <p className="text-lead">
          Контент сторінки. Відкрите меню на вузькому екрані лягає поверх цього тексту і не зсуває його вниз.
        </p>
      </div>
    ),
  ],
} satisfies Meta<typeof Navigation>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Головна: активне ім'я (логотип). */
export const ActiveHome: Story = {
  name: "Active: Home (/)",
  parameters: { nextjs: { appDirectory: true, navigation: { pathname: "/" } } },
};

/** Сторінка About: активний пункт About. */
export const ActiveAbout: Story = {
  name: "Active: About (/about)",
  parameters: { nextjs: { appDirectory: true, navigation: { pathname: "/about" } } },
};

/** Сторінка Contact: активний пункт Contact. */
export const ActiveContact: Story = {
  name: "Active: Contact (/contact)",
  parameters: { nextjs: { appDirectory: true, navigation: { pathname: "/contact" } } },
};

/** Німецька версія: пункти й кнопка меню німецькою, ім'я веде на /de, активний пункт «Über mich». */
export const German: Story = {
  name: "German (/de/about)",
  parameters: { nextjs: { appDirectory: true, navigation: { pathname: "/de/about" } } },
  args: {
    items: [
      { label: "Über mich", href: "/de/about" },
      { label: "Projekte", href: "/de/work" },
      { label: "Kontakt", href: "/de/contact" },
    ],
    homeHref: "/de",
    menuLabel: "Menü",
    ariaLabel: "Hauptnavigation",
    extra: (
      <LanguageSwitch
        current="de"
        ariaLabel="Sprache"
        languages={[
          { code: "en", label: "EN", name: "English", href: "/about" },
          { code: "de", label: "DE", name: "Deutsch", href: "/de/about" },
        ]}
      />
    ),
  },
};

/** Телефон 375: ім'я і кнопка меню, меню закрите. */
export const MenuClosed: Story = {
  name: "Menu closed (375)",
  parameters: { nextjs: { appDirectory: true, navigation: { pathname: "/about" } } },
  globals: { viewport: { value: "phone", isRotated: false } },
};

/** Телефон 375: кнопку меню натиснуто, меню відкрите поверх контенту. */
export const MenuOpen: Story = {
  name: "Menu open (375)",
  parameters: { nextjs: { appDirectory: true, navigation: { pathname: "/about" } } },
  globals: { viewport: { value: "phone", isRotated: false } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button", { name: "Menu" });
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-expanded", "true");
  },
};
