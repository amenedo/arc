"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState, type FocusEvent } from "react";
import { Icon } from "@/components/brand/icon";
import { Logo } from "@/components/brand/logo";
import { site } from "@/data/site";
import { navGroups, primaryNav } from "@/data/navigation";
import { ThemeToggle } from "./theme-toggle";
import { Dialog } from "@/components/ui/dialog";

const CommandPalette = dynamic(() =>
  import("./command-palette").then((module) => module.CommandPalette),
);

export function SearchTrigger({ className = "" }: { className?: string }) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => window.dispatchEvent(new Event("arc:search"))}
    >
      <Icon name="search" size={18} />
      <span>Buscar</span>
    </button>
  );
}

function MegaMenu({ active, close }: { active: string; close: () => void }) {
  return (
    <div className="mega-panel" id="mega-navegacion">
      <div className="frame mega-grid">
        {navGroups.map(([title, links], index) => (
          <section key={title} aria-label={title} data-current={active === title}>
            <p className="nav-group-title">
              <span>{String(index + 1).padStart(2, "0")}</span>
              {title}
            </p>
            <ul>
              {links.map(([href, label, description]) => (
                <li key={href}>
                  <Link href={href} onClick={close}>
                    {label}
                    <small>{description}</small>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}

function MobileNav({ open, close }: { open: boolean; close: () => void }) {
  return (
    <Dialog open={open} onClose={close} title="Menú" className="mobile-dialog">
      <nav aria-label="Navegación móvil" className="mobile-groups">
        {navGroups.map(([title, links], index) => (
          <details key={title}>
            <summary>
              <span className="nav-group-title">{String(index + 1).padStart(2, "0")}</span>
              {title}
              <Icon name="expand" size={17} />
            </summary>
            <ul>
              {links.map(([href, label]) => (
                <li key={href}>
                  <Link href={href} onClick={close}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </details>
        ))}
        <Link
          href={site.staticHosting ? "/playground" : "/#lista-de-espera"}
          className="swiss-button button-signal"
          onClick={close}
        >
          {site.staticHosting ? "Simulador" : "Lista de espera"}
          <Icon name="arrow" size={17} />
        </Link>
        <ThemeToggle />
      </nav>
    </Dialog>
  );
}

export function Header() {
  const [active, setActive] = useState("");
  const [search, setSearch] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [shortcut, setShortcut] = useState("Ctrl K");
  const trigger = useRef<HTMLButtonElement | null>(null);
  const searchButton = useRef<HTMLButtonElement | null>(null);
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      if (/Mac|iPhone|iPad/.test(navigator.platform)) setShortcut("⌘K");
    });
    const openSearch = () => {
      setActive("");
      setMobile(false);
      setSearch(true);
    };
    const shortcuts = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        openSearch();
      }
    };
    document.addEventListener("keydown", shortcuts);
    window.addEventListener("arc:search", openSearch);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("keydown", shortcuts);
      window.removeEventListener("arc:search", openSearch);
    };
  }, []);

  function closeSearch() {
    setSearch(false);
    if (document.activeElement?.closest("dialog")) searchButton.current?.focus();
  }

  function blurNav(event: FocusEvent<HTMLElement>) {
    if (!nav.current?.contains(event.relatedTarget)) setActive("");
  }

  return (
    <header className="swiss-header">
      <div className="frame header-inner">
        <Link href="/" className="header-brand" aria-label="arc., inicio">
          <Logo size={86} decorative />
        </Link>
        <nav
          className="desktop-nav"
          aria-label="Navegación principal"
          ref={nav}
          onBlur={blurNav}
          onPointerLeave={() => {
            if (!document.activeElement?.closest(".mega-panel")) setActive("");
          }}
          onKeyDown={(event) => {
            if (event.key === "Escape" && active) {
              event.preventDefault();
              trigger.current?.focus();
              setActive("");
            }
          }}
        >
          {primaryNav.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              prefetch={false}
              onFocus={() => setActive("")}
              onPointerEnter={() => setActive("")}
            >
              {label}
            </Link>
          ))}
          {["Recursos", "Empresa"].map((label) => (
            <button
              key={label}
              type="button"
              aria-expanded={active === label}
              aria-controls={active ? "mega-navegacion" : undefined}
              onFocus={(event) => {
                trigger.current = event.currentTarget;
                setActive(label);
              }}
              onClick={(event) => {
                trigger.current = event.currentTarget;
                setActive((current) => (current === label && event.detail === 0 ? "" : label));
              }}
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse") {
                  trigger.current = event.currentTarget;
                  setActive(label);
                }
              }}
              onKeyDown={(event) => {
                if (event.key === "ArrowDown") {
                  event.preventDefault();
                  trigger.current = event.currentTarget;
                  setActive(label);
                  requestAnimationFrame(() =>
                    nav.current?.querySelector<HTMLAnchorElement>(".mega-panel a")?.focus(),
                  );
                }
              }}
            >
              {label}
              <Icon name="expand" size={13} />
            </button>
          ))}
          {active && <MegaMenu active={active} close={() => setActive("")} />}
        </nav>
        <div className="header-tools">
          <div className="search-tool">
            <button
              ref={searchButton}
              className="search-trigger"
              type="button"
              onClick={() => {
                setActive("");
                setSearch(true);
              }}
              aria-label="Buscar"
              aria-keyshortcuts="Control+K Meta+K"
            >
              <Icon name="search" size={18} />
              <span>Buscar</span>
            </button>
            <kbd aria-hidden="true">{shortcut}</kbd>
          </div>
          <span className="header-theme">
            <ThemeToggle />
          </span>
          <Link
            href={site.staticHosting ? "/playground" : "/#lista-de-espera"}
            className="swiss-button button-signal header-cta"
          >
            {site.staticHosting ? "Simulador" : "Lista de espera"}
            <Icon name="arrow" size={16} />
          </Link>
          <button
            type="button"
            className="icon-button mobile-trigger"
            aria-expanded={mobile}
            aria-label="Abrir menú"
            onClick={() => {
              setActive("");
              setMobile(true);
            }}
          >
            <Icon name="menu" />
          </button>
        </div>
      </div>
      {search && <CommandPalette onClose={closeSearch} />}
      {mobile && <MobileNav open close={() => setMobile(false)} />}
    </header>
  );
}
