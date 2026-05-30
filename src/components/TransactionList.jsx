import { ArrowDownLeft, ArrowUpRight, Trash2 } from "lucide-react";
import { CATEGORIES, formatINR } from "../data/dashboard";

/**
 * Scrollable list of transactions, newest first.
 * Calls `onDelete(id)` when the trash icon is clicked.
 */
export default function TransactionList({ transactions, onDelete }) {
  const colorOf = (name) =>
    CATEGORIES.find((c) => c.name === name)?.color || "#7c5a13";

  return (
    <div className="card-gold flex h-full flex-col p-5 sm:p-6">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="display text-2xl tracking-wide text-white">
          Recent activity
        </h3>
        <span className="font-mono text-xs text-white/45">
          {transactions.length} items
        </span>
      </div>

      <ul className="-mr-2 max-h-[420px] space-y-2 overflow-y-auto pr-2">
        {transactions.length === 0 && (
          <li className="py-10 text-center text-sm text-white/40">
            No transactions yet. Add one to get started.
          </li>
        )}
        {transactions.map((t) => {
          const income = t.type === "income";
          return (
            <li
              key={t.id}
              className="group flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.02] px-3 py-3 transition hover:border-gold-500/20 hover:bg-white/[0.04]"
            >
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                  income
                    ? "bg-emerald-500/15 text-emerald-400"
                    : "bg-rose-500/15 text-rose-400"
                }`}
              >
                {income ? (
                  <ArrowDownLeft className="h-4 w-4" />
                ) : (
                  <ArrowUpRight className="h-4 w-4" />
                )}
              </span>

              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-white">
                  {t.title}
                </p>
                <p className="flex items-center gap-1.5 text-xs text-white/45">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ background: colorOf(t.category) }}
                  />
                  {t.category}
                </p>
              </div>

              <span
                className={`font-mono text-sm font-semibold ${
                  income ? "text-emerald-400" : "text-white"
                }`}
              >
                {income ? "+" : "−"}
                {formatINR(t.amount)}
              </span>

              <button
                onClick={() => onDelete(t.id)}
                className="text-white/25 opacity-0 transition hover:text-rose-400 group-hover:opacity-100"
                aria-label={`Delete ${t.title}`}
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
