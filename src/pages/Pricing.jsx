import { ShieldCheck, Sparkles } from "lucide-react";
import PageHero from "../components/PageHero";
import PricingCard from "../components/PricingCard";
import SectionHeading from "../components/SectionHeading";
import Faq from "../components/Faq";
import Reveal from "../components/Reveal";
import CTA from "../components/CTA";
import { PLANS } from "../data/site";

export default function Pricing() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="Plans that pay for themselves"
        subtitle="Start free, upgrade when you're ready. Cancel anytime — your data always comes with you."
      />

      {/* Plans */}
      <section className="container-x py-16">
        <div className="grid gap-6 lg:grid-cols-3">
          {PLANS.map((plan, i) => (
            <PricingCard key={plan.name} plan={plan} index={i} />
          ))}
        </div>

        <Reveal>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-white/55">
            <span className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-gold-300" />
              30-day money-back guarantee
            </span>
            <span className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-gold-300" />
              No card required to start
            </span>
          </div>
        </Reveal>
      </section>

      {/* FAQ */}
      <section className="container-x py-16">
        <Reveal>
          <SectionHeading
            center
            eyebrow="Questions"
            title="Everything you're wondering"
          />
        </Reveal>
        <Reveal delay={100} className="mt-10">
          <Faq />
        </Reveal>
      </section>

      <CTA />
    </>
  );
}
