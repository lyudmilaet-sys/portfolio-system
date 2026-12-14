import { makeRouteHandler } from "@keystatic/next/route-handler";
import config from "../../../../../keystatic.config";

/**
 * Keystatic's API. Local mode: reads and writes entries in this repository. GitHub mode: signs in with
 * GitHub and commits to the repository; it needs KEYSTATIC_GITHUB_CLIENT_ID, KEYSTATIC_GITHUB_CLIENT_SECRET,
 * KEYSTATIC_SECRET and NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG (in Vercel and the local .env, never in code).
 *
 * The handler is made on the first request, not when the file loads: in GitHub mode Keystatic throws
 * if those variables are missing, and that must not break the build before they are set.
 */
let handler: ReturnType<typeof makeRouteHandler> | undefined;

function getHandler() {
  handler ??= makeRouteHandler({ config });
  return handler;
}

async function handle(request: Request) {
  try {
    return await getHandler().GET(request);
  } catch (error) {
    console.error(error);
    return new Response(
      "Keystatic is not set up yet: the GitHub App environment variables are missing on this server.",
      { status: 500 },
    );
  }
}

export const GET = handle;
export const POST = handle;
