import { HomeView, homeMetadata } from "@/app/_views/views";

export const metadata = homeMetadata("en");

export default function Page() {
  return <HomeView locale="en" />;
}
