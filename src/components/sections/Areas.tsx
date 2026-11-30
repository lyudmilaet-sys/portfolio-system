import { Marquee } from "@/components/Marquee/Marquee";

// Areas of work: list from docs/plan.md, block 3.
const areas = [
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
];

/** Strip of work areas (#areas): block 3 of the plan. 48 + main's 48 gap = 96 from the cases. */
export function Areas() {
  return (
    <section id="areas" aria-labelledby="areas-title" className="pt-section-48">
      <h2 id="areas-title" className="sr-only">
        What I do
      </h2>
      <Marquee items={areas} />
    </section>
  );
}
