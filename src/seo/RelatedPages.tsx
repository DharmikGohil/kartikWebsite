// ─── Related Pages / Internal Linking Component ──────────────────

import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import type { InternalLink } from "./types";

interface RelatedPagesProps {
  links: InternalLink[];
  heading?: string;
  hubLink?: InternalLink;
}

export default function RelatedPages({
  links,
  heading = "Related Solutions",
  hubLink,
}: RelatedPagesProps) {
  if (!links.length) return null;

  return (
    <section className="section-padding bg-white border-t border-surface-line">
      <div className="container-max">
        <h2 className="text-2xl sm:text-3xl font-medium text-ink-900 mb-6">{heading}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {links.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className="block p-5 rounded-lg bg-white border border-surface-line border-l-[3px] border-l-brand-500 shadow-sm hover:shadow-card-hover hover:border-primary-200 transition-all duration-200 group"
            >
              <h3 className="text-base font-semibold text-ink-900 mb-1 group-hover:text-primary-600 transition-colors">
                {link.label}
              </h3>
              {link.description && (
                <p className="text-ink-500 text-xs leading-relaxed line-clamp-2">
                  {link.description}
                </p>
              )}
            </Link>
          ))}
        </div>
        {hubLink && (
          <div className="mt-6">
            <Link
              to={hubLink.href}
              className="text-primary-600 hover:text-primary-700 font-semibold inline-flex items-center group text-sm transition-colors"
            >
              {hubLink.label}
              <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
