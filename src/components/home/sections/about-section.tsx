"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { assets } from "@/config/assets";
import { statistics } from "@/data/home";
import { ButtonLink } from "@/components/ui/button-link";

export function AboutSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const trackTop = track.getBoundingClientRect().top;
        const scrollDistance = track.offsetHeight - window.innerHeight;
        const progress = scrollDistance > 0 ? Math.min(1, Math.max(0, -trackTop / scrollDistance)) : 0;
        setExpanded(window.matchMedia("(max-width: 767px)").matches || progress >= 0.48);
      });
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div className="about-scroll-track" ref={trackRef}>
      <section
        id="about"
        className={`about-section relative overflow-hidden ${expanded ? "is-expanded" : ""}`}
        aria-label="About Decofice"
      >
        <div className="about-intro" aria-hidden={expanded}>
          <p className="eyebrow">ABOUT DECOFICE</p>
          <h2 className="font-sora font-bold">
            One firm for architecture, interiors and construction.
          </h2>
        </div>
        <div className="about-visual" style={{ maskImage: `url(${assets.aboutMask})` }}>
          <Image
            src={assets.about}
            alt="A garden courtyard and timber-clad home surrounded by greenery"
            width={735}
            height={1103}
            sizes="(max-width: 767px) 100vw, 54vw"
          />
        </div>
        <div className="about-details" aria-hidden={!expanded}>
          <p className="about-description">
            Decofice is an architecture and interior design firm creating bespoke luxury homes,
            workplaces, resorts and hotels. We build turnkey across 18 cities in India and offer
            design consultation to clients worldwide.
          </p>
          <dl className="statistics-grid grid grid-cols-2">
            {statistics.map((stat) => (
              <div className="statistic" key={stat.label}>
                <dd>{stat.value}</dd>
                <dt>{stat.label}</dt>
                <Image src={assets.rules.stat} width={202} height={1} alt="" />
              </div>
            ))}
          </dl>
          <ButtonLink href="#locations">About Decofice</ButtonLink>
        </div>
      </section>
    </div>
  );
}
