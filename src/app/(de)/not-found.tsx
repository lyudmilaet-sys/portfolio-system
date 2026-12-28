import { NotFoundView, notFoundMetadata } from "@/app/_views/views";

export const metadata = notFoundMetadata("de");

export default function NotFoundPage() {
  return <NotFoundView locale="de" />;
}
