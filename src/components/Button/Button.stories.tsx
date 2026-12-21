import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "./Button";

const description = `
Кнопка — одна дія на сторінці: перейти до кейсів, завантажити CV, написати мені.
На першому екрані стоять дві поруч: основна і другорядна.

Без \`href\` це \`<button>\` — дія на місці (відкрити меню, відправити форму). З \`href\` — посилання \`<a>\` з тим самим виглядом: перейти на сторінку, до розділу чи на файл.

### Параметри
| Проп | Тип | За замовчуванням | Що робить |
| --- | --- | --- | --- |
| \`children\` | текст | — | підпис кнопки, дієсловом |
| \`variant\` | \`primary\` \\| \`secondary\` | \`primary\` | основна або другорядна |
| \`size\` | \`md\` \\| \`lg\` | \`md\` | звичайна або велика |
| \`href\` | текст | — | робить кнопку посиланням \`<a>\`: сторінка, розділ (\`#works\`) або файл |
| \`download\` | boolean \\| текст | — | лише з \`href\`: завантажити файл (атрибут \`download\`); рядок — назва файлу |
| \`disabled\` | boolean | \`false\` | вимикає кнопку через \`aria-disabled\`; вимкнена кнопка завжди \`<button>\`, навіть із \`href\` |
| \`disabledReason\` | текст | — | пояснення під вимкненою кнопкою, зв'язане через \`aria-describedby\` |
| \`on\` | \`canvas\` \\| \`surface\` \\| \`accent\` | \`canvas\` | фон під кнопкою, лише для \`secondary\`: сторінка, світла смуга чи смуга \`accent\` |
| \`fullWidth\` | \`auto\` \\| \`mobile\` \\| \`always\` | \`auto\` | ширина: за текстом; на всю ширину лише на телефоні (до \`md\`); завжди на всю ширину |
| \`type\` | \`button\` \\| \`submit\` \\| \`reset\` | \`button\` | тип кнопки у формі |

Решта атрибутів (\`onClick\`, \`aria-label\`, \`name\` тощо) передаються як є.

### Варіанти
За елементом:
- **кнопка** (без \`href\`) — \`<button>\`, дія на місці;
- **посилання** (з \`href\`) — \`<a>\` з тим самим виглядом і станами. Сторінки й розділи відкриваються через \`next/link\`, файли з \`download\` — звичайним \`<a download>\`. Скрінрідер називає його «посилання», а не «кнопка».

За виглядом:
- **primary** — заливка \`accent\`, текст \`canvas\` (контраст 5,83:1).
- **secondary** — без заливки, межа \`ink-muted\` (5,84:1 до \`canvas\`), текст \`accent\` (5,83:1).

### Фон під кнопкою (\`on\`, лише secondary)
- **canvas** (за замовчуванням) — сторінка; наведення й фокус заливають \`surface\`.
- **surface** — світла смуга (біжучий рядок на \`surface\`); межа й текст ті самі (текст \`accent\` 4,84:1 до \`surface\`), а наведення й фокус заливають \`canvas\`, бо \`surface\` злилося б із фоном.
- **accent** — смуга \`accent\` (біжучий рядок на \`accent\`); межа й текст \`canvas\` (5,83:1), наведення, фокус і натискання — заливка \`canvas\` з текстом \`accent\` (5,81:1), контур фокусу \`canvas\`, як у посилань на смузі. \`primary\` на \`accent\` не ставити: вона зливається з фоном.

### Розміри
- **md** — текст \`text-button\`, відступи \`px-6 py-4\`. Розмір макета першого екрана.
- **lg** — текст \`text-lead\` + \`font-medium\`, відступи \`px-8 py-3\`.

### Ширина
- **auto** — за текстом (за замовчуванням).
- **mobile** — на телефоні (до \`md\`) на всю ширину контейнера, від \`md\` — за текстом. Кнопки першого екрана й форми заявки. Пояснення \`disabledReason\` стоїть під кнопкою так само.
- **always** — завжди на всю ширину.

Перевіряйте \`mobile\` через Viewport у тулбарі Storybook.

### Стани
- **default** — як у варіантах вище.
- **hover** (наведення) — primary: фон \`ink\`, текст \`canvas\` (14:1); secondary: фон \`surface\`, текст \`accent\` (4,86:1), межа \`ink-muted\` (4,87:1).
- **focus** (лише з клавіатури, \`focus-visible\`) — контур \`ink\` товщиною 2 з відступом 2 від кнопки, лежить на фоні \`canvas\` (14:1); фон і текст — як при наведенні.
- **active** (натискання мишею, пальцем, Enter чи пробілом) — кольори як при наведенні, кнопка трохи зменшується (\`scale-97\`, до 97%) і повертається, коли її відпустити.
- **Перехід між станами** — плавний, 200 мс (\`duration-200\`, \`ease-out\`): колір фону й тексту та зменшення при натисканні, без різких стрибків. Розмір кнопки не змінюється, тож сусідні елементи не зсуваються. Якщо в системі ввімкнено «зменшити рух» (prefers-reduced-motion), кнопка при натисканні не зменшується; зміна кольору лишається.
- **disabled** — фон \`surface\`, текст \`ink-muted\` (4,87:1), курсор «заборонено», без hover і без натискання. Кнопка лишається в порядку Tab і озвучується як вимкнена; натискання ігнорується. Якщо передано \`disabledReason\`, під кнопкою з'являється пояснення (\`text-caption\`, \`ink-muted\`).

### Токени
\`accent\`, \`canvas\`, \`ink\`, \`ink-muted\`, \`surface\`, \`rounded-control\`, \`text-button\`, \`text-lead\`, \`text-caption\`, \`font-sans\`; відступи кроками 2, 3, 4, 6, 8.

### Коли використовувати
- **primary** — одна головна дія в блоці («View case studies», «Contact me»). Не більше однієї primary поруч.
- **secondary** — другорядна дія поруч із головною («Download CV»).
- **lg** — фінальний заклик унизу сторінки, де кнопка стоїть сама.
- **з \`href\`** — коли кнопка кудись веде: «View case studies» (\`href="#works"\`), «Download CV» (\`href="/cv.pdf" download\`).

### Коли не використовувати
- Без \`href\` для переходу кудись: перехід — це завжди посилання, додайте \`href\`.
- З \`href\` для дії на місці (відкрити меню, відправити форму): тут потрібен \`<button>\`.
- Для посилань усередині тексту.
- Не вимикайте кнопку без \`disabledReason\`: людина має розуміти, чому дія недоступна.

### Як брати в код
\`\`\`tsx
import { Button } from "@/components/Button/Button";

<Button href="#works">View case studies</Button>
<Button variant="secondary" href="/cv.pdf" download>Download CV</Button>
<Button onClick={sendForm} type="submit">Send</Button>
<Button size="lg" disabled disabledReason="CV coming soon">
  Download CV
</Button>
\`\`\`
`;

const meta = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: description } },
  },
  argTypes: {
    variant: { control: "select", options: ["primary", "secondary"] },
    size: { control: "select", options: ["md", "lg"] },
    disabled: { control: "boolean" },
    disabledReason: { control: "text" },
    children: { control: "text" },
    href: { control: "text", description: "Порожньо — `<button>`; з адресою — посилання `<a>`." },
    download: { control: "boolean" },
    fullWidth: { control: "select", options: ["auto", "mobile", "always"] },
    on: { control: "select", options: ["canvas", "surface", "accent"], description: "Фон під кнопкою (лише secondary); в історії його малює обгортка." },
  },
  args: {
    children: "View case studies",
    variant: "primary",
    size: "md",
    disabled: false,
    disabledReason: "CV coming soon",
    href: "",
    download: false,
    fullWidth: "auto",
    on: "canvas",
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

// The background the button stands on (on): in the story the wrapper draws it, on the site the section does.
const backgrounds = { canvas: "", surface: "bg-surface p-6", accent: "bg-accent p-6" } as const;

export const Playground: Story = {
  render: (args) => (
    <div className={`inline-flex ${backgrounds[args.on ?? "canvas"]}`}>
      <Button {...args} />
    </div>
  ),
};
