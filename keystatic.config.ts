import { collection, config, fields } from "@keystatic/core";

/**
 * Keystatic CMS: the admin is at /keystatic (src/app/(admin)/keystatic).
 * Local mode for now: entries are written straight into this repository.
 * GitHub mode comes later (storage: { kind: "github", repo: "lyudmilaet-sys/portfolio-system" }).
 */

// Case images live in public/images/work/. Keystatic adds a folder named after the entry's
// slug itself, so the files end up in public/images/work/<slug>/ and are served at
// /images/work/<slug>/…
const workImages = {
  directory: "public/images/work",
  publicPath: "/images/work/",
} as const;

export default config({
  storage: { kind: "local" },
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
      schema: {
        title: fields.text({
          label: "Title",
          description: "The name of the case. Shown on its card and as the heading of its page.",
          validation: { isRequired: true },
        }),
        slug: fields.text({
          label: "Page address",
          description:
            "The last part of the case's web address: /work/your-text. Use only lowercase English letters, numbers and hyphens instead of spaces, for example food-delivery-redesign. Changing it later breaks links that were already shared.",
          validation: {
            isRequired: true,
            pattern: {
              regex: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
              message:
                "Use only lowercase English letters (a–z), numbers and single hyphens, with no spaces and no hyphen at the start or end. Example: food-delivery-redesign",
            },
          },
        }),
        role: fields.text({
          label: "Your role",
          description: "What you did in this project, for example Product designer.",
        }),
        year: fields.integer({
          label: "Year",
          description: "The year the project was done, for example 2026.",
          validation: { min: 1990, max: 2100 },
        }),
        order: fields.integer({
          label: "Position in the list",
          description:
            "Where this case appears among your work: 1 comes first, then 2, and so on. Give every case a different number.",
          validation: { isRequired: true, min: 1 },
        }),
        tags: fields.array(
          fields.text({
            label: "Tag",
            validation: { isRequired: true },
          }),
          {
            label: "Tags",
            description: "Platform and industry, one tag per item, for example Mobile and E-commerce. Shown on the card.",
            itemLabel: (props) => props.value || "New tag",
          },
        ),
        summary: fields.text({
          label: "Short description",
          description:
            "One or two sentences about the result. Shown on the card and in search results, for example: Cut checkout from five steps to three.",
          multiline: true,
        }),
        cover: fields.image({
          label: "Cover image",
          description: "The picture on the case's card. Without one, the card shows an empty sheet.",
          ...workImages,
        }),
        coverAlt: fields.text({
          label: "Cover description (alt text)",
          description:
            "Fill this in whenever there is a cover. Describe what it shows, for example: Cart screen of a delivery app. Screen readers read it aloud, and it appears if the image doesn't load.",
        }),
        ogImage: fields.image({
          label: "Sharing image",
          description:
            "The picture people see in messengers and social networks when you share a link to this case. Best size: 1200 × 630 px.",
          ...workImages,
        }),
        draft: fields.checkbox({
          label: "Draft",
          description: "While this is ticked, the case is hidden from the site.",
          defaultValue: false,
        }),
        content: fields.markdoc({
          label: "Case text",
          description: "The task, the process, the solution and the result. Mix text and images freely.",
          options: {
            image: workImages,
          },
        }),
      },
    }),
  },
});
