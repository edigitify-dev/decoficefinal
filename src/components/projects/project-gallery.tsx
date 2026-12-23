"use client";

import Image from "next/image";
import { useState, type KeyboardEvent } from "react";
import type { ProjectPhoto } from "@/data/project-details";

export function ProjectGallery({
  title,
  photos,
}: {
  title: string;
  photos: readonly ProjectPhoto[];
}) {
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
      className="mt-6 min-w-0 sm:mt-[1.388889vw]"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-[#d8dad6] sm:aspect-[1248/648]">
        {photos.map((photo, index) => (
          <div
            key={photo.alt}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${photos.length}`}
            aria-hidden={index !== activeIndex}
            className={`absolute inset-0 bg-[#d8dad6] transition-opacity duration-500 ease-in-out motion-reduce:transition-none ${index === activeIndex ? "opacity-100" : "pointer-events-none opacity-0"}`}
          >
            {photo.src && (
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                preload={index === 0}
                className={`${photo.fit === "contain" ? "object-contain" : "object-cover"} object-center`}
                sizes="(max-width: 639px) calc(100vw - 48px), 86.666667vw"
              />
            )}
          </div>
        ))}

        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/50 to-transparent px-4 pt-8 pb-3 text-paper sm:px-[1.111111vw] sm:pt-[4.166667vw] sm:pb-[1.111111vw]">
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

      {photos.length > 1 && (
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
