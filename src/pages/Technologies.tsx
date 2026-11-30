import { Link } from 'react-router-dom'
import { ArrowRight, Box, Beaker, Droplets, Wind, Trees, Factory, Recycle, ShieldCheck, Waves } from 'lucide-react'
import { SEOHead, Breadcrumbs, FAQSection, RelatedPages, getTechnologiesPageSEO } from '../seo'
import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import { media } from '../data/media'

const chemistryPlatforms = [
  {
    title: "Silicone-Based",
    body: "High-efficiency foam control systems offering rapid knockdown under high temperature and shear conditions. Selected for demanding industrial processes where fast foam collapse is critical.",
    tags: "Textile, Paper, Paint, Polymer",
    icon: <Beaker className="w-5 h-5" />,
    bgImage: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=800&q=60",
  },
  {
    title: "Silicone-Free",
    body: "Foam control solutions designed without silicone for sensitive systems requiring low surface interaction, improved biodegradability and minimal residue formation during processing.",
    tags: "ETP, Paint, Food-adjacent, Finishing",
    icon: <Droplets className="w-5 h-5" />,
    bgImage: "https://images.unsplash.com/photo-1616400619175-5beda3a17896?w=800&q=60",
  },
  {
    title: "Polyether-Based",
    body: "Controlled defoaming systems offering balanced persistence and low toxicity, suitable for biological, surfactant-rich and water-based processes requiring stable foam suppression.",
    tags: "ETP, Fermentation, Coatings",
    icon: <Wind className="w-5 h-5" />,
    bgImage: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=800&q=60",
  },
  {
    title: "Fatty Ester-Based",
    body: "Biodegradability-focused foam control solutions developed for biological and fermentation systems where environmental profile and controlled persistence are prioritized over aggressive foam breaking.",
    tags: "Sugar, ETP, Bio-processes",
    icon: <Trees className="w-5 h-5" />,
    bgImage: "https://images.unsplash.com/photo-1530587191325-3db32d826c18?w=800&q=60",
  },
]

const physicalFormats = [
  {
    title: "Liquid",
    body: "Concentrated liquid systems designed for direct inline dosing, rapid dispersion and performance stability under high temperature or high shear process conditions.",
    tags: "Paint, Textile, Polymer",
    icon: <Droplets className="w-5 h-5" />,
    bgImage: "https://images.unsplash.com/photo-1603126857599-f6e157fa2fe6?w=800&q=60",
  },
  {
    title: "Emulsion",
    body: "Water-based emulsions engineered for easy handling, uniform distribution and controlled release of active components in aqueous industrial systems.",
    tags: "Textile, ETP, Paper",
    icon: <Waves className="w-5 h-5" />,
    bgImage: "https://images.unsplash.com/photo-1559825481-12a05cc00344?w=800&q=60",
  },
  {
    title: "Powder / Solid",
    body: "Solid and powder defoaming systems developed for dry blending or delayed-release applications, providing long shelf life and compatibility with dry formulation processes.",
    tags: "Cement, Mortar, Detergents",
    icon: <Box className="w-5 h-5" />,
    bgImage: "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=800&q=60",
  },
]

const envProfiles = [
  {
    title: "Industrial Grade",
    body: "Performance-driven foam control solutions optimized for demanding industrial processes where regulatory sensitivity is limited and maximum operational efficiency is required.",
    tags: "Textile, Paper, Cement",
    icon: <Factory className="w-5 h-5" />,
    bgImage: "https://images.unsplash.com/photo-1513828583688-c52646db42da?w=800&q=60",
  },
  {
    title: "ETP Compatible",
    body: "Foam control systems developed for wastewater treatment environments, focusing on biological compatibility, reduced toxicity and stable long-term performance under continuous aeration.",
    tags: "ETP, STP",
    icon: <Droplets className="w-5 h-5" />,
    bgImage: "https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?w=800&q=60",
  },
  {
    title: "Water-Reuse Oriented",
    body: "Advanced foam control solutions engineered with enhanced biodegradability and low aquatic impact, supporting wastewater reuse and sustainability-focused treatment systems.",
    tags: "Reuse STP, ZLD",
    icon: <Recycle className="w-5 h-5" />,
    bgImage: "https://images.unsplash.com/photo-1468421870903-4df1664ac249?w=800&q=60",
  },
  {
    title: "Food-Contact Capable (Custom)",
    body: "Qualification-based foam control solutions developed through collaborative evaluation, designed to meet process safety and regulatory expectations for food, beverage and sensitive applications.",
    tags: "Food, Beverage, Pharma",
    icon: <ShieldCheck className="w-5 h-5" />,
    bgImage: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=800&q=60",
  },
]

interface TechCardProps {
  title: string
  body: string
  tags: string
  icon: React.ReactNode
  bgImage?: string
}

const TechCard = ({ title, body, tags, icon, bgImage }: TechCardProps) => (
  <div className="card card-hover flex flex-col h-full overflow-hidden group">
    {bgImage && (
      <div className="relative h-36 overflow-hidden">
        <img src={bgImage} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" onError={(e) => { if (e.currentTarget.src !== media.warehouse) e.currentTarget.src = media.warehouse }} />
      </div>
    )}
    <div className="p-6 flex flex-col flex-1">
      <div className="w-10 h-10 rounded-md bg-primary-50 text-primary-600 flex items-center justify-center mb-4">
        {icon}
      </div>
      <h3 className="text-base font-bold text-ink-900 mb-3">{title}</h3>
      <p className="text-ink-500 text-sm leading-relaxed mb-4 flex-1">{body}</p>
      <div className="spec-row border-t border-surface-line">
        <span className="spec-label whitespace-nowrap">Typical use</span>
        <span className="spec-value">{tags}</span>
      </div>
      <Link
        to="/solutions"
        className="mt-4 text-primary-600 hover:text-primary-700 text-sm font-semibold inline-flex items-center transition-colors duration-200"
      >
        View applications <ArrowRight className="w-3.5 h-3.5 ml-1" />
      </Link>
    </div>
  </div>
)

const Technologies = () => {
  const seo = getTechnologiesPageSEO();

  return (
    <div className="bg-white">
      <SEOHead meta={seo.meta} schemas={seo.schemas} />
      <PageHero
        image={media.labAnalysis}
        imageAlt="Analyst working with laboratory instruments"
        eyebrow="Technologies"
        title="Foam Control Technologies Across Chemistry, Form & Sustainability"
        subtitle="Our solutions are engineered using multiple chemistry platforms and physical formats, selected based on process conditions and environmental requirements."
        breadcrumbs={<Breadcrumbs items={seo.breadcrumbs} />}
      />

      {/* Block A - Chemistry Platforms */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <SectionHeading eyebrow="Chemistry" title="Chemistry Platforms" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {chemistryPlatforms.map((c, i) => (
              <TechCard key={i} {...c} />
            ))}
          </div>
        </div>
      </section>

      {/* Block B - Physical Formats */}
      <section className="section-padding bg-surface-muted">
        <div className="container-max">
          <SectionHeading eyebrow="Form" title="Physical Formats" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {physicalFormats.map((f, i) => (
              <TechCard key={i} {...f} />
            ))}
          </div>
        </div>
      </section>

      {/* Block C - Environmental Profile */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <SectionHeading eyebrow="Environment" title="Environmental Profile" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {envProfiles.map((e, i) => (
              <TechCard key={i} {...e} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-surface-muted">
        <div className="container-max">
          <div className="bg-primary-700 rounded-lg shadow-card-hover p-10 sm:p-14">
            <p className="eyebrow-light mb-4">Technical Enquiry</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
              Need help selecting the right technology?
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-2xl">
              Our technical team will recommend the right chemistry, form and environmental profile for your process.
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

export default Technologies
