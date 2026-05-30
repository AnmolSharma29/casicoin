/**
 * Fixed atmospheric backdrop: layered gold glows over a faint grid.
 * Sits behind all page content. Purely decorative.
 */
export default function Background() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-ink-900"
    >
      {/* Faint grid */}
      <div className="absolute inset-0 bg-grid-faint [background-size:54px_54px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />

      {/* Gold glow top-left */}
      <div className="absolute -left-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-gold-500/20 blur-[120px]" />
      {/* Amber glow bottom-right */}
      <div className="absolute -bottom-52 -right-40 h-[36rem] w-[36rem] rounded-full bg-gold-700/20 blur-[130px]" />
      {/* Soft center wash */}
      <div className="absolute left-1/2 top-1/3 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-gold-600/10 blur-[140px]" />

      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.6)_100%)]" />
    </div>
  );
}
