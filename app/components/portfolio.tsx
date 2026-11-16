"use client";

import { useState } from "react";
import type { AreaKey } from "@/sanity/lib/types";
import type { WorkItem } from "../content/work";
import { DemoList, type Demo } from "./demos";
import { WorkTile } from "./media";

type Filter = AreaKey | "all";

/**
 * Her work as one wall: the areas as pills that say how many pieces each holds, her voice demos on
 * the night console, and every photo and video at its own proportions, playing in place.
 */
export function Portfolio({
  items,
  demos,
  filters,
  labels,
}: {
  items: WorkItem[];
  demos: Demo[];
  filters: { value: Filter; label: string }[];
  labels: {
    filter: string;
    demos: string;
    demosNote: string;
    empty: string;
    count: { one: string; other: string };
    tile: { play: string; close: string; watch: string; open: string; soundOn?: string; soundOff?: string };
    player: { play: string; pause: string; seek: string };
  };
}) {
  const [filter, setFilter] = useState<Filter>("all");
  const shown = filter === "all" ? items : items.filter((i) => i.area === filter);
  const showDemos = (filter === "all" || filter === "locucion") && demos.length > 0;
  const total = shown.length + (showDemos ? demos.length : 0);
  const countOf = (f: Filter) =>
    (f === "all" ? items.length : items.filter((i) => i.area === f).length) + (f === "all" || f === "locucion" ? demos.length : 0);

  return (
    <div className="pf">
      <div className="pf-filtros" role="group" aria-label={labels.filter}>
        {filters.map((f) => (
          <button key={f.value} type="button" aria-pressed={filter === f.value} onClick={() => setFilter(f.value)}>
            {f.label}
            <span className="tnum" aria-hidden="true">
              {countOf(f.value)}
            </span>
          </button>
        ))}
        <span className="sr-only" aria-live="polite">
          {total === 1 ? labels.count.one : labels.count.other.replace("{n}", String(total))}
        </span>
      </div>

      {showDemos && (
        <section className="pf-demos voz-consola estudio" data-area="locucion" aria-labelledby="pf-demos">
          <div className="voz-consola-top">
            <h2 id="pf-demos" className="voz-consola-titulo">
              {labels.demos}
            </h2>
          </div>
          <DemoList demos={demos} labels={labels.player} />
          <p className="voz-consola-pie">{labels.demosNote}</p>
        </section>
      )}

      {shown.length > 0 ? (
        <ul className="mosaico" data-n={Math.min(shown.length, 3)}>
          {shown.map((item) => (
            <li key={item.id}>
              <WorkTile
                item={item}
                labels={labels.tile}
                sizes="(max-width: 700px) 92vw, (max-width: 1100px) 46vw, 30vw"
                showArea={filter === "all"}
              />
            </li>
          ))}
        </ul>
      ) : (
        !showDemos && <p className="sub-vacio">{labels.empty}</p>
      )}
    </div>
  );
}
