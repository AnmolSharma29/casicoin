import { ArrowRight, Star, Check, ShieldCheck } from "lucide-react";
import Button from "../components/Button";
import HeroVisual from "../components/HeroVisual";
import Marquee from "../components/Marquee";
import SectionHeading from "../components/SectionHeading";
import FeatureCard from "../components/FeatureCard";
import Reveal from "../components/Reveal";
import CTA from "../components/CTA";
import { FEATURES, STATS, STEPS, TESTIMONIALS, IMAGES } from "../data/site";

export default function Home() {
  return (
    <>
      {/* ---------------- HERO ---------------- */}
      <section className="container-x relative grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-2 lg:gap-8 lg:py-28">
        <div>
          <span className="animate-rise inline-flex items-center gap-2 rounded-full border border-gold-500/30 bg-gold-500/10 px-4 py-1.5 font-mono text-xs uppercase tracking-[0.2em] text-gold-300">
            <span className="h-1.5 w-1.5 rounded-full bg-gold-400 shadow-glow" />
            Your money, mined for clarity
          </span>

          <h1 className="display mt-6 text-balance text-6xl text-white sm:text-7xl lg:text-8xl [animation-delay:80ms] animate-rise">
            Track every coin.
            <br />
            <span className="gold-text">Own every rupee.</span>
          </h1>

          <p className="mt-6 max-w-md text-balance text-lg leading-relaxed text-white/60 [animation-delay:160ms] animate-rise">
            Casicoin turns messy spending into a clean, golden dashboard. Log
            expenses, set budgets, and watch your savings stack — no
            spreadsheets, no stress.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4 [animation-delay:240ms] animate-rise">
            <Button to="/pricing" size="lg">
              Start free
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button to="/dashboard" variant="ghost" size="lg">
              Explore dashboard
            </Button>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-white/55 [animation-delay:320ms] animate-rise">
            <span className="flex items-center gap-1.5">
              <span className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-gold-400 text-gold-400"
                  />
                ))}
              </span>
              4.9 / 5 rating
            </span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-gold-300" />
              AES-256 encrypted
            </span>
          </div>
        </div>

        <div className="[animation-delay:200ms] animate-rise">
          <HeroVisual />
        </div>
      </section>

      {/* ---------------- STATS ---------------- */}
      <section className="container-x pb-8">
        <div className="card-gold grid grid-cols-2 gap-y-8 px-6 py-8 sm:grid-cols-4">
          {STATS.map((s, i) => (
            <Reveal
              key={s.label}
              delay={i * 80}
              className="border-white/10 text-center sm:border-r sm:last:border-r-0"
            >
              <p className="display text-4xl text-white sm:text-5xl">
                <span className="gold-text">{s.value}</span>
              </p>
              <p className="mt-1 text-xs uppercase tracking-widest text-white/45">
                {s.label}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      <div className="my-10">
        <Marquee />
      </div>

      {/* ---------------- PREVIEW BAND ---------------- */}
      <section className="container-x grid items-center gap-12 py-16 lg:grid-cols-2">
        <Reveal>
          <div className="card-gold group relative overflow-hidden rounded-2xl">
            <img
              src={IMAGES.cryptoCoins}
              alt="Gold cryptocurrency coins in the dark"
              loading="lazy"
              className="h-80 w-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-105 sm:h-96"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/40 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-gold-300">
                  This month
                </p>
                <p className="display text-4xl text-white">₹84,210 saved</p>
              </div>
              <span className="rounded-full bg-gold-gradient px-3 py-1 font-mono text-xs font-bold text-ink-900">
                +12.4%
              </span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <SectionHeading
            eyebrow="Built different"
            title="Money tracking that feels like a treasure vault"
            subtitle="Most trackers feel like homework. Casicoin makes every coin visible, every category instant, and every goal within reach."
          />
          <ul className="mt-7 space-y-4">
            {[
              "Real-time balances across cash, cards & crypto",
              "Automatic categories — zero manual sorting",
              "Forecasts that tell you tomorrow's burn rate",
              "Your data encrypted and yours to export anytime",
            ].map((point) => (
              <li key={point} className="flex items-start gap-3 text-white/75">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold-gradient text-ink-900">
                  <Check className="h-3.5 w-3.5" strokeWidth={3} />
                </span>
                {point}
              </li>
            ))}
          </ul>
          <Button to="/features" variant="ghost" className="mt-8">
            See all features
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Reveal>
      </section>

      {/* ---------------- FEATURES PREVIEW ---------------- */}
      <section className="container-x py-16">
        <Reveal>
          <SectionHeading
            center
            eyebrow="Features"
            title="Everything you need to master your money"
            subtitle="A full toolkit wrapped in a dashboard you'll actually want to open."
          />
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.slice(0, 6).map((f, i) => (
            <FeatureCard key={f.title} {...f} index={i} />
          ))}
        </div>
        <div className="mt-10 text-center">
          <Button to="/features" variant="dark">
            View the full feature set
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </section>

      {/* ---------------- HOW IT WORKS ---------------- */}
      <section className="container-x py-16">
        <Reveal>
          <SectionHeading
            center
            eyebrow="How it works"
            title="Three taps to total clarity"
          />
        </Reveal>
        <div className="relative mt-14 grid gap-8 md:grid-cols-3">
          {/* connecting line */}
          <div className="absolute left-0 right-0 top-9 hidden h-px bg-gradient-to-r from-transparent via-gold-500/40 to-transparent md:block" />
          {STEPS.map((step, i) => (
            <Reveal key={step.no} delay={i * 120}>
              <div className="relative text-center">
                <div className="mx-auto flex h-[72px] w-[72px] items-center justify-center rounded-2xl border border-gold-500/30 bg-ink-800 shadow-glow">
                  <span className="display text-3xl gold-text">{step.no}</span>
                </div>
                <h3 className="display mt-5 text-2xl tracking-wide text-white">
                  {step.title}
                </h3>
                <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-white/55">
                  {step.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------------- TESTIMONIALS ---------------- */}
      <section className="container-x py-16">
        <Reveal>
          <SectionHeading
            center
            eyebrow="Loved by savers"
            title="People are stacking coins"
          />
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 110}>
              <figure className="glass h-full p-6">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, s) => (
                    <Star
                      key={s}
                      className="h-4 w-4 fill-gold-400 text-gold-400"
                    />
                  ))}
                </div>
                <blockquote className="mt-4 text-white/80">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-5 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold-gradient font-display text-lg text-ink-900">
                    {t.name.charAt(0)}
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-white">
                      {t.name}
                    </span>
                    <span className="block text-xs text-white/45">
                      {t.role}
                    </span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      <CTA />
    </>
  );
}
