// ─── Locations Hub Page ────────────────────────────────────────────

import { Link } from "react-router-dom";
import { MapPin, ArrowRight } from "lucide-react";
import { states } from "../data/locations";
import { media } from "../data/media";
import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";
import { SEOHead, Breadcrumbs, FAQSection } from "../seo";
import { getLocationsHubSEO } from "../seo/locationSeo";

export default function LocationsHub() {
  const seo = getLocationsHubSEO();

  return (
    <div className="bg-white">
      <SEOHead meta={seo.meta} schemas={seo.schemas} />
      <PageHero
        image={media.plantNight}
        imageAlt="Chemical process plant at night"
        eyebrow="Locations · India"
        title="Foam control solutions across India"
        subtitle={`We serve industrial clients across ${states.length} states with application-specific defoamer and antifoam solutions engineered for local process conditions`}
        breadcrumbs={<Breadcrumbs items={seo.breadcrumbs} />}
      />

      <section className="section-padding">
        <div className="container-max">
          <SectionHeading eyebrow="States we serve" title="Browse by state" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {states.map((state) => (
              <Link
                key={state.slug}
                to={`/locations/${state.slug}`}
                className="card card-hover block p-6 group"
              >
                <div className="flex items-center gap-2 mb-3">
                  <MapPin className="w-5 h-5 text-brand-600 flex-shrink-0" />
                  <h2 className="text-lg font-medium text-ink-900 group-hover:text-primary-600 transition-colors">
                    {state.name}
                  </h2>
                </div>
                <p className="text-ink-500 text-sm leading-relaxed line-clamp-2 mb-4">
                  {state.industrialProfile.split(".")[0]}.
                </p>
                <div className="flex items-center justify-between pt-3 border-t border-surface-line text-xs">
                  <span className="text-ink-400">{state.cities.length} industrial cities</span>
                  <ArrowRight className="w-4 h-4 text-primary-600 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FAQSection faqs={seo.faqs} />
    </div>
  );
}
