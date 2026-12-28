"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import styles from "./farmhouse.module.css";

const locations = [
  "Chhatarpur",
  "Sainik Farms",
  "Westend Greens",
  "Sohna",
  "Golf Course Extension",
  "Manesar",
  "Noida",
  "Greater Noida",
  "Yamuna Expressway",
  "Faridabad",
  "Sonipat",
  "Delhi",
  "Gurugram",
  "Vrindavan",
  "Punjab",
  "Jaipur",
  "Chandigarh",
  "Dehradun",
  "Rudrapur",
  "Jim Corbett",
  "Bengaluru",
  "Hyderabad",
  "Mumbai",
  "Alibaug",
  "Pune",
  "Goa",
  "Kerala",
  "Madhya Pradesh",
] as const;

export function FarmhouseLocations({ image }: { image?: string }) {
  const [selected, setSelected] = useState<(typeof locations)[number]>(locations[0]);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const items = list.querySelectorAll("li");
    const updateDividers = () => {
      let previousTop = -1;
      for (const item of items) {
        const top = item.offsetTop;
        item.toggleAttribute("data-divider", top === previousTop);
        previousTop = top;
      }
    };

    const observer = new ResizeObserver(updateDividers);
    observer.observe(list);
    items.forEach((item) => observer.observe(item));
    updateDividers();
    return () => observer.disconnect();
  }, []);

  return (
    <section className={styles.locations} aria-labelledby="farmhouse-locations-title">
      {image && <Image src={image} alt="" fill sizes="100vw" className={styles.locationImage} />}
      <div className="content-container">
        <h2 id="farmhouse-locations-title">
          Farmhouses across
          <br className={styles.desktopBreak} /> Delhi NCR &amp; India
        </h2>
        <p className={styles.locationHighlight} aria-live="polite">
          Designing &amp; Building in <strong>{selected}</strong>
        </p>
        <ul ref={listRef} className={styles.locationList} aria-label="Farmhouse service areas">
          {locations.map((location) => (
            <li key={location}>
              <button
                type="button"
                aria-pressed={location === selected}
                onClick={() => setSelected(location)}
              >
                {location}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
