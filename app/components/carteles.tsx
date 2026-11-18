import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import type { WorkItem } from "../content/work";
import { ArrowRightIcon } from "./icons";
import { WorkTile } from "./media";
import { Titulo } from "./titulo";

type Labels = { play: string; close: string; watch: string; open: string };

/** One piece on the sheet: the piece itself and what she offers in that trade. */
export type Cartel = { item: WorkItem; puntos: string[] };

/** A piece wider than this takes the wide column, its title over the screen; the rest are upright. */
const ANCHO = 1.2;

/**
 * "Mirá mi trabajo" as one printed sheet on a celeste field, everything in view at once: each piece
 * with its trade on a pasted label, its name in the big serif, the piece itself (videos play in
 * place), what it was and what she offers in that trade. Upright photos are pasted over their own
 * print in dots. One way to write to her and the printer's line close the sheet.
 */
export function Carteles({
  id,
  title,
  lede,
  allHref,
  allLabel,
  carteles,
  labels,
  ctaHref,
  ctaLabel,
  imprint,
}: {
  id: string;
  title: string;
  lede: string;
  allHref: string;
  allLabel: string;
  carteles: Cartel[];
  labels: Labels;
  ctaHref: string;
  ctaLabel: string;
  imprint: string;
}) {
  // The wide pieces lead; the upright ones follow beside them.
  const orden = [...carteles].sort((a, b) => Number(b.item.ratio >= ANCHO) - Number(a.item.ratio >= ANCHO));
  const anchos = orden.filter((c) => c.item.ratio >= ANCHO).length;

  return (
    <section className="carteles" aria-labelledby={id}>
      <div className="carteles-head">
        <h2 id={id} className="titulo">
          <Titulo text={title} />
        </h2>
        <p className="carteles-lede">{lede}</p>
        {/* Her mark, stamped on the field beside the title: present, never in the way. */}
        <Image
          className="carteles-sello"
          src="/media/isotipo-ra.png"
          alt=""
          width={426}
          height={436}
          sizes="(max-width: 700px) 72px, 190px"
        />
      </div>

      <div className="carteles-hoja">
        <ul className="carteles-piezas" data-anchos={Math.min(anchos, 1)} data-altos={Math.min(orden.length - anchos, 3)}>
          {orden.map(({ item, puntos }) => {
            const alto = item.ratio < ANCHO;
            const texto = item.description || item.credits;
            return (
              <li
                key={item.id}
                className="cartel"
                data-forma={alto ? "alto" : "ancho"}
                style={{ "--ratio": item.ratio } as CSSProperties}
              >
                <h3 className="cartel-titulo">{item.title}</h3>
                <div className="cartel-media">
                  {/* Upright pieces: the same photo printed large in dots, behind the pasted one. */}
                  {alto && item.poster && (
                    <span className="cartel-trama" aria-hidden="true">
                      <span className="cartel-trama-punto">
                        <span style={{ backgroundImage: `url(${item.poster})` }} />
                      </span>
                    </span>
                  )}
                  {item.kind && <span className="cartel-etiqueta">{item.kind}</span>}
                  <WorkTile item={item} labels={labels} sizes="(max-width: 900px) 86vw, 46vw" />
                </div>
                <div className="cartel-info">
                  {texto && <p className="cartel-texto">{texto}</p>}
                  {puntos.length > 0 && (
                    <ul className="cartel-puntos">
                      {puntos.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  )}
                  {item.description && item.credits && <p className="cartel-credito">{item.credits}</p>}
                </div>
              </li>
            );
          })}
        </ul>

        <div className="carteles-pie">
          <Link className="pill pill--primary" href={ctaHref}>
            {ctaLabel}
            <ArrowRightIcon />
          </Link>
          <Link className="pill pill--primary pill--celeste" href={allHref}>
            {allLabel}
            <ArrowRightIcon />
          </Link>
          <span className="carteles-imprenta">{imprint}</span>
        </div>
      </div>
    </section>
  );
}
