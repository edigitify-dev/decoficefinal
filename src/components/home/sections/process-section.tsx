import Image from "next/image";
import { assets } from "@/config/assets";
import { philosophy } from "@/data/home";

export function ProcessSection() {
  return (
    <section
      className="process-section section-space relative overflow-hidden bg-ink text-paper"
      aria-labelledby="process-title"
    >
      <div className="content-container relative">
        <h2 className="display-heading" id="process-title">
          The process
          <br />
          From Idea to Reality
        </h2>
        <div className="process-description">
          <p className="process-number font-sora font-bold text-brand">01</p>
          <h3 className="font-cormorant font-bold">Discover</h3>
          <p>
            Decofice is an integrated design and development company bringing architecture,
            planning, construction and execution together.
          </p>
        </div>
      </div>
      <div className="process-arc" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((index) => (
          <span key={index} className={`process-tile process-tile--${index}`} />
        ))}
      </div>
    </section>
  );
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
