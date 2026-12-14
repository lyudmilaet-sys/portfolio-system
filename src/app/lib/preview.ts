import "server-only";

import { cookies, draftMode } from "next/headers";

/**
 * Draft preview (Next.js Draft Mode) for cases from Keystatic.
 *
 * The admin's «Preview» link opens /api/preview?slug=…, which turns preview on only for someone signed in
 * to the admin with GitHub and allowed to write to the repository. The GitHub token is the one Keystatic
 * sets after sign-in (cookie keystatic-gh-access-token); no separate token is created.
 * In preview a case page reads the entry straight from GitHub (main), drafts included, so saved changes
 * show before the next deploy. Everyone else gets the published, prerendered site as before.
 */

export const githubRepo = { owner: "lyudmilaet-sys", name: "portfolio-system", branch: "main" } as const;

/** Cookie Keystatic sets after «Log in with GitHub» (path /, expires with the GitHub token). */
export const githubTokenCookie = "keystatic-gh-access-token";

/** The admin writes to local files (plain `npm run dev`): no GitHub sign-in exists to check. */
export const isLocalAdmin =
  process.env.NODE_ENV === "development" && process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB !== "1";

/** How the current request should read cases: null — published site; otherwise preview from GitHub or local files. */
export type PreviewSource = { kind: "github"; token: string } | { kind: "local" };

export async function getPreviewSource(): Promise<PreviewSource | null> {
  const { isEnabled } = await draftMode();
  if (!isEnabled) return null;
  const token = (await cookies()).get(githubTokenCookie)?.value;
  return token ? { kind: "github", token } : { kind: "local" };
}

/** True if the token belongs to someone who can push to the site's repository. */
export async function canEditRepository(token: string): Promise<boolean> {
  const response = await fetch(`https://api.github.com/repos/${githubRepo.owner}/${githubRepo.name}`, {
    headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json" },
    cache: "no-store",
  });
  if (!response.ok) return false;
  const repo = (await response.json()) as { permissions?: { push?: boolean } };
  return repo.permissions?.push === true;
}

/** The latest commit on main, so the entry and its images are read from the same snapshot. */
export async function latestCommit(token: string): Promise<string> {
  const response = await fetch(
    `https://api.github.com/repos/${githubRepo.owner}/${githubRepo.name}/commits/${githubRepo.branch}`,
    { headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github.sha" }, cache: "no-store" },
  );
  if (!response.ok) throw new Error(`GitHub answered ${response.status} for the latest commit on main`);
  return (await response.text()).trim();
}
