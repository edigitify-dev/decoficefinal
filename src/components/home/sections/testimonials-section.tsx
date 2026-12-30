"use client";

import Image from "next/image";
import { useRef } from "react";
import { assets } from "@/config/assets";
import { testimonials } from "@/data/home";

const clientCollageImages = [
  "/client/Advisory%206.jpg",
  "/client/Centrix%205.jpg",
  "/client/Chrys%204.jpg",
  "/client/Confidential%201.jpg",
  "/client/Cybrosys%206.jpg",
  "/client/Elemental%209.jpg",
  "/client/Naik%205.jpg",
  "/client/Pramukh%202.jpg",
] as const;

function Chevron({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={direction === "right" ? "rotate-180" : undefined}
    >
      <path
        d="m20 6-10 10 10 10"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function TestimonialsSection() {
  const trackRef = useRef<HTMLUListElement>(null);

  const scrollByCard = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;

    const firstCard = track.querySelector<HTMLElement>(".testimonial-card");
    const gap = Number.parseFloat(getComputedStyle(track).columnGap || "0") || 0;
    const step = firstCard ? firstCard.offsetWidth + gap : track.clientWidth * 0.8;
    const maxScroll = track.scrollWidth - track.clientWidth;

    if (direction === 1 && track.scrollLeft >= maxScroll - 4) {
      track.scrollTo({ left: 0, behavior: "smooth" });
      return;
    }
    if (direction === -1 && track.scrollLeft <= 4) {
      track.scrollTo({ left: maxScroll, behavior: "smooth" });
      return;
    }

    track.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  return (
    <section
      className="testimonials-section section-space relative overflow-hidden"
      aria-labelledby="testimonials-title"
    >
      <div className="testimonial-mosaic" aria-hidden="true">
        {clientCollageImages.map((src, index) => (
          <span key={src} className={`mosaic-tile mosaic-tile--${index}`}>
            <Image
              src={src}
              alt=""
              fill
              sizes="13vw"
              className="object-cover"
            />
          </span>
        ))}
      </div>
      <h2 id="testimonials-title" className="display-heading text-center">
        What Our Office
        <br />
        Clients Say
      </h2>
      <div className="testimonial-carousel">
        <button
          type="button"
          className="testimonial-nav testimonial-nav--prev"
          onClick={() => scrollByCard(-1)}
          aria-label="Previous testimonial"
        >
          <Chevron direction="left" />
        </button>
        <ul ref={trackRef} className="testimonial-grid">
          {testimonials.map((item) => (
            <li key={item.name} className="testimonial-card">
              <figure>
                <div className="rating-stars">
                  <Image src={assets.stars} width={73} height={24} alt="5 out of 5 stars" />
                </div>
                <blockquote>{item.text}</blockquote>
                <figcaption className="flex items-end">
                  <Image
                    src={item.image}
                    width={40}
                    height={40}
                    alt=""
                    unoptimized
                    className="testimonial-avatar"
                  />
                  <div>
                    <strong>{item.name}</strong>
                    <span>{item.location}</span>
                  </div>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <button
          type="button"
          className="testimonial-nav testimonial-nav--next"
          onClick={() => scrollByCard(1)}
          aria-label="Next testimonial"
        >
          <Chevron direction="right" />
        </button>
      </div>
    </section>
  );
}
