import { Link } from "react-router-dom";

/**
 * Flexible button. Renders:
 *  - <Link> if `to` is set
 *  - <a> if `href` is set
 *  - <button> otherwise
 * Variants: primary (gold), ghost (outline), dark.
 */
export default function Button({
  children,
  to,
  href,
  variant = "primary",
  size = "md",
  className = "",
  ...props
}) {
  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base",
  };

  const variants = {
    primary:
      "bg-gold-gradient text-ink-900 shadow-glow hover:shadow-glow-lg hover:-translate-y-0.5",
    ghost:
      "border border-white/20 text-white hover:border-gold-400/70 hover:text-gold-200 hover:bg-white/5",
    dark: "bg-ink-700 text-white border border-white/10 hover:border-gold-400/40 hover:bg-ink-600",
  };

  const classes = `btn-base ${sizes[size]} ${variants[variant]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }
  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
