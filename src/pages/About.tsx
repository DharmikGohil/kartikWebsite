import { Link } from 'react-router-dom'
import { ArrowRight, Globe, Shield, Settings, FlaskConical, Target, Eye, Cpu, Beaker, Award, TrendingUp, Users, Building2, Lightbulb } from 'lucide-react'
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
        eyebrow="Company Profile"
        breadcrumbs={<Breadcrumbs items={seo.breadcrumbs} />}
        title={<>About ChemAssure Global</>}
        subtitle={
          <>
            <p className="mb-4">
              ChemAssure Global is a specialty chemical company focused on industrial foam control. We engineer application-specific defoamers and antifoams for process industries where foam disrupts efficiency, quality and throughput.
            </p>
            <p className="text-base text-white/75">
              Headquartered in Surat, Gujarat, India - we serve manufacturers across textiles, wastewater, paints, paper, cement, sugar, food processing, pharma, oil & gas and municipal water systems.
            </p>
          </>
        }
      />

      {/* Company Profile */}
      <section className="section-padding">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <p className="eyebrow mb-4">Who We Are</p>
              <h2 className="section-title mb-6">Company Profile</h2>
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
              <div className="px-6 py-3 bg-surface-muted border-b border-surface-line text-xs font-bold uppercase tracking-wider text-ink-500">
                Company Facts
              </div>
              <dl className="divide-y divide-surface-line">
                {[
                  { label: "Company Name", value: "ChemAssure Global" },
                  { label: "Industry", value: "Specialty Chemicals - Foam Control" },
                  { label: "Headquarters", value: "Ground Floor, Plot No. 134, Pramukh Park Society, Sanya Road, Simada Gam, Patel Park, Surat - 395006, Gujarat, India" },
                  { label: "Sectors Served", value: "10+ Industrial Sectors" },
                  { label: "Product Range", value: "Defoamers & Antifoams" },
                  { label: "Chemistry Platforms", value: "Silicone, Polyether, Fatty Ester, Hybrid" },
                  { label: "Service Model", value: "Application Engineering + Supply" },
                ].map((item, i) => (
                  <div key={i} className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-4 px-6 py-4">
                    <dt className="text-xs text-ink-400 uppercase tracking-wider sm:w-40 flex-shrink-0 pt-0.5">{item.label}</dt>
                    <dd className="text-ink-900 text-sm font-medium">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-surface-muted">
        <div className="container-max">
          <SectionHeading eyebrow="Mission & Vision" title="What drives us" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="card p-8 border-t-[3px] border-t-primary-600">
              <div className="w-12 h-12 bg-primary-50 rounded-md flex items-center justify-center text-primary-600 mb-5">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-ink-900 mb-4">Our Mission</h3>
              <p className="text-ink-700 leading-relaxed">
                To deliver reliable, process-specific foam control solutions that improve industrial efficiency, reduce chemical waste and support sustainable manufacturing. We exist to solve foam problems that generic products cannot.
              </p>
            </div>
            <div className="card p-8 border-t-[3px] border-t-brand-500">
              <div className="w-12 h-12 bg-primary-50 rounded-md flex items-center justify-center text-primary-600 mb-5">
                <Lightbulb className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-ink-900 mb-4">Our Vision</h3>
              <p className="text-ink-700 leading-relaxed">
                To become India's most trusted foam control engineering company - recognized for technical depth, honest recommendations and measurable results. We aim to set the standard for how specialty chemicals should be selected and applied.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Purpose / Why We Exist */}
      <section className="section-padding">
        <div className="container-max grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <p className="eyebrow mb-4">Our Purpose</p>
            <h2 className="section-title mb-6">Why We Exist</h2>
            <div className="space-y-5 text-ink-700 leading-relaxed">
              <p>
                Most foam control products in the Indian market are sold as commodities - generic formulations pushed without understanding the process they go into. The result is overdosing, poor performance, unnecessary cost and sometimes process damage.
              </p>
              <p>
                We started ChemAssure Global because we believe foam control deserves the same engineering rigor as any other process parameter. Temperature, pH, shear, foam mechanism, chemistry compatibility - these factors determine what works. Not a sales pitch.
              </p>
              <p>
                Our purpose is simple: help manufacturers control foam effectively, efficiently and sustainably. Every solution we deliver is configured for the specific process it goes into. That's not a tagline - it's how we operate.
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

      {/* How We Work */}
      <section className="section-padding bg-surface-muted">
        <div className="container-max">
          <SectionHeading
            eyebrow="Our Approach"
            title="How We Work"
            lead="We don't sell standard products. We configure solutions based on your process."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: <Target className="w-5 h-5" />, step: "01", title: "Understand the Process", desc: "We start by understanding your foam mechanism, operating window and chemistry environment. No assumptions." },
              { icon: <FlaskConical className="w-5 h-5" />, step: "02", title: "Select the Chemistry", desc: "Silicone, silicone-free, polyether, fatty ester or hybrid - chosen based on compatibility and performance requirements." },
              { icon: <Settings className="w-5 h-5" />, step: "03", title: "Configure the Solution", desc: "Physical form, dosage method, environmental profile - everything is configured for your specific process conditions." },
              { icon: <Cpu className="w-5 h-5" />, step: "04", title: "Validate in Practice", desc: "Field trials under real plant conditions. We adjust until the solution performs reliably in your actual operating environment." },
            ].map((item, i) => (
              <div key={i} className="card p-6">
                <div className="text-xs text-brand-700 font-bold uppercase tracking-widest mb-3">Step {item.step}</div>
                <div className="w-10 h-10 bg-primary-50 rounded-md flex items-center justify-center text-primary-600 mb-4">
                  {item.icon}
                </div>
                <h3 className="text-base font-bold text-ink-900 mb-2">{item.title}</h3>
                <p className="text-ink-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section-padding">
        <div className="container-max">
          <SectionHeading
            eyebrow="Our Values"
            title="Core Values"
            lead="The principles that guide every decision, every recommendation and every relationship."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: <Eye className="w-6 h-6" />, title: "Integrity", desc: "No fake claims, no greenwashing. We tell you what works, what doesn't, and why. Honest communication is non-negotiable." },
              { icon: <Settings className="w-6 h-6" />, title: "Engineering Rigor", desc: "Every recommendation is backed by process logic. We select chemistry based on operating conditions, not sales targets." },
              { icon: <Users className="w-6 h-6" />, title: "Customer Partnership", desc: "We work alongside your plant team - not as vendors, but as technical partners invested in your process outcomes." },
              { icon: <TrendingUp className="w-6 h-6" />, title: "Continuous Improvement", desc: "We refine our formulations, processes and knowledge systems continuously. Standing still is not an option in specialty chemicals." },
            ].map((item, i) => (
              <div key={i} className="card p-6 border-t-[3px] border-t-primary-600">
                <div className="w-12 h-12 bg-primary-50 rounded-md flex items-center justify-center text-primary-600 mb-4">
                  {item.icon}
                </div>
                <h3 className="text-base font-bold text-ink-900 mb-2">{item.title}</h3>
                <p className="text-ink-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality Commitment */}
      <section className="section-padding bg-surface-muted">
        <div className="container-max">
          <SectionHeading
            eyebrow="Quality"
            title="Quality Commitment"
            lead="Quality is built into how we work - from raw material sourcing to final delivery."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { icon: <Shield className="w-5 h-5" />, title: "Raw Material Traceability", desc: "Every formulation uses traceable raw materials from established suppliers. We maintain batch records and supplier documentation for all inputs." },
              { icon: <Beaker className="w-5 h-5" />, title: "Process-Validated Solutions", desc: "Every recommendation is validated under real plant conditions before deployment. Field performance is the standard, not lab results alone." },
              { icon: <Award className="w-5 h-5" />, title: "Standards & Certification Path", desc: "We are actively working toward ISO and industry-standard quality certifications. Our systems are designed to meet these benchmarks as we scale." },
            ].map((item, i) => (
              <div key={i} className="card p-6">
                <div className="w-10 h-10 bg-primary-50 rounded-md flex items-center justify-center text-primary-600 mb-4">
                  {item.icon}
                </div>
                <h3 className="text-base font-bold text-ink-900 mb-2">{item.title}</h3>
                <p className="text-ink-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="section-padding">
        <div className="container-max">
          <SectionHeading
            eyebrow="Capabilities"
            title="Our Capabilities"
            lead="End-to-end foam control engineering - from formulation to field deployment."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: <FlaskConical className="w-5 h-5" />, title: "Formulation Development", desc: "Custom defoamer formulations developed for specific process conditions. We engineer solutions, not rebrand generic products." },
              { icon: <Building2 className="w-5 h-5" />, title: "Application Engineering", desc: "On-site process analysis, dosage optimization and field trials. We work with your plant team to validate performance." },
              { icon: <Beaker className="w-5 h-5" />, title: "Multi-Platform Chemistry", desc: "Silicone, silicone-free, polyether, fatty ester and hybrid platforms. Chemistry selected based on your process, not our inventory." },
              { icon: <Users className="w-5 h-5" />, title: "Technical Support", desc: "Direct access to our technical team. Real engineers solving real problems - no call centers, no ticket queues." },
            ].map((item, i) => (
              <div key={i} className="card p-6">
                <div className="w-10 h-10 bg-primary-50 rounded-md flex items-center justify-center text-primary-600 mb-4">
                  {item.icon}
                </div>
                <h3 className="text-base font-bold text-ink-900 mb-2">{item.title}</h3>
                <p className="text-ink-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industry Reach */}
      <section className="section-padding bg-surface-muted">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <p className="eyebrow mb-4">Industry Reach</p>
              <div className="flex items-center gap-3 mb-6">
                <Globe className="w-7 h-7 text-brand-600" />
                <h2 className="section-title">Where We Operate</h2>
              </div>
              <p className="text-ink-700 leading-relaxed mb-6">
                Headquartered in Surat, Gujarat - we serve industrial clients across India with foam control solutions engineered for local process conditions and global performance standards.
              </p>
              <p className="text-ink-500 text-sm leading-relaxed">
                Our coverage spans textiles, wastewater treatment, paints & coatings, paper & pulp, cement & construction, sugar & fermentation, food & beverage, pharmaceutical, oil & gas and municipal water systems.
              </p>
            </div>
            <div className="grid grid-cols-2 bg-white rounded-lg shadow-card border border-surface-line overflow-hidden">
              {[
                { num: "10+", label: "Industries Served" },
                { num: "5", label: "Chemistry Platforms" },
                { num: "22+", label: "Product Grades" },
                { num: "3", label: "ECO Grade Levels" },
              ].map((stat, i) => (
                <div key={i} className={`p-6 lg:p-8 border-surface-line ${i % 2 === 1 ? 'border-l' : ''} ${i > 1 ? 'border-t' : ''}`}>
                  <div className="text-3xl lg:text-4xl font-bold text-primary-600 mb-1">{stat.num}</div>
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
              <p className="eyebrow-light mb-4">Work With Us</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                Ready to work with us?
              </h2>
              <p className="text-white/80 text-lg mb-8">
                Tell us about your process. We'll tell you how we can help.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link to="/contact" className="btn-accent group">
                  Discuss Your Process
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
            <img src={media.qcLab} alt="Quality control laboratory benches" className="w-full h-64 lg:h-full object-cover" loading="lazy" />
          </div>
        </div>
      </section>

      <RelatedPages links={seo.relatedPages} heading="Learn More" />
    </div>
  )
}

export default About
