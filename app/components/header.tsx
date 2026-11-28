"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { BRAND, ui } from "../content/ui";
import { href, parsePath, type Lang, type RouteKey } from "../i18n";
import { ArrowRightIcon, CloseIcon, MenuIcon } from "./icons";

/** A place in the bar: a page, or a group that opens its pages underneath. */
export type NavEntry = {
  label: string;
  href?: string;
  /** The routes that light this entry up as the current one. */
  keys: RouteKey[];
  children?: NavEntry[];
  /** Set slightly apart and tinted: the news portal. */
  destacado?: boolean;
};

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

/** A group of the bar: the word opens its pages in a small rounded sheet (hover, click or keys). */
function NavGrupo({ entry, current, path }: { entry: NavEntry; current: RouteKey | null; path: string }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const box = useRef<HTMLLIElement>(null);
  const leave = useRef<ReturnType<typeof setTimeout>>(undefined);
  // Opened by the mouse passing over: the click that follows keeps it open instead of closing it.
  const porHover = useRef(false);
  const on = current !== null && entry.keys.includes(current);

  // A new page puts the sheet away.
  const [seen, setSeen] = useState(path);
  if (seen !== path) {
    setSeen(path);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [open]);

  return (
    <li
      ref={box}
      className="nav-grupo"
      data-open={open ? "true" : undefined}
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse") return;
        clearTimeout(leave.current);
        if (!open) porHover.current = true;
        setOpen(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== "mouse") return;
        leave.current = setTimeout(() => {
          porHover.current = false;
          setOpen(false);
        }, 180);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          setOpen(false);
          box.current?.querySelector("button")?.focus();
        }
      }}
      onBlur={(e) => {
        if (!box.current?.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <button
        type="button"
        className="nav-grupo-btn"
        aria-expanded={open}
        aria-controls={id}
        data-current={on ? "true" : undefined}
        onClick={() => {
          if (porHover.current) {
            porHover.current = false;
            setOpen(true);
          } else setOpen((o) => !o);
        }}
      >
        {entry.label}
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d="m6 9.5 6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <ul id={id} className="nav-sub" hidden={!open}>
        {(entry.children ?? []).map((c) => (
          <li key={c.label}>
            <Link
              href={c.href!}
              aria-current={current !== null && c.keys.includes(current) ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {c.label}
              <ArrowRightIcon />
            </Link>
          </li>
        ))}
      </ul>
    </li>
  );
}

export function SiteHeader({ lang, items }: { lang: Lang; items: NavEntry[] }) {
  const t = ui[lang];
  const current = useCurrentKey();
  const menu = useRef<HTMLDialogElement>(null);
  const path = usePathname();

  // A link inside the menu navigates without a reload: close the menu when the page changes.
  useEffect(() => {
    menu.current?.close();
  }, [path]);

  const isCurrent = (entry: NavEntry) => current !== null && entry.keys.includes(current);

  return (
    <header className="nav">
      <a className="skip" href="#contenido">
        {t.skip}
      </a>
      <div className="nav-inner">
        <Wordmark lang={lang} />
        <nav className="nav-links" aria-label={t.nav.label}>
          <ul>
            {items.map((item) =>
              item.children ? (
                <NavGrupo key={item.label} entry={item} current={current} path={path} />
              ) : (
                <li key={item.label} className={item.destacado ? "nav-destacado" : undefined}>
                  <Link href={item.href!} aria-current={isCurrent(item) ? "page" : undefined}>
                    {item.label}
                  </Link>
                </li>
              ),
            )}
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
                <li key={item.label} className={item.destacado ? "menu-destacado" : undefined}>
                  {item.href ? (
                    <Link href={item.href} aria-current={isCurrent(item) ? "page" : undefined}>
                      {item.label}
                    </Link>
                  ) : (
                    <p className="menu-grupo">{item.label}</p>
                  )}
                  {item.children && (
                    <ul className="menu-sub">
                      {item.children.map((c) => (
                        <li key={c.label}>
                          <Link href={c.href!} aria-current={current !== null && c.keys.includes(current) && c.keys.length === 1 ? "page" : undefined}>
                            {c.label}
                          </Link>
                          {c.children && c.children.length > 0 && (
                            <ul className="menu-sub menu-sub--areas">
                              {c.children.map((a) => (
                                <li key={a.label}>
                                  <Link href={a.href!} aria-current={current !== null && a.keys.includes(current) ? "page" : undefined}>
                                    {a.label}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          )}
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
