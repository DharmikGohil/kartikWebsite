// ─── Chemistry Platform × Industry Programmatic Page ──────────────

import { useParams, Link, Navigate } from "react-router-dom";
import { ArrowRight, CheckCircle, CheckCircle2, AlertTriangle, Thermometer, Gauge, Leaf } from "lucide-react";
import { industries } from "../data/industries";
import { getChemistryBySlug, chemistryPlatforms } from "../data/chemistryPlatforms";
import { IndustryIcon } from "../data/industryIcons";
import { SEOHead, Breadcrumbs, FAQSection, RelatedPages } from "../seo";
import { getChemistryPageSEO, getChemistryIndustryPageSEO } from "../seo/chemistrySeo";
import { media, chemistryImages } from "../data/media";
import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";

const heroImage = (slug: string) => (chemistryImages[slug] ?? media.glassware).replace("w=900", "w=1600");

export function ChemistryHubPage() {
  const seo = getChemistryPageSEO();

  return (
    <div className="bg-white">
      <SEOHead meta={seo.meta} schemas={seo.schemas} />
      <PageHero
        image={media.glassware}
        imageAlt="Laboratory glassware"
        eyebrow="Product Portfolio"
        title="Defoamer Chemistry Platforms"
        subtitle="We engineer foam control solutions using five chemistry platforms, each selected based on your process conditions, compatibility requirements, and environmental profile."
        breadcrumbs={<Breadcrumbs items={seo.breadcrumbs} />}
      />

      <section className="section-padding bg-surface-muted">
        <div className="container-max">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {chemistryPlatforms.map((chem) => (
              <Link
                key={chem.slug}
                to={`/chemistry/${chem.slug}`}
                className="card card-hover group overflow-hidden flex flex-col"
              >
                <div className="relative h-44 overflow-hidden">
                  <img src={chemistryImages[chem.slug] ?? media.glassware} alt={chem.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                  <span className="absolute top-4 left-4 bg-white/95 text-primary-700 text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded">
                    {chem.shortName}
                  </span>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h2 className="text-lg font-bold text-ink-900 mb-2 group-hover:text-primary-600 transition-colors">
                    {chem.name}
                  </h2>
                  <p className="text-ink-500 text-sm leading-relaxed mb-4 line-clamp-2">
                    {chem.description}
                  </p>
                  <div className="mt-auto">
                    <div className="spec-row"><span className="spec-label inline-flex items-center gap-1.5"><Thermometer className="w-3.5 h-3.5" />Temperature</span><span className="spec-value">{chem.temperatureRange}</span></div>
                    <div className="spec-row"><span className="spec-label inline-flex items-center gap-1.5"><Gauge className="w-3.5 h-3.5" />pH range</span><span className="spec-value">{chem.phRange}</span></div>
                    <div className="spec-row"><span className="spec-label inline-flex items-center gap-1.5"><Leaf className="w-3.5 h-3.5" />Biodegradability</span><span className="spec-value">{chem.biodegradability}</span></div>
                    <span className="mt-4 inline-flex items-center text-sm font-semibold text-primary-600">
                      Technical details <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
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

export default function ChemistryPage() {
  const { chemistrySlug, industrySlug } = useParams<{
    chemistrySlug: string;
    industrySlug?: string;
  }>();

  if (!chemistrySlug) return <Navigate to="/chemistry" replace />;

  const chemistry = getChemistryBySlug(chemistrySlug);
  if (!chemistry) return <Navigate to="/chemistry" replace />;

  // If industry-specific chemistry page
  if (industrySlug) {
    const industry = industries.find((i) => i.slug === industrySlug);
    if (!industry) return <Navigate to={`/chemistry/${chemistrySlug}`} replace />;

    const seo = getChemistryIndustryPageSEO(chemistrySlug, industrySlug);
    if (!seo) return <Navigate to={`/chemistry/${chemistrySlug}`} replace />;

    return (
      <div className="bg-white">
        <SEOHead meta={seo.meta} schemas={seo.schemas} />
        <PageHero
          image={heroImage(chemistry.slug)}
          imageAlt={chemistry.name}
          eyebrow={`${chemistry.shortName} · ${industry.name}`}
          title={`${chemistry.shortName} Defoamers for ${industry.name}`}
          subtitle={chemistry.description}
          breadcrumbs={<Breadcrumbs items={seo.breadcrumbs} />}
        />

        <section className="section-padding bg-white">
          <div className="container-max grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="card p-8">
              <h2 className="text-xl font-bold text-ink-900 mb-5 flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-brand-600" /> Advantages
              </h2>
              <ul className="space-y-3">
                {chemistry.advantages.map((a, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-brand-600 mt-0.5 flex-shrink-0" />
                    <span className="text-ink-700">{a}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="card p-8">
              <h2 className="text-xl font-bold text-ink-900 mb-5 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-600" /> Considerations
              </h2>
              <ul className="space-y-3">
                {chemistry.limitations.map((l, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm">
                    <div className="w-1.5 h-1.5 bg-amber-500 rounded-full mt-2 flex-shrink-0" />
                    <span className="text-ink-700">{l}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="section-padding bg-surface-muted">
          <div className="container-max">
            <SectionHeading
              eyebrow="Process Stages"
              title={`${industry.name} Process Stages Using ${chemistry.shortName} Chemistry`}
            />
            <div className="card overflow-x-auto">
              <table className="w-full text-sm min-w-[480px]">
                <thead className="bg-surface-muted">
                  <tr className="text-left text-xs uppercase tracking-wider text-ink-500">
                    <th className="px-5 py-3 font-semibold">Process stage</th>
                    <th className="px-5 py-3 font-semibold">Temperature</th>
                    <th className="px-5 py-3 font-semibold">pH</th>
                    <th className="px-5 py-3"><span className="sr-only">Link</span></th>
                  </tr>
                </thead>
                <tbody>
                  {industry.subProcesses
                    .filter((sp) =>
                      sp.engineeringApproach.chemistryPlatforms
                        .toLowerCase()
                        .includes(chemistry.shortName.toLowerCase().split("-")[0].split(" ")[0])
                    )
                    .map((sp, i) => {
                      const href = `/solutions/${industry.slug}/${sp.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}`;
                      return (
                        <tr key={i} className="border-t border-surface-line hover:bg-primary-50/50 transition-colors">
                          <td className="px-5 py-4">
                            <Link to={href} className="font-semibold text-ink-900 hover:text-primary-600 transition-colors">
                              {sp.name}
                            </Link>
                          </td>
                          <td className="px-5 py-4 text-ink-700">{sp.operatingConditions.temperature}</td>
                          <td className="px-5 py-4 text-ink-700">{sp.operatingConditions.ph}</td>
                          <td className="px-5 py-4 text-right">
                            <Link to={href} className="inline-flex items-center text-primary-600 hover:text-primary-700 font-semibold" aria-label={sp.name}>
                              <ArrowRight className="w-4 h-4" />
                            </Link>
                          </td>
                        </tr>
                      );
                    })}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <FAQSection faqs={seo.faqs} />
        <RelatedPages links={seo.relatedPages} hubLink={seo.hubPage} />

        <section className="section-padding bg-white">
          <div className="container-max">
            <div className="bg-primary-700 rounded-lg shadow-card-hover p-10 sm:p-14">
              <p className="eyebrow-light mb-4">Technical Enquiry</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                Need {chemistry.shortName.toLowerCase()} defoamers for {industry.name.toLowerCase()}?
              </h2>
              <p className="text-white/80 text-lg mb-8 max-w-2xl">
                Our technical team will evaluate your process conditions and recommend the optimal {chemistry.shortName.toLowerCase()} formulation.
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

  // Chemistry platform overview page
  const seo = getChemistryPageSEO(chemistrySlug);

  const applicableInds = industries.filter((i) =>
    chemistry.applicableIndustries.includes(i.slug)
  );

  return (
    <div className="bg-white">
      <SEOHead meta={seo.meta} schemas={seo.schemas} />
      <PageHero
        image={heroImage(chemistry.slug)}
        imageAlt={chemistry.name}
        eyebrow={`Chemistry Platform · ${chemistry.shortName}`}
        title={chemistry.name}
        subtitle={chemistry.description}
        breadcrumbs={<Breadcrumbs items={seo.breadcrumbs} />}
      />

      <section className="section-padding bg-white">
        <div className="container-max grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-7">
            <p className="eyebrow mb-4">Mechanism</p>
            <h2 className="section-title mb-6">How It Works</h2>
            <p className="text-ink-700 text-lg leading-relaxed">{chemistry.mechanism}</p>
          </div>
          <div className="lg:col-span-5">
            <div className="card overflow-hidden">
              <div className="bg-surface-muted px-6 py-3 border-b border-surface-line text-xs font-semibold uppercase tracking-wider text-ink-500">
                Technical data
              </div>
              <div className="px-6 py-2">
                <div className="spec-row"><span className="spec-label inline-flex items-center gap-1.5"><Thermometer className="w-3.5 h-3.5" />Temperature</span><span className="spec-value">{chemistry.temperatureRange}</span></div>
                <div className="spec-row"><span className="spec-label inline-flex items-center gap-1.5"><Gauge className="w-3.5 h-3.5" />pH Range</span><span className="spec-value">{chemistry.phRange}</span></div>
                <div className="spec-row"><span className="spec-label inline-flex items-center gap-1.5"><Leaf className="w-3.5 h-3.5" />Biodegradability</span><span className="spec-value">{chemistry.biodegradability}</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-surface-muted">
        <div className="container-max">
          <SectionHeading eyebrow="Applications" title={`Industries Using ${chemistry.shortName} Chemistry`} />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {applicableInds.map((ind) => (
              <Link
                key={ind.slug}
                to={`/chemistry/${chemistrySlug}/${ind.slug}`}
                className="card card-hover block p-6 group"
              >
                <div className="w-11 h-11 rounded-md bg-primary-50 text-primary-600 flex items-center justify-center mb-4">
                  <IndustryIcon slug={ind.slug} className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-ink-900 group-hover:text-primary-600 transition-colors">
                  {chemistry.shortName} for {ind.name}
                </h3>
                <p className="text-ink-500 text-sm mt-1 line-clamp-2">{ind.shortDesc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FAQSection faqs={seo.faqs} heading={`${chemistry.shortName} Defoamer FAQ`} />
      <RelatedPages links={seo.relatedPages} heading="Other Chemistry Platforms" hubLink={seo.hubPage} />
    </div>
  );
}
