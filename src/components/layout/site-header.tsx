"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { assets } from "@/config/assets";
import { navigation } from "@/data/home";
import { ButtonLink } from "@/components/ui/button-link";

type SiteHeaderProps = {
  navigationItems?: readonly {
    label: string;
    href: string;
    links?: readonly { label: string; href: string }[];
  }[];
  sectionBaseHref?: "" | "/";
  activeHref?: string;
  appearance?: "home" | "about" | "light" | "international";
  contactHref?: string;
};

export function SiteHeader({
  navigationItems = navigation,
  sectionBaseHref = "",
  activeHref,
  appearance = "home",
  contactHref = `${sectionBaseHref}#contact`,
}: SiteHeaderProps = {}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const usesTailwind = appearance !== "home";
  const isLight = appearance === "light";

  return (
    <header
      className={
        usesTailwind
          ? isLight
            ? "absolute inset-x-0 top-0 z-30 flex h-20 items-center justify-between gap-5 px-6 py-4 text-ink sm:h-[5.972222vw] sm:gap-0 sm:px-[7.361111vw] sm:py-[1.111111vw]"
            : "absolute inset-x-0 top-0 z-30 flex h-20 items-center justify-between gap-5 px-6 py-4 md:h-[5.972222vw] md:gap-0 md:px-[7.361111vw] md:py-[1.111111vw]"
          : "site-header"
      }
    >
      <Link
        href="/#main-content"
        aria-label="Decofice home"
        className={
          usesTailwind ? "shrink-0 md:[&_img]:h-auto md:[&_img]:w-[2.708333vw]" : "header-logo"
        }
      >
        {isLight ? (
          <span
            aria-hidden="true"
            className="block h-[38px] w-[39px] bg-brand [mask-image:url('/images/figma/308cacd66ec328a5.svg')] [mask-position:center] [mask-repeat:no-repeat] [mask-size:contain] sm:h-[2.638889vw] sm:w-[2.708333vw]"
          />
        ) : (
          <Image src={assets.logo} alt="Decofice" width={39} height={38} preload />
        )}
      </Link>
      <nav
        id="main-navigation"
        aria-label="Main navigation"
        className={
          usesTailwind
            ? appearance === "international"
              ? `international-navigation ${menuOpen ? "is-open" : ""}`
              : isLight
              ? `absolute inset-x-4 top-20 rounded-xl border border-ink/15 bg-paper p-6 font-open-sans text-base leading-[1.375] sm:static sm:flex sm:items-center sm:gap-[2.5vw] sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0 sm:text-[1.111111vw] ${menuOpen ? "grid" : "hidden"}`
              : `absolute inset-x-4 top-20 rounded-xl border border-white/15 bg-ink/95 p-6 font-open-sans text-base leading-[1.375] md:static md:flex md:items-center md:gap-[2.5vw] md:rounded-none md:border-0 md:bg-transparent md:p-0 md:text-[1.111111vw] ${menuOpen ? "grid" : "hidden"}`
            : `main-navigation ${menuOpen ? "is-open" : ""}`
        }
      >
        {navigationItems.map((item) =>
          item.links ? (
            <details key={item.label} className="relative">
              <summary className="flex items-center gap-2 py-3.5 md:py-0">
                {item.label}
                <span
                  aria-hidden="true"
                  className="size-[0.5em] -translate-y-1/4 rotate-45 border-r border-b"
                />
              </summary>
              <div className="grid min-w-max gap-3 rounded-lg bg-ink p-4 text-paper md:absolute md:top-full md:mt-2">
                {item.links.map((link) => (
                  <Link key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
                    {link.label}
                  </Link>
                ))}
              </div>
            </details>
          ) : (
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
              className={
                usesTailwind
                  ? `py-3.5 transition-opacity hover:opacity-70 ${isLight ? "sm:py-0" : "md:py-0"}`
                  : undefined
              }
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ),
        )}
      </nav>
      {usesTailwind ? (
        <Link
          href={contactHref}
          className={
            isLight
              ? "ml-auto inline-flex h-12 shrink-0 items-center justify-center rounded-full bg-ink px-[18px] py-2 font-open-sans text-[13px] text-paper transition-colors hover:bg-brand sm:ml-0 sm:h-[3.333333vw] sm:px-[1.944444vw] sm:py-[0.833333vw] sm:text-[1.111111vw]"
              : "ml-auto inline-flex h-12 shrink-0 items-center justify-center rounded-full bg-paper px-[18px] py-2 font-open-sans text-[13px] text-ink transition-colors hover:bg-white md:ml-0 md:h-[3.333333vw] md:px-[1.944444vw] md:py-[0.833333vw] md:text-[1.111111vw]"
          }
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
          usesTailwind
            ? isLight
              ? "grid gap-[5px] py-2 pl-2 sm:hidden [&_span]:block [&_span]:h-[1.5px] [&_span]:w-6 [&_span]:bg-ink"
              : "grid gap-[5px] py-2 pl-2 md:hidden [&_span]:block [&_span]:h-[1.5px] [&_span]:w-6 [&_span]:bg-paper"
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
