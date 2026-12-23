import Image from "next/image";
import { ContactIcon } from "./contact-icon";
import styles from "./contact-page.module.css";

const offices = [
  {
    label: "South India Office",
    city: "Bengaluru",
    address: [
      "Level 8, Prestige Technostar, B3 Building, Phase 1, Brookefield,",
      "Bangalore, Karnataka - 560048",
    ],
    hours: "Monday to Saturday, 10:00 am to 06:30 pm",
  },
  {
    label: "North India Office",
    city: "Noida",
    address: ["Ofis Square Tower, Block A, Sector 3, Noida, Uttar Pradesh"],
    hours: "Monday to Saturday, 10:30 am to 07:00 pm",
  },
  {
    label: "Corporate Mailing Address",
    city: "New Delhi",
    address: ["HD-069, WeWork Eldeco Centre, Malviya Nagar, New Delhi 110017"],
    hours: null,
  },
] as const;

export function OfficeSection() {
  return (
    <section
      id="office-visits"
      className={styles.officeSection}
      aria-labelledby="office-visits-title"
    >
      <div className={styles.officeDetails}>
        <h2 id="office-visits-title">
          Visits By
          <br />
          Appointment
        </h2>
        <div className={styles.officeList}>
          {offices.map(({ label, city, address, hours }) => (
            <article key={city}>
              <p className={styles.officeLabel}>{label}</p>
              <h3>{city}</h3>
              <address>
                {address.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </address>
              {hours && (
                <p className={styles.officeHours}>
                  <ContactIcon name="clock" />
                  <span>{hours}</span>
                </p>
              )}
            </article>
          ))}
        </div>
      </div>

      <div className={styles.officeVisual}>
        <p className={styles.officeIntroduction}>
          So that every visitor has our team’s full attention, we welcome guests by appointment.
          Book a <a href="#meeting">meeting above</a>, or <a href="#direct-contact">write to us</a>{" "}
          to arrange a visit.
        </p>
        <div className={styles.officeImageFrame}>
          <Image
            src="/contact/image 147.png"
            alt="A light-filled office with plants, shared desks and large industrial windows"
            fill
            sizes="(max-width: 767px) calc(100vw - 48px), 44.86vw"
            className={styles.officeImage}
          />
        </div>
      </div>
    </section>
  );
}
