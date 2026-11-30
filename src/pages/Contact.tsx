import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Mail, Phone, MapPin, Send, CheckCircle, MessageCircle } from 'lucide-react'
import { SEOHead, Breadcrumbs, getContactPageSEO } from '../seo'
import { media } from '../data/media'
import PageHero from '../components/PageHero'

const industryOptions = [
  "Textile Processing",
  "Wastewater Treatment & Water Reuse",
  "Paints & Coatings",
  "Paper & Pulp",
  "Cement & Construction",
  "Sugar & Fermentation",
  "Food & Beverage",
  "Pharmaceutical & Biotech",
  "Oil & Gas / Petrochemical",
  "Municipal Water Reuse & Advanced STP",
  "Other",
]

const processStepOptions: Record<string, string[]> = {
  "Textile Processing": ["Washing / Scouring", "High-Temperature Dyeing", "Finishing / Padding", "Printing", "Other"],
  "Wastewater Treatment & Water Reuse": ["Aeration Tank", "Clarifier", "Sludge Handling", "MBR System", "Other"],
  "Paints & Coatings": ["Grinding / Dispersion", "Let-Down", "Filling / Packaging", "Application", "Other"],
  "Paper & Pulp": ["Pulp Washing", "Paper Machine (Forming)", "Coating", "Bleaching", "Other"],
  "Cement & Construction": ["Dry Mortar / Premix", "Ready-Mix Concrete", "Tile Adhesive", "Self-Leveling", "Other"],
  "Sugar & Fermentation": ["Fermentation", "Evaporation / Distillation", "Sugar Boiling", "Other"],
  "Food & Beverage": ["Fermentation", "CIP System", "Evaporation / Concentration", "Beverage Filling", "Other"],
  "Pharmaceutical & Biotech": ["Bioreactor", "Fermentation", "API Processing", "CIP / Sterilization", "Other"],
  "Oil & Gas / Petrochemical": ["Gas-Oil Separation", "Distillation", "Amine Treating", "Drilling Mud", "Other"],
  "Municipal Water Reuse & Advanced STP": ["Aeration Tank", "Clarifier", "MBR System", "Tertiary Treatment", "Other"],
  "Other": ["Please describe in message"],
}

const Contact = () => {
  const seo = getContactPageSEO();
  const [searchParams] = useSearchParams()
  const initialEnquiryType = searchParams.get('enquiry') === 'export' ? 'Export (outside India)' : 'Domestic (India)'
  const [formData, setFormData] = useState({
    name: '', email: '', company: '', phone: '', country: '', enquiryType: initialEnquiryType,
    industry: '', processStep: '', temperatureRange: '',
    phRange: '', foamDescription: '', preferredForm: '',
    sustainabilityImportance: '', agreeToTerms: false,
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [submitError, setSubmitError] = useState('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    const checked = (e.target as HTMLInputElement).checked
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
      ...(name === 'industry' ? { processStep: '' } : {}),
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.agreeToTerms) return
    setIsSubmitting(true)
    setSubmitError('')

    try {
      const message = `FOAM CONTROL INQUIRY

Enquiry type: ${formData.enquiryType}
Country: ${formData.country}
Industry: ${formData.industry}
Process Step: ${formData.processStep}
Temperature Range: ${formData.temperatureRange}
pH Range: ${formData.phRange}
Preferred Form: ${formData.preferredForm}
Sustainability Importance: ${formData.sustainabilityImportance}

Foam Problem Description:
${formData.foamDescription}

Contact: ${formData.name} | ${formData.email} | ${formData.company} | ${formData.phone}`

      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: formData.name, email: formData.email, company: formData.company, phone: formData.phone, message }),
      })
      const result = await response.json()
      if (response.ok && result.success) {
        setIsSubmitted(true)
        setTimeout(() => {
          setIsSubmitted(false)
          setFormData({ name: '', email: '', company: '', phone: '', country: '', enquiryType: initialEnquiryType, industry: '', processStep: '', temperatureRange: '', phRange: '', foamDescription: '', preferredForm: '', sustainabilityImportance: '', agreeToTerms: false })
        }, 6000)
      } else {
        throw new Error(result.error || 'Failed to send')
      }
    } catch (error) {
      setSubmitError(`Your message wasn't sent${error instanceof Error && error.message !== 'Failed to send' ? ` (${error.message})` : ''}. Please try again, or call +91 93137 49421.`)
    } finally {
      setIsSubmitting(false)
    }
  }

  const inputClass = "w-full px-4 py-3 bg-white text-ink-900 border border-surface-line rounded-md focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100 transition-colors duration-200 placeholder:text-ink-400 text-sm disabled:bg-surface-muted disabled:text-ink-400"
  const labelClass = "block text-sm font-semibold text-ink-700 mb-1.5"

  return (
    <div className="min-h-screen bg-white">
      <SEOHead meta={seo.meta} schemas={seo.schemas} />
      <PageHero
        image={media.qcLab}
        imageAlt="Quality control laboratory benches"
        eyebrow="Technical enquiry"
        breadcrumbs={<Breadcrumbs items={seo.breadcrumbs} />}
        title="Discuss your process"
        subtitle="Tell us about your foam challenge and operating conditions. Our technical team will recommend a solution configured for your specific process."
      />

      <section className="section-padding bg-surface-muted">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2">
              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="card p-6 sm:p-8 space-y-5">
                  <div>
                    <p className="eyebrow mb-3">Enquiry form</p>
                    <h2 className="text-2xl font-medium text-ink-900">Your details</h2>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className={labelClass}>Full name *</label>
                      <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required className={inputClass} placeholder="Your name" />
                    </div>
                    <div>
                      <label htmlFor="email" className={labelClass}>Email *</label>
                      <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required className={inputClass} placeholder="your@email.com" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="company" className={labelClass}>Company</label>
                      <input type="text" id="company" name="company" value={formData.company} onChange={handleChange} className={inputClass} placeholder="Company name" />
                    </div>
                    <div>
                      <label htmlFor="phone" className={labelClass}>Phone</label>
                      <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} className={inputClass} placeholder="Include country code" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="enquiryType" className={labelClass}>Enquiry type</label>
                      <select id="enquiryType" name="enquiryType" value={formData.enquiryType} onChange={handleChange} className={inputClass}>
                        <option>Domestic (India)</option>
                        <option>Export (outside India)</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="country" className={labelClass}>Country *</label>
                      <input type="text" id="country" name="country" value={formData.country} onChange={handleChange} required autoComplete="country-name" className={inputClass} placeholder="Where your plant is located" />
                    </div>
                  </div>

                  <div className="border-t border-surface-line pt-5">
                    <h3 className="text-lg font-semibold text-ink-900">Process details</h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="industry" className={labelClass}>Industry *</label>
                      <select id="industry" name="industry" value={formData.industry} onChange={handleChange} required className={inputClass}>
                        <option value="">Select industry</option>
                        {industryOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="processStep" className={labelClass}>Process step</label>
                      <select id="processStep" name="processStep" value={formData.processStep} onChange={handleChange} className={inputClass} disabled={!formData.industry}>
                        <option value="">Select process step</option>
                        {(processStepOptions[formData.industry] || []).map(opt => <option key={opt} value={opt}>{opt}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="temperatureRange" className={labelClass}>Temperature range</label>
                      <input type="text" id="temperatureRange" name="temperatureRange" value={formData.temperatureRange} onChange={handleChange} className={inputClass} placeholder="e.g. 60-90°C" />
                    </div>
                    <div>
                      <label htmlFor="phRange" className={labelClass}>pH range</label>
                      <input type="text" id="phRange" name="phRange" value={formData.phRange} onChange={handleChange} className={inputClass} placeholder="e.g. 6-8" />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="foamDescription" className={labelClass}>Foam problem description *</label>
                    <textarea id="foamDescription" name="foamDescription" value={formData.foamDescription} onChange={handleChange} required rows={4} className={inputClass + " resize-none"} placeholder="Describe the foam issue: where it occurs, how severe, what you've tried..." />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="preferredForm" className={labelClass}>Preferred form</label>
                      <select id="preferredForm" name="preferredForm" value={formData.preferredForm} onChange={handleChange} className={inputClass}>
                        <option value="">No preference</option>
                        <option value="Liquid">Liquid</option>
                        <option value="Emulsion">Emulsion</option>
                        <option value="Powder">Powder</option>
                        <option value="Not sure">Not sure</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="sustainabilityImportance" className={labelClass}>Sustainability importance</label>
                      <select id="sustainabilityImportance" name="sustainabilityImportance" value={formData.sustainabilityImportance} onChange={handleChange} className={inputClass}>
                        <option value="">Select</option>
                        <option value="Low">Low</option>
                        <option value="Medium">Medium</option>
                        <option value="High">High</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <input type="checkbox" id="agreeToTerms" name="agreeToTerms" checked={formData.agreeToTerms} onChange={handleChange} required className="w-4 h-4 accent-primary-600 border-surface-line rounded focus:ring-primary-500 mt-1" />
                    <label htmlFor="agreeToTerms" className="text-sm text-ink-500">
                      I agree to the processing of my data for the purpose of responding to this inquiry.
                    </label>
                  </div>

                  {submitError && (
                    <p role="alert" className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-md px-4 py-3">{submitError}</p>
                  )}
                  <button
                    type="submit"
                    disabled={isSubmitting || !formData.agreeToTerms}
                    className={`w-full py-3.5 px-8 rounded-md font-semibold text-sm ${
                      isSubmitting || !formData.agreeToTerms
                        ? 'bg-surface-line text-ink-400 cursor-not-allowed'
                        : 'btn-primary'
                    }`}
                  >
                    {isSubmitting ? (
                      <span className="flex items-center justify-center space-x-2">
                        <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>Sending...</span>
                      </span>
                    ) : (
                      <span className="flex items-center justify-center space-x-2">
                        <Send className="w-4 h-4" />
                        <span>Send enquiry</span>
                      </span>
                    )}
                  </button>
                </form>
              ) : (
                <div className="card text-center p-10">
                  <CheckCircle className="w-14 h-14 text-brand-600 mx-auto mb-4" />
                  <h3 className="text-2xl font-semibold text-ink-900 mb-2">Enquiry received</h3>
                  <p className="text-ink-700">Our technical team will review your process details and respond within 1 business day.</p>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <div className="p-7 rounded-lg bg-primary-700 text-white shadow-card">
                <p className="eyebrow-light mb-3">Get in touch</p>
                <h3 className="text-lg font-semibold text-white mb-5">Contact information</h3>
                <div className="space-y-4">
                  <a href="mailto:chemsassureglobal@gmail.com" className="flex items-center space-x-3 text-white/85 hover:text-white transition-colors duration-200 text-sm">
                    <Mail size={16} className="text-brand-300 flex-shrink-0" />
                    <span>chemsassureglobal@gmail.com</span>
                  </a>
                  <a href="tel:+919313749421" className="flex items-center space-x-3 text-white/85 hover:text-white transition-colors duration-200 text-sm">
                    <Phone size={16} className="text-brand-300 flex-shrink-0" />
                    <span>+91 93137 49421</span>
                  </a>
                  <div className="flex items-start space-x-3 text-white/85 text-sm">
                    <MapPin size={16} className="text-brand-300 flex-shrink-0" />
                    <span>Ground Floor, Plot No. 134, Pramukh Park Society, Sanya Road, Simada Gam, Surat - 395006, Gujarat, India</span>
                  </div>
                </div>
              </div>

              <a
                href="https://wa.me/919313749421"
                className="flex items-center justify-center space-x-2 w-full py-3 px-6 bg-brand-600 hover:bg-brand-700 text-white font-semibold rounded-md transition-colors duration-200 text-sm"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </a>

              <div className="card p-6">
                <h3 className="text-sm font-semibold text-ink-900 mb-2">Why this form?</h3>
                <p className="text-ink-500 text-sm leading-relaxed">
                  The process details you provide help our technical team understand your foam challenge before the first conversation. This means faster, more relevant recommendations, configured for your specific conditions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact
