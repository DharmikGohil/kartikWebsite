// ─── FAQ Accordion Component ──────────────────────────────────────

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FAQItem } from "./types";

interface FAQSectionProps {
  faqs: FAQItem[];
  heading?: string;
}

export default function FAQSection({ faqs, heading = "Frequently Asked Questions" }: FAQSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  if (!faqs.length) return null;

  return (
    <section className="section-padding bg-surface-muted">
      <div className="container-max grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div>
          <p className="eyebrow mb-4">FAQ</p>
          <h2 className="text-2xl sm:text-3xl font-bold text-ink-900 mb-4">{heading}</h2>
          <p className="text-ink-500 text-sm leading-relaxed">Can't find your answer? Our technical team responds to process questions within one working day.</p>
        </div>
        <div className="space-y-3 lg:col-span-2">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="rounded-lg border border-surface-line bg-white overflow-hidden shadow-sm"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between px-6 py-4 text-left"
                aria-expanded={openIndex === i}
              >
                <span className="text-ink-900 font-semibold text-[15px] pr-4">{faq.question}</span>
                <ChevronDown
                  className={`w-4 h-4 text-primary-600 flex-shrink-0 transition-transform duration-200 ${
                    openIndex === i ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openIndex === i && (
                <div className="px-6 pb-5 border-t border-surface-line pt-4">
                  <p className="text-ink-500 text-sm leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
