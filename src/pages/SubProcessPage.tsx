// ─── Sub-Process Page (Programmatic SEO Template) ─────────────────
// Each industry × sub-process gets a unique, content-rich page.

import { useParams, Link, Navigate } from "react-router-dom";
import { ArrowRight, AlertTriangle, Thermometer, FlaskConical, Settings, CheckCircle, Leaf } from "lucide-react";
import { industries } from "../data/industries";
import { IndustryIcon } from "../data/industryIcons";
import { SEOHead, Breadcrumbs, FAQSection, RelatedPages, getSubProcessPageSEO, slugify } from "../seo";
import { media } from "../data/media";
import PageHero from "../components/PageHero";

export default function SubProcessPage() {
  const { industrySlug, subProcessSlug } = useParams<{
    industrySlug: string;
    subProcessSlug: string;
  }>();

  const industry = industries.find((i) => i.slug === industrySlug);
  if (!industry) return <Navigate to="/solutions" replace />;

  const subProcess = industry.subProcesses.find(
    (sp) => slugify(sp.name) === subProcessSlug
  );
  if (!subProcess) return <Navigate to={`/solutions/${industrySlug}`} replace />;

  const seo = getSubProcessPageSEO(industrySlug!, subProcessSlug!);
  if (!seo) return <Navigate to="/solutions" replace />;

  return (
    <div className="min-h-screen bg-white">
      <SEOHead meta={seo.meta} schemas={seo.schemas} />

      {/* Header */}
      <PageHero
        image={industry.heroImage}
        imageAlt={`${subProcess.name} - ${industry.name}`}
        breadcrumbs={
          <>
            <Breadcrumbs items={seo.breadcrumbs} />
            <Link
              to={`/solutions/${industry.slug}`}
              className="inline-flex items-center gap-2 mb-4 text-xs font-bold uppercase tracking-[0.18em] text-brand-300 hover:text-white transition-colors"
            >
              <IndustryIcon slug={industry.slug} className="w-5 h-5" />
              {industry.name}
            </Link>
          </>
        }
        title={
          <>
            Defoamer for {subProcess.name}{subProcess.productGrades?.[0] && <span className="ml-3 align-middle inline-block text-sm font-bold uppercase tracking-wider bg-white/10 border border-white/30 text-white px-2.5 py-1 rounded">{subProcess.productGrades[0].code}</span>} Foam Control
          </>
        }
        subtitle={subProcess.engineeringApproach.description}
      />

      {/* Foam Challenges + Operating Conditions */}
      <section className="section-padding bg-surface-muted">
        <div className="container-max grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7">
            <p className="eyebrow mb-4">Process Challenge</p>
            <div className="flex items-center gap-3 mb-6">
              <AlertTriangle className="w-6 h-6 text-amber-600" />
              <h2 className="section-title">Common Foam Challenges</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {subProcess.foamChallenges.map((c, i) => (
                <div key={i} className="card flex items-start space-x-3 p-4">
                  <div className="w-1.5 h-1.5 bg-amber-500 rounded-full mt-2 flex-shrink-0" />
                  <span className="text-ink-700 text-sm">{c}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Operating Conditions */}
          <div className="lg:col-span-5">
            <p className="eyebrow mb-4">Technical Data</p>
            <div className="flex items-center gap-3 mb-6">
              <Thermometer className="w-6 h-6 text-primary-600" />
              <h2 className="section-title">Operating Conditions</h2>
            </div>
            <div className="card overflow-hidden">
              <div className="px-5 py-3 bg-surface-muted border-b border-surface-line text-xs font-bold uppercase tracking-wider text-ink-500">
                {subProcess.name}
              </div>
              <div className="px-5 py-2">
                {[
                  { label: "Temperature", value: subProcess.operatingConditions.temperature },
                  { label: "pH", value: subProcess.operatingConditions.ph },
                  { label: "Foam Type", value: subProcess.operatingConditions.foamType },
                  { label: "Shear Level", value: subProcess.operatingConditions.shearLevel },
                ].map((cond, i) => (
                  <div key={i} className="spec-row !py-3">
                    <span className="spec-label">{cond.label}</span>
                    <span className="spec-value">{cond.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Engineering Approach */}
      <section className="section-padding">
        <div className="container-max">
          <p className="eyebrow mb-4">Our Approach</p>
          <div className="flex items-center gap-3 mb-6">
            <FlaskConical className="w-6 h-6 text-primary-600" />
            <h2 className="section-title">Engineering Approach</h2>
          </div>
          <p className="lead mb-8 max-w-3xl">
            {subProcess.engineeringApproach.description}
          </p>
          <div className="card overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-surface-muted">
                <tr>
                  <th className="text-left px-5 py-3 text-xs font-bold uppercase tracking-wider text-ink-500 w-1/3">Parameter</th>
                  <th className="text-left px-5 py-3 text-xs font-bold uppercase tracking-wider text-ink-500">Specification</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { label: "Chemistry Platforms", value: subProcess.engineeringApproach.chemistryPlatforms },
                  { label: "Physical Forms", value: subProcess.engineeringApproach.physicalForms },
                  { label: "Incompatibility Level", value: subProcess.engineeringApproach.incompatibilityLevel },
                  { label: "ECO Grade", value: subProcess.engineeringApproach.ecoGrade },
                ].map((item, i) => (
                  <tr key={i} className="border-t border-surface-line">
                    <td className="px-5 py-3.5 text-ink-500 align-top">{item.label}</td>
                    <td className="px-5 py-3.5 text-ink-900 font-medium">{item.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Solution Configurations */}
      <section className="section-padding bg-surface-muted">
        <div className="container-max grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="eyebrow mb-4">Recommended Configurations</p>
            <div className="flex items-center gap-3 mb-6">
              <Settings className="w-6 h-6 text-primary-600" />
              <h2 className="section-title">Solution Configurations</h2>
            </div>
            <div className="space-y-3">
              {subProcess.solutionConfigurations.map((config, i) => (
                <div key={i} className="card flex items-start space-x-3 p-4">
                  <CheckCircle className="w-5 h-5 text-brand-600 mt-0.5 flex-shrink-0" />
                  <span className="text-ink-700">{config}</span>
                </div>
              ))}
            </div>
          </div>
          <img
            src={media.beaker}
            alt="Chemist handling a defoamer sample in the laboratory"
            className="w-full aspect-[4/3] object-cover rounded-lg shadow-card"
            loading="lazy"
          />
        </div>
      </section>

      {/* Sustainability Note */}
      <section className="section-padding">
        <div className="container-max">
          <p className="eyebrow mb-4">Environmental Profile</p>
          <div className="flex items-center gap-3 mb-6">
            <Leaf className="w-6 h-6 text-brand-600" />
            <h2 className="section-title">Sustainability</h2>
          </div>
          <div className="p-6 rounded-md bg-brand-50 border-l-4 border-brand-500 max-w-3xl">
            <p className="text-ink-700 leading-relaxed">{industry.sustainabilityNote}</p>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <FAQSection faqs={seo.faqs} heading={`${subProcess.name} Foam Control FAQ`} />

      {/* Related Pages (hub-and-spoke internal linking) */}
      <RelatedPages
        links={seo.relatedPages}
        heading="Related Foam Control Solutions"
        hubLink={seo.hubPage}
      />

      {/* CTA */}
      <section className="section-padding">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 rounded-lg overflow-hidden shadow-card-hover">
            <div className="bg-primary-700 p-10 sm:p-14">
              <p className="eyebrow-light mb-4">Technical Enquiry</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                Need foam control for {subProcess.name.toLowerCase()}?
              </h2>
              <p className="text-white/80 text-lg mb-8">
                Tell us about your operating conditions. We'll configure a solution for your specific {industry.name.toLowerCase()} process.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link to="/contact" className="btn-accent group">
                  Discuss Your Process
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link to={`/solutions/${industry.slug}`} className="btn-secondary">
                  {industry.name}
                </Link>
              </div>
            </div>
            <img src={media.microscope} alt="Analyst examining a sample under a microscope" className="w-full h-64 lg:h-full object-cover" loading="lazy" />
          </div>
        </div>
      </section>
    </div>
  );
}
