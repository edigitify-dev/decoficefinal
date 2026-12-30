"use client";

import Image from "next/image";
import { useState } from "react";
import { assets } from "@/config/assets";

type DesignStyle = {
  name: string;
  image: string | null;
};

const styleRows: DesignStyle[][] = [
  [
    { name: "Modern", image: null },
    { name: "Contemporary", image: null },
    { name: "Minimalist", image: null },
    { name: "Japanese Inspired", image: null },
    { name: "Tropical", image: null },
  ],
  [
    { name: "Vernacular", image: null },
    { name: "Traditional Indian", image: null },
    { name: "Classic", image: null },
    { name: "Rustic", image: null },
  ],
];

export function DesignStylesSection() {
  const [hoveredStyle, setHoveredStyle] = useState<DesignStyle | null>(null);
  const [focusedStyle, setFocusedStyle] = useState<DesignStyle | null>(null);
  const [selectedStyle, setSelectedStyle] = useState<DesignStyle | null>(null);
  const previewedStyle = hoveredStyle ?? focusedStyle;
  const activeStyle = previewedStyle ?? selectedStyle;

  return (
    <section
      className="design-styles-section section-space relative overflow-hidden text-paper"
      aria-labelledby="styles-title"
    >
      <Image
        src={assets.stylesUnderlay}
        alt=""
        width={1476}
        height={984}
        className="styles-underlay"
        sizes="100vw"
      />
      <Image
        src={assets.styles}
        alt="A traditional Indian courtyard with carved stone columns and a garden"
        aria-hidden={Boolean(activeStyle?.image)}
        width={1440}
        height={1080}
        className="styles-background"
        sizes="100vw"
      />
      {styleRows
        .flat()
        .map(
          (style) =>
            style.image && (
              <Image
                key={style.name}
                src={style.image}
                alt=""
                fill
                sizes="100vw"
                className="styles-preview"
                data-active={activeStyle === style}
              />
            ),
        )}
      <div className="styles-shade" />
      <div className="styles-content relative text-center">
        <h2 id="styles-title" className="display-heading">
          Every style, designed with intent.
        </h2>
        <p>
          Decofice is a design-focused brand: every project starts with design, and every decision
          serves it.
        </p>
        <div className="style-rows">
          {styleRows.map((row) => (
            <ul key={row[0].name} className="flex flex-wrap items-center justify-center">
              {row.map((style, index) => (
                <li key={style.name} className="flex items-center">
                  <button
                    type="button"
                    className="style-trigger"
                    data-previewing={previewedStyle === style}
                    aria-pressed={selectedStyle === style}
                    onPointerEnter={(event) => {
                      if (event.pointerType === "mouse") setHoveredStyle(style);
                    }}
                    onPointerLeave={() => setHoveredStyle(null)}
                    onFocus={(event) => {
                      if (event.currentTarget.matches(":focus-visible")) setFocusedStyle(style);
                    }}
                    onBlur={() => setFocusedStyle(null)}
                    onClick={() => setSelectedStyle(style)}
                  >
                    <span className="style-trigger-label">{style.name}</span>
                    <span className="style-trigger-sizer" aria-hidden="true">
                      {style.name}
                    </span>
                  </button>
                  {index < row.length - 1 && (
                    <Image
                      src={assets.rules.style}
                      alt=""
                      width={22}
                      height={1}
                      className="style-divider"
                    />
                  )}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
