// ─── Location × Industry Cross-Product Page ───────────────────────

import { useParams, Link, Navigate } from "react-router-dom";
import { ArrowRight, AlertTriangle, Gauge, Phone, Thermometer } from "lucide-react";
import { industries } from "../data/industries";
import { getStateBySlug, getCityInState, getCountryBySlug, getCityInCountry } from "../data/locations";
import { chemistryPlatforms } from "../data/chemistryPlatforms";
import { foamProblems } from "../data/foamProblems";
import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";
import { SEOHead, Breadcrumbs, FAQSection, RelatedPages } from "../seo";
import { getLocationIndustryPageSEO } from "../seo/crossProductSeo";

export default function LocationIndustryPage() {
  const { stateSlug, citySlug, industrySlug, countrySlug } = useParams<{
    stateSlug?: string; citySlug?: string; industrySlug: string; countrySlug?: string;
  }>();

  if (!industrySlug) return <Navigate to="/solutions" replace />;

  const industry = industries.find((i) => i.slug === industrySlug);
  if (!industry) return <Navigate to="/solutions" replace />;

  // Determine location context (India vs International)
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

  const seo = getLocationIndustryPageSEO(locationName, industrySlug, parentPath);
  if (!seo) return <Navigate to="/solutions" replace />;

  const relevantChemistry = chemistryPlatforms.filter((c) =>
    c.applicableIndustries.includes(industrySlug)
  );
  const relevantProblems = foamProblems.filter((p) =>
    p.applicableIndustries.includes(industrySlug)
  );

  return (
    <div className="bg-white">
      <SEOHead meta={seo.meta} schemas={seo.schemas} />
      <PageHero
        image={industry.heroImage}
        imageAlt={industry.name}
        eyebrow={`${locationName} · ${industry.name}`}
        title={`${industry.name} Foam Control in ${locationName}`}
        subtitle={`${industry.shortDesc} Engineered defoamer solutions configured for ${locationName} industrial operations.`}
        breadcrumbs={<Breadcrumbs items={seo.breadcrumbs} />}
      />

      {/* Sub-processes */}
      <section className="section-padding">
        <div className="container-max">
          <SectionHeading eyebrow="Process stages" title={`${industry.name} Process Stages`} />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {industry.subProcesses.map((sp) => (
              <div key={sp.name} className="card p-6 border-t-[3px] border-t-primary-600 flex flex-col">
                <h3 className="text-lg font-semibold text-ink-900 mb-2">{sp.name}</h3>
                <p className="text-ink-500 text-sm leading-relaxed mb-4">{sp.engineeringApproach.description}</p>
                <div className="mt-auto">
                  <div className="spec-row">
                    <span className="spec-label inline-flex items-center gap-1.5"><Thermometer className="w-3.5 h-3.5" />Temperature</span>
                    <span className="spec-value">{sp.operatingConditions.temperature}</span>
                  </div>
                  <div className="spec-row">
                    <span className="spec-label inline-flex items-center gap-1.5"><Gauge className="w-3.5 h-3.5" />pH</span>
                    <span className="spec-value">pH {sp.operatingConditions.ph}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Chemistry options */}
      <section className="section-padding bg-surface-muted">
        <div className="container-max">
          <SectionHeading eyebrow="Recommended chemistry" title={`Defoamer Chemistry for ${industry.name}`} />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {relevantChemistry.slice(0, 4).map((chem) => (
              <Link key={chem.slug} to={`/chemistry/${chem.slug}/${industrySlug}`}
                className="card card-hover p-6 group flex flex-col">
                <h3 className="text-ink-900 font-semibold mb-3 group-hover:text-primary-600 transition-colors">
                  {chem.shortName}
                </h3>
                <div className="spec-row"><span className="spec-label">Temperature</span><span className="spec-value">{chem.temperatureRange}</span></div>
                <div className="spec-row"><span className="spec-label">pH range</span><span className="spec-value">pH {chem.phRange}</span></div>
                <span className="mt-4 inline-flex items-center text-sm font-semibold text-primary-600">
                  Technical details <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Common problems */}
      {relevantProblems.length > 0 && (
        <section className="section-padding">
          <div className="container-max">
            <SectionHeading eyebrow="Foam problems" title={`Common Foam Problems in ${industry.name}`} />
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {relevantProblems.slice(0, 6).map((p) => (
                <li key={p.slug}>
                  <Link to={`/foam-problems/${p.slug}`}
                    className="card flex items-center gap-2.5 px-4 py-3 text-sm font-semibold text-ink-700 hover:text-primary-600 hover:border-primary-200 transition-colors group">
                    <AlertTriangle className="w-4 h-4 text-brand-600 flex-shrink-0" />
                    <span className="flex-1">{p.name}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-ink-400 group-hover:text-primary-600 transition-colors" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <FAQSection faqs={seo.faqs} heading={`${industry.name} Foam Control in ${locationName}: FAQ`} />
      <RelatedPages links={seo.relatedPages} heading="Related Solutions" hubLink={seo.hubPage} />

      <section className="section-padding">
        <div className="container-max">
          <div className="bg-primary-700 rounded-lg shadow-card-hover p-10 sm:p-14">
            <div className="max-w-2xl">
              <p className="eyebrow-light mb-4">Technical enquiry</p>
              <h2 className="text-2xl sm:text-3xl font-medium text-white mb-4">
                Need {industry.name.toLowerCase()} foam control in {locationName}?
              </h2>
              <p className="text-white/80 text-lg mb-8">
                Tell us about your {industry.name.toLowerCase()} process and we'll configure a defoamer solution for your plant.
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
