import { Check } from "lucide-react";
import Button from "./Button";

/**
 * One pricing tier. `featured` lifts and gold-highlights the card.
 */
export default function PricingCard({ plan, index = 0 }) {
  const { name, price, cadence, blurb, features, cta, featured } = plan;

  return (
    <div
      className={`relative animate-rise rounded-2xl p-7 transition-transform duration-300 hover:-translate-y-1 ${
        featured
          ? "bg-gradient-to-b from-gold-500/15 to-ink-700/40 ring-2 ring-gold-400/50 shadow-glow-lg lg:-mt-4 lg:mb-4"
          : "glass"
      }`}
      style={{ animationDelay: `${index * 90}ms` }}
    >
      {featured && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gold-gradient px-4 py-1 font-mono text-[11px] font-bold uppercase tracking-widest text-ink-900 shadow-glow">
          Most Popular
        </span>
      )}

      <h3 className="display text-3xl tracking-wide text-white">{name}</h3>
      <p className="mt-1 text-sm text-white/55">{blurb}</p>

      <div className="mt-6 flex items-end gap-1.5">
        <span className="font-mono text-4xl font-bold text-white">{price}</span>
        <span className="mb-1 text-sm text-white/45">/ {cadence}</span>
      </div>

      <Button
        to="/contact"
        variant={featured ? "primary" : "ghost"}
        className="mt-6 w-full"
      >
        {cta}
      </Button>

      <ul className="mt-7 space-y-3">
        {features.map((f) => (
          <li key={f} className="flex items-start gap-3 text-sm text-white/75">
            <span
              className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                featured ? "bg-gold-gradient text-ink-900" : "bg-gold-500/15 text-gold-300"
              }`}
            >
              <Check className="h-3 w-3" strokeWidth={3} />
            </span>
            {f}
          </li>
        ))}
      </ul>
    </div>
  );
}
