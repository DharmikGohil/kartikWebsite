// ─── International Location Page ──────────────────────────────────

import { useParams, Link, Navigate } from "react-router-dom";
import { ArrowRight, Globe, MapPin, Phone } from "lucide-react";
import { industries } from "../data/industries";
import { getCountryBySlug, getCityInCountry, countries } from "../data/locations";
import { IndustryIcon } from "../data/industryIcons";
import { media } from "../data/media";
import PageHero from "../components/PageHero";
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
        title={`Foam Control Solutions in ${locationName}`}
        subtitle={country.industrialProfile}
        breadcrumbs={<Breadcrumbs items={seo.breadcrumbs} />}
      />

      <section className="section-padding">
        <div className="container-max">
          <SectionHeading eyebrow="Industries" title={`Industries We Serve in ${locationName}`} />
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
            <SectionHeading eyebrow="Industrial cities" title={`Industrial Cities in ${country.name}`} />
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

      <FAQSection faqs={seo.faqs} heading={`Foam Control in ${locationName}: FAQ`} />
      <RelatedPages links={seo.relatedPages} heading="Related Solutions" hubLink={seo.hubPage} />

      <section className="section-padding">
        <div className="container-max">
          <div className="bg-primary-700 rounded-lg shadow-card-hover p-10 sm:p-14">
            <div className="max-w-2xl">
              <p className="eyebrow-light mb-4">Technical enquiry</p>
              <h2 className="text-2xl sm:text-3xl font-medium text-white mb-8">
                Need foam control solutions in {locationName}?
              </h2>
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

export function GlobalHubPage() {
  const seo = getGlobalHubSEO();
  const regions = [...new Set(countries.map((c) => c.region))];

  return (
    <div className="bg-white">
      <SEOHead meta={seo.meta} schemas={seo.schemas} />
      <PageHero
        image={media.warehouse}
        imageAlt="Packed industrial goods ready for export"
        eyebrow="Global supply"
        title="Global Foam Control Solutions"
        subtitle={`Industrial defoamer and antifoam solutions across ${countries.length}+ countries worldwide`}
        breadcrumbs={<Breadcrumbs items={seo.breadcrumbs} />}
      />

      {regions.map((region, idx) => (
        <section key={region} className={`section-padding ${idx % 2 === 1 ? "bg-surface-muted" : ""}`}>
          <div className="container-max">
            <p className="eyebrow mb-4">Region</p>
            <h2 className="section-title mb-8 flex items-center gap-3">
              <Globe className="w-7 h-7 text-brand-600" />
              {region}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {countries.filter((c) => c.region === region).map((c) => (
                <Link key={c.slug} to={`/global/${c.slug}`}
                  className="card card-hover p-6 group flex flex-col">
                  <div className="flex items-center gap-2 mb-2">
                    <MapPin className="w-4 h-4 text-brand-600 flex-shrink-0" />
                    <h3 className="text-ink-900 font-semibold group-hover:text-primary-600 transition-colors">{c.name}</h3>
                  </div>
                  <p className="text-ink-500 text-sm leading-relaxed line-clamp-2 mb-4">{c.industrialProfile.split(".")[0]}.</p>
                  <div className="mt-auto flex items-center justify-between pt-3 border-t border-surface-line text-xs">
                    <span className="text-ink-400">{c.cities.length} cities</span>
                    <ArrowRight className="w-4 h-4 text-primary-600 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ))}

      <FAQSection faqs={seo.faqs} heading="Global Foam Control FAQ" />
      <RelatedPages links={seo.relatedPages} heading="Related" hubLink={seo.hubPage} />
    </div>
  );
}
