import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "FILTHY YUCK!",
  description: "Explore the NOT A TOY music-led fan adventure.",
  alternates: { canonical: "https://loptr-lab.github.io/pay-it-forward/filthy-yuck/" },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
