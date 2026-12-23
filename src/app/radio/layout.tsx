import { SITE_ORIGIN, definePageMetadata } from "@/lib/site-metadata";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = definePageMetadata({
  title: "Your Week on Air",
  description: "Discover music across the six artist pathways and build your own listening journey.",
  alternates: { canonical: SITE_ORIGIN + "/radio/" },
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
