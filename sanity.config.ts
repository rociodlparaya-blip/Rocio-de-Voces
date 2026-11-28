"use client";

// The panel Rocío uses to edit the site, served by the site itself at /studio.
import { esESLocale } from "@sanity/locale-es-es";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { dataset, projectId } from "./sanity/env";
import { SINGLETONS, schemaTypes } from "./sanity/schemaTypes";
import { structure } from "./sanity/structure";

const FIXED_TYPES = new Set<string>([...SINGLETONS, "area", "instagramStats", "suscriptor"]);

export default defineConfig({
  name: "rocio-de-voces",
  title: "Rocío de Voces",
  basePath: "/studio",
  projectId,
  dataset,
  plugins: [structureTool({ structure, title: "Contenido" }), esESLocale()],
  schema: {
    types: schemaTypes,
    templates: (prev) => [
      // Fixed documents never appear under "Crear".
      ...prev.filter((t) => !FIXED_TYPES.has(t.schemaType)),
      {
        id: "work-by-area",
        title: "Trabajo en esta área",
        schemaType: "work",
        parameters: [{ name: "area", type: "string" }],
        value: (params: { area: string }) => ({ area: params.area }),
      },
    ],
  },
  document: {
    // Fixed documents can be edited and published, not duplicated or deleted.
    // The Instagram numbers are written by the site itself; in the panel they are only read.
    actions: (prev, { schemaType }) =>
      schemaType === "instagramStats"
        ? []
        : schemaType === "suscriptor"
        ? prev.filter((a) => a.action === "delete")
        : FIXED_TYPES.has(schemaType)
        ? prev.filter((a) => !["delete", "duplicate", "unpublish"].includes(a.action ?? ""))
        : prev,
    newDocumentOptions: (prev) => prev.filter((item) => !FIXED_TYPES.has(item.templateId) && item.templateId !== "work-by-area"),
  },
});
