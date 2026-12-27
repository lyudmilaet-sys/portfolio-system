import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Logo } from "./Logo";

const description = `
Логотип сайту — знак-«кишеня» з літерами «LK» і ім'я «Liudmyla Khlystun». Знак повторює обкладинку кейсів (WorkCard), але темний: аркуш визирає з кишені кольорів ink і мокко, тож логотип і картки робіт говорять однією мовою, а знак помітно тримає хедер. Стоїть у навігації ліворуч (його рендерить компонент Navigation) і веде на головну.

### Параметри
| Проп | Тип | За замовчуванням | Що робить |
| --- | --- | --- | --- |
| \`href\` | текст | \`/\` | куди веде логотип |
| \`current\` | так / ні | ні | логотип веде на поточну сторінку: \`aria-current="page"\` і постійне підкреслення |
| \`onClick\` | функція | — | що зробити при натисканні (Navigation закриває меню) |

### Варіанти
Один варіант. Розмір залежить від ширини екрана: до \`lg\` — знак 40 px (\`size-10\`) і ім'я \`text-nav\` (так хедер уміщається в один рядок на планшеті); від \`lg\` — знак 48 px (\`size-12\`) і ім'я \`text-heading\`. Ім'я — живий текст Inter 500, літери «LK» у знаку — контури Inter 600.

Окремо від логотипа є лише знак — \`LogoMark\`: без імені, без власного посилання й декоративний (\`aria-hidden\`). Він стоїть у футері перед ім'ям (32 px, \`size-8\`). Розмір задає \`className\`. Аркуш у ньому висувається лише всередині батька з класом \`group\`, як посилання на головну у футері.

У \`LogoMark\` два тони (\`tone\`):
- \`dark\` (за замовчуванням) — для фону \`canvas\`, як у логотипі: передня стінка \`accent\`, «LK» \`canvas\`.
- \`light\` — для темного фону \`ink\` (футер, з Dec 17, 2026): задня стінка \`accent\`, передня \`surface\`, «LK» \`accent\` (4,86:1 до \`surface\`); аркуш \`canvas\` — як у \`dark\`. Без цього тону задня стінка зливається з фоном футера.

Для місць поза сайтом є готові файли з контурами: \`src/app/icon.svg\` (favicon), \`docs/logo/logo-monogram.svg\` (знак) і \`docs/logo/logo-wordmark.svg\` (знак з ім'ям). На сайті беріть компонент, а не картинку.

### Стани
- **default** — ім'я \`ink\` (14:1 до \`canvas\`); знак: задня стінка \`ink\`, аркуш \`canvas\` з рядками \`accent\` і \`line\`, передня стінка \`accent\` (мокко), «LK» \`canvas\` (5,83:1 до \`accent\`).
- **hover** — ім'я \`accent\` (5,83:1) і підкреслення товщиною 2, як у пунктах меню; аркуш у кишені висувається вгору, як у WorkCard.
- **focus** (лише з клавіатури, \`focus-visible\`) — контур \`ink\` товщиною 2 з відступом 4 і кутами \`rounded-control\`; аркуш теж висувається.
- **поточна сторінка** (\`current\`, на головній) — постійне підкреслення \`accent\` під ім'ям і \`aria-current="page"\`, як в активного пункту меню.
- **зменшити рух** — аркуш не рухається (\`motion-safe:\`), колір і підкреслення лишаються.

Знак позначено \`aria-hidden\`: скрінрідер чує лише «Liudmyla Khlystun». Вимкненого стану немає: логотип завжди веде на головну.

### Токени
\`ink\`, \`accent\`, \`canvas\`, \`line\`, а в тоні \`light\` ще й \`surface\` (класи \`fill-*\` у знаку); \`text-nav\`, \`text-heading\`, \`accent\` (hover), \`rounded-control\` (контур фокусу), утиліта \`link-underline\`; відступ між знаком і ім'ям — крок 3.

### Коли використовувати
- Усередині компонента Navigation, один раз на сторінці. Окремо в хедер не ставте: Navigation сам вмикає \`current\` на головній.
- \`LogoMark\` — лише поруч з іменем, в одному посиланні з ним, як у футері.

### Коли не використовувати
- Як заголовок сторінки чи розділу.
- \`Logo\` на темному фоні (\`ink\`, \`accent\`): кишеня зіллється з фоном. Логотип — для фону \`canvas\`. У футері на \`ink\` беріть лише \`LogoMark tone="light"\`.
- Не перефарбовуйте знак і не розділяйте знак та ім'я на два посилання.

### Як брати в код
\`\`\`tsx
import { Logo, LogoMark } from "@/components/Logo/Logo";

<Logo />
<Logo current />
<LogoMark className="size-8" /> // лише знак, на фоні canvas
<LogoMark className="size-8" tone="light" /> // лише знак на фоні ink, як у футері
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
    current: { description: "Логотип веде на поточну сторінку", control: "boolean" },
    onClick: { control: false },
  },
  args: {
    href: "/",
    current: false,
  },
} satisfies Meta<typeof Logo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
