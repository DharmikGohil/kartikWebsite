import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { industries } from '../data/industries'
import { IndustryIcon } from '../data/industryIcons'
import { media } from '../data/media'
import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import { SEOHead, Breadcrumbs, FAQSection, getSolutionsHubSEO } from '../seo'

const Solutions = () => {
  const seo = getSolutionsHubSEO();

  return (
    <div className="min-h-screen bg-white">
      <SEOHead meta={seo.meta} schemas={seo.schemas} />
      <PageHero
        image={media.processPlant}
        imageAlt="Industrial process plant with stainless steel piping"
        eyebrow="Industries We Serve"
        breadcrumbs={<Breadcrumbs items={seo.breadcrumbs} />}
        title="Solutions by Industry"
        subtitle="Every industry has unique foam challenges, operating conditions and chemistry requirements. We engineer foam control solutions specific to each - not one-size-fits-all products."
      />

      <section className="section-padding bg-surface-muted">
        <div className="container-max">
          <SectionHeading
            eyebrow="Industry Solutions"
            title="Select your industry"
            lead="Foam control configured for the sub-processes inside each sector."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {industries.map((ind) => (
              <Link
                key={ind.slug}
                to={`/solutions/${ind.slug}`}
                className="card card-hover group h-full overflow-hidden flex flex-col"
              >
                <div className="relative h-44 overflow-hidden">
                  <img src={ind.heroImage} alt={ind.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />                </div>
                <div className="p-7 flex flex-col flex-1">
                  <div className="w-11 h-11 -mt-12 mb-4 relative rounded-md bg-primary-50 border-2 border-white shadow-card flex items-center justify-center text-primary-600">
                    <IndustryIcon slug={ind.slug} className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-bold text-ink-900 mb-3 group-hover:text-primary-600 transition-colors duration-200">
                    {ind.name}
                  </h3>
                  <p className="text-ink-500 text-sm leading-relaxed mb-4">{ind.shortDesc}</p>
                  <div className="mt-auto text-primary-600 text-sm font-semibold inline-flex items-center">
                    View solutions <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 rounded-lg overflow-hidden shadow-card-hover">
            <div className="bg-primary-700 p-10 sm:p-14">
              <p className="eyebrow-light mb-4">Custom Solutions</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                Don't see your industry?
              </h2>
              <p className="text-white/80 text-lg mb-8">
                We engineer custom foam control solutions for any industrial process. Tell us about your foam challenge.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link to="/contact" className="btn-accent group">
                  Discuss Your Process
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
            <img src={media.engineer} alt="Engineer working on process equipment" className="w-full h-64 lg:h-full object-cover" loading="lazy" />
          </div>
        </div>
      </section>

      <FAQSection faqs={seo.faqs} />
    </div>
  )
}

export default Solutions
