import Image from "next/image";
import { assets } from "@/config/assets";

export function TestimonialsSection() {
  return (
    <section
      className="testimonials-section section-space relative overflow-hidden"
      aria-labelledby="testimonials-title"
    >
      <div className="testimonial-mosaic" aria-hidden="true">
        {Array.from({ length: 8 }, (_, index) => (
          <span key={index} className={`mosaic-tile mosaic-tile--${index}`} />
        ))}
      </div>
      <h2 id="testimonials-title" className="display-heading text-center">
        What Our Office
        <br />
        Clients Say
      </h2>
      <div className="testimonial-grid grid grid-cols-3">
        {[0, 1, 2].map((index) => (
          <figure key={index}>
            <div className="rating-stars">
              <Image src={assets.stars} width={73} height={24} alt="5 out of 5 stars" />
            </div>
            <blockquote>
              Pay in phases tied to project milestones, not large lump sums upfront.
            </blockquote>
            <figcaption className="flex items-end">
              <Image src={assets.avatar} width={40} height={40} alt="" />
              <div>
                <strong>Raju S.</strong>
                <span>Founder - Spyne</span>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
