import { WorkView, workMetadata } from "@/app/_views/views";

export const metadata = workMetadata("en");

export default function Page() {
  return <WorkView locale="en" />;
}
