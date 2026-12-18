import { ContactView, contactMetadata } from "@/app/_views/views";

export const metadata = contactMetadata("en");

export default function Page() {
  return <ContactView locale="en" />;
}
