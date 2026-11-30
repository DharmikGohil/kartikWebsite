import { useParams, Link, Navigate } from 'react-router-dom'
import { ArrowRight, ArrowLeft, Clock } from 'lucide-react'
import { blogArticles, getBlogArticleBySlug } from '../data/blogArticles'
import { SEOHead, Breadcrumbs } from '../seo'
import { SITE_NAME } from '../seo/config'
import { buildBreadcrumbSchema, buildWebPageSchema } from '../seo/schema'
import { media } from '../data/media'
import PageHero from '../components/PageHero'

export default function BlogArticle() {
  const { articleSlug } = useParams<{ articleSlug: string }>()
  const article = getBlogArticleBySlug(articleSlug || '')

  if (!article) return <Navigate to="/blog" replace />

  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Blog", url: "/blog" },
    { name: article.title, url: `/blog/${article.slug}` },
  ]

  const currentIndex = blogArticles.findIndex(a => a.slug === article.slug)
  const prevArticle = currentIndex > 0 ? blogArticles[currentIndex - 1] : null
  const nextArticle = currentIndex < blogArticles.length - 1 ? blogArticles[currentIndex + 1] : null

  return (
    <div className="bg-white">
      <SEOHead
        meta={{
          title: `${article.title} | ${SITE_NAME} Blog`,
          description: article.excerpt,
          canonical: `/blog/${article.slug}`,
        }}
        schemas={[
          buildBreadcrumbSchema(breadcrumbs),
          buildWebPageSchema(article.title, article.excerpt, `/blog/${article.slug}`),
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: article.title,
            description: article.excerpt,
            datePublished: article.publishedDate,
            author: { "@type": "Person", name: "Kartik Radadiya" },
            publisher: { "@type": "Organization", name: SITE_NAME },
          },
        ]}
      />

      <PageHero
        image={media.qcLab}
        imageAlt="Quality control laboratory"
        eyebrow={article.category}
        title={article.title}
        subtitle={
          <span className="flex flex-wrap items-center gap-3 text-sm text-white/75">
            <span className="flex items-center">
              <Clock className="w-3.5 h-3.5 mr-1" />
              {article.readTime} read
            </span>
            <span aria-hidden="true">·</span>
            <span>{article.publishedDate}</span>
          </span>
        }
        breadcrumbs={<Breadcrumbs items={breadcrumbs} />}
      />

      <section className="section-padding bg-white">
        <div className="container-max max-w-3xl">
          <Link to="/blog" className="inline-flex items-center text-primary-600 hover:text-primary-700 text-sm font-semibold mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-1" /> Back to Blog
          </Link>
          <p className="text-xl text-ink-900 leading-relaxed border-l-4 border-brand-500 pl-5 mb-10">
            {article.excerpt}
          </p>
          <div className="space-y-6">
            {article.content.map((paragraph, i) => (
              <p key={i} className="text-ink-700 text-[17px] leading-[1.8]">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-surface-muted">
        <div className="container-max max-w-3xl">
          <div className="bg-primary-700 rounded-lg shadow-card-hover p-8 sm:p-10">
            <p className="eyebrow-light mb-3">Technical enquiry</p>
            <h2 className="text-xl sm:text-2xl font-medium text-white mb-3">
              Need help with your foam control challenge?
            </h2>
            <p className="text-white/80 mb-6">
              Our technical team can help you select the right chemistry for your process.
            </p>
            <Link to="/contact" className="btn-accent group text-sm">
              Discuss Your Process
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Prev/Next Navigation */}
      <section className="section-padding bg-white">
        <div className="container-max max-w-3xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {prevArticle && (
              <Link to={`/blog/${prevArticle.slug}`} className="card card-hover p-5 group">
                <div className="text-xs text-ink-400 mb-1">← Previous</div>
                <div className="text-sm text-ink-900 font-semibold group-hover:text-primary-600 transition-colors leading-snug">{prevArticle.title}</div>
              </Link>
            )}
            {nextArticle && (
              <Link to={`/blog/${nextArticle.slug}`} className="card card-hover p-5 group sm:text-right sm:col-start-2">
                <div className="text-xs text-ink-400 mb-1">Next →</div>
                <div className="text-sm text-ink-900 font-semibold group-hover:text-primary-600 transition-colors leading-snug">{nextArticle.title}</div>
              </Link>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
