import { ContactView, contactMetadata } from "@/app/_views/views";

export const metadata = contactMetadata("de");

export default function Page() {
  return <ContactView locale="de" />;
}
