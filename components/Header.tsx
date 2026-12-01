"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav } from "@/lib/content";

const primary = nav.slice(0, 5); // Home, About, Expertise, Speaking, Media
const more = nav.slice(5); // Books & Resources, Contact

// Pages that open on a dark hero: header starts transparent with light text
const darkHeroPages = ["/", "/about", "/expertise", "/speaking", "/media", "/books", "/contact"];
// Pages that open on a light hero: header floats on top but stays light
const lightHeroPages = [""];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const path = usePathname();
  const moreRef = useRef<HTMLLIElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const usingMouse = useRef(false);

  const cancelClose = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const openMore = () => {
    cancelClose();
    setMoreOpen(true);
  };

  const closeMoreSoon = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => setMoreOpen(false), 140);
  };

  // On every page change: close menus and re-check scroll position
  useEffect(() => {
    setOpen(false);
    setMoreOpen(false);
    setScrolled(window.scrollY > 24);
  }, [path]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) setMoreOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMoreOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
      cancelClose();
    };
  }, []);

  const darkHero = darkHeroPages.includes(path);
  const lightHero = lightHeroPages.includes(path);
  const overlay = darkHero || lightHero;
  const solid = scrolled || lightHero; // light pages always show the light bar
  const moreActive = more.some((n) => n.href === path);
  const cls = ["site-header", overlay && "overlay", solid && "scrolled", open && "menu-open"]
    .filter(Boolean)
    .join(" ");

  const logoSrc = scrolled ? "/images/logo-2.svg" : "/images/logo.svg";

  return (
    <header className={cls}>
      <div className="wrap bar">
        <Link className="logo header-logo" href="/" aria-label="Ella Chuku — Home">
          <img
            src={logoSrc}
            alt="Ella Chuku"
            className="header-logo-img"
          />
        </Link>

        <nav id="nav" className={open ? "open" : ""} aria-label="Main">
          <ul>
            {primary.map((n) => (
              <li key={n.href}>
                <Link href={n.href} aria-current={path === n.href ? "page" : undefined}>
                  {n.label}
                </Link>
              </li>
            ))}
            <li
              className="nav-more"
              ref={moreRef}
              onPointerEnter={(e) => {
                usingMouse.current = e.pointerType === "mouse";
                if (usingMouse.current) openMore();
              }}
              onPointerLeave={(e) => {
                if (e.pointerType === "mouse") closeMoreSoon();
              }}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node)) setMoreOpen(false);
              }}
            >
              <button
                type="button"
                className={`more-btn${moreActive ? " active" : ""}`}
                aria-expanded={moreOpen}
                aria-haspopup="true"
                onClick={() => {
                  cancelClose();
                  // with a mouse, hover already opened it, so a click keeps it open
                  setMoreOpen((v) => (usingMouse.current ? true : !v));
                }}
              >
                More <span className="chev" aria-hidden="true" />
              </button>
              <ul className={`dropdown${moreOpen ? " show" : ""}`}>
                {more.map((n) => (
                  <li key={n.href}>
                    <Link href={n.href} aria-current={path === n.href ? "page" : undefined}>
                      {n.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
          </ul>
          <Link className="pill mobile-pill" href="/contact">
            Work with Ella
          </Link>
        </nav>

        <Link className="pill desktop-pill" href="/contact">
          Work with Ella
        </Link>
        <button
          className="burger"
          aria-expanded={open}
          aria-controls="nav"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
    </header>
  );
}