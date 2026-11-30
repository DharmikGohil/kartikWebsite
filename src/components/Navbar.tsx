import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown, Phone, Mail, MapPin, ArrowRight } from "lucide-react";
import { industries } from "../data/industries";
import { chemistryPlatforms } from "../data/chemistryPlatforms";
import { IndustryIcon } from "../data/industryIcons";

export const Logo = ({ dark = false }: { dark?: boolean }) => (
  <Link to="/" className="flex items-center gap-2.5 flex-shrink-0" aria-label="ChemAssure Global home">
    <svg width="40" height="40" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0">
      <path d="M 120 200 C 160 140, 280 140, 360 190 C 290 160, 200 180, 120 230 Z" fill={dark ? "#82a6de" : "#1E4FA1"} />
      <path d="M 320 200 C 280 260, 160 260, 80 210 C 150 240, 240 220, 320 170 Z" fill="#7CC242" />
    </svg>
    <div className="flex flex-col">
      <span className={`text-xl font-semibold leading-tight tracking-tight ${dark ? "text-white" : "text-primary-800"}`}>ChemAssure</span>
      <span className="text-xs text-brand-600 font-semibold uppercase tracking-[0.25em] -mt-0.5">Global</span>
    </div>
  </Link>
);

type MenuKey = "products" | "industries" | null;

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [menu, setMenu] = useState<MenuKey>(null);
  const [mobileSection, setMobileSection] = useState<MenuKey>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const navRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<number | null>(null);

  const links = [
    { name: "Global supply", href: "/global" },
    { name: "Engineering", href: "/foam-control-engineering" },
    { name: "Sustainability", href: "/sustainability" },
    { name: "About", href: "/about" },
    { name: "Insights", href: "/blog" },
    { name: "Contact", href: "/contact" },
  ];

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenu(null);
    setIsOpen(false);
    setMobileSection(null);
  }, [location.pathname]);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setMenu(null);
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const open = (key: MenuKey) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setMenu(key);
  };
  const close = () => {
    timeoutRef.current = window.setTimeout(() => setMenu(null), 150);
  };

  const isActive = (path: string) => (path === "/" ? location.pathname === "/" : location.pathname.startsWith(path));

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Utility bar */}
      <div
        className={`hidden md:block bg-primary-900 text-white/80 text-xs overflow-hidden transition-[max-height] duration-200 ${
          isScrolled ? "max-h-0" : "max-h-10"
        }`}
      >
        <div className="container-max px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <a href="tel:+919313749421" className="flex items-center gap-1.5 hover:text-white">
              <Phone className="w-3.5 h-3.5 text-brand-400" /> +91 93137 49421
            </a>
            <a href="mailto:chemsassureglobal@gmail.com" className="flex items-center gap-1.5 hover:text-white">
              <Mail className="w-3.5 h-3.5 text-brand-400" /> chemsassureglobal@gmail.com
            </a>
            <span className="hidden lg:flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-brand-400" /> Surat, India · Domestic and export supply
            </span>
          </div>
          <div className="flex items-center gap-5">
            <Link to="/contact?enquiry=export" className="hover:text-white">Export enquiries</Link>
            <a href="https://wa.me/919313749421" target="_blank" rel="noopener noreferrer" className="hover:text-white">WhatsApp</a>
                        <Link to="/request-pricing" className="hover:text-white">Request pricing</Link>
          </div>
        </div>
      </div>

      {/* Main bar */}
      <nav
        ref={navRef}
        className={`bg-white border-b border-surface-line transition-shadow duration-300 ${isScrolled ? "shadow-card" : ""}`}
      >
        <div className="container-max px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-[72px]">
            <Logo />

            {/* Desktop */}
            <div className="hidden xl:flex items-center gap-1 text-sm">
              {/* Products mega menu */}
              <div className="relative" onMouseEnter={() => open("products")} onMouseLeave={close}>
                <button
                  onClick={() => setMenu(menu === "products" ? null : "products")}
                  className={`nav-link inline-flex items-center gap-1 ${isActive("/chemistry") ? "active" : ""}`}
                  aria-expanded={menu === "products"}
                >
                  Products
                  <ChevronDown className={`w-4 h-4 transition-transform ${menu === "products" ? "rotate-180" : ""}`} />
                </button>
                {menu === "products" && (
                  <div className="absolute top-full left-0 mt-[18px] w-[520px] bg-white border border-surface-line rounded-b-lg shadow-card-hover p-6">
                    <p className="text-xs font-medium text-ink-400 mb-3">Defoamer and antifoam chemistries</p>
                    <div className="grid grid-cols-1 gap-1">
                      {chemistryPlatforms.map((c) => (
                        <Link
                          key={c.slug}
                          to={`/chemistry/${c.slug}`}
                          className="group flex items-start justify-between gap-4 px-3 py-2.5 rounded-md hover:bg-surface-muted"
                        >
                          <div>
                            <div className="font-semibold text-ink-900 group-hover:text-primary-600">{c.name}</div>
                            <div className="text-xs text-ink-400">
                              {c.temperatureRange} · pH {c.phRange}
                            </div>
                          </div>
                          <ArrowRight className="w-4 h-4 mt-1 text-ink-400 group-hover:text-primary-600" />
                        </Link>
                      ))}
                    </div>
                    <div className="mt-4 pt-4 border-t border-surface-line flex flex-wrap gap-x-6 gap-y-2">
                      <Link to="/chemistry" className="inline-flex items-center text-sm font-semibold text-primary-600 hover:text-primary-700">
                        View full product portfolio <ArrowRight className="w-4 h-4 ml-1" />
                      </Link>
                      <Link to="/technologies" className="inline-flex items-center text-sm font-medium text-ink-700 hover:text-primary-600">
                        Product forms and technologies
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              {/* Industries mega menu */}
              <div className="relative" onMouseEnter={() => open("industries")} onMouseLeave={close}>
                <button
                  onClick={() => setMenu(menu === "industries" ? null : "industries")}
                  className={`nav-link inline-flex items-center gap-1 ${isActive("/solutions") ? "active" : ""}`}
                  aria-expanded={menu === "industries"}
                >
                  Industries
                  <ChevronDown className={`w-4 h-4 transition-transform ${menu === "industries" ? "rotate-180" : ""}`} />
                </button>
                {menu === "industries" && (
                  <div className="absolute top-full left-0 mt-[18px] w-[560px] bg-white border border-surface-line rounded-b-lg shadow-card-hover p-6">
                    <p className="text-xs font-medium text-ink-400 mb-3">Industries we serve</p>
                    <div className="grid grid-cols-2 gap-1">
                      {industries.map((ind) => (
                        <Link
                          key={ind.slug}
                          to={`/solutions/${ind.slug}`}
                          className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm ${
                            location.pathname === `/solutions/${ind.slug}`
                              ? "bg-primary-50 text-primary-700"
                              : "text-ink-700 hover:bg-surface-muted hover:text-primary-600"
                          }`}
                        >
                          <IndustryIcon slug={ind.slug} className="w-4 h-4 text-brand-600 flex-shrink-0" />
                          <span>{ind.name}</span>
                        </Link>
                      ))}
                    </div>
                    <Link to="/solutions" className="mt-4 inline-flex items-center text-sm font-semibold text-primary-600 hover:text-primary-700">
                      All industry solutions <ArrowRight className="w-4 h-4 ml-1" />
                    </Link>
                  </div>
                )}
              </div>

              {links.map((item) => (
                <Link key={item.name} to={item.href} className={`nav-link ${isActive(item.href) ? "active" : ""}`}>
                  {item.name}
                </Link>
              ))}
            </div>

            <div className="hidden xl:block">
              <Link to="/contact" className="btn-primary text-sm px-5 py-2.5">
                Request a sample
              </Link>
            </div>

            {/* Mobile toggle */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="xl:hidden text-ink-900 p-2 rounded-md hover:bg-surface-muted"
              aria-label="Toggle menu"
              aria-expanded={isOpen}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile */}
        {isOpen && (
          <div className="xl:hidden border-t border-surface-line bg-white max-h-[calc(100vh-72px)] overflow-y-auto">
            <div className="px-4 py-4 space-y-1">
              {([
                { key: "products" as const, label: "Products", items: [...chemistryPlatforms.map((c) => ({ href: `/chemistry/${c.slug}`, name: c.name })), { href: "/technologies", name: "Product forms and technologies" }], all: { href: "/chemistry", name: "All products" } },
                { key: "industries" as const, label: "Industries", items: industries.map((i) => ({ href: `/solutions/${i.slug}`, name: i.name })), all: { href: "/solutions", name: "All industries" } },
              ]).map((sec) => (
                <div key={sec.key}>
                  <button
                    onClick={() => setMobileSection(mobileSection === sec.key ? null : sec.key)}
                    className="w-full flex items-center justify-between px-3 py-3 text-base font-semibold text-ink-900 rounded-md hover:bg-surface-muted"
                  >
                    {sec.label}
                    <ChevronDown className={`w-5 h-5 transition-transform ${mobileSection === sec.key ? "rotate-180" : ""}`} />
                  </button>
                  {mobileSection === sec.key && (
                    <div className="ml-3 pl-3 border-l-2 border-brand-500 space-y-0.5 mb-2">
                      {sec.items.map((it) => (
                        <Link key={it.href} to={it.href} className="block px-3 py-2 text-sm text-ink-700 rounded-md hover:bg-surface-muted">
                          {it.name}
                        </Link>
                      ))}
                      <Link to={sec.all.href} className="block px-3 py-2 text-sm font-semibold text-primary-600">
                        {sec.all.name} →
                      </Link>
                    </div>
                  )}
                </div>
              ))}
              {links.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`block px-3 py-3 text-base font-semibold rounded-md ${
                    isActive(item.href) ? "text-primary-600 bg-primary-50" : "text-ink-900 hover:bg-surface-muted"
                  }`}
                >
                  {item.name}
                </Link>
              ))}
              <div className="pt-3 grid gap-2">
                <Link to="/contact" className="btn-primary w-full">Request a sample</Link>
                <a href="tel:+919313749421" className="btn-outline w-full">
                  <Phone className="w-4 h-4 mr-2" /> Call +91 93137 49421
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
