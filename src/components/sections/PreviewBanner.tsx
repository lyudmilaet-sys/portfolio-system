import { draftMode } from "next/headers";
import { redirect } from "next/navigation";
import { Button } from "@/components/Button/Button";

/** Turns draft preview off for this browser and leaves the case (a draft would be «not found» now). */
async function exitPreview() {
  "use server";
  (await draftMode()).disable();
  redirect("/work");
}

/**
 * Preview notice (#preview): shown on every page while draft preview is on (src/app/lib/preview.ts),
 * only to the editor who opened it from the admin. Visitors never see it: without Draft Mode it renders nothing.
 * The text is in Ukrainian on purpose — it is for the editor, not for visitors.
 */
export async function PreviewBanner() {
  const { isEnabled } = await draftMode();
  if (!isEnabled) return null;

  return (
    <aside
      id="preview"
      lang="uk"
      aria-label="Режим превʼю"
      className="mt-4 flex flex-col gap-4 rounded-card border border-line p-4 md:flex-row md:items-center md:justify-between lg:px-6"
    >
      <p className="text-body text-ink">
        <span className="font-semibold">Режим превʼю.</span> Ви бачите чернетки й останні збереження з адмінки — так
        сторінка виглядатиме після публікації. Відвідувачі цього не бачать.
      </p>
      <form action={exitPreview} className="shrink-0">
        <Button type="submit" variant="secondary" fullWidth="mobile">
          Вийти з превʼю
        </Button>
      </form>
    </aside>
  );
}
