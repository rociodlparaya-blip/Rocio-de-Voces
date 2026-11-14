import { notFound } from "next/navigation";

// A static site has to prerender one example of every route; this one exists only to 404.
export function generateStaticParams() {
  return [{ rest: ["_"] }];
}

// Any address the site doesn't have lands on the language's own 404 page.
export default function CatchAll(): never {
  notFound();
}
