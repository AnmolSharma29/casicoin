/**
 * Compact hero banner used at the top of inner pages.
 */
export default function PageHero({ eyebrow, title, subtitle }) {
  return (
    <section className="relative overflow-hidden border-b border-white/10">
      <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-gold-500/15 blur-[110px]" />
      <div className="container-x relative py-16 text-center sm:py-20">
        {eyebrow && (
          <span className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-gold-500/30 bg-gold-500/10 px-4 py-1.5 font-mono text-xs uppercase tracking-[0.2em] text-gold-300">
            <span className="h-1.5 w-1.5 rounded-full bg-gold-400 shadow-glow" />
            {eyebrow}
          </span>
        )}
        <h1 className="display text-balance text-6xl text-white sm:text-7xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mx-auto mt-5 max-w-2xl text-balance text-lg text-white/60">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
