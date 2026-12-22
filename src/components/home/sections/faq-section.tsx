"use client";

import Image from "next/image";
import { useState } from "react";
import { assets } from "@/config/assets";
import { faqs } from "@/data/home";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  return (
    <section id="faqs" className="faq-section content-container grid" aria-labelledby="faq-title">
      <div>
        <h2 id="faq-title" className="display-heading">
          Questions Our
          <br />
          Clients Ask
        </h2>
        <p className="faq-introduction">Luxury architecture and interior design FAQs</p>
      </div>
      <div className="faq-list">
        {faqs.map((faq, index) => (
          <div key={faq.question} className="faq-item">
            <h3>
              <button
                type="button"
                id={`faq-question-${index}`}
                aria-expanded={openIndex === index}
                aria-controls={`faq-answer-${index}`}
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span>{faq.question}</span>
                <span className="faq-icon" aria-hidden="true">
                  {openIndex === index ? "−" : "+"}
                </span>
              </button>
            </h3>
            <div
              id={`faq-answer-${index}`}
              role="region"
              aria-labelledby={`faq-question-${index}`}
              className={`faq-answer ${openIndex === index ? "is-open" : ""}`}
              inert={openIndex !== index}
            >
              <div>
                <p>{faq.answer}</p>
              </div>
            </div>
            {index < faqs.length - 1 && (
              <Image src={assets.rules.faq} width={623} height={1} alt="" />
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
