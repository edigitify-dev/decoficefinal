"use client";

import { useState } from "react";
import { ArrowUp } from "@/components/ui/button-link";
import { EnquiryDialog } from "@/components/home/enquiry-dialog";

const tagRows = [
  [["Construction"], ["Hospitality"], ["Space Planning"], ["Resort Design"], ["Consultation"]],
  [["Second Homes"], ["Construction", true], ["Vastu"], ["Residential Design"], ["Consultation"]],
  [
    ["Commercial Spaces"],
    ["Architecture", true],
    ["Interiors"],
    ["Resort Design"],
    ["Resort Development"],
  ],
  [
    ["Project Development"],
    ["Building Design"],
    ["Interiors", true],
    ["Architectural Design"],
    ["Office Interiors"],
  ],
  [
    ["Design & Build"],
    ["Architecture"],
    ["Interiors"],
    ["Interior Architecture"],
    ["Consultation"],
  ],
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
          {tagRows.map((row) => (
            <div className="contact-tag-row" key={row[0][0]}>
              {row.map(([label, highlighted]) => (
                <span
                  key={label}
                  className={highlighted ? "contact-tag is-highlighted" : "contact-tag"}
                >
                  {label}
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>
      {dialogOpen && <EnquiryDialog open onClose={() => setDialogOpen(false)} />}
    </>
  );
}
