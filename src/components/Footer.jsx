import { Link } from "react-router-dom";
import { Phone, Mail, Coins } from "lucide-react";
import InstagramIcon from "./InstagramIcon";
import { SITE, NAV_LINKS } from "../data/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-10 border-t border-white/10 bg-ink-800/60">
      {/* top glow line */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-500/50 to-transparent" />

      <div className="container-x grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1.3fr]">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-3">
            <img
              src={SITE.logo}
              alt={`${SITE.name} coin`}
              className="h-10 w-10 object-contain drop-shadow-[0_0_10px_rgba(255,180,0,0.5)]"
            />
            <span className="display text-2xl text-white">
              Casi<span className="gold-text">coin</span>
            </span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/55">
            The crypto-style expense tracker that turns messy spending into a
            clear, golden picture of your money.
          </p>
          <a
            href={SITE.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white transition-all hover:border-gold-400/60 hover:text-gold-300 hover:shadow-glow"
            aria-label="Casicoin on Instagram"
          >
            <InstagramIcon className="h-5 w-5" />
          </a>
        </div>

        {/* Links */}
        <div>
          <h4 className="display text-lg tracking-wide text-gold-300">
            Explore
          </h4>
          <ul className="mt-4 space-y-2.5">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="text-sm text-white/60 transition-colors hover:text-gold-200"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="display text-lg tracking-wide text-gold-300">
            Get in touch
          </h4>
          <ul className="mt-4 space-y-3.5 text-sm">
            <li>
              <a
                href={SITE.phoneHref}
                className="group flex items-center gap-3 text-white/70 transition-colors hover:text-gold-200"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gold-500/10 ring-1 ring-gold-500/25 group-hover:bg-gold-500/20">
                  <Phone className="h-4 w-4 text-gold-300" />
                </span>
                {SITE.phone}
              </a>
            </li>
            <li>
              <a
                href={SITE.emailHref}
                className="group flex items-center gap-3 text-white/70 transition-colors hover:text-gold-200"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gold-500/10 ring-1 ring-gold-500/25 group-hover:bg-gold-500/20">
                  <Mail className="h-4 w-4 text-gold-300" />
                </span>
                {SITE.email}
              </a>
            </li>
            <li>
              <a
                href={SITE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 text-white/70 transition-colors hover:text-gold-200"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gold-500/10 ring-1 ring-gold-500/25 group-hover:bg-gold-500/20">
                  <InstagramIcon className="h-4 w-4 text-gold-300" />
                </span>
                {SITE.instagramHandle}
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* bottom bar */}
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-xs text-white/45 sm:flex-row">
          <p className="flex items-center gap-2">
            <Coins className="h-3.5 w-3.5 text-gold-500" />© {year} {SITE.name}.
            All rights reserved.
          </p>
          <p>Built for people who watch every coin.</p>
        </div>
      </div>
    </footer>
  );
}
