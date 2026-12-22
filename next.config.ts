import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // The case files are read by path at run time (src/app/lib/work.ts), so Next.js can't see that the pages need
  // them. Without this line they are missing on the server, and when a page is refreshed there (once a day,
  // because of the year in the footer), the cases disappear from the site.
  outputFileTracingIncludes: { "/*": ["./src/content/**/*"] },
  // Keystatic's GitHub App setup and sign-in return to http://127.0.0.1:3000, not localhost.
  allowedDevOrigins: ["127.0.0.1"],
  // Storybook is built into public/storybook (see the "build" script). Next.js doesn't serve
  // folder index files, and Storybook's assets use relative paths, so /storybook (and /storybook/,
  // which Next.js trims to /storybook) goes to the index file itself.
  redirects() {
    return [{ source: "/storybook", destination: "/storybook/index.html", permanent: false }];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
