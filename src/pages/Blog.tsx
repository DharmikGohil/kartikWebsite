import { Link } from 'react-router-dom'
import { ArrowRight, Clock } from 'lucide-react'
import { blogArticles } from '../data/blogArticles'
import { SEOHead, Breadcrumbs } from '../seo'
import { SITE_NAME } from '../seo/config'
import { buildBreadcrumbSchema, buildWebPageSchema } from '../seo/schema'
import { media } from '../data/media'
import PageHero from '../components/PageHero'

// Articles have no images of their own; rotate through curated lab / plant photos.
const blogImages = [
  media.chemistPipette,
  media.qcLab,
  media.engineer,
  media.flasks,
  media.microscope,
  media.storageSilos,
  media.beaker,
  media.plantNight,
  media.labAnalysis,
  media.warehouse,
]

const Blog = () => {
  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Blog", url: "/blog" },
  ];

  const categories = [...new Set(blogArticles.map(a => a.category))];

  return (
    <div className="bg-white">
      <SEOHead
        meta={{
          title: `Foam Control Blog - Technical Articles & Industry Insights | ${SITE_NAME}`,
          description: "Technical articles on defoamer selection, foam control engineering, dosage optimization, and industry-specific foam solutions. Practical insights from our engineering team.",
          canonical: "/blog",
        }}
        schemas={[
          buildBreadcrumbSchema(breadcrumbs),
          buildWebPageSchema("Foam Control Blog", "Technical articles and industry insights on industrial foam control.", "/blog"),
        ]}
      />

      <PageHero
        image={media.labTeam}
        imageAlt="Scientists working in an R&D laboratory"
        eyebrow="Technical Blog"
        title="Foam Control Insights"
        subtitle="Practical articles on defoamer selection, dosage optimization, and industry-specific foam control. Written by our engineering team."
        breadcrumbs={<Breadcrumbs items={breadcrumbs} />}
      />

      <section className="section-padding bg-surface-muted">
        <div className="container-max">
          <div className="flex flex-wrap gap-2 mb-10">
            {categories.map(cat => (
              <span key={cat} className="text-xs font-semibold px-3 py-1.5 rounded bg-white border border-surface-line text-ink-700">
                {cat}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogArticles.map((article, i) => (
              <Link
                key={article.slug}
                to={`/blog/${article.slug}`}
                className="card card-hover overflow-hidden group h-full flex flex-col"
              >
                <div className="relative h-48 overflow-hidden">
                  <img src={blogImages[i % blogImages.length]} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                  <span className="absolute top-4 left-4 bg-white/95 text-primary-700 text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded">
                    {article.category}
                  </span>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-3 mb-3 text-xs text-ink-400">
                    <span>{article.publishedDate}</span>
                    <span aria-hidden="true">·</span>
                    <span className="flex items-center">
                      <Clock className="w-3 h-3 mr-1" />
                      {article.readTime}
                    </span>
                  </div>
                  <h2 className="text-lg font-bold text-ink-900 mb-3 group-hover:text-primary-600 transition-colors duration-200 leading-snug">
                    {article.title}
                  </h2>
                  <p className="text-ink-500 text-sm leading-relaxed mb-5 flex-1">
                    {article.excerpt}
                  </p>
                  <div className="text-primary-600 text-sm font-semibold inline-flex items-center">
                    Read article <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="bg-primary-700 rounded-lg shadow-card-hover p-10 sm:p-14">
            <p className="eyebrow-light mb-4">Technical Enquiry</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
              Have a foam problem we haven't covered?
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-2xl">
              Tell us about your process. We'll help you find the right solution.
            </p>
            <Link to="/contact" className="btn-accent group">
              Discuss Your Process
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Blog
