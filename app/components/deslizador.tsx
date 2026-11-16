"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeftIcon, ArrowRightIcon } from "./icons";

/**
 * The control of a row that slides sideways on phones (the row itself is plain CSS scroll-snap):
 * one mark per slide, the one in view lit, and a press brings its slide in. As dots under a row of
 * cards, or as named tabs that stay under the bar while a long slide is read; with tabs, changing
 * slide also brings the reader back to the top of the row. With `flechas`, a pair of arrows and a
 * count sit at the top corner of the row, so it is plain that it slides. Hidden on wide screens by
 * the CSS.
 */
export function Deslizador({
  carril,
  nombres,
  label,
  variante = "puntos",
  flechas,
}: {
  /** Selector of the row whose children are the slides. */
  carril: string;
  nombres: string[];
  label: string;
  variante?: "puntos" | "pestanas";
  /** Names of the two arrows; without them there are no arrows. */
  flechas?: { prev: string; next: string };
}) {
  const [activo, setActivo] = useState(0);
  const barra = useRef<HTMLDivElement>(null);
  const activoRef = useRef(0);

  const suave = () => (window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth");

  // With tabs: if the top of the row is above the bar, come back to it.
  const alInicio = (el: HTMLElement) => {
    if (variante !== "pestanas") return;
    const nav = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--nav-h")) || 0;
    const offset = nav + (barra.current?.offsetHeight ?? 0);
    const top = el.getBoundingClientRect().top;
    if (top < offset - 24) window.scrollBy({ top: top - offset, behavior: suave() });
  };

  useEffect(() => {
    const el = document.querySelector<HTMLElement>(carril);
    if (!el) return;
    let frame = 0;
    let quieto = 0;
    let asentado = 0;
    const update = () => {
      frame = 0;
      const left = el.getBoundingClientRect().left + (parseFloat(getComputedStyle(el).scrollPaddingLeft) || 0);
      let best = 0;
      let dist = Infinity;
      Array.from(el.children).forEach((c, i) => {
        const d = Math.abs(c.getBoundingClientRect().left - left);
        if (d < dist) {
          dist = d;
          best = i;
        }
      });
      // The last slide may not reach the left edge: the end of the row counts as the last one.
      if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 2) best = el.children.length - 1;
      activoRef.current = best;
      setActivo(best);
      ajustar();
    };
    // With tabs the row is as tall as the slide in view, so a short one leaves no empty field.
    const ajustar = () => {
      if (variante !== "pestanas") return;
      const slide = el.children[activoRef.current] as HTMLElement | undefined;
      if (!slide || getComputedStyle(el).display !== "flex") {
        el.style.height = "";
        delete el.dataset.ajustado;
        return;
      }
      el.dataset.ajustado = "";
      el.style.height = `${slide.offsetHeight}px`;
    };
    const medidor = new ResizeObserver(ajustar);
    for (const c of Array.from(el.children)) medidor.observe(c);
    ajustar();
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
      window.clearTimeout(quieto);
      quieto = window.setTimeout(() => {
        if (activoRef.current !== asentado) {
          asentado = activoRef.current;
          alInicio(el);
        }
      }, 160);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      el.removeEventListener("scroll", onScroll);
      medidor.disconnect();
      el.style.height = "";
      delete el.dataset.ajustado;
      cancelAnimationFrame(frame);
      window.clearTimeout(quieto);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- the row and the variant never change
  }, [carril]);

  const ir = (i: number) => {
    const el = document.querySelector<HTMLElement>(carril);
    const slide = el?.children[i] as HTMLElement | undefined;
    if (!el || !slide) return;
    const pad = parseFloat(getComputedStyle(el).scrollPaddingLeft) || 0;
    const dx = slide.getBoundingClientRect().left - el.getBoundingClientRect().left - pad;
    el.scrollTo({ left: el.scrollLeft + dx, behavior: suave() });
    if (i === activoRef.current) alInicio(el);
  };

  const ultimo = nombres.length - 1;

  return (
    <>
    <div ref={barra} className={`deslizador deslizador--${variante}`} role="group" aria-label={label}>
      {nombres.map((n, i) => (
        <button
          key={n}
          type="button"
          aria-current={i === activo ? "true" : undefined}
          aria-label={variante === "puntos" ? n : undefined}
          onClick={() => ir(i)}
        >
          {variante === "pestanas" ? n : null}
        </button>
      ))}
    </div>
    {flechas && (
      <div className="deslizador-flechas">
        <div className="deslizador-flechas-caja">
          <button type="button" aria-label={flechas.prev} disabled={activo === 0} onClick={() => ir(activo - 1)}>
            <ArrowLeftIcon />
          </button>
          <span aria-hidden="true">
            {activo + 1}/{nombres.length}
          </span>
          <button
            type="button"
            className="deslizador-flecha-sigue"
            aria-label={flechas.next}
            disabled={activo === ultimo}
            onClick={() => ir(activo + 1)}
          >
            <ArrowRightIcon />
          </button>
        </div>
      </div>
    )}
    </>
  );
}
