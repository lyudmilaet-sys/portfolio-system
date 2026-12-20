import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FormField } from "./FormField";

const description = `
Поле форми — текстове поле з підписом над ним; з \`multiline\` — багаторядкове. Для контактної форми: ім'я, email, повідомлення.

### Параметри
| Проп | Тип | За замовчуванням | Що робить |
| --- | --- | --- | --- |
| \`label\` | текст | — (обов'язковий) | підпис над полем, зв'язаний з полем через \`for\` / \`id\` |
| \`defaultValue\` / \`value\` | текст | — | значення поля; з ним поле в стані «заповнене» |
| \`multiline\` | boolean | \`false\` | багаторядкове поле (\`<textarea>\`), кути \`rounded-card\` |
| \`rows\` | число | \`6\` | лише з \`multiline\`: висота в рядках |
| \`hint\` | текст | — | підказка під полем (\`text-caption\`, \`ink-muted\`), зв'язана через \`aria-describedby\`; поки є помилка, замість неї текст помилки |
| \`placeholder\` | текст | — | підказка всередині порожнього поля (не замінює підпис) |
| \`error\` | boolean | \`false\` | стан помилки, \`aria-invalid\` |
| \`errorMessage\` | текст | — | текст помилки під полем, з іконкою й прихованим префіксом \`errorPrefix\` для скрінрідера; зв'язаний через \`aria-describedby\` |
| \`errorPrefix\` | текст | \`Error:\` | прихований префікс помилки мовою сторінки: на \`/de\` — «Fehler:» |
| \`disabled\` | boolean | \`false\` | вимикає поле |
| \`type\` | \`text\` \\| \`email\` \\| \`tel\` … | \`text\` | тип поля |
| \`id\` | текст | автоматично | власний \`id\` поля |

Решта атрибутів \`<input>\` (\`name\`, \`required\`, \`autoComplete\`, \`onChange\` тощо) передаються як є.

### Варіанти
- **однорядкове** (за замовчуванням) — кути \`rounded-control\`;
- **багаторядкове** (\`multiline\`) — \`<textarea>\` з тими самими станами, кути \`rounded-card\` (пігулка на кількох рядках розпливається в овал).

Підпис завжди над полем.

### Стани
- **default** — фон \`canvas\`, межа \`ink-muted\` (5,84:1 до \`canvas\`), текст \`ink\`, підказка \`ink-muted\`.
- **hover** — межа \`ink\` (14:1); колір межі змінюється плавно, за 200 мс (\`ease-out\`).
- **focus** — контур \`ink\` товщиною 2 з відступом 2 від поля, на фоні \`canvas\` (14:1). Показується і з клавіатури, і після кліку; межа теж \`ink\`. Окремого стану натискання в поля немає: клік ставить фокус.
- **заповнене** — значення текстом \`ink\` (14:1), межа як у default.
- **помилка** — межа \`danger\` (6,48:1), під полем іконка й текст помилки \`danger\` (6,48:1); полю ставиться \`aria-invalid\`, текст помилки зачитується разом із полем.
- **disabled** — фон \`surface\`, текст і підпис \`ink-muted\` (4,87:1), курсор «заборонено». Поле не фокусується і не відправляється з формою. Помилка у вимкненому полі не показується.

### Токени
\`canvas\`, \`surface\`, \`ink\`, \`ink-muted\`, \`danger\`, \`rounded-control\`, \`rounded-card\` (multiline), \`text-body\` (значення), \`text-caption\` (підпис і помилка), \`font-medium\` (підпис), \`font-sans\`; відступи кроками 2, 3, 6. Межа — \`ink-muted\`, ніколи не \`line\`.

### Коли використовувати
- Однорядкове введення тексту: ім'я, email, телефон, тема.
- Довгий текст (повідомлення) — з \`multiline\` і підказкою про ліміт у \`hint\`.
- Завжди з підписом. Підказка в полі — лише приклад формату.
- Помилку показуйте після спроби відправити форму або коли людина вийшла з поля, і пишіть, як виправити: «Enter an email like name@example.com».

### Коли не використовувати
- Для вибору з варіантів: потрібні перемикачі чи список.
- Не вмикайте \`error\` без \`errorMessage\`: сама червона межа не пояснює, що не так.

### Як брати в код
\`\`\`tsx
import { FormField } from "@/components/FormField/FormField";

<FormField label="Name" name="name" autoComplete="name" />
<FormField label="Message" name="message" multiline hint="Up to 1000 characters" />
<FormField
  label="Email"
  name="email"
  type="email"
  placeholder="name@example.com"
  error={emailInvalid}
  errorMessage="Enter an email like name@example.com"
/>
\`\`\`
`;

const meta = {
  title: "Components/FormField",
  component: FormField,
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: description } },
  },
  argTypes: {
    label: { control: "text" },
    defaultValue: { control: "text", description: "Значення поля. Непорожнє — стан «заповнене»." },
    multiline: { control: "boolean" },
    rows: { control: { type: "number", min: 2, max: 12 } },
    hint: { control: "text" },
    placeholder: { control: "text" },
    error: { control: "boolean" },
    errorMessage: { control: "text" },
    errorPrefix: { control: "text" },
    disabled: { control: "boolean" },
  },
  args: {
    label: "Email",
    defaultValue: "",
    multiline: false,
    rows: 6,
    hint: "",
    placeholder: "name@example.com",
    error: false,
    errorMessage: "Enter an email like name@example.com",
    errorPrefix: "Error:",
    disabled: false,
  },
  // key makes the field re-render when the value changes in Controls.
  render: (args) => <FormField key={`${args.defaultValue}-${args.multiline}`} {...args} />,
} satisfies Meta<typeof FormField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
