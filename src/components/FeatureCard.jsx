import * as Icons from "lucide-react";

/**
 * Feature tile. `icon` is the string name of a lucide-react icon.
 * `index` drives a small staggered entrance animation.
 */
export default function FeatureCard({ icon, title, desc, index = 0 }) {
  const Icon = Icons[icon] || Icons.Circle;
  return (
    <div
      className="card-gold group animate-rise p-6 transition-transform duration-300 hover:-translate-y-1"
      style={{ animationDelay: `${index * 70}ms` }}
    >
      <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gold-500/10 ring-1 ring-gold-500/25 transition-all duration-300 group-hover:bg-gold-500/20 group-hover:shadow-glow">
        <Icon className="h-6 w-6 text-gold-300" strokeWidth={1.75} />
      </div>
      <h3 className="display text-2xl tracking-wide text-white">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-white/55">{desc}</p>
    </div>
  );
}
