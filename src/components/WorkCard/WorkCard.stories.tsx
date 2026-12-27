import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import cover from "@/assets/work-cover-sample.png";
import { WorkCard } from "./WorkCard";

const description = `
Картка роботи — вхід у кейс: обкладинка-«кишеня», назва, роль і рік, теги й короткий опис. На головній чотири картки стоять у ряд одразу під першим екраном (там лише назва й опис), у списку робіт \`/work\` — з усіма полями з Keystatic.
Уся картка — одне посилання на сторінку кейсу.

Обкладинка — «кишеня» з трьох шарів: задня стінка, аркуш із мокапом кейсу і передня стінка поверх аркуша. При наведенні аркуш висувається з кишені й виходить на 16 px над її верхнім краєм.

### Параметри
| Проп | Тип | За замовчуванням | Що робить |
| --- | --- | --- | --- |
| \`title\` | текст | — (обов'язковий) | назва роботи; це й текст посилання |
| \`description\` | текст | — (обов'язковий) | короткий опис: на головній «навчання чи стажування · період», у \`/work\` — опис результату з Keystatic |
| \`href\` | текст | — (обов'язковий) | адреса сторінки кейсу |
| \`image\` | імпортована картинка або \`{ src, width, height }\` | — | мокап кейсу на аркуші в кишені: з \`src/assets\` або з \`public\` (обкладинка з Keystatic) зі справжніми розмірами файлу; видно верхню частину, тож пропорція може бути будь-яка. Без нього аркуш порожній (\`canvas\`), як у макеті |
| \`label\` | текст | — | наклейка з типом продукту на передній стінці кишені («Mobile app»); на головній є, у \`/work\` і «More work» немає: там це кажуть теги |
| \`details\` | текст | — | рядок під назвою: роль і рік («UX/UI Designer · 2026»); без нього рядка немає |
| \`tags\` | список текстів | \`[]\` | теги (платформа, індустрія) одним рядком через «·»; скрінрідер чує «Tags:» |
| \`imageAlt\` | текст | \`""\` | опис мокапу; порожній — обкладинка декоративна |
| \`sizes\` | текст | \`(min-width: 1024px) 33vw, 100vw\` | яку ширину займає картка, щоб браузер обрав розмір картинки |

### Варіанти
Обкладинка зверху, під нею назва, далі (якщо передано) роль і рік, теги, а внизу опис. На головній — наклейка на кишені, назва й опис; у \`/work\` і в блоці «More work» — усі рядки. Ширину задає контейнер (сітка на сторінці).

### Стани
- **default** — назва \`ink\` (14:1 до \`canvas\`), опис \`ink-muted\` (5,84:1); аркуш із мокапом сидить у кишені.
- **hover** — назва стає \`accent\` (5,83:1) і підкреслюється: видно, що картка — посилання; аркуш висувається вгору на крок 8 (32 px, 300 мс, \`ease-out\`), на 16 px вище кишені, тож над карткою лишайте вільними щонайменше 16 px; колір назви змінюється за 200 мс.
- **focus** (лише з клавіатури, \`focus-visible\`) — контур \`ink\` товщиною 2 з відступом 4 навколо всієї картки, з кутами \`rounded-card\`, на фоні \`canvas\` (14:1); аркуш висувається, а назва стає \`accent\` з підкресленням, як при наведенні.
- **active** (натискання) — уся картка трохи зменшується (\`scale-98\`, до 98%, 200 мс) і повертається, коли її відпустити.
- Якщо в системі вимкнено анімацію (prefers-reduced-motion), аркуш не рухається й картка не зменшується; зміна назви лишається.

### Токени
- Кишеня: \`aspect-cover\`, \`rounded-card\`; задня стінка \`line\`; аркуш \`canvas\`, \`rounded-sheet\`, відступи \`sheet-inset\` з боків і крок 4 зверху й знизу; передня стінка \`surface\`, \`rounded-pocket\` зверху, висота \`pocket-front\`; шов на ній — пунктир \`line\` 2 px, крок 2 від краю, \`rounded-seam\` зверху й \`rounded-sheet\` знизу.
- Наклейка: \`canvas\`, \`rounded-control\`, \`text-caption\` + \`font-medium\`, \`ink\` (14:1), кроки 3 і 2 всередині, крок 6 від країв стінки; як пігулки етапів на сторінці About.
- Текст: \`text-lead\` + \`font-semibold\` (назва, \`ink\`, при наведенні \`accent\`); \`text-caption\` + \`font-medium\` (роль і рік, \`ink-muted\`); \`text-caption\` (теги й опис, \`ink-muted\`).
- Контур фокусу: \`ink\`. Відступи кроками 2 і 6.

### Коли використовувати
- Список робіт: на головній (блок «Вибрані роботи»), на сторінці \`/work\` і в блоці «More work» під кейсом.
- Одна картка — один кейс, з власною сторінкою.

### Коли не використовувати
- Для робіт без сторінки кейсу: картка завжди посилання.
- Не кладіть у картку кнопки чи інші посилання: уся картка вже одне посилання.
- Не пишіть в описі довгий текст: одне-два речення.

### Як брати в код
\`\`\`tsx
import { WorkCard } from "@/components/WorkCard/WorkCard";
import oldLionCover from "@/assets/cover-old-lion.png";

<WorkCard
  title="Old Lion: One App for Every Book"
  description="A mobile app that brings the store, e-reader, audiobook player and a bonus programme into one space."
  href="/work/old-lion-book-app"
  image={oldLionCover}
  details="UX/UI Designer · 2026"
  tags={["Mobile", "E-commerce"]}
/>
\`\`\`
У Storybook картинку кладіть у \`src/assets\` і імпортуйте. На сайті обкладинки кейсів з Keystatic лежать у \`public/images/work/<slug>/\`; їхні \`width\` і \`height\` читає \`src/app/lib/work.ts\` з файлу.
`;

const meta = {
  title: "Components/WorkCard",
  component: WorkCard,
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: description } },
  },
  argTypes: {
    title: { control: "text" },
    description: { control: "text" },
    href: { control: "text" },
    imageAlt: { control: "text" },
    label: { control: "text" },
    details: { control: "text" },
    tags: { control: "object" },
    image: {
      description: "Мокап на аркуші; без нього аркуш порожній",
      control: { type: "select", labels: { mockup: "мокап-приклад", none: "без картинки" } },
      options: ["mockup", "none"],
      mapping: { mockup: cover, none: undefined },
    },
    sizes: { control: false },
  },
  args: {
    title: "Old Lion: One App for Every Book",
    label: "Mobile app",
    description: "GoIT School internship for Old Lion Publishing House · Oct–Nov 2026",
    href: "/work/old-lion-book-app",
    details: "UX/UI Designer · 2026",
    tags: ["Mobile", "E-commerce"],
    image: "mockup" as unknown as typeof cover,
    imageAlt: "",
  },
  // A three-column grid like on the home page, so the card has its real width.
  decorators: [
    (Story) => (
      <div className="grid grid-cols-3 gap-8">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof WorkCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
