"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { WorkItem } from "../content/work";
import { STOP_MEDIA } from "./audio";
import { ArrowIcon, ArrowLeftIcon, ArrowRightIcon } from "./icons";
import { WorkTile } from "./media";
import { Titulo } from "./titulo";

type Labels = { play: string; close: string; watch: string; open: string };

/**
 * "Mirá mi trabajo" as a cinema strip: her pieces at their own proportions on one stage height,
 * the one in the centre at full size and the others stepping back at the sides. The piece on air
 * is named in a TV lower third under the stage; a counter and a progress line say where you are.
 * Drag it, swipe it, use the arrows or the keyboard; pressing a side piece brings it to the centre.
 */
export function Cine({
  id,
  title,
  lede,
  allHref,
  allLabel,
  items,
  labels,
  prev,
  next,
  pieceLabel,
  ofLabel,
}: {
  id: string;
  title: string;
  lede: string;
  allHref: string;
  allLabel: string;
  items: WorkItem[];
  labels: Labels;
  prev: string;
  next: string;
  pieceLabel: string;
  ofLabel: string;
}) {
  const track = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);
  const n = items.length;

  const go = useCallback(
    (i: number) => {
      const el = track.current;
      const li = el?.children[Math.max(0, Math.min(n - 1, i))] as HTMLElement | undefined;
      if (!el || !li) return;
      const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollTo({ left: li.offsetLeft + li.offsetWidth / 2 - el.clientWidth / 2, behavior: smooth ? "smooth" : "auto" });
    },
    [n],
  );

  // The first and last pieces can reach the centre: pad the strip by half the space they leave.
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const pad = () => {
      const first = el.firstElementChild as HTMLElement | null;
      const last = el.lastElementChild as HTMLElement | null;
      if (!first || !last) return;
      el.style.setProperty("--pad-start", `${Math.max(0, (el.clientWidth - first.offsetWidth) / 2)}px`);
      el.style.setProperty("--pad-end", `${Math.max(0, (el.clientWidth - last.offsetWidth) / 2)}px`);
    };
    pad();
    const ro = new ResizeObserver(pad);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // The piece nearest the centre is on air; whatever was playing elsewhere stops.
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const mid = el.scrollLeft + el.clientWidth / 2;
      let best = 0;
      let dist = Infinity;
      Array.from(el.children).forEach((c, i) => {
        const li = c as HTMLElement;
        const d = Math.abs(li.offsetLeft + li.offsetWidth / 2 - mid);
        if (d < dist) {
          dist = d;
          best = i;
        }
      });
      if (best !== activeRef.current) {
        activeRef.current = best;
        setActive(best);
        window.dispatchEvent(new Event(STOP_MEDIA));
        el.querySelectorAll("video").forEach((v) => v.pause());
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      el.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  // Dragging with a mouse; touch keeps the browser's own swipe.
  const onPointerDown = (e: React.PointerEvent<HTMLUListElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    const el = e.currentTarget;
    drag.current = { x: e.clientX, left: el.scrollLeft, moved: false };
  };
  const onPointerMove = (e: React.PointerEvent<HTMLUListElement>) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (!d.moved && Math.abs(dx) > 6) {
      d.moved = true;
      e.currentTarget.dataset.dragging = "true";
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    if (d.moved) e.currentTarget.scrollLeft = d.left - dx;
  };
  const endDrag = (e: React.PointerEvent<HTMLUListElement>) => {
    const d = drag.current;
    drag.current = null;
    if (!d?.moved) return;
    const el = e.currentTarget;
    delete el.dataset.dragging;
    go(activeRef.current);
    // A drag is not a click on the piece under the pointer.
    el.addEventListener("click", (ev) => ev.stopPropagation(), { capture: true, once: true });
  };

  const item = items[active];
  const pad = (v: number) => String(v).padStart(2, "0");

  return (
    <section className="cine estudio" aria-labelledby={id}>
      <div className="cine-inner">
      <div className="cine-head">
        <div>
          <h2 id={id} className="titulo">
            <Titulo text={title} />
          </h2>
          <p className="cine-lede">{lede}</p>
        </div>
        <p className="cine-count tnum" aria-live="polite">
          <span className="sr-only">
            {pieceLabel} {active + 1} {ofLabel} {n}: {item?.title}
          </span>
          <span aria-hidden="true">
            <strong>{pad(active + 1)}</strong> / {pad(n)}
          </span>
        </p>
      </div>

      <ul
        ref={track}
        className="cine-track"
        tabIndex={0}
        aria-label={title}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") {
            e.preventDefault();
            go(active + 1);
          } else if (e.key === "ArrowLeft") {
            e.preventDefault();
            go(active - 1);
          }
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        {items.map((it, i) => (
          <li
            key={it.id}
            className="cine-item"
            data-active={i === active}
            style={{ "--ratio": it.ratio } as React.CSSProperties}
            onClickCapture={(e) => {
              // A side piece first comes to the centre; only the piece on air plays or opens.
              if (i !== active) {
                e.preventDefault();
                e.stopPropagation();
                go(i);
              }
            }}
          >
            <WorkTile item={it} labels={labels} sizes="(max-width: 600px) 86vw, 70vw" />
          </li>
        ))}
      </ul>

      {item && (
        <div className="cine-zocalo-wrap">
          <p key={item.id} className="cine-zocalo">
            {item.kind && <span className="cine-zocalo-kind">{item.kind}</span>}
            <span className="cine-zocalo-body">
              <span className="cine-zocalo-title">
                {item.title}
                {item.format === "link" && item.url && <ArrowIcon />}
              </span>
              {item.credits && <span className="cine-zocalo-credits">{item.credits}</span>}
            </span>
          </p>
        </div>
      )}

      <div className="cine-foot">
        <div className="cine-progress" aria-hidden="true">
          <span style={{ width: `${((active + 1) / Math.max(n, 1)) * 100}%` }} />
        </div>
        <Link className="link-arrow" href={allHref}>
          {allLabel}
          <ArrowIcon />
        </Link>
        <div className="cine-btns">
          <button type="button" className="reel-btn" onClick={() => go(active - 1)} disabled={active === 0} aria-label={prev}>
            <ArrowLeftIcon />
          </button>
          <button type="button" className="reel-btn" onClick={() => go(active + 1)} disabled={active === n - 1} aria-label={next}>
            <ArrowRightIcon />
          </button>
        </div>
      </div>
      </div>
    </section>
  );
}
