import { ArrowRight, Zap, Lock, Layers } from "lucide-react";
import PageHero from "../components/PageHero";
import FeatureCard from "../components/FeatureCard";
import SectionHeading from "../components/SectionHeading";
import Reveal from "../components/Reveal";
import Button from "../components/Button";
import CTA from "../components/CTA";
import { FEATURES } from "../data/site";

const HIGHLIGHTS = [
  {
    icon: Zap,
    title: "Lightning fast",
    desc: "Log an expense in under two seconds. Casicoin is built to keep up with real life, not slow it down.",
  },
  {
    icon: Lock,
    title: "Private by design",
    desc: "Your ledger is encrypted end-to-end. We can't sell what we can't read — and we never will.",
  },
  {
    icon: Layers,
    title: "One clear picture",
    desc: "Cash, cards, and crypto wallets unify into a single golden balance you can actually understand.",
  },
];

export default function Features() {
  return (
    <>
      <PageHero
        eyebrow="Features"
        title="A toolkit for every coin"
        subtitle="From auto-sorting to forecasts, Casicoin packs everything you need to take full control of your spending."
      />

      {/* Highlight trio */}
      <section className="container-x py-16">
        <div className="grid gap-5 md:grid-cols-3">
          {HIGHLIGHTS.map((h, i) => (
            <Reveal key={h.title} delay={i * 110}>
              <div className="card-gold flex h-full flex-col p-7">
                <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gold-gradient text-ink-900 shadow-glow">
                  <h.icon className="h-6 w-6" strokeWidth={2} />
                </div>
                <h3 className="display text-2xl tracking-wide text-white">
                  {h.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/55">
                  {h.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Full feature grid */}
      <section className="container-x py-12">
        <Reveal>
          <SectionHeading
            center
            eyebrow="Everything inside"
            title="Nine ways to grow your stack"
            subtitle="Each feature is designed to make a confusing money moment instantly clear."
          />
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <FeatureCard key={f.title} {...f} index={i} />
          ))}
        </div>
      </section>

      {/* Mini callout */}
      <section className="container-x py-12">
        <Reveal>
          <div className="card-gold flex flex-col items-center justify-between gap-6 px-7 py-10 text-center sm:flex-row sm:text-left">
            <div>
              <h3 className="display text-3xl text-white sm:text-4xl">
                See it all working live
              </h3>
              <p className="mt-2 text-white/55">
                Jump into a real, interactive dashboard demo — no signup
                needed.
              </p>
            </div>
            <Button to="/dashboard" size="lg" className="shrink-0">
              Open the dashboard
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </Reveal>
      </section>

      <CTA />
    </>
  );
}
