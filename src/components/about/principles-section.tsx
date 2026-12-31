import Image from "next/image";
import { principles } from "@/data/about";

export function PrinciplesSection() {
  return (
    <section
      id="our-principles"
      aria-labelledby="principles-title"
      className="scroll-mt-24 px-(--gutter) pt-16 md:pt-[6.25vw]"
    >
      <h2
        id="principles-title"
        className="font-sora text-[clamp(30px,8.2vw,44px)] leading-[1.25] font-bold tracking-[-0.02em] md:text-[clamp(36px,4.444444vw,85px)]"
      >
        Three Things We Never
        <br className="hidden md:block" />
        <span className="md:hidden"> </span>
        Compromise On
      </h2>

      <div className="mt-8 grid gap-5 md:mt-[4.166667vw] md:grid-cols-2 md:gap-[1.666667vw]">
        {principles.map(({ number, title, description, image, alt }, index) => (
          <article
            key={number}
            className={`relative isolate flex min-h-[320px] items-end overflow-hidden rounded-3xl bg-ink text-paper md:min-h-0 md:aspect-[612/411] md:rounded-[1.666667vw] ${index === 0 ? "md:col-span-2 md:aspect-[1248/411]" : ""}`}
          >
            <Image
              src={image}
              alt={alt}
              fill
              className="-z-10 object-cover object-center"
              sizes={
                index === 0
                  ? "(max-width: 767px) calc(100vw - 48px), 86.666667vw"
                  : "(max-width: 767px) calc(100vw - 48px), 42.5vw"
              }
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,transparent_0%,#0006_35%,#000f_100%)]"
            />
            <div className="w-full p-6 md:p-[3.472222vw]">
              <h3 className="flex items-baseline gap-3 font-sora text-lg leading-[1.3] font-bold md:gap-[1.111111vw] md:text-[clamp(14px,1.666667vw,32px)]">
                <span className="shrink-0 text-2xl md:text-[clamp(20px,2.222222vw,42px)]">
                  {number}
                </span>
                {title}
              </h3>
              <p className="mt-3 max-w-[400px] text-sm leading-[1.4] md:mt-[1.111111vw] md:max-w-[27.777778vw] md:text-[clamp(9px,1.111111vw,21px)]">
                {description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
