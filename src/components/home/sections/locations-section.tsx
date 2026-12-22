import Image from "next/image";
import { assets } from "@/config/assets";
import { countries, indianCities } from "@/data/home";

const mapLocations = [
  {
    name: "Canada",
    x: 584,
    y: 331,
    height: 150,
    src: assets.mapPins.canada,
    labelX: 589.5,
    labelY: 309,
  },
  {
    name: "USA",
    x: 621,
    y: 552,
    height: 172,
    src: assets.mapPins.usa,
    labelX: 627.5,
    labelY: 730,
    reverse: true,
  },
  { name: "UK", x: 878, y: 439, height: 70, src: assets.mapPins.uk, labelX: 883.5, labelY: 416 },
  {
    name: "Saudi Arabia",
    x: 1003,
    y: 592,
    height: 150,
    src: assets.mapPins.saudi,
    labelX: 1010.5,
    labelY: 748,
    reverse: true,
  },
  {
    name: "UAE",
    x: 1034,
    y: 598,
    height: 48,
    src: assets.mapPins.uae,
    labelX: 1039,
    labelY: 646,
    reverse: true,
  },
  {
    name: "India",
    x: 1088,
    y: 315,
    height: 289,
    src: assets.mapPins.long,
    labelX: 1093.5,
    labelY: 294,
    reverse: true,
  },
  {
    name: "Singapore",
    x: 1149,
    y: 657,
    height: 79,
    src: assets.mapPins.singapore,
    labelX: 1154,
    labelY: 740,
    reverse: true,
  },
  {
    name: "Indonesia",
    x: 1184,
    y: 374,
    height: 289,
    src: assets.mapPins.long,
    labelX: 1189.5,
    labelY: 353,
    reverse: true,
  },
  {
    name: "Australia",
    x: 1228,
    y: 724,
    height: 79,
    src: assets.mapPins.singapore,
    labelX: 1233.5,
    labelY: 807,
    reverse: true,
  },
];

export function LocationsSection() {
  return (
    <section
      id="locations"
      className="locations-section section-space relative overflow-hidden"
      aria-labelledby="locations-title"
    >
      <div className="section-heading content-container grid">
        <h2 id="locations-title" className="display-heading">
          Architecture &amp; Design Across India And Beyond
        </h2>
        <p>
          Decofice delivers architecture, interior design and turnkey construction across 18 Indian
          cities, with design consultation for homeowners worldwide.
        </p>
      </div>
      <div className="location-lists">
        <div>
          <h3>
            INDIA -<br />
            Design &amp; Turnkey Construction
          </h3>
          <Image src={assets.rules.india} width={371} height={1} alt="" />
          <div className="city-columns grid grid-cols-3">
            {indianCities.map((column, i) => (
              <ul key={i}>
                {column.map((city) => (
                  <li key={city}>{city}</li>
                ))}
              </ul>
            ))}
          </div>
        </div>
        <div className="worldwide-list">
          <h3>
            WORLDWIDE -<br />
            Design Consultation
          </h3>
          <Image src={assets.rules.worldwide} width={264} height={1} alt="" />
          <div className="city-columns grid grid-cols-2">
            {countries.map((column, i) => (
              <ul key={i}>
                {column.map((country) => (
                  <li key={country}>{country}</li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
      <div className="world-map">
        <Image
          src={assets.map}
          width={965}
          height={523}
          alt="World map showing Decofice’s design consultation locations"
          sizes="(max-width: 767px) 100vw, 68vw"
        />
      </div>
      <div className="map-annotations" aria-hidden="true">
        {mapLocations.map((location) => (
          <div key={location.name}>
            <Image
              src={location.src}
              alt=""
              width={12}
              height={location.height}
              className={location.reverse ? "map-pin reversed" : "map-pin"}
              style={{ left: `${(location.x / 1440) * 100}%`, top: location.y }}
            />
            <span
              className="map-label"
              style={{ left: `${(location.labelX / 1440) * 100}%`, top: location.labelY }}
            >
              {location.name}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
