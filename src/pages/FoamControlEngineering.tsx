import { Link } from 'react-router-dom'
import { ArrowRight, Waves, Thermometer, FlaskConical, Box, Leaf } from 'lucide-react'
import { SEOHead, Breadcrumbs, FAQSection, RelatedPages, getEngineeringPageSEO } from '../seo'
import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import { media } from '../data/media'

const FoamControlEngineering = () => {
  const seo = getEngineeringPageSEO();
  const pillars = [
    {
      icon: <Waves className="w-8 h-8" />,
      title: "Foam Mechanism",
      desc: "We start by understanding how foam forms in your process. Is it surfactant-driven, mechanical, biological or resin-based? Each type requires a different control strategy. Applying the wrong approach wastes chemical and creates new problems.",
      bgImage: "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=800&q=60",
    },
    {
      icon: <Thermometer className="w-8 h-8" />,
      title: "Process Window",
      desc: "Temperature, pH, shear level and contact time define the operating window. A defoamer that works at 40°C may fail at 120°C. We match the solution to your actual plant conditions - not lab conditions.",
      bgImage: "https://images.unsplash.com/photo-1579154204601-01588f351e67?w=800&q=60",
    },
    {
      icon: <FlaskConical className="w-8 h-8" />,
      title: "Chemistry Compatibility",
      desc: "The defoamer must work with your process chemistry, not against it. Silicone in the wrong textile process causes spots. The wrong chemistry in paint causes craters. We select platforms that are compatible with your system.",
      bgImage: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=800&q=60",
    },
    {
      icon: <Box className="w-8 h-8" />,
      title: "Physical Form",
      desc: "Liquid, emulsion, powder or granular - the physical form affects dosing, dispersion and performance. We recommend the form that fits your dosing system and process requirements.",
      bgImage: "https://images.unsplash.com/photo-1603126857599-f6e157fa2fe6?w=800&q=60",
    },
    {
      icon: <Leaf className="w-8 h-8" />,
      title: "Environmental Profile",
      desc: "Industrial grade, ETP compatible, water-reuse oriented or food-contact capable - we match the environmental profile to your discharge requirements and sustainability goals.",
      bgImage: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=60",
    },
  ]

  return (
    <div className="bg-white">
      <SEOHead meta={seo.meta} schemas={seo.schemas} />
      <PageHero
        image={media.engineer}
        imageAlt="Engineer working on process equipment"
        eyebrow="Engineering Approach"
        title="Foam Control Engineering"
        subtitle={
          <>
            <p className="mb-4">We don't just sell defoamers. We control foam by understanding your process.</p>
            <p className="text-base text-white/75">
              Every foam problem has a root cause. Our engineering approach identifies that cause and matches the right chemistry, form and dosage to solve it reliably - under your real plant conditions, not theoretical ones.
            </p>
          </>
        }
        breadcrumbs={<Breadcrumbs items={seo.breadcrumbs} />}
      />

      <section className="section-padding bg-white">
        <div className="container-max">
          <SectionHeading
            align="center"
            eyebrow="Five Dimensions"
            title="How We Think"
            lead="We control foam by understanding five critical dimensions of your process."
          />

          <div className="space-y-6">
            {pillars.map((p, i) => (
              <div
                key={i}
                className="card overflow-hidden flex flex-col md:flex-row group"
              >
                <div className="relative md:w-72 h-48 md:h-auto flex-shrink-0 overflow-hidden">
                  <img src={p.bgImage} alt="" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" onError={(e) => { if (e.currentTarget.src !== media.qcLab) e.currentTarget.src = media.qcLab }} />
                </div>
                <div className="flex items-start gap-6 p-8">
                  <div className="w-16 h-16 bg-primary-50 rounded-md flex items-center justify-center text-primary-600 flex-shrink-0">
                    {p.icon}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-brand-700 tracking-widest mb-1">0{i + 1}</p>
                    <h3 className="text-xl font-bold text-ink-900 mb-3">{p.title}</h3>
                    <p className="text-ink-500 leading-relaxed">{p.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-surface-muted">
        <div className="container-max">
          <div className="bg-primary-700 rounded-lg shadow-card-hover p-10 sm:p-14">
            <p className="eyebrow-light mb-4">Outcome</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">The Result</h2>
            <p className="text-white/80 text-lg leading-relaxed mb-8 max-w-3xl">
              When you combine foam mechanism understanding, process window analysis, chemistry compatibility, physical form selection and environmental profiling - you get a solution that works. Not a product. A configuration designed for your process.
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

export default FoamControlEngineering
