import { Link } from 'react-router-dom'
import { ArrowRight, Droplets, Recycle, BarChart3, AlertCircle } from 'lucide-react'
import { SEOHead, Breadcrumbs, FAQSection, RelatedPages, getSustainabilityPageSEO } from '../seo'
import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import { media } from '../data/media'

const Sustainability = () => {
  const seo = getSustainabilityPageSEO();
  const principles = [
    {
      icon: <BarChart3 className="w-7 h-7" />,
      title: "Lower Dosage = Lower Discharge",
      desc: "Efficient defoaming means less chemical per unit of production. Lower dosage directly reduces the chemical load in your effluent stream. We optimize formulations for maximum performance at minimum concentration.",
    },
    {
      icon: <Recycle className="w-7 h-7" />,
      title: "Process Stability = Less Waste",
      desc: "Stable foam control means fewer process upsets, less rework and reduced material waste. When foam is controlled reliably, your process runs cleaner and produces less off-spec output.",
    },
    {
      icon: <Droplets className="w-7 h-7" />,
      title: "Targeted Chemistry = Reduced Environmental Load",
      desc: "Selecting the right chemistry for your specific process means no over-engineering and no unnecessary chemical complexity. Targeted solutions reduce environmental impact by design.",
    },
  ]

  return (
    <div className="bg-white">
      <SEOHead meta={seo.meta} schemas={seo.schemas} />
      <PageHero
        image={media.greenLandscape}
        imageAlt="Green hills with wind turbines - sustainability"
        eyebrow="Sustainability"
        title="Sustainable Foam Control by Design"
        subtitle="Sustainability in foam control isn't about marketing claims. It's about engineering solutions that inherently reduce environmental impact through smarter chemistry, lower dosage and better process fit."
        breadcrumbs={<Breadcrumbs items={seo.breadcrumbs} />}
      />

      <section className="section-padding bg-white">
        <div className="container-max">
          <SectionHeading
            eyebrow="Principles"
            title="Our Approach"
            lead="Three principles guide our sustainability thinking."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {principles.map((p, i) => (
              <div
                key={i}
                className="card p-8 border-t-[3px] border-t-brand-500"
              >
                <div className="w-14 h-14 bg-brand-50 rounded-md flex items-center justify-center text-brand-600 mb-5">
                  {p.icon}
                </div>
                <h3 className="text-xl font-bold text-ink-900 mb-3">{p.title}</h3>
                <p className="text-ink-500 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Honesty Note */}
      <section className="section-padding bg-surface-muted">
        <div className="container-max">
          <div className="card p-8 border-l-4 border-l-amber-500">
            <div className="flex items-start space-x-4">
              <AlertCircle className="w-6 h-6 text-amber-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-lg font-bold text-ink-900 mb-2">A Note on Honesty</h3>
                <p className="text-ink-700 leading-relaxed">
                  Sustainability performance depends on application and system design. We don't make blanket "green" claims. Instead, we work with you to understand your environmental targets and configure solutions that genuinely move you toward them - with measurable results, not marketing language.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="bg-primary-700 rounded-lg shadow-card-hover p-10 sm:p-14">
            <p className="eyebrow-light mb-4">Technical Enquiry</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
              Want to reduce your environmental footprint?
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-2xl">
              Let's discuss how optimized foam control can lower your chemical discharge and improve process sustainability.
            </p>
            <Link to="/contact" className="btn-accent group">
              Discuss Your Process
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      <FAQSection faqs={seo.faqs} />
      <RelatedPages links={seo.relatedPages} heading="Explore More" />
    </div>
  )
}

export default Sustainability
