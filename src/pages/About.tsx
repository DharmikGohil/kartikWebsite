import { Link } from 'react-router-dom'
import { ArrowRight, Globe } from 'lucide-react'
import { SEOHead, Breadcrumbs, RelatedPages, getAboutPageSEO } from '../seo'
import { media } from '../data/media'
import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'

const About = () => {
  const seo = getAboutPageSEO();

  return (
    <div className="min-h-screen bg-white">
      <SEOHead meta={seo.meta} schemas={seo.schemas} />
      {/* Header */}
      <PageHero
        image={media.labTeam}
        imageAlt="Scientists working in a chemical research laboratory"
        eyebrow="Company profile"
        breadcrumbs={<Breadcrumbs items={seo.breadcrumbs} />}
        title={<>About ChemAssure Global</>}
        subtitle={
          <>
            <p className="mb-4">
              ChemAssure Global is a specialty chemical company focused on industrial foam control. We engineer application-specific defoamers and antifoams for process industries where foam disrupts efficiency, quality and throughput.
            </p>
            <p className="text-base text-white/75">
              Headquartered in Surat, Gujarat, India, we serve manufacturers across textiles, wastewater, paints, paper, cement, sugar, food processing, pharma, oil & gas and municipal water systems.
            </p>
          </>
        }
      />

      {/* Company Profile */}
      <section className="section-padding">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <p className="eyebrow mb-4">Who we are</p>
              <h2 className="section-title mb-6">Company profile</h2>
              <div className="space-y-4 text-ink-700 leading-relaxed">
                <p>
                  ChemAssure Global was established with a clear purpose: to bring engineering-led foam control to Indian industry. In a market dominated by generic chemical trading, we saw the need for a company that understands process conditions before recommending chemistry.
                </p>
                <p>
                  We are not a trading house. We develop, formulate and supply application-specific defoamers configured for real plant conditions. Every product we deliver is backed by process analysis, chemistry selection and field validation.
                </p>
                <p>
                  Our team combines chemical engineering expertise with hands-on plant experience across 10+ industrial sectors. We work directly with production and process teams to solve foam challenges that affect output, quality and compliance.
                </p>
              </div>
            </div>
            <div className="card overflow-hidden">
              <div className="px-6 py-3 bg-surface-muted border-b border-surface-line text-xs font-semibold text-ink-500">
                Company facts
              </div>
              <dl className="divide-y divide-surface-line">
                {[
                  { label: "Company name", value: "ChemAssure Global" },
                  { label: "Industry", value: "Specialty chemicals: foam control" },
                  { label: "Headquarters", value: "Ground Floor, Plot No. 134, Pramukh Park Society, Sanya Road, Simada Gam, Patel Park, Surat - 395006, Gujarat, India" },
                  { label: "Sectors served", value: "10+ industrial sectors" },
                  { label: "Product range", value: "Defoamers & antifoams" },
                  { label: "Chemistry platforms", value: "Silicone, polyether, fatty ester, hybrid" },
                  { label: "Service model", value: "Application engineering + supply" },
                ].map((item, i) => (
                  <div key={i} className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-4 px-6 py-4">
                    <dt className="text-xs text-ink-400 sm:w-40 flex-shrink-0 pt-0.5">{item.label}</dt>
                    <dd className="text-ink-900 text-sm font-medium">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & vision */}
      <section className="section-padding bg-surface-muted">
        <div className="container-max grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          <div>
            <p className="eyebrow mb-3">Mission</p>
            <p className="text-2xl text-ink-900 leading-snug">
              To deliver reliable, process-specific foam control solutions that improve industrial efficiency, reduce chemical waste and support sustainable manufacturing.
            </p>
            <p className="mt-4 text-ink-500">We exist to solve foam problems that generic products cannot.</p>
          </div>
          <div className="lg:border-l lg:border-surface-line lg:pl-16">
            <p className="eyebrow mb-3">Vision</p>
            <p className="text-2xl text-ink-900 leading-snug">
              To become India's most trusted foam control engineering company, recognized for technical depth, honest recommendations and measurable results.
            </p>
            <p className="mt-4 text-ink-500">We aim to set the standard for how specialty chemicals should be selected and applied.</p>
          </div>
        </div>
      </section>

      {/* Why we exist */}
      <section className="section-padding">
        <div className="container-max grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <p className="eyebrow mb-4">Our purpose</p>
            <h2 className="section-title mb-6">Why we exist</h2>
            <div className="space-y-5 text-ink-700 leading-relaxed">
              <p>
                Most foam control products in the Indian market are sold as commodities: generic formulations pushed without understanding the process they go into. The result is overdosing, poor performance, unnecessary cost and sometimes process damage.
              </p>
              <p>
                We started ChemAssure Global because we believe foam control deserves the same engineering rigor as any other process parameter. Temperature, pH, shear, foam mechanism and chemistry compatibility determine what works. Not a sales pitch.
              </p>
              <p>
                Our purpose is simple: help manufacturers control foam effectively, efficiently and sustainably. Every solution we deliver is configured for the specific process it goes into.
              </p>
            </div>
          </div>
          <img
            src={media.engineer}
            alt="Engineer inspecting industrial process equipment"
            className="w-full aspect-[4/3] object-cover rounded-lg shadow-card"
            loading="lazy"
          />
        </div>
      </section>

      {/* How we work: numbered steps, no cards */}
      <section className="section-padding bg-surface-muted">
        <div className="container-max">
          <SectionHeading
            eyebrow="Our approach"
            title="How we work"
            lead="We don't sell standard products. We configure solutions based on your process"
          />
          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
            {[
              { title: "Understand the process", desc: "We start by understanding your foam mechanism, operating window and chemistry environment. No assumptions." },
              { title: "Select the chemistry", desc: "We choose silicone, silicone-free, polyether, fatty ester or hybrid chemistry based on compatibility and performance requirements." },
              { title: "Configure the solution", desc: "Physical form, dosage method and environmental profile are all configured for your specific process conditions." },
              { title: "Validate in practice", desc: "Field trials under real plant conditions. We adjust until the solution performs reliably in your actual operating environment." },
            ].map((item, i) => (
              <li key={item.title} className="border-t border-ink-900/15 pt-5">
                <span className="block text-4xl font-medium text-primary-600 mb-4 tabular-nums">{i + 1}</span>
                <h3 className="text-lg font-medium text-ink-900 mb-2">{item.title}</h3>
                <p className="text-ink-500 text-sm leading-relaxed">{item.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Values and quality: ruled lists */}
      <section className="section-padding">
        <div className="container-max grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <p className="eyebrow mb-4">Values and quality</p>
            <h2 className="section-title mb-4">What we hold ourselves to</h2>
            <p className="lead">The principles that guide every recommendation, and how quality is built into the way we work</p>
          </div>
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-x-12">
            <dl>
              {[
                { title: "Integrity", desc: "No fake claims, no greenwashing. We tell you what works, what doesn't, and why." },
                { title: "Engineering rigor", desc: "Every recommendation is backed by process logic. We select chemistry based on operating conditions, not sales targets." },
                { title: "Customer partnership", desc: "We work alongside your plant team as technical partners invested in your process outcomes." },
                { title: "Continuous improvement", desc: "We refine our formulations, processes and knowledge continuously." },
              ].map((item) => (
                <div key={item.title} className="py-5 border-b border-surface-line first:pt-0 md:first:pt-5 md:first:border-t">
                  <dt className="font-medium text-ink-900 mb-1">{item.title}</dt>
                  <dd className="text-sm text-ink-500 leading-relaxed">{item.desc}</dd>
                </div>
              ))}
            </dl>
            <dl>
              {[
                { title: "Raw material traceability", desc: "Every formulation uses traceable raw materials from established suppliers, with batch records and supplier documentation." },
                { title: "Process-validated solutions", desc: "Recommendations are validated under real plant conditions before deployment, not on lab results alone." },
                { title: "Working toward certification", desc: "We are actively working toward ISO and industry-standard quality certifications. Our systems are designed to meet these benchmarks as we scale." },
              ].map((item) => (
                <div key={item.title} className="py-5 border-b border-surface-line md:first:border-t">
                  <dt className="font-medium text-ink-900 mb-1">{item.title}</dt>
                  <dd className="text-sm text-ink-500 leading-relaxed">{item.desc}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Capabilities: photo beside a compact list */}
      <section className="section-padding bg-surface-muted">
        <div className="container-max grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <img
            src={media.chemistPipette}
            alt="Chemist preparing a defoamer sample in the laboratory"
            className="w-full aspect-[4/3] object-cover rounded-lg shadow-card order-2 lg:order-1"
            loading="lazy"
          />
          <div className="order-1 lg:order-2">
            <p className="eyebrow mb-4">Capabilities</p>
            <h2 className="section-title mb-8">From formulation to field deployment</h2>
            <ul className="space-y-6">
              {[
                { title: "Formulation development", desc: "Custom defoamer formulations developed for specific process conditions." },
                { title: "Application engineering", desc: "On-site process analysis, dosage optimization and field trials with your plant team." },
                { title: "Five chemistry platforms", desc: "Silicone, silicone-free, polyether, fatty ester and hybrid. Chemistry selected for your process, not our inventory." },
                { title: "Technical support", desc: "Direct access to our technical team, with no call centers or ticket queues." },
              ].map((item) => (
                <li key={item.title} className="grid grid-cols-[auto_1fr] gap-4">
                  <span className="mt-2 w-2 h-2 rounded-full bg-brand-500" aria-hidden="true" />
                  <div>
                    <h3 className="font-medium text-ink-900">{item.title}</h3>
                    <p className="text-sm text-ink-500 leading-relaxed">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Industry Reach */}
      <section className="section-padding bg-surface-muted">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <p className="eyebrow mb-4">Industry reach</p>
              <div className="flex items-center gap-3 mb-6">
                <Globe className="w-7 h-7 text-brand-600" />
                <h2 className="section-title">Where we operate</h2>
              </div>
              <p className="text-ink-700 leading-relaxed mb-6">
                Headquartered in Surat, Gujarat, we serve industrial clients across India with foam control solutions engineered for local process conditions and global performance standards.
              </p>
              <p className="text-ink-500 text-sm leading-relaxed">
                Our coverage spans textiles, wastewater treatment, paints & coatings, paper & pulp, cement & construction, sugar & fermentation, food & beverage, pharmaceutical, oil & gas and municipal water systems.
              </p>
            </div>
            <div className="grid grid-cols-2 bg-white rounded-lg shadow-card border border-surface-line overflow-hidden">
              {[
                { num: "10+", label: "Industries served" },
                { num: "5", label: "Chemistry platforms" },
                { num: "22+", label: "Product grades" },
                { num: "3", label: "ECO grade levels" },
              ].map((stat, i) => (
                <div key={i} className={`p-6 lg:p-8 border-surface-line ${i % 2 === 1 ? 'border-l' : ''} ${i > 1 ? 'border-t' : ''}`}>
                  <div className="text-3xl lg:text-4xl font-semibold text-primary-600 mb-1">{stat.num}</div>
                  <div className="text-ink-700 text-sm font-semibold">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 rounded-lg overflow-hidden shadow-card-hover">
            <div className="bg-primary-700 p-10 sm:p-14">
              <p className="eyebrow-light mb-4">Work with us</p>
              <h2 className="text-3xl sm:text-4xl font-medium text-white mb-4">
                Ready to work with us?
              </h2>
              <p className="text-white/80 text-lg mb-8">
                Tell us about your process. We'll tell you how we can help.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link to="/contact" className="btn-accent group">
                  Discuss your process
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
            <img src={media.qcLab} alt="Quality control laboratory benches" className="w-full h-64 lg:h-full object-cover" loading="lazy" />
          </div>
        </div>
      </section>

      <RelatedPages links={seo.relatedPages} heading="Explore more" />
    </div>
  )
}

export default About
