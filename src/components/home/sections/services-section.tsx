"use client";

import Image from "next/image";
import { type CSSProperties, type ReactNode, useEffect, useRef, useState } from "react";
import { assets } from "@/config/assets";

const homeServicesImage = {
  src: assets.services,
  alt: "Timber-lined architecture set in a landscaped tropical garden",
};

type ServicesSectionProps = {
  heading?: ReactNode;
  label?: string;
  image?: { src: string; alt: string } | null;
  description?: string;
  className?: string;
  background?: "dark" | "light";
  architectureRises?: boolean;
  constructionLabel?: string;
  holdFinalFrame?: boolean;
};

export function ServicesSection({
  heading = "SERVICES",
  label = "Services",
  image = homeServicesImage,
  description = "Architecture, interior design, and construction.",
  className = "",
  background = "dark",
  architectureRises = true,
  constructionLabel = "SOLUTIONS",
  holdFinalFrame = false,
}: ServicesSectionProps = {}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  const [hoveredWord, setHoveredWord] = useState<string | null>(null);
  const finalHoldFraction = holdFinalFrame ? 0.24 : 0;

  useEffect(() => {
    const track = trackRef.current;
    const panel = panelRef.current;
    if (!track || !panel) return;

    let frame = 0;
    const updateProgress = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const bounds = track.getBoundingClientRect();
        const panelHeight = panel.getBoundingClientRect().height;
        const holdDistance = panelHeight * finalHoldFraction;
        const animationDistance = Math.max(1, bounds.height - panelHeight - holdDistance);
        const nextProgress = Math.min(1, Math.max(0, -bounds.top / animationDistance));
        setProgress((current) =>
          nextProgress > 0 && nextProgress < 1 && Math.abs(current - nextProgress) < 0.004
            ? current
            : nextProgress,
        );
      });
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, [finalHoldFraction]);

  const words = [
    { text: "ARCHITECTURE", className: "word-architecture", start: 0.06, end: 1 },
    { text: "INTERIOR", className: "word-interior", start: 0.26, end: 0.46 },
    { text: "DESIGN", className: "word-design", start: 0.43, end: 0.63 },
    { text: constructionLabel, className: "word-construction", start: 0.6, end: 0.82 },
  ];
  const photoClip = `inset(${progress * 14}% ${progress * 12}% round 4px)`;
  const serviceWords = words.map(({ text, className, start, end }) => {
    const reveal = Math.min(1, Math.max(0, (progress - start) / (end - start)));

    return (
      <span
        key={text}
        className={className}
        data-hovered={hoveredWord === text}
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") setHoveredWord(text);
        }}
        onPointerLeave={() => setHoveredWord(null)}
        style={{
          clipPath: `inset(0 ${100 - reveal * 100}% 0 0)`,
          ...(architectureRises && className === "word-architecture"
            ? { transform: `translate(-50%, ${(1 - progress) * 78}vh)` }
            : {}),
        }}
      >
        {text}
      </span>
    );
  });

  return (
    <div
      ref={trackRef}
      className={`services-scroll-track section-space ${className}`}
      style={{ "--services-final-hold": finalHoldFraction } as CSSProperties}
    >
      <section
        ref={panelRef}
        id="services"
        className="services-section relative overflow-hidden"
        aria-label={label}
        data-background={background}
      >
        {background === "light" && (
          <div
            className="service-words service-words--on-background font-sora font-bold"
            aria-hidden="true"
          >
            {serviceWords}
          </div>
        )}
        <div className="services-photo" style={{ clipPath: photoClip }}>
          {image && (
            <Image src={image.src} alt={image.alt} width={1440} height={960} sizes="100vw" />
          )}
          <div className="services-shade" />
        </div>
        <h2
          className="services-title font-sora font-semibold"
          style={{ opacity: Math.max(0, 1 - progress * 3) }}
        >
          {heading}
        </h2>
        <div
          className="service-words font-sora font-bold"
          aria-hidden="true"
          style={background === "light" ? { clipPath: photoClip } : undefined}
        >
          {serviceWords}
        </div>
        <p className="sr-only">{description}</p>
      </section>
    </div>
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
