"use client";

import Image from "next/image";
import { useState } from "react";
import { assets } from "@/config/assets";
import { homeFaq } from "@/data/faqs";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  return (
    <section id="faqs" className="faq-section content-container grid" aria-labelledby="faq-title">
      <div className="faq-heading">
        <h2 id="faq-title" className="display-heading">
          {homeFaq.heading}
        </h2>
        <p className="faq-introduction">{homeFaq.introduction}</p>
      </div>
      <div className="faq-list">
        {homeFaq.questions.map((faq, index) => (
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
            {index < homeFaq.questions.length - 1 && (
              <Image src={assets.rules.faq} width={623} height={1} alt="" />
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
