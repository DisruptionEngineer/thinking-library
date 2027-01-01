import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { BrandMark } from "./BrandMark";
import { CloseIcon, MenuIcon } from "./Icons";

const NAV = [
  { label: "Library", to: "/library" },
  { label: "Stacks", to: "/stacks" },
  { label: "Workbench", to: "/workbench" },
  { label: "About", to: "/about" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();
  const isActiveSection = (to: string, isActive: boolean) =>
    isActive || (to === "/library" && pathname.startsWith("/parts/"));

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    document.body.classList.add("is-locked");
    const inertTargets = [
      document.querySelector<HTMLElement>("main"),
      document.querySelector<HTMLElement>(".site-footer"),
      document.querySelector<HTMLElement>(".site-header .brand"),
      document.querySelector<HTMLElement>(".site-nav"),
    ].filter((element): element is HTMLElement => Boolean(element));
    inertTargets.forEach((element) => element.setAttribute("inert", ""));

    const focusables = (): HTMLElement[] => {
      const links = menuRef.current
        ? Array.from(
            menuRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"),
          )
        : [];
      return menuButtonRef.current ? [menuButtonRef.current, ...links] : links;
    };

    const focusTimer = window.setTimeout(() => {
      const firstLink = menuRef.current?.querySelector<HTMLElement>("a[href]");
      (firstLink ?? menuButtonRef.current)?.focus();
    }, 30);

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        window.setTimeout(() => menuButtonRef.current?.focus(), 0);
        return;
      }
      if (event.key !== "Tab") return;
      const list = focusables();
      if (list.length === 0) return;
      const current = document.activeElement as HTMLElement | null;
      const index = current ? list.indexOf(current) : -1;
      event.preventDefault();
      const nextIndex =
        index === -1
          ? event.shiftKey
            ? list.length - 1
            : 0
          : (index + (event.shiftKey ? -1 : 1) + list.length) % list.length;
      list[nextIndex]?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.classList.remove("is-locked");
      document.removeEventListener("keydown", onKey);
      inertTargets.forEach((element) => element.removeAttribute("inert"));
    };
  }, [open]);

  return (
    <>
      <header className={`site-header${open ? " site-header--open" : ""}`}>
        <div className="wrap site-header__inner">
          <Link to="/" className="brand">
            <BrandMark size={38} />
            <span className="brand__text">
              <span className="brand__name">The Thinking Library</span>
              <span className="brand__meta">
                <span>Vol. 01</span>
                <span aria-hidden="true">·</span>
                <span>24 parts</span>
              </span>
            </span>
          </Link>

          <nav className="site-nav" aria-label="Primary">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `site-nav__link${isActiveSection(item.to, isActive) ? " is-active" : ""}${
                    item.to === "/workbench" ? " site-nav__link--cta" : ""
                  }`
                }
                end={item.to === "/workbench"}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <button
            ref={menuButtonRef}
            type="button"
            className="site-header__menu-btn"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <CloseIcon size={20} /> : <MenuIcon size={22} />}
            <span>{open ? "Close" : "Menu"}</span>
          </button>
        </div>
      </header>
      {open && (
        <div
          ref={menuRef}
          className="mobile-menu"
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
        >
          <div className="wrap mobile-menu__inner">
            <p className="mono mobile-menu__label">A component library for the work of thinking</p>
            <nav aria-label="Mobile">
              {NAV.map((item, i) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `mobile-menu__link${isActiveSection(item.to, isActive) ? " is-active" : ""}`
                  }
                  onClick={() => setOpen(false)}
                >
                  <span className="mono">0{i + 1}</span>
                  <span>{item.label}</span>
                </NavLink>
              ))}
            </nav>
            <p className="mobile-menu__note">
              24 parts. Four jobs. Two rules. No account.
            </p>
          </div>
        </div>
      )}
    </>
  );
}
