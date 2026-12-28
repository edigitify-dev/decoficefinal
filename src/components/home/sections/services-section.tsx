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
};

export function ServicesSection({
  heading = "SERVICES",
  label = "Services",
  image = homeServicesImage,
  description = "Architecture, interior design, and construction solutions.",
  className = "",
}: ServicesSectionProps = {}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let frame = 0;
    const updateProgress = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const bounds = track.getBoundingClientRect();
        const scrollDistance = Math.max(1, track.offsetHeight - window.innerHeight);
        const nextProgress = Math.min(1, Math.max(0, -bounds.top / scrollDistance));
        setProgress((current) =>
          Math.abs(current - nextProgress) < 0.004 ? current : nextProgress,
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
  }, []);

  const words = [
    { text: "ARCHITECTURE", className: "word-architecture", start: 0.06, end: 1 },
    { text: "INTERIOR", className: "word-interior", start: 0.26, end: 0.46 },
    { text: "DESIGN", className: "word-design", start: 0.43, end: 0.63 },
    { text: "SOLUTIONS", className: "word-construction", start: 0.6, end: 0.82 },
  ];

  return (
    <div
      ref={trackRef}
      className={`services-scroll-track section-space ${className}`}
      style={{ "--services-progress": progress } as CSSProperties}
    >
      <section
        id="services"
        className="services-section relative overflow-hidden"
        aria-label={label}
      >
        <div
          className="services-photo"
          style={{
            clipPath: `inset(${progress * 14}% ${progress * 12}% round 4px)`,
          }}
        >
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
        <div className="service-words font-sora font-bold" aria-hidden="true">
          {words.map(({ text, className, start, end }) => {
            const reveal = Math.min(1, Math.max(0, (progress - start) / (end - start)));
            return (
              <span
                key={text}
                className={className}
                style={{
                  clipPath: `inset(0 ${100 - reveal * 100}% 0 0)`,
                  ...(text === "ARCHITECTURE"
                    ? { transform: `translate(-50%, ${(1 - progress) * 78}vh)` }
                    : {}),
                }}
              >
                {text}
              </span>
            );
          })}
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
