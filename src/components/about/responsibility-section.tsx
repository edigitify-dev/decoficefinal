import { environmentalGoals, peopleInitiatives } from "@/data/about";
import { AboutSectionHeading } from "./section-heading";

type ResponsibilityItem = {
  value: string;
  label: string;
  title: string;
  description: string;
};

function ResponsibilityCards({ items }: { items: readonly ResponsibilityItem[] }) {
  return (
    <div className="mt-6 grid gap-5 md:mt-[1.666667vw] md:grid-cols-3 md:gap-[2.083333vw]">
      {items.map(({ value, label, title, description }) => (
        <article
          key={title}
          className="rounded-3xl border border-[#d6d6d6] bg-[#f0f0f0] p-6 md:rounded-[1.666667vw] md:p-[1.666667vw]"
        >
          <p className="font-sora text-[56px] leading-[1.2] font-bold text-brand md:text-[clamp(36px,4.444444vw,85px)] md:leading-[1.4]">
            {value}
          </p>
          <p className="mt-1 text-xs leading-normal tracking-[0.05em] uppercase md:mt-[0.277778vw] md:text-[clamp(7px,0.833333vw,16px)]">
            {label}
          </p>
          <h4 className="mt-6 text-xl leading-[1.3] font-bold md:mt-[1.666667vw] md:text-[clamp(14px,1.666667vw,32px)]">
            {title}
          </h4>
          <p className="mt-3 text-base leading-[1.4] md:mt-[0.833333vw] md:text-[clamp(9px,1.111111vw,21px)]">
            {description}
          </p>
        </article>
      ))}
    </div>
  );
}

export function ResponsibilitySection() {
  return (
    <section
      id="our-responsibility"
      aria-labelledby="responsibility-title"
      className="px-(--gutter) py-16 md:py-[6.25vw]"
    >
      <AboutSectionHeading
        id="responsibility-title"
        description="What we leave behind matters as much as what we build. Hold us to it."
      >
        Responsibility,
        <br />
        Not a Footnote
      </AboutSectionHeading>

      <div className="mt-10 md:mt-[5.555556vw]">
        <h3 className="text-2xl leading-[1.3] font-bold md:text-[clamp(14px,1.666667vw,32px)]">
          Building with less, by 2030
        </h3>
        <ResponsibilityCards items={environmentalGoals} />
      </div>

      <div className="mt-12 md:mt-[5.555556vw]">
        <h3 className="text-2xl leading-[1.3] font-bold md:text-[clamp(14px,1.666667vw,32px)]">
          Investing in the people who build
        </h3>
        <ResponsibilityCards items={peopleInitiatives} />
      </div>
    </section>
  );
}
