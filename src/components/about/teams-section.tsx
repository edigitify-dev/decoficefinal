import { teams } from "@/data/about";
import { AboutSectionHeading } from "./section-heading";

export function TeamsSection() {
  return (
    <section
      id="our-teams"
      aria-labelledby="teams-title"
      className="px-(--gutter) pt-16 md:pt-[6.25vw]"
    >
      <AboutSectionHeading
        id="teams-title"
        description="From the first design decision to final execution, every function works together to deliver considered spaces."
      >
        Three Teams,
        <br />
        Working As One
      </AboutSectionHeading>

      <div className="mt-8 grid gap-5 md:mt-[5vw] md:grid-cols-3 md:gap-[2.083333vw]">
        {teams.map(({ number, title, description, disciplines }) => (
          <article
            key={number}
            className="flex flex-col rounded-3xl border border-[#d6d6d6] bg-[#f0f0f0] p-6 md:rounded-[1.666667vw] md:p-[1.666667vw]"
          >
            <p className="text-2xl leading-none font-bold text-brand md:text-[clamp(14px,1.666667vw,32px)]">
              {number}
            </p>
            <h3 className="mt-6 text-2xl leading-[1.25] font-bold text-brand md:mt-[1.666667vw] md:text-[clamp(14px,1.666667vw,32px)]">
              {title}
            </h3>
            <p className="mt-4 text-base leading-[1.4] md:mt-[1.111111vw] md:text-[clamp(9px,1.111111vw,21px)]">
              {description}
            </p>
            <div className="mt-6 flex flex-col items-start gap-2 md:mt-[1.666667vw] md:gap-[0.416667vw]">
              {[disciplines.slice(0, 2), disciplines.slice(2)].map((row, index) => (
                <ul className="flex flex-wrap gap-2 md:gap-[0.416667vw]" key={index}>
                  {row.map((discipline) => (
                    <li
                      key={discipline}
                      className="rounded-full border border-[#d6d6d6] px-3 py-1 text-xs leading-none md:px-[0.833333vw] md:py-[0.416667vw] md:text-[clamp(7px,0.833333vw,16px)]"
                    >
                      {discipline}
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
