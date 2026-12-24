"use client";

import { useState } from "react";
import { ArrowUp } from "@/components/ui/button-link";
import { EnquiryDialog } from "@/components/home/enquiry-dialog";

const tags = [
  ["Hospitality", 814, 72],
  ["Second Homes", 814, 280],
  ["Architecture", 814, 488, true],
  ["Building Design", 814, 696],
  ["Architecture", 814, 904],
  ["Construction", 905, 176, true],
  ["Construction", 905, -32],
  ["Commercial Spaces", 905, 384],
  ["Project Development", 905, 592],
  ["Design & Build", 905, 800],
  ["Residential Design", 1264, 176],
  ["Resort Design", 1225, -32],
  ["Resort Design", 1267, 384],
  ["Architectural Design", 1352, 592],
  ["Interior Architecture", 1290.5, 800],
  ["Space Planning", 1118.5, 72],
  ["Vastu", 1063, 280],
  ["Interiors", 1091, 488],
  ["Interiors", 1100.5, 696, true],
  ["Interiors", 1088, 904],
  ["Consultation", 1443, 72],
  ["Consultation", 1307, 280],
  ["Resort Development", 1423.5, 488],
  ["Office Interiors", 1393, 696],
  ["Consultation", 1362, 904],
] as const;

export function ContactSection() {
  const [dialogOpen, setDialogOpen] = useState(false);
  return (
    <>
      <section
        id="contact"
        className="contact-section relative overflow-hidden bg-ink text-paper"
        aria-labelledby="contact-title"
      >
        <div className="contact-content relative">
          <h2 id="contact-title" className="display-heading">
            Have A Space
            <br />
            In Mind?
          </h2>
          <p>
            Whether you&apos;re planning a resort, developing a commercial space or imagining a
            place to call your own, we&apos;d love to hear what you&apos;re envisioning.
          </p>
          <button
            type="button"
            className="button-link button-link--primary"
            onClick={() => setDialogOpen(true)}
          >
            Submit Your Enquiry
            <ArrowUp />
          </button>
        </div>
        <div className="contact-tags" aria-hidden="true">
          {tags.map(([label, x, y, active], index) => (
            <span
              key={index}
              className={`contact-tag ${active ? "is-highlighted" : ""}`}
              style={{
                left: `${((x - 650) / 790) * 100}%`,
                top: y,
                fontWeight: active && label === "Interiors" ? 400 : undefined,
              }}
            >
              {label}
            </span>
          ))}
        </div>
      </section>
      {dialogOpen && <EnquiryDialog open onClose={() => setDialogOpen(false)} />}
    </>
  );
}
