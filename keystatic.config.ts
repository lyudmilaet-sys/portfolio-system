import { collection, config, fields } from "@keystatic/core";

/**
 * Keystatic CMS: the admin is at /keystatic (src/app/(admin)/keystatic).
 *
 * Storage:
 * - live site (production build): GitHub mode — every save is a commit to main of
 *   lyudmilaet-sys/portfolio-system, and Vercel publishes it like any other push;
 * - `npm run dev`: local mode — entries are written straight into this folder;
 * - dev with NEXT_PUBLIC_KEYSTATIC_GITHUB=1: GitHub mode locally, used once to create the GitHub App
 *   from the admin's setup screen (http://127.0.0.1:3000/keystatic).
 * The site itself always reads the entries from the files in this repository (src/app/lib/work.ts).
 */
const useGitHub = process.env.NODE_ENV === "production" || process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB === "1";

// Case images live in public/images/work/. Keystatic adds a folder named after the entry's
// slug itself, so the files end up in public/images/work/<slug>/ and are served at
// /images/work/<slug>/…
const workImages = {
  directory: "public/images/work",
  publicPath: "/images/work/",
} as const;

export default config({
  storage: useGitHub
    ? { kind: "github", repo: { owner: "lyudmilaet-sys", name: "portfolio-system" } }
    : { kind: "local" },
  ui: {
    brand: { name: "Liudmyla Khlystun — Portfolio" },
  },
  collections: {
    work: collection({
      label: "Work",
      path: "src/content/work/*",
      slugField: "slug",
      format: { contentField: "content" },
      // The case text in the middle, all other fields in a side panel.
      entryLayout: "content",
      // Shown in the list of cases (the slug is always the first column).
      columns: ["title", "order", "draft"],
      // «Preview» in the editor: turns on draft preview for the signed-in editor and opens the case
      // (src/app/api/preview/route.ts). Shows drafts and the latest saves before a deploy.
      previewUrl: "/api/preview?slug={slug}",
      schema: {
        // Order of the form: what is filled in for every case, then images, then position and draft.
        title: fields.text({
          label: "Title",
          description: "The case name, shown on its card and as the page heading. Keep it short, for example: Fluentia: Learn by Live Practice.",
          validation: { isRequired: true },
        }),
        slug: fields.text({
          label: "Page address",
          description:
            "The end of the case's web address: /work/your-text. Lowercase English letters, numbers and hyphens only, for example: food-delivery-redesign. Don't change it after you share the link.",
          validation: {
            isRequired: true,
            pattern: {
              regex: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
              message:
                "Use only lowercase English letters (a–z), numbers and single hyphens, with no spaces and no hyphen at the start or end. Example: food-delivery-redesign",
            },
          },
        }),
        summary: fields.text({
          label: "Short description",
          description:
            "One or two sentences about the product and its result, up to about 160 characters. Shown on the card, in search results and in link previews. For example: An iOS app for language practice with native speakers.",
          multiline: true,
        }),
        role: fields.text({
          label: "Your role",
          description: "What you did in the project, in a few words. For example: UX/UI Designer.",
        }),
        year: fields.integer({
          label: "Year",
          description: "The year you finished the project, four digits. For example: 2026.",
          validation: { min: 1990, max: 2100 },
        }),
        tags: fields.array(
          fields.text({
            label: "Tag",
            validation: { isRequired: true },
          }),
          {
            label: "Tags",
            description: "Platform and industry, one short word per tag. Shown on the card. For example: Mobile, EdTech.",
            itemLabel: (props) => props.value || "New tag",
          },
        ),
        content: fields.markdoc({
          label: "Case text",
          description:
            "The story of the case: task, process, solution, result. Mix text and images. Images in WebP, about 1400 px wide. For example: a heading «Research», a paragraph, then a screen.",
          options: {
            image: workImages,
          },
        }),
        imagesAboveHeadings: fields.checkbox({
          label: "Images open sections",
          description:
            "Tick when every section starts with its image above the heading: image, heading, text. The section gap then goes above the image. Untick when an image closes its section: heading, text, image.",
          defaultValue: false,
        }),
        cover: fields.image({
          label: "Cover image",
          description:
            "The picture on the case card. WebP, at least 1600 px wide; the card shows its top part. For example: cover.webp. Without one, the card shows an empty sheet.",
          ...workImages,
        }),
        coverAlt: fields.text({
          label: "Cover alt text",
          description:
            "What the cover shows, in one sentence. Screen readers read it aloud. For example: Home screen of a language app with a lesson plan.",
        }),
        ogImage: fields.image({
          label: "Sharing image",
          description:
            "The picture in link previews on LinkedIn, Telegram and other apps. JPG or PNG, 1200 × 630 px, under 300 KB. For example: fluentia-share.jpg. Leave empty to use the shared site image.",
          ...workImages,
        }),
        order: fields.integer({
          label: "Position in the list",
          description:
            "Where the case appears among your work: a whole number, 1 comes first. Give every case a different number. For example: 2.",
          validation: { isRequired: true, min: 1 },
        }),
        draft: fields.checkbox({
          label: "Draft",
          description: "Tick to hide the case from the site while you work on it. Untick to publish.",
          defaultValue: false,
        }),
      },
    }),
    // German texts of the cases (docs/i18n.md): one entry per English case, with the same page address.
    // Only the words are here; images, year, order, «Draft» and the other settings come from the English case.
    // An English case without a German entry is not shown on /de.
    workDe: collection({
      label: "Work (Deutsch)",
      path: "src/content/work-de/*",
      slugField: "slug",
      format: { contentField: "content" },
      entryLayout: "content",
      columns: ["title"],
      previewUrl: "/api/preview?slug={slug}&lang=de",
      schema: {
        title: fields.text({
          label: "Title (German)",
          description: "The case name in German, for the card and the page heading. For example: Fluentia: Sprachen lernen im echten Gespräch.",
          validation: { isRequired: true },
        }),
        slug: fields.text({
          label: "Page address",
          description:
            "Exactly the same as the English case's address, so the two are linked: /de/work/your-text. For example: fluentia-language-learning-app.",
          validation: {
            isRequired: true,
            pattern: {
              regex: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
              message:
                "Use only lowercase English letters (a–z), numbers and single hyphens, with no spaces and no hyphen at the start or end. Copy it from the English case.",
            },
          },
        }),
        summary: fields.text({
          label: "Short description (German)",
          description: "One or two sentences in German, up to about 160 characters. Shown on the card, in search results and in link previews.",
          multiline: true,
        }),
        role: fields.text({
          label: "Your role (German)",
          description: "For example: UX/UI Designerin.",
        }),
        tags: fields.array(
          fields.text({
            label: "Tag",
            validation: { isRequired: true },
          }),
          {
            label: "Tags (German)",
            description: "The same tags as in the English case, in German where it differs. For example: Mobile, Gesundheit.",
            itemLabel: (props) => props.value || "New tag",
          },
        ),
        content: fields.markdoc({
          label: "Case text (German)",
          description:
            "The English case text, translated: the same sections and the same images in the same order. Image descriptions (alt) in German.",
          options: {
            image: workImages,
          },
        }),
        coverAlt: fields.text({
          label: "Cover alt text (German)",
          description: "What the cover shows, in one German sentence. Screen readers read it aloud.",
        }),
      },
    }),
  },
});
