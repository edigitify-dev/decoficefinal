"use client";

import Image from "next/image";
import { useState } from "react";
import { assets } from "@/config/assets";
import { navigation } from "@/data/home";
import { ButtonLink } from "@/components/ui/button-link";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <a href="#home" aria-label="Decofice home" className="header-logo">
        <Image src={assets.logo} alt="Decofice" width={39} height={38} preload />
      </a>
      <nav
        id="main-navigation"
        aria-label="Main navigation"
        className={`main-navigation ${menuOpen ? "is-open" : ""}`}
      >
        {navigation.map((item) => (
          <a key={item.label} href={item.href} onClick={() => setMenuOpen(false)}>
            {item.label}
          </a>
        ))}
      </nav>
      <ButtonLink href="#contact" variant="light" arrow={false} className="header-contact">
        Contact Us
      </ButtonLink>
      <button
        type="button"
        className="menu-toggle"
        aria-controls="main-navigation"
        aria-expanded={menuOpen}
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span />
        <span />
        <span />
      </button>
    </header>
  );
}
