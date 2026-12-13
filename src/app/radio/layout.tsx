import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Your Week on Air",
  description: "Discover music across the six artist pathways and build your own listening journey.",
  alternates: { canonical: "https://loptr-lab.github.io/pay-it-forward/radio/" },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
