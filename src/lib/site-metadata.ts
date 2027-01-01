import type { Metadata } from "next";
import config from "./site-config.json";

export const SITE_ORIGIN = config.origin;
export const SITE_IMAGE = { url: SITE_ORIGIN + "/play-it-forward-trailer.jpg", width: 1536, height: 1024, alt: "Play It Forward trailer artwork" };

export function definePageMetadata(metadata: Metadata): Metadata {
  const canonical = metadata.alternates?.canonical;
  if (typeof canonical !== "string" || !canonical.startsWith(SITE_ORIGIN + "/")) {
    throw new Error("Page canonical must use the configured public origin");
  }
  const value = metadata.title;
  const title = typeof value === "string" ? value : value && "absolute" in value ? value.absolute : value && "default" in value ? value.default : undefined;
  const defaults = {
    title,
    description: metadata.description ?? undefined,
    siteName: "PLAY IT FORWARD",
    images: [SITE_IMAGE],
  };
  return {
    ...metadata,
    openGraph: {
      ...defaults,
      ...metadata.openGraph,
      url: canonical,
    },
    twitter: {
      card: "summary_large_image",
      ...defaults,
      images: [SITE_IMAGE],
      ...metadata.twitter,
    },
  };
}
