import { Titulo } from "./titulo";

/**
 * The opening of an inner page: its name at poster size on a field of colour, the last word in her
 * serif italic, and beside it the line that says what the page holds (plus whatever acts on it).
 */
export function SubHead({
  title,
  lede,
  tono = "celeste",
  children,
}: {
  title: string;
  lede?: string;
  /** The field: celeste, sol, noche (night) or wash (pale celeste). */
  tono?: "celeste" | "sol" | "noche" | "wash";
  children?: React.ReactNode;
}) {
  return (
    <header className="sub-portada" data-tono={tono}>
      <div className="sub-portada-in">
        <h1 className="titulo">
          <Titulo text={title} />
        </h1>
        {(lede || children) && (
          <div className="sub-portada-lado">
            {lede && <p>{lede}</p>}
            {children}
          </div>
        )}
      </div>
    </header>
  );
}
