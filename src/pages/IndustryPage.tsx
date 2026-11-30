import { useParams, Link, Navigate } from "react-router-dom";
import {
  ArrowRight,
  AlertTriangle,
  Thermometer,
  FlaskConical,
  Settings,
  Leaf,
  CheckCircle,
  Info,
} from "lucide-react";
import { industries, SubProcess } from "../data/industries";
import { IndustryIcon } from "../data/industryIcons";
import {
  SEOHead,
  Breadcrumbs,
  FAQSection,
  RelatedPages,
  getIndustryPageSEO,
  slugify,
} from "../seo";
import { media } from "../data/media";
import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";

const SpecTable = ({ rows }: { rows: { label: string; value: string }[] }) => (
  <div className="rounded-md border border-surface-line overflow-hidden">
    <div className="grid grid-cols-1 sm:grid-cols-2">
      {rows.map((row, i) => (
        <div
          key={i}
          className={`flex flex-col gap-0.5 px-4 py-3 border-surface-line ${i > 0 ? "border-t" : ""} ${i === 1 ? "sm:border-t-0" : ""} ${i % 2 === 1 ? "sm:border-l" : ""}`}
        >
          <span className="text-[11px] text-ink-400 uppercase tracking-wider">{row.label}</span>
          <span className="text-ink-900 text-sm font-medium">{row.value}</span>
        </div>
      ))}
    </div>
  </div>
);

const SubProcessBlock = ({
  sub,
  industrySlug,
}: {
  sub: SubProcess;
  industrySlug: string;
}) => (
  <div className="card overflow-hidden">
    <div className="bg-surface-muted px-6 sm:px-8 py-5 border-b border-surface-line border-l-4 border-l-primary-600 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <h3 className="text-xl sm:text-2xl font-bold text-ink-900">
        Defoamer for {sub.name}{sub.productGrades?.[0] && <span className="ml-2 align-middle text-xs font-bold uppercase tracking-wider bg-primary-50 text-primary-700 border border-primary-100 px-2 py-1 rounded">{sub.productGrades[0].code}</span>}
      </h3>
      <Link
        to={`/solutions/${industrySlug}/${slugify(sub.name)}`}
        className="text-primary-600 hover:text-primary-700 text-sm font-semibold inline-flex items-center transition-colors whitespace-nowrap"
      >
        Full details <ArrowRight className="w-4 h-4 ml-1" />
      </Link>
    </div>

    <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Foam Challenges */}
      <div>
        <div className="flex items-center space-x-2 mb-4">
          <AlertTriangle className="w-4 h-4 text-amber-600" />
          <h4 className="text-xs font-bold text-ink-700 uppercase tracking-wider">
            Common Foam Challenges
          </h4>
        </div>
        <ul className="space-y-2">
          {sub.foamChallenges.map((c, i) => (
            <li key={i} className="flex items-start space-x-3">
              <div className="w-1.5 h-1.5 bg-amber-500 rounded-full mt-2 flex-shrink-0" />
              <span className="text-ink-700 text-sm">{c}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Operating Conditions */}
      <div>
        <div className="flex items-center space-x-2 mb-4">
          <Thermometer className="w-4 h-4 text-primary-600" />
          <h4 className="text-xs font-bold text-ink-700 uppercase tracking-wider">
            Operating Conditions
          </h4>
        </div>
        <SpecTable
          rows={[
            { label: "Temperature", value: sub.operatingConditions.temperature },
            { label: "pH", value: sub.operatingConditions.ph },
            { label: "Foam Type", value: sub.operatingConditions.foamType },
            { label: "Shear Level", value: sub.operatingConditions.shearLevel },
          ]}
        />
      </div>

      {/* Engineering Approach */}
      <div>
        <div className="flex items-center space-x-2 mb-4">
          <FlaskConical className="w-4 h-4 text-primary-600" />
          <h4 className="text-xs font-bold text-ink-700 uppercase tracking-wider">
            Engineering Approach
          </h4>
        </div>
        <p className="text-ink-500 text-sm leading-relaxed mb-4">
          {sub.engineeringApproach.description}
        </p>
        <SpecTable
          rows={[
            { label: "Chemistry Platforms", value: sub.engineeringApproach.chemistryPlatforms },
            { label: "Physical Forms", value: sub.engineeringApproach.physicalForms },
            { label: "Incompatibility Level", value: sub.engineeringApproach.incompatibilityLevel },
            { label: "ECO Grade", value: sub.engineeringApproach.ecoGrade },
          ]}
        />
      </div>

      {/* Solution Configurations */}
      <div>
        <div className="flex items-center space-x-2 mb-4">
          <Settings className="w-4 h-4 text-primary-600" />
          <h4 className="text-xs font-bold text-ink-700 uppercase tracking-wider">
            Solution Configurations
          </h4>
        </div>
        <ul className="space-y-2">
          {sub.solutionConfigurations.map((config, i) => (
            <li
              key={i}
              className="flex items-start space-x-3 p-3 rounded-md bg-brand-50 border border-brand-100"
            >
              <CheckCircle className="w-4 h-4 text-brand-600 mt-0.5 flex-shrink-0" />
              <span className="text-ink-700 text-sm">{config}</span>
            </li>
          ))}
        </ul>
      </div>

    </div>
  </div>
);

const IndustryPage = () => {
  const { industrySlug } = useParams<{ industrySlug: string }>();
  const industry = industries.find((i) => i.slug === industrySlug);

  if (!industry) return <Navigate to="/solutions" replace />;

  const seo = getIndustryPageSEO(industrySlug!);
  if (!seo) return <Navigate to="/solutions" replace />;

  return (
    <div className="min-h-screen bg-white">
      <SEOHead meta={seo.meta} schemas={seo.schemas} />

      {/* Hero */}
      <PageHero
        image={industry.heroImage}
        imageAlt={`${industry.name} industrial process`}
        eyebrow="Industry Solutions"
        breadcrumbs={<Breadcrumbs items={seo.breadcrumbs} />}
        title={
          <span className="flex items-center gap-4">
            <span className="hidden sm:inline-flex w-14 h-14 rounded-md bg-white/10 border border-white/25 items-center justify-center flex-shrink-0">
              <IndustryIcon slug={industry.slug} className="w-8 h-8 text-brand-300" />
            </span>
            <span>{industry.name}</span>
          </span>
        }
        subtitle={industry.shortDesc}
      />

      {/* Positioning Note + Sub-process navigation */}
      <section className="px-4 sm:px-6 lg:px-8 pt-12 pb-10 border-b border-surface-line">
        <div className="container-max">
          {industry.positioningNote && (
            <div className="flex items-start space-x-3 p-5 mb-8 rounded-md bg-primary-50 border-l-4 border-primary-600">
              <Info className="w-5 h-5 text-primary-600 flex-shrink-0 mt-0.5" />
              <p className="text-ink-700 text-sm leading-relaxed">
                {industry.positioningNote}
              </p>
            </div>
          )}
          <p className="text-xs font-bold uppercase tracking-wider text-ink-500 mb-3">Process Applications</p>
          <div className="flex flex-wrap gap-2">
            {industry.subProcesses.map((sub, i) => (
              <Link
                key={i}
                to={`/solutions/${industrySlug}/${slugify(sub.name)}`}
                className="text-sm font-semibold px-4 py-2 rounded-md bg-white border border-surface-line text-ink-700 hover:text-primary-700 hover:border-primary-300 hover:bg-primary-50 transition-colors duration-200"
              >
                {sub.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Sub-processes */}
      <section className="section-padding bg-surface-muted">
        <div className="container-max">
          <SectionHeading
            eyebrow="Process Applications"
            title={`Foam control across ${industry.name.toLowerCase()} processes`}
          />
          <div className="space-y-8">
            {industry.subProcesses.map((sub, i) => (
              <div key={i} id={`process-${i}`}>
                <SubProcessBlock sub={sub} industrySlug={industrySlug!} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sustainability Note */}
      <section className="section-padding">
        <div className="container-max grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="eyebrow mb-4">Sustainability</p>
            <div className="flex items-center gap-3 mb-6">
              <Leaf className="w-7 h-7 text-brand-600" />
              <h2 className="section-title">
                Sustainability Note
              </h2>
            </div>
            <div className="p-6 rounded-md bg-brand-50 border-l-4 border-brand-500">
              <p className="text-ink-700 leading-relaxed">
                {industry.sustainabilityNote}
              </p>
            </div>
          </div>
          <img
            src={media.greenLandscape}
            alt="Green hills with wind turbines"
            className="w-full aspect-[16/10] object-cover rounded-lg shadow-card"
            loading="lazy"
          />
        </div>
      </section>

      {/* FAQs */}
      <FAQSection faqs={seo.faqs} heading={`${industry.name} Foam Control FAQ`} />

      {/* Related Industries (hub-and-spoke) */}
      <RelatedPages
        links={seo.relatedPages}
        heading="Explore Other Industries"
        hubLink={seo.hubPage}
      />

      {/* CTA */}
      <section className="section-padding">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 rounded-lg overflow-hidden shadow-card-hover">
            <div className="bg-primary-700 p-10 sm:p-14">
              <p className="eyebrow-light mb-4">Technical Enquiry</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                Discuss your {industry.name.toLowerCase()} process with our technical team
              </h2>
              <p className="text-white/80 text-lg mb-8">
                Tell us about your foam challenge and operating conditions. We'll recommend
                a solution configured for your specific process.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link to="/contact" className="btn-accent group">
                  Discuss Your Process
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link to="/request-pricing" className="btn-secondary">
                  Request Pricing
                </Link>
              </div>
            </div>
            <img src={media.labAnalysis} alt="Analyst working with laboratory instruments" className="w-full h-64 lg:h-full object-cover" loading="lazy" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default IndustryPage;
