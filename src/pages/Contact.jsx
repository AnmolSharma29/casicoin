import { Phone, Mail, Clock, MapPin } from "lucide-react";
import InstagramIcon from "../components/InstagramIcon";
import PageHero from "../components/PageHero";
import ContactForm from "../components/ContactForm";
import Reveal from "../components/Reveal";
import { SITE } from "../data/site";

const CONTACT_CARDS = [
  {
    icon: Phone,
    label: "Call us",
    value: SITE.phone,
    href: SITE.phoneHref,
    hint: "Mon–Sat, 10am–7pm IST",
  },
  {
    icon: Mail,
    label: "Email us",
    value: SITE.email,
    href: SITE.emailHref,
    hint: "We reply within a day",
  },
  {
    icon: InstagramIcon,
    label: "Follow us",
    value: SITE.instagramHandle,
    href: SITE.instagram,
    hint: "Tips, updates & more",
    external: true,
  },
];

export default function Contact() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's talk coins"
        subtitle="Questions, feedback, or partnership ideas? Reach the Casicoin team through any channel below."
      />

      <section className="container-x grid gap-10 py-16 lg:grid-cols-[1fr_1.15fr]">
        {/* Left: contact details */}
        <div className="space-y-4">
          {CONTACT_CARDS.map((c, i) => (
            <Reveal key={c.label} delay={i * 90}>
              <a
                href={c.href}
                {...(c.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="card-gold group flex items-center gap-4 p-5 transition-transform hover:-translate-y-0.5"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gold-500/10 ring-1 ring-gold-500/25 transition-all group-hover:bg-gold-500/20 group-hover:shadow-glow">
                  <c.icon className="h-5 w-5 text-gold-300" />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-widest text-white/45">
                    {c.label}
                  </p>
                  <p className="text-base font-semibold text-white transition-colors group-hover:text-gold-200">
                    {c.value}
                  </p>
                  <p className="text-xs text-white/40">{c.hint}</p>
                </div>
              </a>
            </Reveal>
          ))}

          <Reveal delay={300}>
            <div className="card-gold space-y-3 p-5">
              <p className="flex items-center gap-3 text-sm text-white/65">
                <MapPin className="h-4 w-4 text-gold-300" />
                Gurugram, Haryana, India
              </p>
              <p className="flex items-center gap-3 text-sm text-white/65">
                <Clock className="h-4 w-4 text-gold-300" />
                Support hours: Mon–Sat, 10am–7pm IST
              </p>
            </div>
          </Reveal>

          <Reveal delay={360}>
            <div className="card-gold overflow-hidden p-0">
              <div className="flex items-center gap-3 bg-gold-500/5 px-5 py-4">
                <img
                  src={SITE.logo}
                  alt="Casicoin"
                  className="h-10 w-10 animate-float object-contain drop-shadow-[0_0_10px_rgba(255,180,0,0.5)]"
                />
                <div>
                  <p className="display text-xl text-white">
                    Casi<span className="gold-text">coin</span>
                  </p>
                  <p className="text-xs text-white/45">Track every coin.</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Right: form */}
        <Reveal delay={120}>
          <ContactForm />
        </Reveal>
      </section>
    </>
  );
}
