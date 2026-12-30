"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { assets } from "@/config/assets";
import styles from "./site-header.module.css";

const serviceLinks = [
  {
    label: "Residential",
    description: "Luxury villas, kothis and farmhouses",
    href: "https://www.decofice.com/residential",
  },
  {
    label: "Resorts & Hotels",
    description: "Resorts and boutique hotels",
    href: "https://resort.decofice.com",
  },
  { label: "For NRIs", description: "Build in India from abroad", href: "/nri" },
  {
    label: "Commercial",
    description: "Offices and retail, design and build",
    href: "https://commercial.decofice.com",
  },
  {
    label: "Weekend Homes",
    description: "Homes in the hills and countryside",
    href: "/farmhouse",
  },
  {
    label: "International",
    description: "Design consultation worldwide",
    href: "/international",
  },
] as const;

const mainLinks = [
  { label: "Projects", href: "/projects" },
  { label: "About Us", href: "/about-us" },
  { label: "Career", href: "/career" },
] as const;

const darkHeroRoutes = new Set([
  "/",
  "/about-us",
  "/career",
  "/contact-us",
  "/farmhouse",
  "/international",
  "/nri",
]);
const scrollThreshold = 8;
type ScrollState = "top" | "hidden" | "revealed";

function canHover(pointerType: string) {
  return (
    pointerType === "mouse" && window.matchMedia("(min-width: 48rem) and (hover: hover)").matches
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  return <NavigationHeader key={pathname} pathname={pathname} />;
}

function NavigationHeader({ pathname }: { pathname: string }) {
  const activeHref = pathname.startsWith("/projects/") ? "/projects" : pathname;
  const [scrollState, setScrollState] = useState<ScrollState>("top");
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const servicesMenu = useRef<HTMLDivElement>(null);
  const servicesTrigger = useRef<HTMLButtonElement>(null);
  const isLight = scrollState !== "top" || !darkHeroRoutes.has(pathname);

  useEffect(() => {
    let previousPosition = 0;
    let frame: number | null = null;

    function updateVisibility() {
      frame = null;
      const position = Math.max(0, window.scrollY);
      if (position <= scrollThreshold) {
        previousPosition = position;
        setScrollState("top");
      } else if (Math.abs(position - previousPosition) >= scrollThreshold) {
        setScrollState(position < previousPosition ? "revealed" : "hidden");
        previousPosition = position;
      }
    }

    function scheduleUpdate() {
      if (frame === null) frame = window.requestAnimationFrame(updateVisibility);
    }

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    scheduleUpdate();
    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!servicesOpen) return;

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (servicesMenu.current?.contains(document.activeElement)) {
        event.preventDefault();
        servicesTrigger.current?.focus();
      }
      setServicesOpen(false);
    }

    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [servicesOpen]);

  function closeNavigation() {
    setMenuOpen(false);
    setServicesOpen(false);
  }

  return (
    <header
      data-scroll-state={scrollState}
      data-menu-open={menuOpen ? "" : undefined}
      className={`${styles.header} fixed inset-x-0 top-0 z-40 flex h-20 items-center justify-between gap-5 px-6 py-4 md:h-[4.8958vw] md:gap-0 md:px-[7.361111vw] md:py-0 ${isLight ? "text-ink" : "text-paper"}`}
    >
      <Link
        href="/#main-content"
        aria-label="Decofice home"
        className="shrink-0"
        onClick={closeNavigation}
      >
        {isLight ? (
          <span
            aria-hidden="true"
            className="block h-[38px] w-[39px] bg-brand [mask-image:url('/images/figma/308cacd66ec328a5.svg')] [mask-position:center] [mask-repeat:no-repeat] [mask-size:contain] md:h-[2.638889vw] md:w-[2.708333vw]"
          />
        ) : (
          <Image
            src={assets.logo}
            alt="Decofice"
            width={39}
            height={38}
            className="md:h-auto md:w-[2.708333vw]"
            preload
          />
        )}
      </Link>
      <button
        type="button"
        className="order-1 grid gap-[5px] py-2 pl-2 md:hidden [&_span]:block [&_span]:h-[1.5px] [&_span]:w-6 [&_span]:bg-current"
        aria-controls="main-navigation"
        aria-expanded={menuOpen}
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        onClick={() => (menuOpen ? closeNavigation() : setMenuOpen(true))}
      >
        <span />
        <span />
        <span />
      </button>
      <nav
        id="main-navigation"
        aria-label="Main navigation"
        className={`absolute inset-x-4 top-20 max-h-[calc(100dvh-96px)] overflow-y-auto rounded-xl border border-white/15 bg-ink/95 p-6 text-left font-open-sans text-base leading-[1.375] text-paper md:static md:flex md:max-h-none md:items-center md:gap-[2.5vw] md:self-stretch md:overflow-visible md:rounded-none md:border-0 md:bg-transparent md:p-0 md:text-[1.111111vw] md:text-inherit ${menuOpen ? "grid" : "hidden"}`}
      >
        <div
          ref={servicesMenu}
          className="md:self-stretch"
          onPointerEnter={(event) => {
            if (canHover(event.pointerType)) setServicesOpen(true);
          }}
          onPointerLeave={(event) => {
            if (!canHover(event.pointerType)) return;
            const focused = document.activeElement;
            if (focused === servicesTrigger.current || !event.currentTarget.contains(focused)) {
              setServicesOpen(false);
            }
          }}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setServicesOpen(false);
          }}
        >
          <button
            ref={servicesTrigger}
            type="button"
            className="flex w-full items-center gap-2 py-3.5 md:h-full md:gap-[1.11vw] md:py-0"
            aria-expanded={servicesOpen}
            aria-controls="what-we-do-navigation"
            onClick={(event) => {
              const click = event.nativeEvent;
              if (click instanceof PointerEvent && canHover(click.pointerType)) {
                setServicesOpen(true);
              } else {
                setServicesOpen((open) => !open);
              }
            }}
          >
            What We Do
            <span aria-hidden="true" className={styles.chevron} />
          </button>
          <div id="what-we-do-navigation" className={styles.dropdown} inert={!servicesOpen}>
            <ul className={styles.dropdownSurface}>
              {serviceLinks.map(({ label, description, href }, index) => (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={activeHref === href ? "page" : undefined}
                    aria-labelledby={`service-label-${index}`}
                    aria-describedby={`service-description-${index}`}
                    className={styles.dropdownLink}
                    onClick={closeNavigation}
                  >
                    <span id={`service-label-${index}`} className={styles.serviceLabel}>
                      {label}
                    </span>
                    <span id={`service-description-${index}`} className={styles.serviceDescription}>
                      {description}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        {mainLinks.map(({ label, href }) => (
          <Link
            key={href}
            href={href}
            aria-current={activeHref === href ? "page" : undefined}
            className="py-3.5 transition-opacity hover:opacity-70 md:py-0"
            onClick={closeNavigation}
          >
            {label}
          </Link>
        ))}
      </nav>
      <Link
        href={pathname === "/contact-us" ? "#meeting" : "/contact-us"}
        className={`ml-auto inline-flex h-12 shrink-0 items-center justify-center rounded-full px-[18px] py-2 font-open-sans text-[13px] transition-colors md:ml-0 md:h-[3.333333vw] md:px-[1.944444vw] md:py-[0.833333vw] md:text-[1.111111vw] ${isLight ? "bg-ink text-paper hover:bg-brand" : "bg-paper text-ink hover:bg-white"}`}
        onClick={closeNavigation}
      >
        Contact Us
      </Link>
    </header>
  );
}
