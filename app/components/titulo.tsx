/**
 * A section title in the cover's voice: poster capitals, the last word in her serif italic.
 * The heading itself carries the `titulo` class; this only splits the words.
 */
export function Titulo({ text }: { text: string }) {
  const clean = text.trim();
  const cut = clean.lastIndexOf(" ");
  if (cut < 0) return <>{clean}</>;
  return (
    <>
      {clean.slice(0, cut)} <em>{clean.slice(cut + 1)}</em>
    </>
  );
}
