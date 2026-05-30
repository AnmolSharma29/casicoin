import { useState } from "react";
import { Plus, ArrowDownLeft, ArrowUpRight } from "lucide-react";
import { CATEGORIES } from "../data/dashboard";

/**
 * Controlled form to add a new transaction.
 * Calls `onAdd({ title, amount, category, type })` on submit.
 */
export default function TransactionForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0].name);
  const [type, setType] = useState("expense");
  const [error, setError] = useState("");

  const submit = (e) => {
    e.preventDefault();
    const value = parseFloat(amount);
    if (!title.trim()) return setError("Add a short label.");
    if (!value || value <= 0) return setError("Enter an amount above zero.");
    onAdd({ title: title.trim(), amount: value, category, type });
    setTitle("");
    setAmount("");
    setError("");
  };

  const inputClass =
    "w-full rounded-lg border border-white/10 bg-ink-900/60 px-3 py-2.5 text-sm text-white placeholder-white/35 outline-none transition focus:border-gold-400/60 focus:ring-1 focus:ring-gold-400/40";

  return (
    <form onSubmit={submit} className="card-gold p-5 sm:p-6">
      <h3 className="display text-2xl tracking-wide text-white">
        Add a transaction
      </h3>
      <p className="text-xs text-white/45">Try it — the dashboard updates live.</p>

      {/* type toggle */}
      <div className="mt-4 grid grid-cols-2 gap-2 rounded-lg border border-white/10 p-1">
        <button
          type="button"
          onClick={() => setType("expense")}
          className={`flex items-center justify-center gap-1.5 rounded-md py-2 text-sm font-semibold transition ${
            type === "expense"
              ? "bg-rose-500/20 text-rose-300"
              : "text-white/50 hover:text-white"
          }`}
        >
          <ArrowUpRight className="h-4 w-4" /> Expense
        </button>
        <button
          type="button"
          onClick={() => setType("income")}
          className={`flex items-center justify-center gap-1.5 rounded-md py-2 text-sm font-semibold transition ${
            type === "income"
              ? "bg-emerald-500/20 text-emerald-300"
              : "text-white/50 hover:text-white"
          }`}
        >
          <ArrowDownLeft className="h-4 w-4" /> Income
        </button>
      </div>

      <div className="mt-3 space-y-3">
        <input
          className={inputClass}
          placeholder="What was it? e.g. Lunch"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <div className="grid grid-cols-2 gap-3">
          <div className="relative">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 font-mono text-sm text-white/40">
              ₹
            </span>
            <input
              type="number"
              min="0"
              className={`${inputClass} pl-7`}
              placeholder="0"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>
          <select
            className={`${inputClass} appearance-none`}
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {CATEGORIES.map((c) => (
              <option key={c.name} value={c.name} className="bg-ink-800">
                {c.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {error && <p className="mt-3 text-xs text-rose-400">{error}</p>}

      <button
        type="submit"
        className="btn-base mt-4 w-full bg-gold-gradient px-6 py-3 text-sm text-ink-900 shadow-glow transition-all hover:shadow-glow-lg"
      >
        <Plus className="h-4 w-4" /> Add transaction
      </button>
    </form>
  );
}
