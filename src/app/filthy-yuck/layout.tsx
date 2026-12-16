import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "FILTHY YUCK!",
  description: "Explore FILTHY YUCK!, a NOT A TOY music-led interactive fan adventure from PLAY IT FORWARD.",
  alternates: { canonical: "https://loptr-lab.github.io/pay-it-forward/filthy-yuck/" },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
