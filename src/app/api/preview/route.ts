import { cookies, draftMode } from "next/headers";
import { redirect } from "next/navigation";
import { localePath } from "@/app/lib/i18n";
import { canEditRepository, githubTokenCookie, isLocalAdmin } from "@/app/lib/preview";

/**
 * Entry to draft preview: the «Preview» link of a case in Keystatic (previewUrl in keystatic.config.ts).
 * Checks that the visitor is signed in to the admin with GitHub and may write to the repository, turns on
 * Draft Mode (a cookie for this browser only) and opens the case page. In plain `npm run dev` (local admin)
 * there is no GitHub sign-in, so preview opens without the check.
 */
export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const slug = params.get("slug") ?? "";
  // «Work (Deutsch)» entries open the German page (previewUrl with &lang=de).
  const locale = params.get("lang") === "de" ? "de" : "en";
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    return new Response("Preview needs the address of a case.", { status: 400 });
  }

  if (!isLocalAdmin) {
    const token = (await cookies()).get(githubTokenCookie)?.value;
    if (!token || !(await canEditRepository(token))) {
      return new Response(
        "Preview is only for the site's editor. Log in at /keystatic with GitHub, then open the preview from the case again.",
        { status: 401 },
      );
    }
  }

  (await draftMode()).enable();
  // The address is built from the checked slug, never taken from the link as is.
  redirect(localePath(locale, `/work/${slug}`));
}
