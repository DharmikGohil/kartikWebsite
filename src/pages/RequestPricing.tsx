import { useState } from 'react'
import { Send, CheckCircle, MessageCircle, Mail, Phone, MapPin } from 'lucide-react'
import { SEOHead, Breadcrumbs } from '../seo'
import { SITE_NAME } from '../seo/config'
import { buildBreadcrumbSchema, buildWebPageSchema } from '../seo/schema'
import { media } from '../data/media'
import PageHero from '../components/PageHero'

const industryOptions = [
  "Textile Processing", "Wastewater Treatment", "Paints & Coatings", "Paper & Pulp",
  "Cement & Construction", "Sugar & Fermentation", "Food & Beverage",
  "Pharmaceutical & Biotech", "Oil & Gas", "Municipal Water Reuse", "Other",
]

const RequestPricing = () => {
  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Request pricing", url: "/request-pricing" },
  ];

  const [formData, setFormData] = useState({
    name: '', email: '', company: '', phone: '', country: '', incoterm: '',
    industry: '', productCodes: '', estimatedVolume: '',
    additionalNotes: '', agreeToTerms: false,
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [submitError, setSubmitError] = useState('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    const checked = (e.target as HTMLInputElement).checked
    setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.agreeToTerms) return
    setIsSubmitting(true)
    setSubmitError('')

    try {
      const message = `PRICING REQUEST

Industry: ${formData.industry}
Destination country: ${formData.country}
Preferred Incoterm: ${formData.incoterm || 'Not specified'}
Product Codes / Grades: ${formData.productCodes || 'Not specified'}
Estimated Monthly Volume: ${formData.estimatedVolume || 'Not specified'}

Additional Notes:
${formData.additionalNotes || 'None'}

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
          setFormData({ name: '', email: '', company: '', phone: '', country: '', incoterm: '', industry: '', productCodes: '', estimatedVolume: '', additionalNotes: '', agreeToTerms: false })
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

  const inputClass = "w-full px-4 py-3 bg-white text-ink-900 border border-surface-line rounded-md focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100 transition-colors duration-200 placeholder:text-ink-400 text-sm"
  const labelClass = "block text-sm font-semibold text-ink-700 mb-1.5"

  return (
    <div className="min-h-screen bg-white">
      <SEOHead
        meta={{ title: `Request Pricing | ${SITE_NAME}`, description: "Request pricing for ChemAssure Global defoamer and antifoam products. Get a customized quote for your industrial foam control needs.", canonical: "/request-pricing" }}
        schemas={[buildBreadcrumbSchema(breadcrumbs), buildWebPageSchema("Request Pricing", "Get pricing for industrial foam control products.", "/request-pricing")]}
      />

      <PageHero
        image={media.warehouse}
        imageAlt="Packed chemical products in a warehouse"
        eyebrow="Commercial enquiry"
        breadcrumbs={<Breadcrumbs items={breadcrumbs} />}
        title="Request pricing"
        subtitle="Tell us what you need and we'll provide a customized quote. Pricing depends on product grade, volume, and delivery requirements."
      />

      <section className="section-padding bg-surface-muted">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2">
              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="card p-6 sm:p-8 space-y-5">
                  <div>
                    <p className="eyebrow mb-3">Quote request</p>
                    <h2 className="text-2xl font-medium text-ink-900">Your requirements</h2>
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
                      <label htmlFor="company" className={labelClass}>Company *</label>
                      <input type="text" id="company" name="company" value={formData.company} onChange={handleChange} required className={inputClass} placeholder="Company name" />
                    </div>
                    <div>
                      <label htmlFor="phone" className={labelClass}>Phone</label>
                      <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} className={inputClass} placeholder="Include country code" />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="industry" className={labelClass}>Industry *</label>
                    <select id="industry" name="industry" value={formData.industry} onChange={handleChange} required className={inputClass}>
                      <option value="">Select industry</option>
                      {industryOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                    </select>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="country" className={labelClass}>Delivery country *</label>
                      <input type="text" id="country" name="country" value={formData.country} onChange={handleChange} required autoComplete="country-name" className={inputClass} placeholder="Where the order ships to" />
                    </div>
                    <div>
                      <label htmlFor="incoterm" className={labelClass}>Preferred Incoterm</label>
                      <select id="incoterm" name="incoterm" value={formData.incoterm} onChange={handleChange} className={inputClass}>
                        <option value="">Not sure / domestic delivery</option>
                        <option>EXW (Ex works)</option>
                        <option>FCA (Free carrier)</option>
                        <option>FOB (Free on board)</option>
                        <option>CFR (Cost and freight)</option>
                        <option>CIF (Cost, insurance and freight)</option>
                        <option>DAP (Delivered at place)</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label htmlFor="productCodes" className={labelClass}>Product codes / grades (if known)</label>
                    <input type="text" id="productCodes" name="productCodes" value={formData.productCodes} onChange={handleChange} className={inputClass} placeholder="e.g. TP-101, WW-102, or describe what you need" />
                  </div>
                  <div>
                    <label htmlFor="estimatedVolume" className={labelClass}>Estimated monthly volume</label>
                    <input type="text" id="estimatedVolume" name="estimatedVolume" value={formData.estimatedVolume} onChange={handleChange} className={inputClass} placeholder="e.g. 200 kg/month, 1 ton/month" />
                  </div>
                  <div>
                    <label htmlFor="additionalNotes" className={labelClass}>Additional notes</label>
                    <textarea id="additionalNotes" name="additionalNotes" value={formData.additionalNotes} onChange={handleChange} rows={3} className={inputClass + " resize-none"} placeholder="Delivery location, packaging preference, urgency..." />
                  </div>
                  <div className="flex items-start space-x-3">
                    <input type="checkbox" id="agreeToTerms" name="agreeToTerms" checked={formData.agreeToTerms} onChange={handleChange} required className="w-4 h-4 accent-primary-600 border-surface-line rounded focus:ring-primary-500 mt-1" />
                    <label htmlFor="agreeToTerms" className="text-sm text-ink-500">
                      I agree to the processing of my data for the purpose of providing a pricing quote.
                    </label>
                  </div>
                  {submitError && (
                    <p role="alert" className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-md px-4 py-3">{submitError}</p>
                  )}
                  <button type="submit" disabled={isSubmitting || !formData.agreeToTerms} className={`w-full py-3.5 px-8 rounded-md font-semibold text-sm ${isSubmitting || !formData.agreeToTerms ? 'bg-surface-line text-ink-400 cursor-not-allowed' : 'btn-primary'}`}>
                    {isSubmitting ? (
                      <span className="flex items-center justify-center space-x-2"><span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /><span>Sending...</span></span>
                    ) : (
                      <span className="flex items-center justify-center space-x-2"><Send className="w-4 h-4" /><span>Request a quote</span></span>
                    )}
                  </button>
                </form>
              ) : (
                <div className="card text-center p-10">
                  <CheckCircle className="w-14 h-14 text-brand-600 mx-auto mb-4" />
                  <h3 className="text-2xl font-semibold text-ink-900 mb-2">Request received</h3>
                  <p className="text-ink-700">We'll prepare a customized quote and respond within 1 business day.</p>
                </div>
              )}
            </div>

            <div className="space-y-6">
              <div className="p-7 rounded-lg bg-primary-700 text-white shadow-card">
                <p className="eyebrow-light mb-3">Get in touch</p>
                <h3 className="text-lg font-semibold text-white mb-5">Contact information</h3>
                <div className="space-y-4">
                  <a href="mailto:chemsassureglobal@gmail.com" className="flex items-center space-x-3 text-white/85 hover:text-white transition-colors text-sm">
                    <Mail size={16} className="text-brand-300 flex-shrink-0" /><span>chemsassureglobal@gmail.com</span>
                  </a>
                  <a href="tel:+919313749421" className="flex items-center space-x-3 text-white/85 hover:text-white transition-colors text-sm">
                    <Phone size={16} className="text-brand-300 flex-shrink-0" /><span>+91 93137 49421</span>
                  </a>
                  <div className="flex items-start space-x-3 text-white/85 text-sm">
                    <MapPin size={16} className="text-brand-300 flex-shrink-0" /><span>Ground Floor, Plot No. 134, Pramukh Park Society, Sanya Road, Simada Gam, Patel Park, Surat - 395006, Gujarat, India</span>
                  </div>
                </div>
              </div>
              <a href="https://wa.me/919313749421" className="flex items-center justify-center space-x-2 w-full py-3 px-6 bg-brand-600 hover:bg-brand-700 text-white font-semibold rounded-md transition-colors text-sm">
                <MessageCircle className="w-4 h-4" /><span>Chat on WhatsApp</span>
              </a>
              <div className="card p-6">
                <h3 className="text-sm font-semibold text-ink-900 mb-2">Pricing depends on:</h3>
                <ul className="space-y-1.5 text-ink-500 text-sm">
                  <li>• Product grade and chemistry platform</li>
                  <li>• Order volume and frequency</li>
                  <li>• Packaging requirements</li>
                  <li>• Delivery location</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default RequestPricing
