import { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";

/**
 * Front-end contact form. No backend wired up — on submit it validates
 * and shows a success state (swap in your API call where noted).
 */
export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const update = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const { name, email, message } = form;
    if (!name.trim() || !email.trim() || !message.trim()) {
      return setError("Please fill in your name, email, and message.");
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return setError("That email doesn't look quite right.");
    }
    // TODO: send `form` to your backend / email service here.
    setError("");
    setSent(true);
  };

  const inputClass =
    "w-full rounded-xl border border-white/10 bg-ink-900/60 px-4 py-3 text-sm text-white placeholder-white/35 outline-none transition focus:border-gold-400/60 focus:ring-1 focus:ring-gold-400/40";

  if (sent) {
    return (
      <div className="card-gold flex flex-col items-center justify-center p-10 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-gold-gradient text-ink-900 shadow-glow">
          <CheckCircle2 className="h-8 w-8" />
        </span>
        <h3 className="display mt-5 text-3xl text-white">Message sent!</h3>
        <p className="mt-2 max-w-sm text-white/55">
          Thanks, {form.name.split(" ")[0]}. The Casicoin team will get back to
          you within one business day.
        </p>
        <button
          onClick={() => {
            setForm({ name: "", email: "", subject: "", message: "" });
            setSent(false);
          }}
          className="btn-base mt-6 border border-white/20 px-6 py-3 text-sm text-white hover:border-gold-400/60 hover:text-gold-200"
        >
          Send another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="card-gold p-6 sm:p-8">
      <h3 className="display text-3xl tracking-wide text-white">
        Send us a message
      </h3>
      <p className="mt-1 text-sm text-white/50">
        We usually reply within a day.
      </p>

      <div className="mt-6 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs uppercase tracking-widest text-white/45">
              Name
            </label>
            <input
              className={inputClass}
              placeholder="Your name"
              value={form.name}
              onChange={update("name")}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs uppercase tracking-widest text-white/45">
              Email
            </label>
            <input
              type="email"
              className={inputClass}
              placeholder="you@email.com"
              value={form.email}
              onChange={update("email")}
            />
          </div>
        </div>
        <div>
          <label className="mb-1.5 block text-xs uppercase tracking-widest text-white/45">
            Subject
          </label>
          <input
            className={inputClass}
            placeholder="What's this about?"
            value={form.subject}
            onChange={update("subject")}
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs uppercase tracking-widest text-white/45">
            Message
          </label>
          <textarea
            rows={5}
            className={`${inputClass} resize-none`}
            placeholder="Tell us how we can help…"
            value={form.message}
            onChange={update("message")}
          />
        </div>
      </div>

      {error && <p className="mt-3 text-sm text-rose-400">{error}</p>}

      <button
        type="submit"
        className="btn-base mt-6 w-full bg-gold-gradient px-6 py-3.5 text-sm text-ink-900 shadow-glow transition-all hover:shadow-glow-lg"
      >
        <Send className="h-4 w-4" /> Send message
      </button>
    </form>
  );
}
