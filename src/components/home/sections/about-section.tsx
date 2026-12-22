"use client";

import Image from "next/image";
import { useState } from "react";
import { assets } from "@/config/assets";
import { statistics } from "@/data/home";
import { ButtonLink } from "@/components/ui/button-link";

export function AboutSection({ initialExpanded = false }: { initialExpanded?: boolean }) {
  const [expanded, setExpanded] = useState(initialExpanded);

  return (
    <section
      id={initialExpanded ? "about-details" : "about"}
      className={`about-section relative overflow-hidden ${expanded ? "is-expanded" : ""}`}
      aria-label="About Decofice"
    >
      <button
        className="panel-trigger"
        type="button"
        aria-label={expanded ? "Show about introduction" : "Show more about Decofice"}
        aria-expanded={expanded}
        onClick={() => setExpanded(!expanded)}
      />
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
      <div className="about-details" aria-hidden={!expanded} inert={!expanded}>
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
  );
}
