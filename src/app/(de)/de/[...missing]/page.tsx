import { notFound } from "next/navigation";
import { notFoundMetadata } from "@/app/_views/views";

/**
 * Any address under /de that no other page has (404). The site has several root layouts, so without this page Next.js
 * would show its own bare «404»; here not-found.tsx renders inside the German layout. Real pages always win over it.
 * Nothing is awaited before notFound(), so the answer keeps its 404 status.
 */
export const instant = false;

export const metadata = notFoundMetadata("de");

export default function MissingPage() {
  notFound();
}
