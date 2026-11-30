import { SEOHead, Breadcrumbs } from '../seo'
import { SITE_NAME } from '../seo/config'
import { buildBreadcrumbSchema } from '../seo/schema'
import { media } from '../data/media'
import PageHero from '../components/PageHero'

const Terms = () => {
  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Terms of Service", url: "/terms" },
  ];

  return (
    <div className="bg-white">
      <SEOHead
        meta={{ title: `Terms of Service | ${SITE_NAME}`, description: "Terms of service for ChemAssure Global website.", canonical: "/terms", noindex: true }}
        schemas={[buildBreadcrumbSchema(breadcrumbs)]}
      />
      <PageHero
        image={media.glassware}
        imageAlt=""
        eyebrow="Legal"
        title="Terms of Service"
        breadcrumbs={<Breadcrumbs items={breadcrumbs} />}
      />
      <section className="section-padding">
        <div className="max-w-3xl mx-auto">
          <div className="space-y-8 text-ink-700 leading-relaxed text-base">
            <p className="text-ink-400 text-sm pb-6 border-b border-surface-line">Last updated: February 2026</p>

            <div>
              <h2 className="text-xl font-medium text-ink-900 mb-3">1. About This Website</h2>
              <p>This website is operated by ChemAssure Global, a foam control engineering company based in Surat, Gujarat, India. The website provides information about our services, technologies, and industry solutions.</p>
            </div>

            <div>
              <h2 className="text-xl font-medium text-ink-900 mb-3">2. Information Accuracy</h2>
              <p>The technical information, product descriptions, and process recommendations on this website are provided for general informational purposes. While we strive for accuracy, specific product performance depends on actual process conditions and must be validated through testing. Nothing on this website constitutes a guarantee of performance.</p>
            </div>

            <div>
              <h2 className="text-xl font-medium text-ink-900 mb-3">3. Product Recommendations</h2>
              <p>Product codes, trade names, and technical specifications listed on this website are indicative. Final product selection, dosage, and application method must be confirmed through direct consultation with our technical team and validated under your actual plant conditions.</p>
            </div>

            <div>
              <h2 className="text-xl font-medium text-ink-900 mb-3">4. Intellectual Property</h2>
              <p>All content on this website, including text, graphics, data, and design, is the property of ChemAssure Global and is protected by applicable intellectual property laws. You may not reproduce, distribute, or use our content without written permission.</p>
            </div>

            <div>
              <h2 className="text-xl font-medium text-ink-900 mb-3">5. Limitation of Liability</h2>
              <p>ChemAssure Global shall not be liable for any direct, indirect, or consequential damages arising from the use of information on this website. All product applications should be validated through proper testing and consultation.</p>
            </div>

            <div>
              <h2 className="text-xl font-medium text-ink-900 mb-3">6. Contact</h2>
              <p>For questions about these terms, contact us at: <a href="mailto:chemsassureglobal@gmail.com" className="text-primary-600 hover:text-primary-700 underline underline-offset-2">chemsassureglobal@gmail.com</a>.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Terms
