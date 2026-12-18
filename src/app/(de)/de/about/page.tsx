import { AboutView, aboutMetadata } from "@/app/_views/views";

export const metadata = aboutMetadata("de");

export default function Page() {
  return <AboutView locale="de" />;
}
