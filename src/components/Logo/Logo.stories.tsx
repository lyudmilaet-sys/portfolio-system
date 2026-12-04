import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Logo } from "./Logo";

const description = `
Логотип сайту — знак-«кишеня» з літерами «LK» і ім'я «Liudmyla Khlystun». Знак повторює обкладинку кейсів (WorkCard), але темний: аркуш визирає з кишені кольорів ink і мокко, тож логотип і картки робіт говорять однією мовою, а знак помітно тримає хедер. Стоїть у хедері ліворуч і веде нагору головної.

### Параметри
| Проп | Тип | За замовчуванням | Що робить |
| --- | --- | --- | --- |
| \`href\` | текст | \`/#top\` | куди веде логотип |

### Варіанти
Один варіант. Розмір залежить від ширини екрана: до \`lg\` — знак 40 px (\`size-10\`) і ім'я \`text-nav\` (так хедер уміщається в один рядок на планшеті); від \`lg\` — знак 48 px (\`size-12\`) і ім'я \`text-heading\`. Ім'я — живий текст Inter 500, літери «LK» у знаку — контури Inter 600.

Для місць поза сайтом є готові файли з контурами: \`src/app/icon.svg\` (favicon), \`docs/logo/logo-monogram.svg\` (знак) і \`docs/logo/logo-wordmark.svg\` (знак з ім'ям). На сайті беріть компонент, а не картинку.

### Стани
- **default** — ім'я \`ink\` (14:1 до \`canvas\`); знак: задня стінка \`ink\`, аркуш \`canvas\` з рядками \`accent\` і \`line\`, передня стінка \`accent\` (мокко), «LK» \`canvas\` (5,83:1 до \`accent\`).
- **hover** — ім'я \`accent\` (5,83:1) і підкреслення товщиною 2, як у пунктах меню; аркуш у кишені висувається вгору, як у WorkCard.
- **focus** (лише з клавіатури, \`focus-visible\`) — контур \`ink\` товщиною 2 з відступом 4 і кутами \`rounded-control\`; аркуш теж висувається.
- **зменшити рух** — аркуш не рухається (\`motion-safe:\`), колір і підкреслення лишаються.

Знак позначено \`aria-hidden\`: скрінрідер чує лише «Liudmyla Khlystun». Вимкненого стану немає: логотип завжди веде на головну.

### Токени
\`ink\`, \`accent\`, \`canvas\`, \`line\` (класи \`fill-*\` у знаку); \`text-nav\`, \`text-heading\`, \`accent\` (hover), \`rounded-control\` (контур фокусу), утиліта \`link-underline\`; відступ між знаком і ім'ям — крок 3.

### Коли використовувати
- У хедері кожної сторінки, один раз (\`src/components/sections/SiteHeader.tsx\`).

### Коли не використовувати
- Як заголовок сторінки чи розділу.
- На темному фоні (\`ink\`, \`accent\`): кишеня зіллється з фоном. Логотип — для фону \`canvas\`.
- Не перефарбовуйте знак і не розділяйте знак та ім'я на два посилання.

### Як брати в код
\`\`\`tsx
import { Logo } from "@/components/Logo/Logo";

<Logo />
<Logo href="/" />
\`\`\`
`;

const meta = {
  title: "Components/Logo",
  component: Logo,
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: description } },
  },
  argTypes: {
    href: { description: "Куди веде логотип", control: "text" },
  },
  args: {
    href: "/#top",
  },
} satisfies Meta<typeof Logo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
