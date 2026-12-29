"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { NAV_LINKS } from "@/lib/data";
import { BUSINESS } from "@/lib/legal";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const menu = menuRef.current;
    menu?.querySelector<HTMLAnchorElement>("a")?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 1100) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const close = () => setOpen(false);

  return (
    <div className="rds">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className={open ? "nav-wrap is-open" : "nav-wrap"}>
        <nav className="nav" aria-label="Primary">
          <Link className="brand" href="/" aria-label="AirMets home" onClick={close}>
            <Image
              src="/redesign/logo-full-crop.png"
              alt="AirMets"
              width={1060}
              height={256}
              loading="eager"
            />
          </Link>
          <ul className="nav-links">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
          <div className="nav-cta">
            <a className="phone" href={`tel:${BUSINESS.phoneTel}`}>
              {BUSINESS.phone}
            </a>
            <Link className="btn btn-primary btn-sm" href="/#quote">
              Request a quote
            </Link>
          </div>
          <button
            ref={buttonRef}
            type="button"
            className={open ? "menu-btn is-open" : "menu-btn"}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen((value) => !value)}
          >
            <span />
            <span />
          </button>
        </nav>
        <div ref={menuRef} id={menuId} className="nav-menu" hidden={!open}>
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href} onClick={close}>
              {link.label}
            </Link>
          ))}
          <a href={`tel:${BUSINESS.phoneTel}`} onClick={close}>
            {BUSINESS.phone}
          </a>
          <Link className="btn btn-primary" href="/#quote" onClick={close}>
            Request a quote
          </Link>
        </div>
      </header>
    </div>
  );
}
