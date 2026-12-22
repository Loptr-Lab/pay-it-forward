import { SITE_ORIGIN, definePageMetadata } from "@/lib/site-metadata";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = definePageMetadata({
  title: "FILTHY YUCK!",
  description: "Explore FILTHY YUCK!, a NOT A TOY music-led interactive fan adventure from PLAY IT FORWARD.",
  alternates: { canonical: SITE_ORIGIN + "/filthy-yuck/" },
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
