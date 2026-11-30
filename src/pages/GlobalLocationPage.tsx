// ─── International Location Page ──────────────────────────────────

import { useParams, Link, Navigate } from "react-router-dom";
import { ArrowRight, MapPin } from "lucide-react";
import { industries } from "../data/industries";
import { getCountryBySlug, getCityInCountry } from "../data/locations";
import { IndustryIcon } from "../data/industryIcons";
import { media } from "../data/media";
import PageHero from "../components/PageHero";
import InternationalSupply, { ExportSteps } from "../components/InternationalSupply";
import SectionHeading from "../components/SectionHeading";
import { SEOHead, Breadcrumbs, FAQSection, RelatedPages } from "../seo";
import { getGlobalLocationPageSEO, getGlobalHubSEO } from "../seo/globalLocationSeo";

export default function GlobalLocationPage() {
  const { countrySlug, citySlug } = useParams<{ countrySlug: string; citySlug?: string }>();
  if (!countrySlug) return <Navigate to="/global" replace />;

  const seo = citySlug
    ? getGlobalLocationPageSEO(countrySlug, citySlug)
    : getGlobalLocationPageSEO(countrySlug);

  if (!seo) return <Navigate to="/global" replace />;

  const country = getCountryBySlug(countrySlug);
  if (!country) return <Navigate to="/global" replace />;

  const city = citySlug ? getCityInCountry(countrySlug, citySlug) : undefined;
  const locationName = city ? `${city.city.name}, ${country.name}` : country.name;

  const relevantIndustries = industries.filter((i) =>
    country.majorIndustries.includes(i.slug)
  );

  return (
    <div className="bg-white">
      <SEOHead meta={seo.meta} schemas={seo.schemas} />
      <PageHero
        image={media.warehouse}
        imageAlt="Packed industrial goods ready for export"
        eyebrow={`${country.region} · ${locationName}`}
        title={`Foam control solutions in ${locationName}`}
        subtitle={country.industrialProfile}
        breadcrumbs={<Breadcrumbs items={seo.breadcrumbs} />}
      />

      <section className="section-padding">
        <div className="container-max">
          <SectionHeading eyebrow="Industries" title={`Industries we serve in ${locationName}`} />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {relevantIndustries.map((ind) => (
              <Link key={ind.slug} to={`/solutions/${ind.slug}`}
                className="card card-hover block p-6 group">
                <div className="w-12 h-12 rounded-md bg-primary-50 text-primary-600 flex items-center justify-center mb-4">
                  <IndustryIcon slug={ind.slug} className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-semibold text-ink-900 mb-2 group-hover:text-primary-600 transition-colors">{ind.name}</h3>
                <p className="text-ink-500 text-sm leading-relaxed line-clamp-2">{ind.shortDesc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {!citySlug && country.cities.length > 0 && (
        <section className="section-padding bg-surface-muted">
          <div className="container-max">
            <SectionHeading eyebrow="Industrial cities" title={`Industrial cities in ${country.name}`} />
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {country.cities.map((c) => (
                <li key={c.slug}>
                  <Link to={`/global/${countrySlug}/${c.slug}`}
                    className="card flex items-center gap-2.5 px-4 py-3 text-sm font-semibold text-ink-700 hover:text-primary-600 hover:border-primary-200 transition-colors group">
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

      <section className="section-padding">
        <div className="container-max">
          <SectionHeading
            eyebrow="Export supply"
            title={`Ordering from ${country.name}`}
            lead={`We supply customers in ${country.name} directly from Surat, India. This is how an order comes together`}
          />
          <ExportSteps />
        </div>
      </section>

      <FAQSection faqs={seo.faqs} heading={`Foam control in ${locationName}: FAQ`} />
      <RelatedPages links={seo.relatedPages} heading="Related solutions" hubLink={seo.hubPage} />

      <section className="section-padding">
        <div className="container-max">
          <div className="bg-primary-700 rounded-lg shadow-card-hover p-10 sm:p-14">
            <div className="max-w-2xl">
              <p className="eyebrow-light mb-4">Technical enquiry</p>
              <h2 className="text-2xl sm:text-3xl font-medium text-white mb-8">
                Need foam control solutions in {locationName}?
              </h2>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link to="/contact?enquiry=export" className="btn-accent">
                  Send an export enquiry
                </Link>
                <a href="https://wa.me/919313749421" target="_blank" rel="noopener noreferrer" className="btn-secondary">
                  WhatsApp +91 93137 49421
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export function GlobalHubPage() {
  const seo = getGlobalHubSEO();

  return (
    <div className="bg-white">
      <SEOHead meta={seo.meta} schemas={seo.schemas} />
      <PageHero
        image={media.warehouse}
        imageAlt="Packed industrial goods ready for export"
        eyebrow="Global supply"
        title="Global foam control solutions"
        subtitle="We take orders from process plants outside India and ship from Surat, Gujarat. Choose a country to see the industries we support there"
        breadcrumbs={<Breadcrumbs items={seo.breadcrumbs} />}
      />

      <InternationalSupply showHubLink={false} />

      <FAQSection faqs={seo.faqs} heading="Global foam control FAQ" />
      <RelatedPages links={seo.relatedPages} heading="Related" hubLink={seo.hubPage} />
    </div>
  );
}
