"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";

export default function Navigation() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  if (pathname.startsWith("/admin")) return null;

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="global-nav">
      <nav className="nav-inner" aria-label="Main navigation">
        <Link className="brand-mark" href="/" aria-label="SkillDuck home" onClick={closeMenu}>
          <span className="brand-dot" aria-hidden="true" />
          <span>SkillDuck</span>
        </Link>
        <button
          aria-controls="primary-navigation"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="nav-menu-toggle"
          onClick={() => setMenuOpen((open) => !open)}
          type="button"
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        <div className={`nav-content${menuOpen ? " is-open" : ""}`} id="primary-navigation">
          <div className="nav-links">
            <Link href="/#courses" onClick={closeMenu}>Courses</Link>
            <Link href="/#roadmaps" onClick={closeMenu}>Roadmaps</Link>
            <Link href="/guides" onClick={closeMenu}>Guides</Link>
            <Link href="/about" onClick={closeMenu}>About</Link>
            <Link href="/contact" onClick={closeMenu}>Contact</Link>
          </div>
          <Link className="nav-cta" href="/#access" onClick={closeMenu}>
            Start Learning <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </nav>
    </header>
  );
}
