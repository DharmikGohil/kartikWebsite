// ─── Location × Industry Programmatic Page ────────────────────────

import { useParams, Link, Navigate } from "react-router-dom";
import { ArrowRight, MapPin, Phone } from "lucide-react";
import { industries } from "../data/industries";
import { getStateBySlug, getCityInState, states } from "../data/locations";
import { IndustryIcon } from "../data/industryIcons";
import { media } from "../data/media";
import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";
import { SEOHead, Breadcrumbs, FAQSection, RelatedPages } from "../seo";
import { getLocationPageSEO } from "../seo/locationSeo";

export default function LocationPage() {
  const { stateSlug, citySlug } = useParams<{ stateSlug: string; citySlug?: string }>();
  if (!stateSlug) return <Navigate to="/locations" replace />;

  const seo = citySlug
    ? getLocationPageSEO(stateSlug, citySlug)
    : getLocationPageSEO(stateSlug);

  if (!seo) return <Navigate to="/locations" replace />;

  const state = getStateBySlug(stateSlug);
  if (!state) return <Navigate to="/locations" replace />;

  const city = citySlug ? getCityInState(stateSlug, citySlug) : undefined;
  const locationName = city ? `${city.city.name}, ${state.name}` : state.name;

  // Get industries relevant to this state
  const relevantIndustries = industries.filter((i) =>
    state.majorIndustries.includes(i.slug)
  );

  return (
    <div className="bg-white">
      <SEOHead meta={seo.meta} schemas={seo.schemas} />

      <PageHero
        image={citySlug ? media.productionLine : media.storageSilos}
        imageAlt={citySlug ? "Industrial production line" : "Industrial storage tanks"}
        eyebrow={locationName}
        title={`Foam Control Solutions in ${locationName}`}
        subtitle={state.industrialProfile}
        breadcrumbs={<Breadcrumbs items={seo.breadcrumbs} />}
      />

      {/* Industries in this location */}
      <section className="section-padding">
        <div className="container-max">
          <SectionHeading eyebrow="Industries" title={`Industries We Serve in ${locationName}`} />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {relevantIndustries.map((ind) => (
              <Link
                key={ind.slug}
                to={`/solutions/${ind.slug}`}
                className="card card-hover block p-6 group"
              >
                <div className="w-12 h-12 rounded-md bg-primary-50 text-primary-600 flex items-center justify-center mb-4">
                  <IndustryIcon slug={ind.slug} className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-semibold text-ink-900 mb-2 group-hover:text-primary-600 transition-colors">
                  {ind.name}
                </h3>
                <p className="text-ink-500 text-sm leading-relaxed line-clamp-2">
                  {ind.shortDesc}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Cities in this state (only on state pages) */}
      {!citySlug && state.cities.length > 0 && (
        <section className="section-padding bg-surface-muted">
          <div className="container-max">
            <SectionHeading eyebrow="Industrial cities" title={`Industrial Cities in ${state.name}`} />
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {state.cities.map((c) => (
                <li key={c.slug}>
                  <Link
                    to={`/locations/${stateSlug}/${c.slug}`}
                    className="card flex items-center gap-2.5 px-4 py-3 text-sm font-semibold text-ink-700 hover:text-primary-600 hover:border-primary-200 transition-colors group"
                  >
                    <MapPin className="w-4 h-4 text-brand-600 flex-shrink-0" />
                    <span className="flex-1">{c.name}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-ink-400 group-hover:text-primary-600 transition-colors" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Nearby states */}
      {!citySlug && (
        <section className="section-padding">
          <div className="container-max">
            <SectionHeading eyebrow="Across India" title="Other States We Serve" />
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {states
                .filter((s) => s.slug !== stateSlug)
                .slice(0, 8)
                .map((s) => (
                  <li key={s.slug}>
                    <Link
                      to={`/locations/${s.slug}`}
                      className="card flex items-center gap-2.5 px-4 py-3 text-sm font-semibold text-ink-700 hover:text-primary-600 hover:border-primary-200 transition-colors group"
                    >
                      <MapPin className="w-4 h-4 text-brand-600 flex-shrink-0" />
                      <span className="flex-1">{s.name}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-ink-400 group-hover:text-primary-600 transition-colors" />
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
        </section>
      )}

      <FAQSection faqs={seo.faqs} heading={`Foam Control in ${locationName}: FAQ`} />
      <RelatedPages links={seo.relatedPages} heading="Related Solutions" hubLink={seo.hubPage} />

      {/* CTA */}
      <section className="section-padding">
        <div className="container-max">
          <div className="bg-primary-700 rounded-lg shadow-card-hover p-10 sm:p-14">
            <div className="max-w-2xl">
              <p className="eyebrow-light mb-4">Technical enquiry</p>
              <h2 className="text-2xl sm:text-3xl font-medium text-white mb-4">
                Need foam control solutions in {locationName}?
              </h2>
              <p className="text-white/80 text-lg mb-8">
                Our technical team serves industrial clients across {state.name}. Tell us about your process and we'll configure a solution for your plant.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link to="/contact" className="btn-accent group">
                  Discuss Your Process
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
                <a href="tel:+919313749421" className="btn-secondary">
                  <Phone className="w-4 h-4 mr-2" /> +91 93137 49421
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
