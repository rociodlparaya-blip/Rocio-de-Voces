import { portadaCapas, portadaContorno } from "../content/portada-capas";

/**
 * Her outline in light. On arrival a bright head runs it from the crown down both sides and the
 * lower third comes out of her; the line it draws stays around her silhouette. Decorative only.
 */
export function PortadaContorno() {
  return (
    <svg
      className="contorno"
      viewBox={`0 0 ${portadaCapas.width} ${portadaCapas.height}`}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        {portadaContorno.map((d, i) => (
          <path key={d} id={`contorno-${i}`} d={d} pathLength={1} vectorEffect="non-scaling-stroke" />
        ))}
      </defs>
      {portadaContorno.map((d, i) => (
        <g key={d}>
          <use href={`#contorno-${i}`} className="contorno-trazo" />
          <use href={`#contorno-${i}`} className="contorno-estela" />
          <use href={`#contorno-${i}`} className="contorno-luz" />
        </g>
      ))}
    </svg>
  );
}
