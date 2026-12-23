import Image from "next/image";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { ContactSection } from "@/components/home/sections/contact-section";
import { ArrowUp } from "@/components/ui/button-link";
import { PromiseSection } from "./promise-section";
import { GrowthSection } from "./growth-section";
import { TeamsSection } from "./teams-section";
import { PrinciplesSection } from "./principles-section";
import { ResponsibilitySection } from "./responsibility-section";

const statistics = [
  { value: "228+", label: "Projects Delivered" },
  { value: "38+", label: "Active Projects" },
  { value: "18+", label: "Cities of Operation" },
  { value: "11+", label: "Countries for Design" },
] as const;

type AboutPageProps = {
  heroImage?: string;
  storyImage?: string;
  promiseImage?: string;
  growthImage?: string;
};

export function AboutPage({ heroImage, storyImage, promiseImage, growthImage }: AboutPageProps) {
  return (
    <div className="bg-paper">
      <a
        className="fixed top-3 left-3 z-50 -translate-y-[180%] bg-paper px-5 py-3 text-ink focus:translate-y-0"
        href="#main-content"
      >
        Skip to content
      </a>
      <main id="main-content">
        <section
          className="relative isolate h-[90svh] min-h-[680px] text-paper md:h-[63.888889vw] md:min-h-[600px]"
          aria-labelledby="about-title"
        >
          <div
            className="absolute inset-0 -z-10 overflow-hidden bg-[linear-gradient(165deg,#4b5f77_0%,#7c8c9d_48%,#c8c9ca_100%)]"
            aria-hidden="true"
          >
            {heroImage && (
              <Image
                src={heroImage}
                alt=""
                fill
                preload
                sizes="100vw"
                className="object-cover object-center"
              />
            )}
            <div className="absolute inset-0 bg-[linear-gradient(180deg,#0008,#0000_80%)]" />
          </div>
          <SiteHeader
            sectionBaseHref="/"
            contactHref="#contact"
            activeHref="/about-us"
            appearance="about"
          />
          <div className="relative px-6 pt-[180px] text-center md:pt-[15.625vw]">
            <p className="text-[11px] leading-normal tracking-[0.15em] uppercase md:text-[clamp(8px,0.833333vw,16px)]">
              About Decofice
            </p>
            <h1 id="about-title" className="mt-6 md:mt-[1.666667vw]">
              <span className="block font-cormorant text-[clamp(46px,11.8vw,78px)] leading-[1.1] font-normal md:text-[clamp(56px,6.666667vw,128px)] md:leading-none">
                Rooted In India.
              </span>
              <span className="mx-auto mt-2 block max-w-[530px] font-sora text-[clamp(28px,7.2vw,48px)] leading-[1.2] font-bold md:mt-0 md:max-w-none md:text-[clamp(36px,4.444444vw,85px)] md:leading-[1.125]">
                Designing for the World
              </span>
            </h1>
            <p className="mx-auto mt-7 max-w-[460px] text-[15px] leading-normal md:mt-[2.222222vw] md:max-w-[54.166667vw] md:text-[clamp(13px,1.388889vw,26px)] md:leading-[1.3]">
              Architects, designers and builders who believe a well-made space quietly shapes a
              life: where a family gathers, how a team works, what a traveller remembers.
            </p>
            <a
              href="#our-story"
              className="relative z-20 mt-7 inline-flex h-12 shrink-0 items-center justify-center gap-2.5 rounded-lg bg-brand px-5 py-3 font-open-sans text-sm leading-6 font-semibold whitespace-nowrap transition-colors hover:bg-[#1c7b49] md:mt-[2.222222vw] md:h-[3.333333vw] md:gap-[0.694444vw] md:rounded-[0.555556vw] md:px-[1.944444vw] md:py-[0.833333vw] md:text-[1.111111vw] md:leading-normal [&_svg]:-rotate-45 md:[&_svg]:size-[1.666667vw]"
            >
              Our Story
              <ArrowUp />
            </a>
          </div>
        </section>

        <section
          id="our-story"
          className="scroll-mt-8 pt-16 pb-10 md:pt-[10.555556vw] md:pb-[3.333333vw]"
          aria-labelledby="story-title"
        >
          <div className="mx-(--gutter) grid grid-cols-1 items-start gap-8 md:grid-cols-[292fr_506fr_290fr] md:gap-[5.416667vw]">
            <h2
              id="story-title"
              className="font-sora text-[44px] leading-[1.2] font-bold md:text-[clamp(36px,4.444444vw,85px)] md:leading-[1.25]"
            >
              Still Day
              <br />
              One For
              <br />
              Us
            </h2>
            <div className="relative aspect-[506/718] bg-[#d8dad6]">
              {storyImage && (
                <Image
                  className="object-cover"
                  src={storyImage}
                  alt="A planted courtyard and entrance to a thoughtfully designed home"
                  fill
                  sizes="(max-width: 767px) calc(100vw - 48px), 35.14vw"
                />
              )}
            </div>
            <div className="text-base leading-normal md:text-[clamp(11px,1.180556vw,22px)] md:leading-[1.411765] [&>div+div]:mt-6 md:[&>div+div]:mt-[1.666667vw] [&_h3]:mb-5 [&_h3]:text-2xl [&_h3]:leading-normal [&_h3]:font-semibold md:[&_h3]:mb-[2.083333vw] md:[&_h3]:text-[clamp(16px,1.666667vw,32px)] [&_p+p]:mt-6 md:[&_p+p]:mt-[1.666667vw]">
              <div>
                <h3>Our Story</h3>
                <p>
                  Architecture, interiors and construction under one roof, so the people who imagine
                  a space are the people who build it. Nothing gets lost between the drawing and the
                  doorway.
                </p>
                <p>
                  Every home, workplace and resort we have built has taught us the same thing: the
                  details people feel every day matter most. The light at dusk, a door that closes
                  just right, a courtyard that stays cool in May.
                </p>
              </div>
              <div>
                <h3>Our Mission</h3>
                <p>
                  To create spaces of lasting quality that make everyday life a little better for
                  the people who live and work in them.
                </p>
              </div>
              <div>
                <h3>Our Vision</h3>
                <p>
                  To help shape the India of tomorrow, one well-built home, workplace and
                  destination at a time.
                </p>
              </div>
            </div>
          </div>

          <dl
            className="mx-4 mt-14 grid grid-cols-2 gap-y-9 text-brand md:mx-[2.222222vw] md:mt-[8.055556vw] md:grid-cols-4"
            aria-label="Decofice in numbers"
          >
            {statistics.map(({ value, label }, index) => (
              <div
                className="relative flex flex-col-reverse items-center justify-end gap-2 px-2 text-center md:gap-[0.555556vw] md:px-0"
                key={label}
              >
                {index > 0 && (
                  <span
                    aria-hidden="true"
                    className={`absolute top-0 left-0 h-[76px] w-px bg-brand/40 md:h-[7.916667vw] ${index === 2 ? "hidden md:block" : ""}`}
                  />
                )}
                <dt className="font-open-sans text-[11px] leading-normal uppercase md:text-[clamp(11px,1.25vw,24px)]">
                  {label}
                </dt>
                <dd className="font-open-sans text-[clamp(42px,12.3vw,64px)] leading-[1.2] font-bold tracking-[-0.01em] md:text-[clamp(48px,5.555556vw,106px)]">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </section>
        <PromiseSection image={promiseImage} />
        <GrowthSection image={growthImage} />
        <TeamsSection />
        <PrinciplesSection />
        <ResponsibilitySection />
        <ContactSection />
      </main>
      <SiteFooter sectionBaseHref="/" />
    </div>
  );
}
