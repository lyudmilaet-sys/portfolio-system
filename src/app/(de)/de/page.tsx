import { HomeView, homeMetadata } from "@/app/_views/views";

export const metadata = homeMetadata("de");

export default function Page() {
  return <HomeView locale="de" />;
}
