// ─── Location × Chemistry Cross-Product Page ──────────────────────

import { useParams, Link, Navigate } from "react-router-dom";
import { ArrowRight, FlaskConical, Gauge, Leaf, Phone, Thermometer } from "lucide-react";
import { getChemistryBySlug, chemistryPlatforms } from "../data/chemistryPlatforms";
import { industries } from "../data/industries";
import { getStateBySlug, getCityInState, getCountryBySlug, getCityInCountry } from "../data/locations";
import { media, chemistryImages } from "../data/media";
import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";
import { SEOHead, Breadcrumbs, FAQSection, RelatedPages } from "../seo";
import { getLocationChemistryPageSEO } from "../seo/crossProductSeo";

export default function LocationChemistryPage() {
  const { stateSlug, citySlug, chemistrySlug, countrySlug } = useParams<{
    stateSlug?: string; citySlug?: string; chemistrySlug: string; countrySlug?: string;
  }>();

  if (!chemistrySlug) return <Navigate to="/chemistry" replace />;
  const chem = getChemistryBySlug(chemistrySlug);
  if (!chem) return <Navigate to="/chemistry" replace />;

  let locationName = "";
  let parentPath = "";
  if (countrySlug) {
    const countryCity = citySlug ? getCityInCountry(countrySlug, citySlug) : null;
    const country = getCountryBySlug(countrySlug);
    if (!country) return <Navigate to="/locations" replace />;
    locationName = countryCity ? `${countryCity.city.name}, ${country.name}` : country.name;
    parentPath = countryCity ? `/global/${countrySlug}/${citySlug}` : `/global/${countrySlug}`;
  } else if (stateSlug) {
    const state = getStateBySlug(stateSlug);
    if (!state) return <Navigate to="/locations" replace />;
    const city = citySlug ? getCityInState(stateSlug, citySlug) : undefined;
    locationName = city ? `${city.city.name}, ${state.name}` : state.name;
    parentPath = city ? `/locations/${stateSlug}/${citySlug}` : `/locations/${stateSlug}`;
  }

  const seo = getLocationChemistryPageSEO(locationName, chemistrySlug, parentPath);
  if (!seo) return <Navigate to="/chemistry" replace />;

  const applicableIndustries = industries.filter((i) =>
    chem.applicableIndustries.includes(i.slug)
  );

  return (
    <div className="bg-white">
      <SEOHead meta={seo.meta} schemas={seo.schemas} />
      <PageHero
        image={chemistryImages[chemistrySlug] ?? media.glassware}
        imageAlt={chem.name}
        eyebrow={`${locationName} · ${chem.shortName}`}
        title={`${chem.name} in ${locationName}`}
        subtitle={`${chem.description.split(".").slice(0, 2).join(".")}. Available for industrial applications in ${locationName}.`}
        breadcrumbs={<Breadcrumbs items={seo.breadcrumbs} />}
      />

      <section className="section-padding">
        <div className="container-max grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <SectionHeading className="!mb-0" eyebrow="Technical data" title="Technical Specifications" />
          </div>
          <div className="lg:col-span-7 card p-6 sm:p-8 border-t-[3px] border-t-primary-600">
            <div className="spec-row"><span className="spec-label inline-flex items-center gap-1.5"><Thermometer className="w-3.5 h-3.5" />Temperature range</span><span className="spec-value">{chem.temperatureRange}</span></div>
            <div className="spec-row"><span className="spec-label inline-flex items-center gap-1.5"><Gauge className="w-3.5 h-3.5" />pH range</span><span className="spec-value">{chem.phRange}</span></div>
            <div className="spec-row"><span className="spec-label inline-flex items-center gap-1.5"><Leaf className="w-3.5 h-3.5" />Biodegradability</span><span className="spec-value">{chem.biodegradability}</span></div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-surface-muted">
        <div className="container-max">
          <SectionHeading eyebrow="Applications" title={`Industries Using ${chem.shortName} in ${locationName}`} />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {applicableIndustries.map((ind) => (
              <Link key={ind.slug} to={`/solutions/${ind.slug}`}
                className="card card-hover p-6 group">
                <h3 className="text-ink-900 font-semibold mb-2 group-hover:text-primary-600 transition-colors">{ind.name}</h3>
                <p className="text-ink-500 text-sm leading-relaxed line-clamp-2">{ind.shortDesc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-max">
          <SectionHeading eyebrow="Product portfolio" title="Other Chemistry Platforms" />
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {chemistryPlatforms.filter((c) => c.slug !== chemistrySlug).map((c) => (
              <li key={c.slug}>
                <Link to={`/chemistry/${c.slug}`}
                  className="card flex items-center gap-2.5 px-4 py-3 text-sm font-semibold text-ink-700 hover:text-primary-600 hover:border-primary-200 transition-colors group">
                  <FlaskConical className="w-4 h-4 text-brand-600 flex-shrink-0" />
                  <span className="flex-1">{c.shortName}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-ink-400 group-hover:text-primary-600 transition-colors" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FAQSection faqs={seo.faqs} heading={`${chem.shortName} Defoamers in ${locationName}: FAQ`} />
      <RelatedPages links={seo.relatedPages} heading="Related Solutions" hubLink={seo.hubPage} />

      <section className="section-padding">
        <div className="container-max">
          <div className="bg-primary-700 rounded-lg shadow-card-hover p-10 sm:p-14">
            <div className="max-w-2xl">
              <p className="eyebrow-light mb-4">Technical enquiry</p>
              <h2 className="text-2xl sm:text-3xl font-medium text-white mb-8">
                Need {chem.shortName.toLowerCase()} defoamers in {locationName}?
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
