import type { ReactNode } from "react";
import { siteMetadata } from "@/app/lib/seo";
import { SiteDocument } from "../_views/SiteDocument";

// English site: root layout for every page under it (docs/layout.md, docs/i18n.md).
export const metadata = siteMetadata("en");

export default function RootLayout({ children }: { children: ReactNode }) {
  return <SiteDocument locale="en">{children}</SiteDocument>;
}
