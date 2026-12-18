import { AboutView, aboutMetadata } from "@/app/_views/views";

export const metadata = aboutMetadata("en");

export default function Page() {
  return <AboutView locale="en" />;
}
