// ─── Location × Problem Cross-Product Page ────────────────────────

import { useParams, Link, Navigate } from "react-router-dom";
import { ArrowRight, AlertTriangle, Phone } from "lucide-react";
import { getFoamProblemBySlug } from "../data/foamProblems";
import { industries } from "../data/industries";
import { getStateBySlug, getCityInState, getCountryBySlug, getCityInCountry } from "../data/locations";
import { IndustryIcon } from "../data/industryIcons";
import { media } from "../data/media";
import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";
import { SEOHead, Breadcrumbs, FAQSection, RelatedPages } from "../seo";
import { getLocationProblemPageSEO } from "../seo/crossProductSeo";

export default function LocationProblemPage() {
  const { stateSlug, citySlug, problemSlug, countrySlug } = useParams<{
    stateSlug?: string; citySlug?: string; problemSlug: string; countrySlug?: string;
  }>();

  if (!problemSlug) return <Navigate to="/foam-problems" replace />;
  const problem = getFoamProblemBySlug(problemSlug);
  if (!problem) return <Navigate to="/foam-problems" replace />;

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

  const seo = getLocationProblemPageSEO(locationName, problemSlug, parentPath);
  if (!seo) return <Navigate to="/foam-problems" replace />;

  const affectedIndustries = industries.filter((i) =>
    problem.applicableIndustries.includes(i.slug)
  );

  return (
    <div className="bg-white">
      <SEOHead meta={seo.meta} schemas={seo.schemas} />
      <PageHero
        image={media.microplate}
        imageAlt="Laboratory analysis of a process sample"
        eyebrow={`${locationName} · ${problem.name}`}
        title={`${problem.name} Solutions in ${locationName}`}
        subtitle={`${problem.description.split(".").slice(0, 2).join(".")}. Expert foam control solutions available in ${locationName}.`}
        breadcrumbs={<Breadcrumbs items={seo.breadcrumbs} />}
      />

      <section className="section-padding">
        <div className="container-max">
          <SectionHeading eyebrow="Diagnosis" title="Causes and consequences" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="card p-7 border-t-[3px] border-t-primary-600">
              <h2 className="text-xl font-medium text-ink-900 mb-4">Root Causes</h2>
              <ul className="space-y-3">
                {problem.causes.map((c, i) => (
                  <li key={i} className="flex items-start gap-3 text-ink-700 text-sm leading-relaxed">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-600 flex-shrink-0 mt-2" /> <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="card p-7 border-t-[3px] border-t-amber-500">
              <h2 className="text-xl font-medium text-ink-900 mb-4">Consequences</h2>
              <ul className="space-y-3">
                {problem.consequences.map((c, i) => (
                  <li key={i} className="flex items-start gap-3 text-ink-700 text-sm leading-relaxed">
                    <AlertTriangle className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" /> <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-surface-muted">
        <div className="container-max">
          <p className="eyebrow mb-4">Our approach</p>
          <h2 className="section-title mb-4">Our Solution Approach</h2>
          <p className="lead text-ink-700 max-w-3xl">{problem.solutionApproach}</p>
        </div>
      </section>

      {affectedIndustries.length > 0 && (
        <section className="section-padding">
          <div className="container-max">
            <SectionHeading eyebrow="Industries" title={`Industries Affected in ${locationName}`} />
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {affectedIndustries.map((ind) => (
                <li key={ind.slug}>
                  <Link to={`/solutions/${ind.slug}`}
                    className="card flex items-center gap-2.5 px-4 py-3 text-sm font-semibold text-ink-700 hover:text-primary-600 hover:border-primary-200 transition-colors group">
                    <IndustryIcon slug={ind.slug} className="w-4 h-4 text-brand-600 flex-shrink-0" />
                    <span className="flex-1">{ind.name}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-ink-400 group-hover:text-primary-600 transition-colors" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <FAQSection faqs={seo.faqs} heading={`${problem.name} in ${locationName}: FAQ`} />
      <RelatedPages links={seo.relatedPages} heading="Related Solutions" hubLink={seo.hubPage} />

      <section className="section-padding">
        <div className="container-max">
          <div className="bg-primary-700 rounded-lg shadow-card-hover p-10 sm:p-14">
            <div className="max-w-2xl">
              <p className="eyebrow-light mb-4">Technical enquiry</p>
              <h2 className="text-2xl sm:text-3xl font-medium text-white mb-8">
                Facing {problem.name.toLowerCase()} in {locationName}?
              </h2>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link to="/contact" className="btn-accent group">
                  Get Expert Help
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
