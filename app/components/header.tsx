"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { BRAND, ui } from "../content/ui";
import { href, parsePath, type Lang, type RouteKey } from "../i18n";
import { ArrowRightIcon, CloseIcon, MenuIcon } from "./icons";

type NavItem = { key: RouteKey; label: string };

/** Her logo: "Rocío Araya" in her script with the Sol de Mayo. It stands alone in the bar. */
export function Wordmark({ lang }: { lang: Lang }) {
  const onHome = parsePath(usePathname()).key === "home";
  return (
    <Link
      className="wordmark"
      href={href(lang, "home")}
      aria-label={`${BRAND}, ${ui[lang].nav.home}`}
      onClick={(e) => {
        // Already on the landing: a link to itself does nothing, so the logo takes you back to the top.
        if (!onHome || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
        history.replaceState(null, "", href(lang, "home"));
      }}
    >
      <Image
        className="wordmark-logo"
        src="/media/Logo.png"
        alt=""
        width={788}
        height={327}
        sizes="160px"
        preload
      />
    </Link>
  );
}

/** ES / EN as two links to the same page in the other language. */
function LangSwitch({ lang }: { lang: Lang }) {
  const path = usePathname();
  const { key, rest } = parsePath(path);
  const t = ui[lang].nav;
  return (
    <div className="lang" role="group" aria-label={t.lang}>
      {(["es", "en"] as const).map((l) => (
        <a
          key={l}
          href={href(l, key ?? "home", rest)}
          hrefLang={l}
          lang={l}
          aria-current={l === lang ? "true" : undefined}
          aria-label={t.langNames[l]}
        >
          {l.toUpperCase()}
        </a>
      ))}
    </div>
  );
}

function useCurrentKey() {
  return parsePath(usePathname()).key;
}

const AREA_KEYS: RouteKey[] = ["voces", "periodismo", "locucion", "conduccion"];

export function SiteHeader({
  lang,
  items,
  areas,
}: {
  lang: Lang;
  items: NavItem[];
  /** Mis voces sub-pages, for the phone menu. */
  areas: NavItem[];
}) {
  const t = ui[lang];
  const current = useCurrentKey();
  const menu = useRef<HTMLDialogElement>(null);
  const path = usePathname();

  // A link inside the menu navigates without a reload: close the menu when the page changes.
  useEffect(() => {
    menu.current?.close();
  }, [path]);

  const isCurrent = (key: RouteKey) =>
    key === current ||
    (key === "voces" && current !== null && AREA_KEYS.includes(current)) ||
    (key === "marcas" && current === "cotizarMarca");

  return (
    <header className="nav">
      <a className="skip" href="#contenido">
        {t.skip}
      </a>
      <div className="nav-inner">
        <Wordmark lang={lang} />
        <nav className="nav-links" aria-label={t.nav.label}>
          <ul>
            {items.map((item) => (
              <li key={item.key}>
                <Link href={href(lang, item.key)} aria-current={isCurrent(item.key) ? "page" : undefined}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="nav-end">
          <LangSwitch lang={lang} />
          <Link className="btn btn--primary btn--small nav-cta" href={href(lang, "contacto")}>
            {t.nav.cta}
            <ArrowRightIcon />
          </Link>
          <button
            type="button"
            className="menu-btn"
            aria-haspopup="dialog"
            aria-controls="menu"
            onClick={() => menu.current?.showModal()}
          >
            <MenuIcon />
            <span>{t.nav.menu}</span>
          </button>
        </div>
      </div>

      <dialog
        id="menu"
        ref={menu}
        className="menu"
        aria-label={t.nav.menu}
        onClick={(e) => {
          // The backdrop closes it; so does a link to a section of the page already open (no page change).
          if (e.target === e.currentTarget || (e.target as Element).closest("a")) e.currentTarget.close();
        }}
      >
        <div className="menu-inner">
          <div className="menu-top">
            <Wordmark lang={lang} />
            <button type="button" className="menu-close" onClick={() => menu.current?.close()} aria-label={t.nav.close}>
              <CloseIcon />
            </button>
          </div>
          <nav aria-label={t.nav.label}>
            <ul className="menu-links">
              <li>
                <Link href={href(lang, "home")} aria-current={current === "home" ? "page" : undefined}>
                  {t.nav.home}
                </Link>
              </li>
              {items.map((item) => (
                <li key={item.key}>
                  <Link href={href(lang, item.key)} aria-current={current === item.key ? "page" : undefined}>
                    {item.label}
                  </Link>
                  {item.key === "voces" && (
                    <ul className="menu-sub">
                      {areas.map((a) => (
                        <li key={a.key}>
                          <Link href={href(lang, a.key)} aria-current={current === a.key ? "page" : undefined}>
                            {a.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </nav>
          <div className="menu-foot">
            <Link className="btn btn--primary nav-cta" href={href(lang, "contacto")}>
              {t.nav.cta}
              <ArrowRightIcon />
            </Link>
            <LangSwitch lang={lang} />
          </div>
        </div>
      </dialog>
    </header>
  );
}
