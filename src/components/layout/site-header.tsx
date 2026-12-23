"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { assets } from "@/config/assets";
import { navigation } from "@/data/home";
import { ButtonLink } from "@/components/ui/button-link";

type SiteHeaderProps = {
  sectionBaseHref?: "" | "/";
  activeHref?: string;
  appearance?: "home" | "about";
  contactHref?: string;
};

export function SiteHeader({
  sectionBaseHref = "",
  activeHref,
  appearance = "home",
  contactHref = `${sectionBaseHref}#contact`,
}: SiteHeaderProps = {}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const isAbout = appearance === "about";

  return (
    <header
      className={
        isAbout
          ? "absolute inset-x-0 top-0 z-30 flex h-20 items-center justify-between gap-5 px-6 py-4 md:h-[5.972222vw] md:gap-0 md:px-[7.361111vw] md:py-[1.111111vw]"
          : "site-header"
      }
    >
      <Link
        href="/"
        aria-label="Decofice home"
        className={isAbout ? "shrink-0 md:[&_img]:h-auto md:[&_img]:w-[2.708333vw]" : "header-logo"}
      >
        <Image src={assets.logo} alt="Decofice" width={39} height={38} preload />
      </Link>
      <nav
        id="main-navigation"
        aria-label="Main navigation"
        className={
          isAbout
            ? `absolute inset-x-4 top-20 rounded-xl border border-white/15 bg-ink/95 p-6 font-open-sans text-base leading-[1.375] md:static md:flex md:items-center md:gap-[2.5vw] md:rounded-none md:border-0 md:bg-transparent md:p-0 md:text-[1.111111vw] ${menuOpen ? "grid" : "hidden"}`
            : `main-navigation ${menuOpen ? "is-open" : ""}`
        }
      >
        {navigation.map((item) => (
          <Link
            key={item.label}
            href={
              item.href === "#contact"
                ? contactHref
                : item.href.startsWith("#")
                  ? `${sectionBaseHref}${item.href}`
                  : item.href
            }
            aria-current={activeHref === item.href ? "page" : undefined}
            className={isAbout ? "py-3.5 transition-opacity hover:opacity-70 md:py-0" : undefined}
            onClick={() => setMenuOpen(false)}
          >
            {item.label}
          </Link>
        ))}
      </nav>
      {isAbout ? (
        <Link
          href={contactHref}
          className="ml-auto inline-flex h-12 shrink-0 items-center justify-center rounded-full bg-paper px-[18px] py-2 font-open-sans text-[13px] text-ink transition-colors hover:bg-white md:ml-0 md:h-[3.333333vw] md:px-[1.944444vw] md:py-[0.833333vw] md:text-[1.111111vw]"
        >
          Contact Us
        </Link>
      ) : (
        <ButtonLink href={contactHref} variant="light" arrow={false} className="header-contact">
          Contact Us
        </ButtonLink>
      )}
      <button
        type="button"
        className={
          isAbout
            ? "grid gap-[5px] py-2 pl-2 md:hidden [&_span]:block [&_span]:h-[1.5px] [&_span]:w-6 [&_span]:bg-paper"
            : "menu-toggle"
        }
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
