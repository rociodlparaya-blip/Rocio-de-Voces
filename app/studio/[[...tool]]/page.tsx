import type { Metadata } from "next";
import { NextStudio } from "next-sanity/studio";
import { metadata as studioMetadata } from "next-sanity/studio";
import config from "../../../sanity.config";

// Rocío's editing panel. It runs entirely in the browser; the site only serves the shell.
export { viewport } from "next-sanity/studio";

export const metadata: Metadata = { ...studioMetadata, title: "Panel · Rocío de Voces" };

export default function StudioPage() {
  return <NextStudio config={config} />;
}
