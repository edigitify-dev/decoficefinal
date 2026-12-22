import Image from "next/image";
import { assets } from "@/config/assets";
import { philosophy } from "@/data/home";
import { ProcessTimeline } from "./process-timeline";

export function ProcessSection() {
  return <ProcessTimeline />;
}

export function PhilosophySection() {
  return (
    <section
      className="philosophy-section relative overflow-hidden bg-ink text-paper"
      aria-label="Our approach to design"
    >
      <Image
        src={assets.philosophy}
        width={1440}
        height={920}
        sizes="100vw"
        alt="Contemporary resort architecture illuminated at dusk"
        className="philosophy-background"
      />
      <div className="philosophy-shade" />
      <div className="philosophy-grid grid grid-cols-3 content-container relative">
        {philosophy.map((item, index) => (
          <article key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            {index < 2 && (
              <Image
                src={assets.rules.philosophy}
                width={115}
                height={1}
                alt=""
                className="philosophy-divider"
              />
            )}
          </article>
        ))}
      </div>
      <blockquote className="philosophy-quote relative">
        <span className="quote-mark font-cormorant" aria-hidden="true">
          “
        </span>
        <p className="font-sora">
          Every considered home begins with a considered approach to design.
        </p>
        <footer>
          <strong>Architecture Team</strong>
          <br />
          Decofice
        </footer>
      </blockquote>
    </section>
  );
}
