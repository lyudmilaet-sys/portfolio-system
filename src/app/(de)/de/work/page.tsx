import { WorkView, workMetadata } from "@/app/_views/views";

export const metadata = workMetadata("de");

export default function Page() {
  return <WorkView locale="de" />;
}
