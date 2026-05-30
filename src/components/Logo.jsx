import { Link } from "react-router-dom";
import { SITE } from "../data/site";

/**
 * Brand logo. Pass `showText={false}` for just the coin,
 * and `size` to scale the coin (in px).
 */
export default function Logo({ showText = true, size = 40, className = "" }) {
  return (
    <Link
      to="/"
      className={`group flex items-center gap-3 ${className}`}
      aria-label={`${SITE.name} home`}
    >
      <span
        className="relative inline-flex shrink-0 items-center justify-center"
        style={{ width: size, height: size }}
      >
        <span className="absolute inset-0 rounded-full bg-gold-500/40 blur-md transition-opacity duration-300 group-hover:opacity-90" />
        <img
          src={SITE.logo}
          alt={`${SITE.name} coin`}
          width={size}
          height={size}
          className="relative z-10 h-full w-full object-contain drop-shadow-[0_0_10px_rgba(255,180,0,0.5)]"
        />
      </span>
      {showText && (
        <span className="display text-2xl text-white transition-colors group-hover:text-gold-200">
          Casi<span className="gold-text">coin</span>
        </span>
      )}
    </Link>
  );
}
