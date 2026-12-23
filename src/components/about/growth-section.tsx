import Image from "next/image";

const philosophy = [
  "Lead with Integrity",
  "Put planet first",
  "Simplify everything",
  "Take pride in ownership",
] as const;

export function GrowthSection({ image }: { image?: string }) {
  return (
    <section
      id="our-growth"
      className="relative isolate bg-[#3f4543] px-(--gutter) pt-24 pb-16 text-paper md:min-h-[64.166667vw] md:px-[6.25vw] md:pt-[24.305556vw] md:pb-[6.25vw]"
      aria-labelledby="growth-title"
    >
      {image && (
        <div className="absolute inset-0 -z-10" aria-hidden="true">
          <Image src={image} alt="" fill className="object-cover object-center" sizes="100vw" />
          <div className="absolute inset-0 bg-black/60" />
        </div>
      )}

      <div className="grid gap-12 md:grid-cols-[minmax(0,836fr)_296fr] md:items-end md:gap-[8.333333vw]">
        <div>
          <h2
            id="growth-title"
            className="font-sora text-[clamp(32px,8.2vw,44px)] leading-[1.25] font-bold md:text-[clamp(36px,4.444444vw,85px)]"
          >
            Small Today.
            <br />
            <span className="text-brand">Growing</span> Every Day
          </h2>

          <div className="mt-7 max-w-[480px] space-y-6 text-base leading-[1.3] md:mt-[2.222222vw] md:max-w-[33.333333vw] md:space-y-[1.666667vw] md:text-[clamp(14px,1.388889vw,26px)] md:leading-[1.2]">
            <p>
              Measured against the impact we intend to create, we are still a small team, and we are
              growing every day. Each family, business and hotelier who chooses us brings a new
              site, a new city and a new reason to get better. We grow to meet them.
            </p>
            <p>
              Already, that team carries many projects at once, in many cities, backed by clear
              systems, dedicated project teams and trusted specialist partners. Every person who
              joins us is here for one reason: to serve the people who trust us with their spaces, a
              little better than yesterday.
            </p>
          </div>
        </div>

        <div>
          <h3 className="mb-5 text-2xl leading-normal font-semibold md:mb-[1.388889vw] md:text-[clamp(16px,1.666667vw,32px)]">
            Our Philosophy
          </h3>
          <ul className="max-w-sm text-sm leading-normal md:text-[clamp(11px,1.180556vw,22px)]">
            {philosophy.map((value) => (
              <li className="border-b border-paper/40 py-3 md:py-[0.694444vw]" key={value}>
                {value}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
