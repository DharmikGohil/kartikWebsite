import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { Home, Search, ArrowRight } from 'lucide-react'

const NotFound = () => (
  <div className="min-h-screen bg-surface-muted pt-20 flex items-center">
    <Helmet>
      <title>Page Not Found | ChemAssure Global</title>
      <meta name="robots" content="noindex, nofollow" />
      <meta name="prerender-status-code" content="404" />
    </Helmet>
    <div className="container-max w-full px-4 sm:px-6 lg:px-8 text-center py-20">
      <p className="eyebrow justify-center mb-6">Error 404</p>
      <div className="text-8xl font-semibold text-primary-100 mb-4 leading-none">404</div>
      <h1 className="text-3xl sm:text-4xl font-medium text-ink-900 mb-4">Page not found</h1>
      <p className="text-ink-500 mb-8 max-w-md mx-auto">
        The page you're looking for doesn't exist or has been moved. Let's get you back on track.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Link to="/" className="btn-primary group">
          <Home className="w-4 h-4 mr-2" />
          Back to home
        </Link>
        <Link to="/solutions" className="btn-outline">
          <Search className="w-4 h-4 mr-2" />
          Explore solutions
        </Link>
      </div>
      <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
        {[
          { label: "Solutions by industry", href: "/solutions" },
          { label: "Technologies", href: "/technologies" },
          { label: "Contact us", href: "/contact" },
        ].map(link => (
          <Link key={link.href} to={link.href} className="card card-hover p-4 flex items-center justify-between text-sm font-semibold text-ink-700 hover:text-primary-600 group">
            {link.label}
            <ArrowRight className="w-4 h-4 text-primary-600 group-hover:translate-x-1 transition-transform" />
          </Link>
        ))}
      </div>
    </div>
  </div>
)

export default NotFound
