// Texts: docs/copy.md, «Сторінка About», «How I work with AI» (facts: docs/facts.md, «Як працюю з AI»).
// The tool stands large on the card, so the sentence below it doesn't repeat the tool's name.
const stages = [
  {
    stage: "Research",
    tool: "Copilot",
    text: "Analysed reviews of competing apps and turned them into a list of user pain points.",
  },
  { stage: "Interfaces", tool: "Claude", text: "Created the app’s interfaces." },
  { stage: "Illustrations", tool: "ChatGPT, Recraft", text: "Made the illustrations." },
  { stage: "Motion", tool: "Figma Make", text: "Created the animations." },
  { stage: "Code", tool: "AI-assisted code", text: "I also build code with AI, though I’m not a professional developer." },
];

/**
 * About page (/about), #ai: how Liudmyla uses AI tools, on the Old Lion example. A section title and a short
 * intro, then one card per stage: the stage as a small pill, the tool in large type, and what it was used for.
 * Cards are filled with `surface` (Dec 17, 2026); the bordered testimonials sit between them and the filled
 * call-to-action card below. One column on a phone, two from 768, five in a row from 1280. Layout: docs/about.md.
 */
export function AboutAI() {
  return (
    <section id="ai" aria-labelledby="ai-title" className="flex flex-col gap-8 pt-section-48">
      <div className="flex flex-col gap-3">
        <h2 id="ai-title" className="text-heading">
          How I work with AI
        </h2>
        <p className="max-w-lead text-body md:text-lead">
          I go through the whole process, from research to interactive prototypes, and use AI tools at every
          step. Here is how it worked in Old Lion.
        </p>
      </div>

      <ol className="grid gap-3 md:grid-cols-2 md:gap-6 xl:grid-cols-5">
        {stages.map((item) => (
          <li key={item.stage} className="flex flex-col gap-3 rounded-card bg-surface p-6">
            {/* Stage as a small pill in `canvas` on the `surface` card, the same shape as the buttons. */}
            <p className="self-start rounded-control bg-canvas px-3 py-2 text-caption font-medium">{item.stage}</p>
            <h3 className="text-heading">{item.tool}</h3>
            <p className="text-body">{item.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
