import { getDictionary } from "@/app/lib/dictionaries";
import type { Locale } from "@/app/lib/i18n";
import { Marquee } from "@/components/Marquee/Marquee";

/** Strip of work areas (#areas): block 3 of the plan, list in the dictionaries. 48 + main's 48 gap = 96 from the cases. */
export function Areas({ locale }: { locale: Locale }) {
  const { areas } = getDictionary(locale).home;
  return (
    <section id="areas" aria-labelledby="areas-title" className="pt-section-48">
      <h2 id="areas-title" className="sr-only">
        {areas.title}
      </h2>
      <div data-reveal="block">
        <Marquee items={areas.items} label={areas.label} pauseLabel={areas.pause} playLabel={areas.play} />
      </div>
    </section>
  );
}
