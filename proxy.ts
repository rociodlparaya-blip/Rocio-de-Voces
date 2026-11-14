import { NextResponse, type NextRequest } from "next/server";
import { MOVED, ON_HOME, ROUTES, SECTION_SEG, keyForSegment } from "./app/i18n";

// Spanish at the root, English under /en with translated slugs.
//   /periodismo      → rewrite to /es/periodismo
//   /en/journalism   → rewrite to /en/periodismo
//   /es/periodismo   → redirect to /periodismo (one public address per page)
//   /en/periodismo   → redirect to /en/journalism
//   /sobre-mi, /en/about → redirect to its section on the landing (/#sobre-mi, /en#about)
//   /voces-escritas/x, /en/writing/x → redirect to /noticias/x, /en/news/x (the blog became Noticias)
//   /en/news/section/x → rewrite to /en/noticias/seccion/x
export function proxy(request: NextRequest) {
  const url = request.nextUrl;
  const segs = url.pathname.split("/").filter(Boolean);

  const lang = segs[0] === "en" ? "en" : "es";
  const pageSeg = segs[0] === "en" || segs[0] === "es" ? segs[1] : segs[0];
  const moved = pageSeg ? MOVED[pageSeg] : undefined;
  if (moved) {
    const to = url.clone();
    const rest = segs.slice(segs[0] === "en" || segs[0] === "es" ? 2 : 1);
    to.pathname = `/${[lang === "en" ? "en" : "", ROUTES[moved][lang], ...rest].filter(Boolean).join("/")}`;
    return NextResponse.redirect(to, 308);
  }
  const pageKey = pageSeg ? keyForSegment(pageSeg) : null;
  if (pageKey && ON_HOME.includes(pageKey)) {
    const to = url.clone();
    to.pathname = lang === "en" ? "/en" : "/";
    to.hash = ROUTES[pageKey][lang];
    return NextResponse.redirect(to, 308);
  }

  if (segs[0] === "es") {
    const to = url.clone();
    to.pathname = `/${segs.slice(1).join("/")}`;
    return NextResponse.redirect(to, 308);
  }

  if (segs[0] === "en") {
    const first = segs[1];
    if (!first) return NextResponse.next();
    const key = keyForSegment(first);
    if (!key) return NextResponse.next();
    const { es, en } = ROUTES[key];
    if (first === en && en !== es) {
      const to = url.clone();
      const rest = segs.slice(2);
      if (key === "noticias" && rest[0] === SECTION_SEG.en) rest[0] = SECTION_SEG.es;
      to.pathname = `/en/${[es, ...rest].join("/")}`;
      return NextResponse.rewrite(to);
    }
    if (first === es && en !== es) {
      const to = url.clone();
      to.pathname = `/en/${[en, ...segs.slice(2)].join("/")}`;
      return NextResponse.redirect(to, 308);
    }
    return NextResponse.next();
  }

  const to = url.clone();
  to.pathname = `/es${url.pathname === "/" ? "" : url.pathname}`;
  return NextResponse.rewrite(to);
}

export const config = {
  // Skip Next internals, the panel, API routes and any file with an extension (images, audio, icons).
  matcher: ["/((?!_next|studio|api|.*\\..*).*)"],
};
