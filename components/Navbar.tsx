"use client";

import { useState } from "react";

const navigation = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Get in touch" },
] as const;

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="header" id="top">
      <div className="wrap nav">
        <a className="wordmark" href="#top">
          <span className="logo">
            ab<span>.</span>
          </span>
          <span className="brand-label">
            Aayush
            <br />
            Bhandari
          </span>
        </a>
        <button
          className="menu-btn"
          type="button"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="links"
          onClick={() => setOpen((prev) => !prev)}
        >
          <span />
          <span />
        </button>
        <nav
          id="links"
          className={open ? "open" : undefined}
          aria-label="Main navigation"
        >
          {navigation.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className={href === "#contact" ? "nav-contact" : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
