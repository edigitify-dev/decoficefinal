import Image from "next/image";
import { assets } from "@/config/assets";
import { SiteHeader } from "@/components/layout/site-header";
import { ButtonLink } from "@/components/ui/button-link";

export function HeroSection() {
  return (
    <section
      id="home"
      className="hero-section relative overflow-hidden text-white"
      aria-labelledby="hero-title"
    >
      <div className="hero-background" aria-hidden="true">
        <Image
          src={assets.heroPool}
          alt=""
          width={1440}
          height={920}
          className="hero-pool"
          preload
          sizes="100vw"
          unoptimized
        />
        <Image
          src={assets.heroSky}
          alt=""
          width={1440}
          height={920}
          className="hero-sky"
          preload
          sizes="100vw"
          unoptimized
        />
      </div>
      <div className="hero-shade" />
      <SiteHeader />
      <div className="hero-content relative text-center">
        <h1 id="hero-title">
          <span className="hero-heading block font-sora font-bold">We Shape Spaces.</span>
          <span className="hero-serif block font-cormorant">You Shape The Experience.</span>
        </h1>
        <p className="hero-description mx-auto">
          Architects and interior designers for bespoke luxury homes, resorts and workplaces,
          designed worldwide and built turnkey across India.
        </p>
        <div className="hero-actions flex items-center justify-center">
          <ButtonLink href="#contact">Submit Your Enquiry</ButtonLink>
          <ButtonLink href="#projects" variant="outline" arrow={false}>
            Explore Projects
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
