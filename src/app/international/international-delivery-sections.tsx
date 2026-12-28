import { assets } from "@/config/assets";
import { statistics } from "@/data/home";
import { InternationalApprovals } from "./international-approvals";
import { InternationalDesignStages } from "./international-design-stages";
import { InternationalWorkTimeline } from "./international-work-timeline";
import styles from "./international-delivery.module.css";

const roles = [
  {
    title: "Decofice",
    description: "Leads the design, from first concept to the final detail.",
    icon: assets.partnerIcons[0],
  },
  {
    title: "Your local consultant",
    description: "Secures permits and approvals, to local bye-laws.",
    icon: assets.partnerIcons[1],
  },
  {
    title: "Your contractor",
    description: "Builds it, exactly as designed.",
    icon: assets.partnerIcons[3],
  },
] as const;

const [projects, clients, , internationalProjects] = statistics;

export function InternationalDeliverySections() {
  return (
    <div className={styles.delivery}>
      <section className={styles.scope} aria-labelledby="international-design-scope">
        <div className={styles.scopeIntro}>
          <h2 id="international-design-scope">
            From First
            <br /> Sketch To
            <br /> Final Detail
          </h2>
          <p>
            Every Decofice project is delivered as one complete design, from the first concept to
            the final detail on site. It is the same depth of work behind {projects.value} projects
            for {clients.value} clients, including {internationalProjects.value} international
            projects.
          </p>
        </div>
        <InternationalDesignStages />
      </section>

      <InternationalWorkTimeline />

      <section className={styles.build} aria-labelledby="international-build">
        <div className={styles.buildHeading}>
          <h2 id="international-build">
            One Design, Built
            <br /> Anywhere
          </h2>
          <p>
            We lead the design and work seamlessly with your local architect, consultant and
            contractor, wherever your project is.
          </p>
        </div>

        <ul className={styles.roles}>
          {roles.map(({ title, description, icon }) => (
            <li key={title}>
              <span
                className={styles.roleIcon}
                style={{ maskImage: `url("${icon}")` }}
                aria-hidden="true"
              />
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ul>
        <InternationalApprovals />
      </section>
    </div>
  );
}
