"use client";

import Image from "next/image";
import { useState, type KeyboardEvent } from "react";
import type { ProjectPhoto } from "@/data/project-details";

type FeaturedPhoto = ProjectPhoto & { title: string; description: string };
type ProjectGalleryProps = { title: string } & (
  | { layout?: "project"; photos: readonly ProjectPhoto[] }
  | { layout: "feature"; photos: readonly FeaturedPhoto[] }
);

export function ProjectGallery(props: ProjectGalleryProps) {
  const { title, photos } = props;
  const features = props.layout === "feature" ? props.photos : null;
  const [activeIndex, setActiveIndex] = useState(0);
  const lastIndex = photos.length - 1;

  function showPhoto(index: number) {
    setActiveIndex(Math.max(0, Math.min(index, lastIndex)));
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      showPhoto(activeIndex - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      showPhoto(activeIndex + 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      showPhoto(0);
    } else if (event.key === "End") {
      event.preventDefault();
      showPhoto(lastIndex);
    }
  }

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={`${title} photo gallery`}
      onKeyDown={handleKeyDown}
      className={features ? "mt-4 min-w-0 md:mt-[3.055556vw]" : "mt-6 min-w-0 sm:mt-[1.388889vw]"}
    >
      {features && (
        <div
          role="group"
          aria-label="Choose a feature"
          className="content-container mb-5 flex flex-wrap gap-2 md:mb-[2.777778vw] md:gap-[0.694444vw]"
        >
          {features.map((feature, index) => (
            <button
              key={feature.title}
              type="button"
              aria-pressed={activeIndex === index}
              onClick={() => showPhoto(index)}
              className="rounded-full bg-white px-3 py-2 text-xs leading-none transition-colors hover:bg-white/60 aria-pressed:bg-ink aria-pressed:text-paper md:px-[1.388889vw] md:py-[0.833333vw] md:text-[1.111111vw]"
            >
              {feature.title}
            </button>
          ))}
        </div>
      )}
      <div
        className={
          features
            ? "relative min-h-[350px] overflow-hidden bg-[#d8dad6] md:aspect-[1440/684] md:min-h-0"
            : "relative aspect-[4/3] overflow-hidden bg-[#d8dad6] sm:aspect-[1248/648]"
        }
      >
        {photos.map((photo, index) => (
          <div
            key={photo.alt}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${photos.length}`}
            aria-hidden={index !== activeIndex}
            className={`absolute inset-0 transition-opacity duration-500 ease-in-out motion-reduce:transition-none ${features ? "bg-gradient-to-br from-[#aeb8ac] to-[#657265]" : "bg-[#d8dad6]"} ${index === activeIndex ? "opacity-100" : "pointer-events-none opacity-0"}`}
          >
            {photo.src && (
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                preload={!features && index === 0}
                className={`${photo.fit === "contain" ? "object-contain" : "object-cover"} object-center`}
                sizes={features ? "100vw" : "(max-width: 639px) calc(100vw - 48px), 86.666667vw"}
              />
            )}
          </div>
        ))}

        {features && (
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent px-(--gutter) pt-20 pb-[72px] text-paper md:pt-[15.277778vw] md:pb-[8.333333vw]"
            aria-live="polite"
          >
            <div className="grid gap-2 md:grid-cols-[minmax(0,1fr)_36.666667vw] md:items-end md:gap-[3.333333vw]">
              <h3 className="font-cormorant text-[32px] leading-none font-bold md:text-[4.444444vw]">
                {features[activeIndex].title}
              </h3>
              <p className="max-w-[420px] text-sm leading-[1.25] md:max-w-none md:text-[1.388889vw]">
                {features[activeIndex].description}
              </p>
            </div>
          </div>
        )}
        <div
          className={`absolute inset-x-0 bottom-0 flex items-center justify-between text-paper ${features ? "px-(--gutter) pb-4 md:pb-[2.5vw]" : "bg-gradient-to-t from-black/50 to-transparent px-4 pt-8 pb-3 sm:px-[1.111111vw] sm:pt-[4.166667vw] sm:pb-[1.111111vw]"}`}
        >
          <p
            role="status"
            aria-live="polite"
            aria-atomic="true"
            className="text-xs leading-none sm:text-[1.111111vw]"
          >
            {String(activeIndex + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}
          </p>
          <div className="flex gap-2 sm:gap-[0.833333vw]">
            <button
              type="button"
              aria-label="Previous photo"
              onClick={() => showPhoto(activeIndex - 1)}
              disabled={activeIndex === 0}
              className="flex size-10 items-center justify-center rounded-full bg-paper/50 transition-colors hover:bg-paper/70 disabled:cursor-default disabled:opacity-30 sm:size-[2.777778vw]"
            >
              <svg
                aria-hidden="true"
                className="size-4 sm:size-[1.111111vw]"
                viewBox="0 0 16 16"
                fill="none"
              >
                <path
                  d="m10 4-4 4 4 4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <button
              type="button"
              aria-label="Next photo"
              onClick={() => showPhoto(activeIndex + 1)}
              disabled={activeIndex === lastIndex}
              className="flex size-10 items-center justify-center rounded-full bg-paper/50 transition-colors hover:bg-paper/70 disabled:cursor-default disabled:opacity-30 sm:size-[2.777778vw]"
            >
              <svg
                aria-hidden="true"
                className="size-4 sm:size-[1.111111vw]"
                viewBox="0 0 16 16"
                fill="none"
              >
                <path
                  d="m6 4 4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {!features && photos.length > 1 && (
        <div
          role="group"
          aria-label="Choose a project photo"
          className="mt-2 flex gap-2 overflow-x-auto overscroll-x-contain [scrollbar-width:none] sm:mt-[0.555556vw] sm:gap-[0.555556vw] [&::-webkit-scrollbar]:hidden"
        >
          {photos.slice(1).map((photo, index) => (
            <button
              key={photo.alt}
              type="button"
              aria-label={`Show photo ${index + 2} of ${photos.length}`}
              aria-pressed={activeIndex === index + 1}
              onClick={() => showPhoto(index + 1)}
              className="relative aspect-[280/148] w-[48%] shrink-0 overflow-hidden bg-[#d8dad6] transition-opacity hover:opacity-80 focus-visible:outline-offset-[-3px] sm:w-[22.222222%]"
            >
              {photo.src && (
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  className={photo.fit === "contain" ? "object-contain" : "object-cover"}
                  sizes="(max-width: 639px) 44vw, 19.259259vw"
                />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
