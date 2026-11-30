import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Pill } from "./Pill";

const description = `
Пігулка — статична мітка-твердження: навичка чи якість у секції «Що я вмію» (\`#skills\`).

### Параметри
| Проп | Тип | За замовчуванням | Що робить |
| --- | --- | --- | --- |
| \`children\` | текст | — (обов'язковий) | коротке твердження, до двох рядків; текст по центру |
| \`className\` | текст | — | ширина й розміщення ззовні (\`w-full\`); кольори й відступи не перевизначати |

Решта атрибутів \`<span>\` передаються як є.

### Варіанти
Один: заливка \`surface\`, текст \`ink\` (контраст 11,7:1), кути \`rounded-control\`, без межі.

### Стани
Лише default. Пігулку не натискають: у неї немає hover, focus і disabled, і вона не потрапляє в порядок Tab. Межі \`ink-muted\` немає навмисно — така межа в системі означає кнопку чи поле.

### Розмір тексту
\`text-body\` на телефоні, \`text-lead\` від \`md\`; \`font-medium\`. Відступ \`p-6\` (24 з усіх боків): пігулка коротка й округла, ширина — за текстом.

### Токени
\`surface\`, \`ink\`, \`rounded-control\`, \`text-body\`, \`text-lead\`, \`font-medium\`, \`font-sans\`; відступ кроком 6.

### Коли використовувати
- Перелік коротких тверджень, які не ведуть нікуди: навички, якості.
- У списку (\`<ul>\` / \`<li>\`), щоб скрінрідер назвав кількість.

### Коли не використовувати
- Для дії чи переходу — це Button.
- Для довгого тексту (понад два рядки) — звичайний абзац.
- Для фільтрів і тегів, які можна вибрати: потрібен інтерактивний елемент зі станами.

### Як брати в код
\`\`\`tsx
import { Pill } from "@/components/Pill/Pill";

<ul className="flex flex-col gap-6">
  <li><Pill className="w-full">I design interfaces</Pill></li>
</ul>
\`\`\`
`;

const meta = {
  title: "Components/Pill",
  component: Pill,
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: description } },
  },
  argTypes: {
    children: { control: "text" },
  },
  args: {
    children: "I design interfaces",
  },
} satisfies Meta<typeof Pill>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
