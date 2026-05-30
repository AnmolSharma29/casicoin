import { ArrowRight } from "lucide-react";
import Button from "./Button";
import { SITE } from "../data/site";

/**
 * Big closing call-to-action used at the bottom of several pages.
 */
export default function CTA() {
  return (
    <section className="container-x py-20 sm:py-28">
      <div className="card-gold relative overflow-hidden px-6 py-14 text-center sm:px-14 sm:py-20">
        {/* glow accents */}
        <div className="pointer-events-none absolute -left-20 top-0 h-60 w-60 rounded-full bg-gold-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -right-20 bottom-0 h-60 w-60 rounded-full bg-gold-700/20 blur-3xl" />

        <img
          src={SITE.logo}
          alt=""
          aria-hidden="true"
          className="mx-auto mb-6 h-16 w-16 animate-float object-contain drop-shadow-[0_0_18px_rgba(255,180,0,0.6)]"
        />
        <h2 className="display text-balance text-5xl text-white sm:text-7xl">
          Start stacking your <span className="gold-text">coins</span> today
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-balance text-white/60">
          Join 180,000+ people who finally know where their money goes. Free to
          start, no card required.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Button to="/pricing" size="lg">
            Get started free
            <ArrowRight className="h-4 w-4" />
          </Button>
          <Button to="/dashboard" variant="ghost" size="lg">
            See the dashboard
          </Button>
        </div>
      </div>
    </section>
  );
}
