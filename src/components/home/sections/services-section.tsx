"use client";

import Image from "next/image";
import { useState } from "react";
import { assets } from "@/config/assets";

export function ServicesSection() {
  const [expanded, setExpanded] = useState(false);
  return (
    <section
      id="services"
      className={`services-section section-space relative overflow-hidden ${expanded ? "is-expanded" : ""}`}
      aria-label="Services"
    >
      <button
        type="button"
        className="panel-trigger"
        aria-label={expanded ? "Collapse service disciplines" : "Reveal service disciplines"}
        aria-expanded={expanded}
        onClick={() => setExpanded(!expanded)}
      />
      <div className="services-photo">
        <Image
          src={assets.services}
          alt="Timber-lined architecture set in a landscaped tropical garden"
          width={1440}
          height={960}
          sizes="100vw"
        />
        <div className="services-shade" />
      </div>
      <h2 className="services-title font-sora font-semibold">SERVICES</h2>
      <div className="service-words font-sora font-bold" aria-hidden={!expanded}>
        <span className="word-architecture">ARCHITECTURE</span>
        <span className="word-interior">INTERIOR</span>
        <span className="word-design">DESIGN</span>
        <span className="word-construction">CONSTRUCTION</span>
      </div>
    </section>
  );
}

export function ConsultationSection() {
  return (
    <section className="consultation-section" aria-label="Specialist consultations">
      {[
        "Vastu Consultation",
        "MEP Consultation",
        "HVAC Consultation",
        "Structural Consultation",
      ].map((service) => (
        <a key={service} href="#contact" className="consultation-row">
          <span>{service}</span>
          <Image src={assets.rules.consultation} width={1440} height={1} alt="" />
        </a>
      ))}
    </section>
  );
}
