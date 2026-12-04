import Image from "next/image";
import hike from "@/assets/about-hike.jpg";

const steps = [
  {
    label: "Teaching",
    text: "I have over 20 years of experience teaching English. Throughout this journey, I have learned to understand people’s needs, analyse information, and explain complex ideas in a simple and accessible way.",
  },
  {
    label: "UX/UI",
    text: "Today, I apply these skills to UX/UI design, creating intuitive digital products that are clear, useful, and enjoyable to use.",
  },
  {
    label: "Growth",
    text: "I am committed to continuous growth, exploring emerging technologies, artificial intelligence, and new languages.",
  },
  {
    label: "Life",
    text: "In my free time, I enjoy running and an active lifestyle — it keeps me energised, open to new ideas, and helps me balance work, growth, and rest.",
  },
];

/**
 * About page (/about), #story, variant B: a small «About me» label with a large thesis and the path line
 * (like the hero caption), then Liudmyla's text as four labelled steps between `line` dividers and a photo
 * of Liudmyla outdoors. The photo comes first: above the steps on 375 and 768, from 1024 to the left of them,
 * staying in view while they scroll.
 * Layout: docs/about.md; texts: docs/copy.md, «Сторінка About».
 */
export function AboutStory() {
  return (
    <section id="story" aria-labelledby="story-title" className="flex flex-col gap-section-48">
      <div className="flex flex-col gap-3">
        {/* Label that names the page, like «Get in touch» in Contacts; the thesis below is the large title. */}
        <h1 id="story-title" className="text-lead font-semibold">
          About me
        </h1>
        <p className="max-w-headline text-heading md:text-display-tablet xl:text-display">
          I came from <span className="text-highlight">teaching</span> to designing{" "}
          <span className="text-highlight">clear digital products</span>.
        </p>
        <p className="flex flex-wrap items-center gap-2 pt-3 md:gap-3 text-body font-medium">
          {steps.map((step, index) => (
            <span key={step.label} className="contents">
              {index > 0 && (
                <>
                  <span aria-hidden="true" className="text-accent">
                    →
                  </span>
                  <span className="sr-only">, then </span>
                </>
              )}
              <span>{step.label}</span>
            </span>
          ))}
        </p>
      </div>

      {/* Photo first: above the steps on 375 and 768, to the left of them from 1024. */}
      <div className="flex flex-col gap-section-40 lg:flex-row lg:gap-section-96">
        {/* The photo lies on a decorative sheet (`line`) shifted 16 px right and down, like the sheet in the case covers.
            Width: full on 375, half the content on 768, 320 px from 1024. On 375 the photo is 16 px narrower
            (pr-4), so the shifted sheet ends at the content edge instead of the screen edge. */}
        <div className="relative w-full shrink-0 self-start pr-4 md:w-1/2 md:pr-0 lg:sticky lg:top-8 lg:w-photo">
          <div aria-hidden="true" className="absolute inset-0 right-4 translate-x-4 translate-y-4 rounded-card bg-line md:right-0" />
          <div className="relative aspect-portrait overflow-hidden rounded-card bg-surface">
            <Image
              src={hike}
              alt="Liudmyla at a viewpoint above a forest and sandstone rocks"
              fill
              sizes="(min-width: 1024px) 320px, (min-width: 768px) 50vw, 100vw"
              placeholder="blur"
              // Landscape shot: keep the left part, where Liudmyla stands, in the portrait frame.
              className="object-cover object-left"
            />
          </div>
        </div>

        <ol className="flex flex-1 flex-col self-start border-b border-line">
          {steps.map((step) => (
            <li key={step.label} className="grid gap-2 border-t border-line py-6 md:grid-cols-4 md:gap-6">
              <h2 className="text-body font-medium text-ink-muted">{step.label}</h2>
              <p className="text-body md:col-span-3 md:text-lead">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
