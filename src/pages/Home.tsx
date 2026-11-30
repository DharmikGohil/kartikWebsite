import { Link } from 'react-router-dom'
import {
  ArrowRight, FlaskConical, Microscope, Factory, ClipboardCheck, Thermometer, Gauge, Leaf,
  FileText, Truck, Users, CheckCircle2, Phone,
} from 'lucide-react'
import { industries } from '../data/industries'
import { chemistryPlatforms } from '../data/chemistryPlatforms'
import { media, chemistryImages } from '../data/media'
import SectionHeading from '../components/SectionHeading'
import InternationalSupply from '../components/InternationalSupply'
import { SEOHead, FAQSection, getHomePageSEO } from '../seo'

const Home = () => {
  const seo = getHomePageSEO()

  const facts = [
    { num: '5', label: 'Chemistry platforms', sub: 'Silicone to fatty-ester' },
    { num: '22+', label: 'Product grades', sub: 'Emulsions, compounds, powders' },
    { num: '10+', label: 'Industries served', sub: 'In India and international markets' },
    { num: '30 to 50%', label: 'Typical dosage savings', sub: 'Through grade optimisation' },
  ]

  const steps = [
    { icon: <Microscope className="w-5 h-5" />, title: 'Process audit', desc: 'We study your foam mechanism, temperature, pH, shear and chemistry before recommending anything.' },
    { icon: <FlaskConical className="w-6 h-6" />, title: 'Lab screening', desc: 'Candidate grades are screened against your process fluid for knockdown, persistence and compatibility.' },
    { icon: <Factory className="w-6 h-6" />, title: 'Plant trial', desc: 'Field trials under real plant conditions with dosage and dosing-point optimisation.' },
    { icon: <ClipboardCheck className="w-6 h-6" />, title: 'Supply and support', desc: 'Consistent batch supply with QC documentation and ongoing technical follow-up.' },
  ]

  return (
    <div className="bg-white">
      <SEOHead meta={seo.meta} schemas={seo.schemas} />

      {/* ── Hero ───────────────────────────────────────────── */}
      <section className="relative min-h-[88vh] flex items-center overflow-hidden bg-navy-900">
        <div className="absolute inset-0">
          <img
            src={media.processPlant}
            alt="Stainless steel chemical process plant with piping and reactors"
            className="w-full h-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary-900/95 via-primary-900/75 to-primary-900/10" />
        </div>

        <div className="relative z-10 container-max w-full px-4 sm:px-6 lg:px-8 pt-40 pb-40">
          <div className="max-w-3xl">
            <p className="eyebrow-light mb-6">Specialty chemicals · Formulated in India, supplied internationally</p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-medium text-white mb-6 leading-tight max-w-2xl">
              Defoamers for textile, wastewater, paint and paper plants
            </h1>
            <p className="text-lg sm:text-xl text-white/85 mb-10 max-w-2xl leading-relaxed">
              Silicone, silicone-free, polyether and fatty ester grades, chosen for your temperature, pH and shear.
              Formulated in Surat, India and supplied to customers at home and overseas.
            </p>
            <div className="flex flex-col sm:flex-row sm:items-center gap-5">
              <Link to="/contact" className="btn-accent text-base px-8 py-4">
                Request a sample
              </Link>
              <Link to="/chemistry" className="inline-flex items-center text-white font-medium hover:text-brand-300 transition-colors">
                See the product range
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Key facts bar (overlaps hero) ──────────────────── */}
      <section className="relative z-20 -mt-20 px-4 sm:px-6 lg:px-8">
        <div className="container-max">
          <div className="grid grid-cols-2 lg:grid-cols-4 bg-white rounded-lg shadow-card-hover border border-surface-line overflow-hidden">
            {facts.map((f, i) => (
              <div
                key={f.label}
                className={`p-5 sm:p-6 lg:p-8 ${i > 0 ? 'lg:border-l' : ''} ${i % 2 === 1 ? 'border-l' : ''} ${i > 1 ? 'border-t lg:border-t-0' : ''} border-surface-line`}
              >
                <div className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-primary-600 mb-1 whitespace-nowrap">{f.num}</div>
                <div className="text-sm font-semibold text-ink-900">{f.label}</div>
                <div className="text-xs text-ink-400 mt-0.5">{f.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Company intro ──────────────────────────────────── */}
      <section className="section-padding">
        <div className="container-max grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="relative">
            <img
              src={media.chemistPipette}
              alt="Chemist testing a defoamer formulation in the laboratory"
              className="w-full aspect-[4/3] object-cover rounded-lg shadow-card"
              loading="lazy"
            />
          </div>
          <div>
            <p className="eyebrow mb-4">About ChemAssure Global</p>
            <h2 className="section-title mb-6">A specialty chemical company focused on one thing: controlling foam</h2>
            <p className="lead mb-5">
              Large chemical companies sell from a catalogue. We engineer from your process. Every grade we supply is
              selected and configured for your temperature, pH, shear and downstream requirements.
            </p>
            <ul className="space-y-3 mb-8">
              {[
                'Process-first engineering: conditions analysed before chemistry is recommended',
                'Direct access to our founder and technical team, with no call centres',
                'Honest sustainability: biodegradable and silicone-free options where they make sense',
              ].map((t) => (
                <li key={t} className="flex items-start gap-3 text-ink-700">
                  <CheckCircle2 className="w-5 h-5 text-brand-600 flex-shrink-0 mt-0.5" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
            <Link to="/about" className="btn-outline group">
              Company profile
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Product portfolio ──────────────────────────────── */}
      <section className="section-padding bg-surface-muted">
        <div className="container-max">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
            <SectionHeading
              className="!mb-0"
              eyebrow="Product portfolio"
              title="Five chemistry platforms, one right answer for your process"
              lead="Our defoamers and antifoams are built on five chemistry platforms, each with a defined operating window. Choose by temperature, pH and sensitivity, or let us choose with you."
            />
            <Link to="/chemistry" className="btn-primary self-start lg:self-auto group whitespace-nowrap">
              View all products
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {chemistryPlatforms.map((c, i) => (
              <Link
                key={c.slug}
                to={`/chemistry/${c.slug}`}
                className={`card card-hover group overflow-hidden flex flex-col ${i === 0 ? 'lg:row-span-1' : ''}`}
              >
                <div className="relative h-44 overflow-hidden">
                  <img src={chemistryImages[c.slug] ?? media.glassware} alt={c.name} className="w-full h-full object-cover" loading="lazy" />
                  <span className="absolute top-4 left-4 bg-white/95 text-primary-700 text-xs font-semibold px-2.5 py-1 rounded">
                    {c.shortName}
                  </span>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-lg font-semibold text-ink-900 mb-2 group-hover:text-primary-600 transition-colors">{c.name}</h3>
                  <p className="text-sm text-ink-500 leading-relaxed mb-4 line-clamp-3">{c.description}</p>
                  <div className="mt-auto">
                    <div className="spec-row"><span className="spec-label inline-flex items-center gap-1.5"><Thermometer className="w-3.5 h-3.5" />Temperature</span><span className="spec-value">{c.temperatureRange}</span></div>
                    <div className="spec-row"><span className="spec-label inline-flex items-center gap-1.5"><Gauge className="w-3.5 h-3.5" />pH range</span><span className="spec-value">{c.phRange}</span></div>
                    <div className="spec-row"><span className="spec-label inline-flex items-center gap-1.5"><Leaf className="w-3.5 h-3.5" />Biodegradability</span><span className="spec-value">{c.biodegradability.split('(')[0].trim()}</span></div>
                    <span className="mt-4 inline-flex items-center text-sm font-semibold text-primary-600">
                      Technical details <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}

            {/* Custom formulation card */}
            <div className="rounded-lg overflow-hidden relative flex flex-col justify-end min-h-[320px] bg-primary-800">
              <img src={media.labTeam} alt="" className="absolute inset-0 w-full h-full object-cover opacity-35" loading="lazy" />
              <div className="relative p-7">
                <p className="eyebrow-light mb-3">Custom formulation</p>
                <h3 className="text-2xl font-semibold text-white mb-3">Can't find the right grade?</h3>
                <p className="text-white/80 text-sm mb-6">We develop custom defoamer formulations for unusual process conditions and specific compliance requirements.</p>
                <Link to="/contact" className="btn-accent text-sm px-5 py-2.5">Talk to a chemist</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Industries ─────────────────────────────────────── */}
      <section className="section-padding">
        <div className="container-max">
          <SectionHeading
            align="center"
            eyebrow="Industries we serve"
            title="Foam control for process industries"
            lead="Every industry has its own foam mechanism. We supply grades configured for the sub-processes inside each one."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {industries.map((ind) => (
              <Link key={ind.slug} to={`/solutions/${ind.slug}`} className="group relative block h-64 rounded-lg overflow-hidden shadow-card">
                <img src={ind.heroImage} alt={ind.name} className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-900/95 via-primary-900/40 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <div className="w-8 h-[3px] bg-brand-500 mb-3" />
                  <h3 className="text-base font-semibold text-white leading-snug">{ind.name}</h3>
                  <span className="mt-1 inline-flex items-center text-xs font-semibold text-white/80 opacity-0 group-hover:opacity-100 transition-opacity">
                    View solutions <ArrowRight className="w-3.5 h-3.5 ml-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Lab to plant ───────────────────────────────────── */}
      <section className="section-padding bg-surface-muted">
        <div className="container-max grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 order-2 lg:order-1">
            <p className="eyebrow mb-4">How we work</p>
            <h2 className="section-title mb-4">From the lab bench to your plant</h2>
            <p className="lead mb-10">A disciplined, four-stage approach so the grade that reaches your plant is the one that works there</p>
            <ol className="relative border-l-2 border-primary-100 ml-5 space-y-8">
              {steps.map((s, i) => (
                <li key={s.title} className="pl-10 relative">
                  <span className="absolute -left-[22px] top-0 w-11 h-11 rounded-full bg-white border-2 border-primary-600 text-primary-600 flex items-center justify-center">
                    {s.icon}
                  </span>
                  <p className="text-xs font-semibold text-brand-700 mb-1">Step {i + 1}</p>
                  <h3 className="text-lg font-semibold text-ink-900 mb-1">{s.title}</h3>
                  <p className="text-sm text-ink-500 leading-relaxed">{s.desc}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="lg:col-span-7 order-1 lg:order-2 grid grid-cols-2 gap-4">
            <img src={media.qcLab} alt="Quality control laboratory" className="col-span-2 w-full h-72 object-cover rounded-lg shadow-card" loading="lazy" />
            <img src={media.engineer} alt="Engineer working on process equipment" className="w-full h-48 object-cover rounded-lg shadow-card" loading="lazy" />
            <img src={media.plantNight} alt="Chemical process plant at night" className="w-full h-48 object-cover rounded-lg shadow-card" loading="lazy" />
          </div>
        </div>
      </section>

      {/* ── Quality & service ──────────────────────────────── */}
      <section className="section-padding">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <p className="eyebrow mb-4">Quality and service</p>
            <h2 className="section-title mb-4">What comes with every grade</h2>
            <p className="lead">Industrial buyers need more than a drum of chemical</p>
          </div>
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-12">
            {[
              { icon: <FileText className="w-5 h-5" />, title: 'Technical documentation', desc: 'Technical data and safety information for every grade, plus batch QC records on request.' },
              { icon: <Microscope className="w-5 h-5" />, title: 'Raw material traceability', desc: 'Formulations traceable to raw materials from established suppliers, with batch records.' },
              { icon: <Users className="w-5 h-5" />, title: 'On-site technical support', desc: 'Engineers who visit your plant for trials, dosing optimisation and troubleshooting.' },
              { icon: <Truck className="w-5 h-5" />, title: 'Reliable supply', desc: 'Consistent batch quality in industrial pack sizes, dispatched from Surat, Gujarat.' },
            ].map((q) => (
              <div key={q.title} className="flex gap-4 py-6 border-t border-surface-line">
                <span className="text-primary-600 mt-0.5 flex-shrink-0">{q.icon}</span>
                <div>
                  <h3 className="font-medium text-ink-900 mb-1">{q.title}</h3>
                  <p className="text-sm text-ink-500 leading-relaxed">{q.desc}</p>
                </div>
              </div>
            ))}
          </div>
          </div>
        </div>
      </section>

      <div className="border-t border-surface-line" />
      <InternationalSupply />

      {/* ── Sustainability band ────────────────────────────── */}
      <section className="relative overflow-hidden">
        <img src={media.greenLandscape} alt="" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-950/95 via-brand-900/85 to-brand-900/30" />
        <div className="relative container-max px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="max-w-2xl">
            <p className="eyebrow-light mb-4">Sustainability</p>
            <h2 className="text-3xl sm:text-4xl font-medium text-white mb-5">Lower dosage, cleaner effluent, honest claims</h2>
            <p className="text-white/85 text-lg leading-relaxed mb-8">
              Our ECO-graded options include biodegradable, silicone-free and water-reuse compatible chemistries. Optimised
              dosage also means less chemical in your effluent, whatever the platform.
            </p>
            <div className="flex flex-wrap gap-3 mb-8">
              {['Lower dosage', 'Biodegradable options', 'Silicone-free grades', 'Water-reuse compatible'].map((t) => (
                <span key={t} className="px-3 py-1.5 rounded border border-white/30 bg-white/10 text-white text-sm font-medium">{t}</span>
              ))}
            </div>
            <Link to="/sustainability" className="btn-secondary group">
              Our sustainability approach
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── CTA ────────────────────────────────────────────── */}
      <section className="section-padding">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 rounded-lg overflow-hidden shadow-card-hover">
            <div className="bg-primary-700 p-10 sm:p-14">
              <p className="eyebrow-light mb-4">Technical enquiry</p>
              <h2 className="text-3xl sm:text-4xl font-medium text-white mb-4">Tell us about your foam problem</h2>
              <p className="text-white/80 text-lg mb-8">
                Share your process, temperature and pH. Our chemists will recommend a grade and arrange a sample for trial.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link to="/contact" className="btn-accent group">
                  Request a sample
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
                <a href="tel:+919313749421" className="btn-secondary">
                  <Phone className="w-4 h-4 mr-2" /> +91 93137 49421
                </a>
              </div>
            </div>
            <img src={media.labAnalysis} alt="Analyst working with laboratory instruments" className="w-full h-64 lg:h-full object-cover" loading="lazy" />
          </div>
        </div>
      </section>

      <FAQSection faqs={seo.faqs} />
    </div>
  )
}

export default Home
