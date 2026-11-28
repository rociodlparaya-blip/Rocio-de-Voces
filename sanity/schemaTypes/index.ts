import type { SchemaTypeDefinition } from "sanity";
import { about } from "./about";
import { area } from "./area";
import { instagramStats } from "./instagram";
import { localeBlock, localeString, localeText } from "./locale";
import { offer, offerBody } from "./offer";
import { outlet } from "./outlet";
import { newsSection, post, storyBody } from "./news";
import { suscriptor } from "./newsletter";
import { settings } from "./settings";
import { work } from "./work";

export const schemaTypes: SchemaTypeDefinition[] = [
  localeString,
  localeText,
  localeBlock,
  storyBody,
  offerBody,
  settings,
  about,
  area,
  work,
  outlet,
  offer,
  newsSection,
  post,
  instagramStats,
  suscriptor,
];

/** Documents that exist once and are edited, never created or deleted. */
export const SINGLETONS = ["settings", "about"] as const;
