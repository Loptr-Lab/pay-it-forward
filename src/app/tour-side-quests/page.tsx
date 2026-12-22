import { SITE_ORIGIN, definePageMetadata } from "@/lib/site-metadata";
import type { Metadata } from "next";
import TourSideQuests from "./TourSideQuests";
export const metadata: Metadata = definePageMetadata({
  title: "NOT A TOY Tour Side Quests | PLAY IT FORWARD",
  description: "Turn the NOT A TOY tour into a city-by-city fan adventure. Explore city quests and post-show fan participation.",
  alternates: { canonical: SITE_ORIGIN + "/route/" },
});
export default function Page() { return <TourSideQuests />; }
