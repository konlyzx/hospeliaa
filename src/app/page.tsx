import { homeMetadata } from "@/lib/seo";
import HomePageClient from "./HomePageClient";

export const metadata = homeMetadata;

export default function Page() {
  return <HomePageClient />;
}
