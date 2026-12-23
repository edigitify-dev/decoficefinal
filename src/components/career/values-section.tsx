import Image from "next/image";
import styles from "./career-page.module.css";

const values = [
  {
    title: "We Design With Intent",
    description: "Every choice has a reason we can explain to the client.",
  },
  {
    title: "We Own Our Work",
    description: "We finish what we start, and we fix what we get wrong.",
  },
  {
    title: "We Keep Learning",
    description: "Every site teaches something. We make time to listen.",
  },
  {
    title: "We Respect Craft",
    description: "The joint, the edge, the finish. Details are where trust is earned.",
  },
] as const;

export function CareerValuesSection() {
  return (
    <section
      id="career-values"
      className={styles.valuesSection}
      aria-labelledby="career-values-title"
    >
      <div className={styles.valuesPanel}>
        <div className={styles.valuesHeading}>
          <h2 id="career-values-title">What We Hold To</h2>
          <p>Four habits that shape every project, and every person who joins us.</p>
        </div>
        <div className={styles.valuesContent}>
          <div className={styles.valuesImageFrame}>
            <Image
              src="/career/image 81.png"
              alt="Two designers carefully reviewing drawings and materials together"
              fill
              sizes="(max-width: 767px) calc(100vw - 82px), 35vw"
              className={styles.photograph}
            />
          </div>
          <ol className={styles.valuesList}>
            {values.map(({ title, description }, index) => (
              <li key={title}>
                <span className={styles.valueNumber} aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
