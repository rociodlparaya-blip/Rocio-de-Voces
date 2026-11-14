"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ui } from "../../content/ui";
import { href, parsePath } from "../../i18n";

export default function NotFound() {
  const { lang } = parsePath(usePathname());
  const t = ui[lang].notFound;
  return (
    <header className="page-head page-head--404">
      <h1>{t.title}</h1>
      <p className="lede">{t.body}</p>
      <div className="actions">
        <Link className="btn btn--primary" href={href(lang, "home")}>
          {t.home}
        </Link>
      </div>
    </header>
  );
}
