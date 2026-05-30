import { ArrowUpRight, TrendingUp } from "lucide-react";
import { SITE } from "../data/site";

/**
 * The animated hero showpiece: the Casicoin coin glowing inside an orbit
 * ring, with a floating glass "balance" card and a mini spend bar.
 */
export default function HeroVisual() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-md">
      {/* Glow */}
      <div className="absolute inset-8 rounded-full bg-gold-500/25 blur-3xl animate-pulseglow" />

      {/* Orbit rings */}
      <div className="absolute inset-0 animate-spinslow rounded-full border border-dashed border-gold-500/25" />
      <div className="absolute inset-10 rounded-full border border-gold-500/10" />

      {/* Orbiting mini coins */}
      <div className="absolute inset-0 animate-spinslow">
        <span className="absolute left-1/2 top-0 h-4 w-4 -translate-x-1/2 rounded-full bg-gold-gradient shadow-glow" />
        <span className="absolute bottom-6 right-6 h-3 w-3 rounded-full bg-gold-300/80 shadow-glow" />
      </div>

      {/* The coin */}
      <img
        src={SITE.logo}
        alt="Casicoin"
        className="absolute left-1/2 top-1/2 w-3/4 -translate-x-1/2 -translate-y-1/2 animate-float object-contain drop-shadow-[0_0_40px_rgba(255,180,0,0.55)]"
      />

      {/* Floating balance card */}
      <div className="glass absolute -left-4 bottom-6 w-48 animate-rise p-4 shadow-glow [animation-delay:300ms] sm:-left-10">
        <p className="font-mono text-[10px] uppercase tracking-widest text-white/45">
          Total balance
        </p>
        <p className="mt-1 font-mono text-2xl font-bold text-white">₹84,210</p>
        <div className="mt-2 flex items-center gap-1 text-xs font-semibold text-emerald-400">
          <TrendingUp className="h-3.5 w-3.5" />
          +12.4% this month
        </div>
      </div>

      {/* Floating spend chip */}
      <div className="glass absolute -right-2 top-10 w-40 animate-rise p-4 [animation-delay:500ms] sm:-right-6">
        <div className="flex items-center justify-between">
          <p className="font-mono text-[10px] uppercase tracking-widest text-white/45">
            Food
          </p>
          <ArrowUpRight className="h-3.5 w-3.5 text-gold-300" />
        </div>
        <p className="mt-1 font-mono text-lg font-bold text-gold-200">₹6,540</p>
        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
          <div className="h-full w-2/3 rounded-full bg-gold-gradient" />
        </div>
      </div>
    </div>
  );
}
