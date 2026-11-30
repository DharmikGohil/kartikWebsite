import { Link } from "react-router-dom";
import { ArrowRight, MessageCircle } from "lucide-react";
import { countries } from "../data/locations";

/** Steps an overseas buyer goes through, from first enquiry to dispatch */
export const exportSteps = [
  {
    title: "Send your enquiry",
    desc: "Share your process conditions, current defoamer if any, monthly volume and destination country.",
  },
  {
    title: "Grade selection and sample",
    desc: "Our chemists recommend a grade for your operating window and arrange a sample for your plant trial.",
  },
  {
    title: "Quotation",
    desc: "You receive a price for your volume and pack size, on the Incoterm that suits your import process.",
  },
  {
    title: "Dispatch from India",
    desc: "Orders ship from Surat, Gujarat with a commercial invoice, packing list and safety data sheet.",
  },
];

export function ExportSteps({ className = "" }: { className?: string }) {
  return (
    <ol className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-8 ${className}`}>
      {exportSteps.map((s, i) => (
        <li key={s.title} className="border-t border-ink-900/15 pt-5">
          <span className="block text-3xl font-medium text-primary-600 mb-3 tabular-nums">{i + 1}</span>
          <h3 className="font-medium text-ink-900 mb-1">{s.title}</h3>
          <p className="text-sm text-ink-500 leading-relaxed">{s.desc}</p>
        </li>
      ))}
    </ol>
  );
}

/** Region coverage built from the country data used by the /global pages */
export function RegionTable() {
  const regions = [...new Set(countries.map((c) => c.region))];
  return (
    <div className="card overflow-hidden">
      <div className="grid grid-cols-[minmax(0,10rem)_1fr] text-xs font-medium text-ink-500 bg-surface-muted border-b border-surface-line px-5 py-3">
        <span>Region</span>
        <span>Markets</span>
      </div>
      <ul>
        {regions.map((region) => {
          const list = countries.filter((c) => c.region === region);
          return (
            <li key={region} className="grid grid-cols-[minmax(0,10rem)_1fr] gap-4 px-5 py-3.5 border-b border-surface-line last:border-0 text-sm">
              <span className="font-medium text-ink-900">{region}</span>
              <span className="text-ink-500 leading-relaxed">
                {list.map((c, i) => (
                  <span key={c.slug}>
                    <Link to={`/global/${c.slug}`} className="hover:text-primary-600 underline-offset-2 hover:underline">
                      {c.name}
                    </Link>
                    {i < list.length - 1 ? ", " : ""}
                  </span>
                ))}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** Full homepage / hub section */
export default function InternationalSupply({ showHubLink = true }: { showHubLink?: boolean }) {
  return (
    <section className="section-padding">
      <div className="container-max">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
          <div className="lg:col-span-5">
            <p className="eyebrow mb-4">International supply</p>
            <h2 className="section-title mb-5">Supplying process plants in India and abroad</h2>
            <p className="lead mb-6">
              We take orders from international customers. Tell us your process and destination, and we handle
              grade selection, samples, export paperwork and dispatch from Surat, India.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/contact?enquiry=export" className="btn-primary">
                Send an export enquiry
              </Link>
              <a href="https://wa.me/919313749421" target="_blank" rel="noopener noreferrer" className="btn-outline">
                <MessageCircle className="w-4 h-4 mr-2" /> WhatsApp us
              </a>
            </div>
            {showHubLink && (
              <Link to="/global" className="mt-6 inline-flex items-center text-sm font-medium text-primary-600 hover:text-primary-700">
                Foam control by country <ArrowRight className="w-4 h-4 ml-1" />
              </Link>
            )}
          </div>
          <div className="lg:col-span-7">
            <RegionTable />
          </div>
        </div>
        <h3 className="text-xl font-medium text-ink-900 mb-6">How international orders work</h3>
        <ExportSteps />
      </div>
    </section>
  );
}
