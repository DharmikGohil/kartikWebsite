// ─── Foam Problem Programmatic Page ───────────────────────────────

import { useParams, Link, Navigate } from "react-router-dom";
import { ArrowRight, AlertTriangle } from "lucide-react";
import { industries } from "../data/industries";
import { getFoamProblemBySlug, foamProblems } from "../data/foamProblems";
import { getChemistryBySlug } from "../data/chemistryPlatforms";
import { IndustryIcon } from "../data/industryIcons";
import { SEOHead, Breadcrumbs, FAQSection, RelatedPages } from "../seo";
import { getFoamProblemPageSEO } from "../seo/problemSeo";
import { media, chemistryImages } from "../data/media";
import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";

export function ProblemsHubPage() {
  const seo = getFoamProblemPageSEO();

  return (
    <div className="bg-white">
      <SEOHead meta={seo.meta} schemas={seo.schemas} />
      <PageHero
        image={media.productionLine}
        imageAlt="Industrial production line"
        eyebrow="Troubleshooting"
        title="Common Foam Problems"
        subtitle="Every foam problem has a root cause. We identify it and configure the right solution."
        breadcrumbs={<Breadcrumbs items={seo.breadcrumbs} />}
      />

      <section className="section-padding bg-surface-muted">
        <div className="container-max">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {foamProblems.map((p) => (
              <Link
                key={p.slug}
                to={`/foam-problems/${p.slug}`}
                className="card card-hover block p-7 group border-l-[3px] border-l-amber-500"
              >
                <div className="w-11 h-11 rounded-md bg-amber-50 text-amber-600 flex items-center justify-center mb-4">
                  <AlertTriangle className="w-6 h-6" />
                </div>
                <h2 className="text-lg font-bold text-ink-900 mb-2 group-hover:text-primary-600 transition-colors">
                  {p.name}
                </h2>
                <p className="text-ink-500 text-sm leading-relaxed line-clamp-2 mb-4">
                  {p.description}
                </p>
                <span className="inline-flex items-center text-sm font-semibold text-primary-600">
                  Causes &amp; solutions <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FAQSection faqs={seo.faqs} />
    </div>
  );
}

export default function FoamProblemPage() {
  const { problemSlug } = useParams<{ problemSlug: string }>();
  if (!problemSlug) return <Navigate to="/foam-problems" replace />;

  const problem = getFoamProblemBySlug(problemSlug);
  if (!problem) return <Navigate to="/foam-problems" replace />;

  const seo = getFoamProblemPageSEO(problemSlug);
  if (!seo) return <Navigate to="/foam-problems" replace />;

  const affectedIndustries = industries.filter((i) =>
    problem.applicableIndustries.includes(i.slug)
  );

  const recommendedChem = problem.recommendedChemistry
    .map((slug) => getChemistryBySlug(slug))
    .filter(Boolean);

  return (
    <div className="bg-white">
      <SEOHead meta={seo.meta} schemas={seo.schemas} />

      <PageHero
        image={media.microplate}
        imageAlt="Laboratory testing of process samples"
        eyebrow="Foam Problem"
        title={problem.name}
        subtitle={problem.description}
        breadcrumbs={<Breadcrumbs items={seo.breadcrumbs} />}
      />

      {/* Causes */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <SectionHeading eyebrow="Diagnosis" title="Root Causes" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {problem.causes.map((c, i) => (
              <div key={i} className="card flex items-start gap-3 p-5">
                <div className="w-1.5 h-1.5 bg-amber-500 rounded-full mt-2 flex-shrink-0" />
                <span className="text-ink-700 text-sm">{c}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Consequences */}
      <section className="section-padding bg-surface-muted">
        <div className="container-max">
          <SectionHeading eyebrow="Consequences" title="Impact on Your Process" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {problem.consequences.map((c, i) => (
              <div key={i} className="card flex items-start gap-3 p-5 border-l-[3px] border-l-red-500">
                <AlertTriangle className="w-4 h-4 text-red-600 mt-0.5 flex-shrink-0" />
                <span className="text-ink-700 text-sm">{c}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solution Approach */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <SectionHeading eyebrow="Solution" title="Our Solution Approach" lead={problem.solutionApproach} />
          <h3 className="text-lg font-bold text-ink-900 mb-4">Recommended Chemistry</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {recommendedChem.map((chem) =>
              chem ? (
                <Link
                  key={chem.slug}
                  to={`/chemistry/${chem.slug}`}
                  className="card card-hover group overflow-hidden flex flex-col"
                >
                  <div className="relative h-32 overflow-hidden">
                    <img src={chemistryImages[chem.slug] ?? media.glassware} alt={chem.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                    <span className="absolute top-3 left-3 bg-white/95 text-primary-700 text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded">
                      {chem.shortName}
                    </span>
                  </div>
                  <div className="p-5">
                    <h4 className="text-base font-bold text-ink-900 mb-2 group-hover:text-primary-600 transition-colors">
                      {chem.name}
                    </h4>
                    <div className="spec-row"><span className="spec-label">Temperature</span><span className="spec-value">{chem.temperatureRange}</span></div>
                    <div className="spec-row"><span className="spec-label">pH range</span><span className="spec-value">{chem.phRange}</span></div>
                  </div>
                </Link>
              ) : null
            )}
          </div>
        </div>
      </section>

      {/* Affected Industries */}
      <section className="section-padding bg-surface-muted">
        <div className="container-max">
          <SectionHeading eyebrow="Industries" title="Industries Affected" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {affectedIndustries.map((ind) => (
              <Link
                key={ind.slug}
                to={`/solutions/${ind.slug}`}
                className="card card-hover flex items-center gap-3 p-4 group"
              >
                <span className="w-10 h-10 rounded-md bg-primary-50 text-primary-600 flex items-center justify-center flex-shrink-0">
                  <IndustryIcon slug={ind.slug} className="w-5 h-5" />
                </span>
                <span className="text-ink-900 text-sm font-semibold group-hover:text-primary-600 transition-colors">
                  {ind.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FAQSection faqs={seo.faqs} heading={`${problem.name} - FAQ`} />
      <RelatedPages links={seo.relatedPages} heading="Related Foam Problems" hubLink={seo.hubPage} />

      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="bg-primary-700 rounded-lg shadow-card-hover p-10 sm:p-14">
            <p className="eyebrow-light mb-4">Technical Enquiry</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
              Experiencing {problem.name.toLowerCase()}?
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-2xl">
              Tell us about your process conditions. We'll identify the root cause and configure a solution.
            </p>
            <Link to="/contact" className="btn-accent group">
              Discuss Your Process
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
