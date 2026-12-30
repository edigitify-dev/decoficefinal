"use client";

import Image from "next/image";
import { useState } from "react";

const promises = [
  {
    title: "One team, design to handover",
    description:
      "Decofice brings together architecture, design and development to create spaces that are thoughtful in their conception, purposeful in their function and lasting in their impact. Decofice is an integrated design and development company bringing.",
  },
  {
    title: "Clear scope, clear costs",
    description:
      "A clearly defined brief, agreed scope and transparent costs keep everyone aligned from the start. Changes are discussed together before the next step.",
  },
  {
    title: "Specialists where they matter",
    description:
      "Architects, designers and specialist partners bring their expertise to the details that make a space work, from the first drawing to the final finish.",
  },
  {
    title: "Every handover teaches the next",
    description:
      "Every completed space offers something to learn. Those lessons inform how we plan, design and build the next project.",
  },
] as const;

export function PromiseSection({ image }: { image?: string }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <section
      id="our-promise"
      className="grid items-center gap-8 px-(--gutter) pt-16 pb-16 md:grid-cols-[308fr_458fr_412fr] md:gap-[2.777778vw] md:px-[6.25vw] md:pt-[8.333333vw] md:pb-[6.25vw]"
      aria-labelledby="promise-title"
    >
      <h2
        id="promise-title"
        className="font-sora text-[44px] leading-[1.2] font-bold md:self-start md:pt-[6.388889vw] md:text-[clamp(36px,4.444444vw,85px)] md:leading-[1.25]"
      >
        One
        <br />
        Team.
        <br />
        One
        <br />
        Promise
      </h2>

      <div className="min-w-0 space-y-5 md:space-y-[1.388889vw]">
        {promises.map(({ title, description }, index) => {
          const isActive = activeIndex === index;
          return (
            <div
              key={title}
              onMouseEnter={() => setActiveIndex(index)}
              onMouseLeave={(event) => {
                if (!event.currentTarget.contains(document.activeElement)) {
                  setActiveIndex((currentIndex) =>
                    currentIndex === index ? null : currentIndex,
                  );
                }
              }}
            >
              <h3>
                <button
                  type="button"
                  id={`promise-trigger-${index}`}
                  aria-expanded={isActive}
                  aria-controls={`promise-panel-${index}`}
                  onFocus={() => setActiveIndex(index)}
                  onClick={() => setActiveIndex(index)}
                  className={`flex w-full items-baseline gap-3 text-left font-sora font-bold transition-colors duration-500 ease-in-out hover:text-ink motion-reduce:transition-none md:gap-[1.666667vw] ${isActive ? "text-ink" : "text-[#b6b6b6]"}`}
                >
                  <span className="shrink-0 text-[28px] leading-[1.25] md:text-[clamp(20px,2.222222vw,42px)]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-base leading-[1.4] md:text-[clamp(13px,1.666667vw,32px)] md:whitespace-nowrap">
                    {title}
                  </span>
                </button>
              </h3>
              <div
                id={`promise-panel-${index}`}
                role="region"
                aria-labelledby={`promise-trigger-${index}`}
                aria-hidden={!isActive}
                inert={!isActive}
                className={`grid transition-[grid-template-rows,opacity] duration-500 ease-in-out motion-reduce:transition-none ${isActive ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
              >
                <div className="min-h-0 overflow-hidden">
                  <p className="pt-4 text-base leading-normal md:pt-[1.111111vw] md:pr-[2.083333vw] md:text-[clamp(11px,1.180556vw,22px)] md:leading-[1.411765]">
                    {description}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="relative aspect-[412/556] bg-[#d8dad6]">
        {image && (
          <Image
            src={image}
            alt="A landscaped walkway framed by warm timber architecture"
            fill
            className="object-cover"
            sizes="(max-width: 767px) calc(100vw - 48px), 29vw"
          />
        )}
      </div>
    </section>
  );
}
