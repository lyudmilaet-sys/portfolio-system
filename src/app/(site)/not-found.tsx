import { NotFoundView, notFoundMetadata } from "@/app/_views/views";

export const metadata = notFoundMetadata("en");

export default function NotFoundPage() {
  return <NotFoundView locale="en" />;
}
