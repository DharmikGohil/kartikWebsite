import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Linkedin, ArrowRight, MessageCircle } from "lucide-react";
import { Logo } from "./Navbar";
import { chemistryPlatforms } from "../data/chemistryPlatforms";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const industries = [
    { name: "Textile Processing", slug: "textile-processing" },
    { name: "Wastewater Treatment", slug: "wastewater-treatment" },
    { name: "Paints & Coatings", slug: "paints-coatings" },
    { name: "Paper & Pulp", slug: "paper-pulp" },
    { name: "Cement & Construction", slug: "cement-construction" },
    { name: "Sugar & Fermentation", slug: "sugar-fermentation" },
    { name: "Food & Beverage", slug: "food-beverage" },
    { name: "Pharma & Biotech", slug: "pharma-biotech" },
    { name: "Oil & Gas", slug: "oil-gas" },
    { name: "Municipal Water Reuse", slug: "municipal-water-reuse" },
  ];

  const company = [
    { name: "About us", href: "/about" },
    { name: "Foam control engineering", href: "/foam-control-engineering" },
    { name: "Technologies", href: "/technologies" },
    { name: "Sustainability", href: "/sustainability" },
    { name: "Foam troubleshooting", href: "/foam-problems" },
    { name: "Service locations", href: "/locations" },
    { name: "Global reach", href: "/global" },
    { name: "Insights & blog", href: "/blog" },
    { name: "Request pricing", href: "/request-pricing" },
    { name: "Contact", href: "/contact" },
  ];

  const heading = "text-xs font-semibold text-white mb-5 pb-3 border-b border-white/10";
  const link = "text-white/60 hover:text-brand-300 transition-colors text-sm";

  return (
    <footer className="bg-navy-900 text-white">
      {/* Enquiry strip */}
      <div className="bg-primary-700">
        <div className="container-max px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
          <div>
            <p className="text-xl font-semibold text-white">Need a defoamer for your process?</p>
            <p className="text-white/75 text-sm">Share your operating conditions and our technical team will recommend a grade and send a sample.</p>
          </div>
          <Link to="/contact" className="inline-flex items-center bg-white text-primary-700 hover:bg-brand-50 font-semibold py-3 px-6 rounded-md transition-colors whitespace-nowrap">
            Request a sample <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </div>
      </div>

      <div className="container-max px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-5">
            <Logo dark />
            <p className="text-white/60 text-sm leading-relaxed max-w-sm">
              Specialty chemicals company formulating application-specific defoamers and antifoams in Surat, India, for process plants in India and international markets. Export enquiries welcome.
            </p>
            <div className="space-y-3 text-sm">
              <a href="tel:+919313749421" className="flex items-center gap-3 text-white/70 hover:text-white">
                <Phone size={15} className="text-brand-400 flex-shrink-0" /> +91 93137 49421
              </a>
              <a href="https://wa.me/919313749421" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-white/70 hover:text-white">
                <MessageCircle size={15} className="text-brand-400 flex-shrink-0" /> WhatsApp for export enquiries
              </a>
              <a href="mailto:chemsassureglobal@gmail.com" className="flex items-center gap-3 text-white/70 hover:text-white">
                <Mail size={15} className="text-brand-400 flex-shrink-0" /> chemsassureglobal@gmail.com
              </a>
              <div className="flex items-start gap-3 text-white/70">
                <MapPin size={15} className="text-brand-400 flex-shrink-0 mt-1" />
                <span>Ground Floor, Plot No. 134, Pramukh Park Society, Sanya Road, Simada Gam, Patel Park, Surat - 395006, Gujarat, India</span>
              </div>
            </div>
            <a
              href="https://www.linkedin.com/company/chemassure-global"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-white/10 hover:bg-brand-600 transition-colors"
              aria-label="ChemAssure Global on LinkedIn"
            >
              <Linkedin size={16} />
            </a>
          </div>

          <div className="lg:col-span-3">
            <h3 className={heading}>Products</h3>
            <ul className="space-y-2.5">
              {chemistryPlatforms.map((c) => (
                <li key={c.slug}><Link to={`/chemistry/${c.slug}`} className={link}>{c.name}</Link></li>
              ))}
              <li><Link to="/chemistry" className={link}>All chemistry platforms</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className={heading}>Industries</h3>
            <ul className="space-y-2.5">
              {industries.map((ind) => (
                <li key={ind.slug}><Link to={`/solutions/${ind.slug}`} className={link}>{ind.name}</Link></li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className={heading}>Company</h3>
            <ul className="space-y-2.5">
              {company.map((l) => (
                <li key={l.name}><Link to={l.href} className={link}>{l.name}</Link></li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-max px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-white/50">
          <p>© {currentYear} ChemAssure Global. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link to="/privacy-policy" className="hover:text-white">Privacy policy</Link>
            <Link to="/terms" className="hover:text-white">Terms</Link>
            <span>
              Designed &amp; Developed by{" "}
              <a href="https://www.linkedin.com/in/dharmikgohil/" target="_blank" rel="noopener noreferrer" className="text-brand-300 hover:text-white">
                Dharmik Gohil
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
