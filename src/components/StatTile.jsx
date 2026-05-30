import * as Icons from "lucide-react";

/**
 * A single dashboard summary metric.
 * `tone` styles the accent: gold | up (green) | down (red).
 */
export default function StatTile({ icon, label, value, delta, tone = "gold" }) {
  const Icon = Icons[icon] || Icons.Circle;
  const tones = {
    gold: "text-gold-300 bg-gold-500/10 ring-gold-500/25",
    up: "text-emerald-400 bg-emerald-500/10 ring-emerald-500/25",
    down: "text-rose-400 bg-rose-500/10 ring-rose-500/25",
  };

  return (
    <div className="card-gold p-5">
      <div className="flex items-center justify-between">
        <span className="text-xs uppercase tracking-widest text-white/45">
          {label}
        </span>
        <span
          className={`flex h-9 w-9 items-center justify-center rounded-lg ring-1 ${tones[tone]}`}
        >
          <Icon className="h-4 w-4" strokeWidth={2} />
        </span>
      </div>
      <p className="mt-3 font-mono text-2xl font-bold text-white sm:text-3xl">
        {value}
      </p>
      {delta && (
        <p
          className={`mt-1 text-xs font-semibold ${
            tone === "down" ? "text-rose-400" : "text-emerald-400"
          }`}
        >
          {delta}
        </p>
      )}
    </div>
  );
}
