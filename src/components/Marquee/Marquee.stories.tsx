import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Marquee } from "./Marquee";

const meta = {
  title: "Components/Marquee",
  component: Marquee,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
**Біжучий рядок напрямів** (блок 3 головної): список навичок, що повільно їде по колу справа наліво. Довгий список тут працює, бо його не треба охоплювати одним поглядом.

**Параметри**
- \`items\` — пункти рядка (обов'язковий). Між пунктами — крапка \`·\`.
- \`label\` — назва списку для скрінрідера, за замовчуванням «Areas of work».
- \`defaultPaused\` — рядок стоїть одразу після завантаження, за замовчуванням \`false\`.
- \`on\` — фон, на якому стоїть рядок (сам фон малює секція): \`canvas\` — сторінка, лінії \`line\` зверху й знизу, відступ \`py-6\` (за замовчуванням); \`surface\` — світла смуга без ліній, текст \`ink\`, крапки \`ink-muted\`, відступ \`py-8\`; \`accent\` — смуга \`accent\` без ліній, текст \`canvas\` (5,83:1), крапки \`surface\` (4,86:1), відступ \`py-8\`. Кнопка Pause / Play отримує той самий \`on\` (див. Button).
- \`pauseLabel\` / \`playLabel\` — тексти кнопки мовою сторінки, за замовчуванням «Pause» / «Play»; на \`/de\` — «Pause» / «Abspielen».

**Стани**
- **рух** — один повний оберт за час токена \`animate-marquee\`;
- **пауза** — кнопкою Pause (стає Play), а ще поки миша над самим рядком (утиліта \`animation-paused\`). Наведення й фокус на кнопці рядок не зупиняють: стан рядка завжди відповідає написові на кнопці, і Play одразу запускає рух. Кнопка потрібна за WCAG 2.2.2: рух довше 5 секунд мусить мати зупинку;
- **без руху** — якщо в системі ввімкнено «зменшити рух»: пункти стоять кількома рядками, кнопки немає;
- кнопка — компонент **Button** \`secondary\` \`md\` з усіма його станами (hover, focus).

**Токени**: текст \`text-lead\` на телефоні й \`text-heading\` від \`md\`, крапки \`ink-muted\`, межі зверху й знизу \`border-line\` (1 px, декор), рух \`animate-marquee\`, відступи \`gap-6\`, \`gap-8\`, \`py-6\`.

**Коли використовувати**: лише для довгого декоративного переліку, де пропустити пункт не страшно. **Коли ні**: для важливої інформації, навігації чи посилань — рухомий текст важко читати. Для навичок, які треба прочитати, — статичний список.

**Як брати в код**
\`\`\`tsx
import { Marquee } from "@/components/Marquee/Marquee";

<Marquee items={["UX/UI Design", "UX Research", "Prototyping"]} />
\`\`\`

Рух без зменшення руху видно в самій історії; режим «без руху» перевіряйте в налаштуваннях системи (Windows: Параметри → Спеціальні можливості → Візуальні ефекти → Ефекти анімації).
`,
      },
    },
  },
  argTypes: {
    on: { control: "select", options: ["canvas", "surface", "accent"], description: "Фон під рядком; в історії його малює обгортка." },
    items: { control: "object" },
    label: { control: "text" },
    defaultPaused: { control: "boolean" },
    pauseLabel: { control: "text" },
    playLabel: { control: "text" },
  },
  args: {
    items: [
      "UX/UI Design",
      "AI UX/UI Engineering",
      "UX Research",
      "Competitor Analysis",
      "User Flow",
      "Information Architecture",
      "Wireframing",
      "Prototyping",
      "UI Design",
      "Design Systems",
      "Interaction Design",
      "Figma",
      "AI Tools (Claude)",
    ],
    label: "Areas of work",
    defaultPaused: false,
    pauseLabel: "Pause",
    playLabel: "Play",
    on: "canvas",
  },
} satisfies Meta<typeof Marquee>;

export default meta;
type Story = StoryObj<typeof meta>;

// The background the strip stands on: on the site the section draws it across the window width.
const backgrounds = { canvas: "", surface: "bg-surface px-6", accent: "bg-accent px-6" } as const;

// key: a new defaultPaused from Controls restarts the component with that state.
export const Playground: Story = {
  render: (args) => (
    <div className={backgrounds[args.on ?? "canvas"]}>
      <Marquee key={String(args.defaultPaused)} {...args} />
    </div>
  ),
};
