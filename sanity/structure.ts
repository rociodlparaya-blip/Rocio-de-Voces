import { BarChartIcon } from "@sanity/icons/BarChart";
import { BasketIcon } from "@sanity/icons/Basket";
import { BulbOutlineIcon } from "@sanity/icons/BulbOutline";
import { CogIcon } from "@sanity/icons/Cog";
import { ComposeIcon } from "@sanity/icons/Compose";
import { EnvelopeIcon } from "@sanity/icons/Envelope";
import { TagIcon } from "@sanity/icons/Tag";
import { MicrophoneIcon } from "@sanity/icons/Microphone";
import { PlayIcon } from "@sanity/icons/Play";
import { UserIcon } from "@sanity/icons/User";
import type { StructureResolver } from "sanity/structure";
import { AREAS } from "./schemaTypes/options";

// The panel's left column, in the order Rocío thinks about her site.
export const structure: StructureResolver = (S) =>
  S.list()
    .title("Rocío de Voces")
    .items([
      S.listItem()
        .title("Portada y datos del sitio")
        .icon(CogIcon)
        .child(S.document().schemaType("settings").documentId("settings").title("Portada y datos del sitio")),
      S.listItem()
        .title("Mis voces (áreas)")
        .icon(BulbOutlineIcon)
        .child(
          S.list()
            .title("Áreas")
            .items(
              AREAS.map((a) =>
                S.listItem()
                  .title(a.title)
                  .id(`area-${a.value}`)
                  .child(S.document().schemaType("area").documentId(`area-${a.value}`).title(a.title)),
              ),
            ),
        ),
      S.listItem()
        .title("Estadísticas de Instagram")
        .icon(BarChartIcon)
        .child(S.document().schemaType("instagramStats").documentId("instagramStats").title("Estadísticas de Instagram")),
      S.divider(),
      S.listItem()
        .title("Trabajos y portfolio")
        .icon(PlayIcon)
        .child(
          S.list()
            .title("Trabajos")
            .items([
              S.listItem()
                .title("Todos los trabajos")
                .child(S.documentTypeList("work").title("Todos los trabajos").defaultOrdering([{ field: "order", direction: "asc" }])),
              S.divider(),
              ...AREAS.map((a) =>
                S.listItem()
                  .title(a.title)
                  .id(`work-${a.value}`)
                  .child(
                    S.documentList()
                      .title(a.title)
                      .schemaType("work")
                      .filter('_type == "work" && area == $area')
                      .params({ area: a.value })
                      .initialValueTemplates([S.initialValueTemplateItem("work-by-area", { area: a.value })]),
                  ),
              ),
            ]),
        ),
      S.listItem().title("Sobre mí").icon(UserIcon).child(S.document().schemaType("about").documentId("about").title("Sobre mí")),
      S.listItem().title("Medios, marcas y eventos").icon(MicrophoneIcon).child(S.documentTypeList("outlet").title("Medios, marcas y eventos")),
      S.divider(),
      S.listItem().title("Cursos y productos").icon(BasketIcon).child(S.documentTypeList("offer").title("Cursos y productos")),
      S.listItem()
        .title("Noticias")
        .icon(ComposeIcon)
        .child(
          S.list()
            .title("Noticias")
            .items([
              S.listItem()
                .title("Todas las noticias")
                .icon(ComposeIcon)
                .child(
                  S.documentTypeList("post")
                    .title("Todas las noticias")
                    .defaultOrdering([{ field: "publishedAt", direction: "desc" }]),
                ),
              S.listItem().title("Secciones").icon(TagIcon).child(S.documentTypeList("newsSection").title("Secciones")),
              S.divider(),
              S.listItem()
                .title("Suscripciones al newsletter")
                .icon(EnvelopeIcon)
                .child(
                  S.documentList()
                    .title("Suscripciones al newsletter")
                    .schemaType("suscriptor")
                    .filter('_type == "suscriptor"')
                    .defaultOrdering([{ field: "subscribedAt", direction: "desc" }])
                    .initialValueTemplates([]),
                ),
            ]),
        ),
    ]);
