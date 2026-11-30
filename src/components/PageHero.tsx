import type { ReactNode } from "react";

interface PageHeroProps {
  image: string;
  imageAlt?: string;
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  /** Slot rendered above the eyebrow, typically <Breadcrumbs /> */
  breadcrumbs?: ReactNode;
  /** Slot rendered below the subtitle, typically CTA buttons */
  children?: ReactNode;
  size?: "md" | "lg";
}

/**
 * Full-bleed photographic banner used at the top of every inner page.
 * Corporate-blue gradient on the left keeps white text readable while the
 * photo stays visible on the right.
 */
export default function PageHero({
  image,
  imageAlt = "",
  eyebrow,
  title,
  subtitle,
  breadcrumbs,
  children,
  size = "md",
}: PageHeroProps) {
  return (
    <section
      className={`relative overflow-hidden bg-navy-900 ${
        size === "lg" ? "pt-40 pb-24 lg:pt-48 lg:pb-32" : "pt-36 pb-16 lg:pt-40 lg:pb-20"
      }`}
    >
      <div className="absolute inset-0">
        <img src={image} alt={imageAlt} className="w-full h-full object-cover" loading="eager" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary-900/95 via-primary-900/80 to-primary-900/30" />
      </div>
      <div className="relative z-10 container-max px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          {breadcrumbs && <div className="[&_ol]:text-white/70 [&_a:hover]:text-white [&_span]:text-white">{breadcrumbs}</div>}
          {eyebrow && <p className="eyebrow-light mb-4">{eyebrow}</p>}
          <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">{title}</h1>
          {subtitle && <div className="text-lg text-white/85 leading-relaxed max-w-2xl">{subtitle}</div>}
          {children && <div className="mt-8 flex flex-col sm:flex-row gap-3">{children}</div>}
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-gradient-to-r from-brand-500 via-brand-500 to-primary-500" />
    </section>
  );
}
