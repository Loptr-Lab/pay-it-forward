import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Your Week on Air",
  description: "Find your concert, revisit the music and take the playlist to your favorite listening service.",
  alternates: { canonical: "https://loptr-lab.github.io/pay-it-forward/radio/" },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
