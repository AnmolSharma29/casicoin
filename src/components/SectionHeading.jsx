/**
 * Consistent section header: small gold eyebrow, big Bebas Neue title,
 * optional subtitle. `center` toggles alignment.
 */
export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  center = false,
  className = "",
}) {
  return (
    <div
      className={`${center ? "mx-auto text-center" : ""} max-w-2xl ${className}`}
    >
      {eyebrow && (
        <span
          className={`mb-4 inline-flex items-center gap-2 rounded-full border border-gold-500/30 bg-gold-500/10 px-4 py-1.5 font-mono text-xs uppercase tracking-[0.2em] text-gold-300 ${
            center ? "mx-auto" : ""
          }`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-gold-400 shadow-glow" />
          {eyebrow}
        </span>
      )}
      <h2 className="display text-balance text-5xl text-white sm:text-6xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-balance text-base leading-relaxed text-white/55 sm:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}
