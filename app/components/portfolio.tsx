"use client";

import { useState } from "react";
import type { AreaKey } from "@/sanity/lib/types";
import type { WorkItem } from "../content/work";
import { DemoList, type Demo } from "./demos";
import { TileGrid } from "./media";

type Filter = AreaKey | "all";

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
    empty: string;
    count: { one: string; other: string };
    tile: { play: string; close: string; watch: string; open: string };
    player: { play: string; pause: string; seek: string };
  };
}) {
  const [filter, setFilter] = useState<Filter>("all");
  const shown = filter === "all" ? items : items.filter((i) => i.area === filter);
  const showDemos = (filter === "all" || filter === "locucion") && demos.length > 0;
  const total = shown.length + (showDemos ? demos.length : 0);

  return (
    <>
      <div className="filters" role="group" aria-label={labels.filter}>
        {filters.map((f) => (
          <button key={f.value} type="button" aria-pressed={filter === f.value} onClick={() => setFilter(f.value)}>
            {f.label}
          </button>
        ))}
        <span className="filters-count tnum" aria-live="polite">
          {total === 1 ? labels.count.one : labels.count.other.replace("{n}", String(total))}
        </span>
      </div>

      {showDemos && (
        <section className="portfolio-demos" aria-labelledby="pf-demos">
          <h2 id="pf-demos" className="list-head">
            {labels.demos}
          </h2>
          <DemoList demos={demos} labels={labels.player} />
        </section>
      )}

      {shown.length > 0 ? <TileGrid items={shown} labels={labels.tile} showArea={filter === "all"} /> : !showDemos && <p className="empty">{labels.empty}</p>}
    </>
  );
}
