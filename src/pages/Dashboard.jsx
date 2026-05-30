import { useMemo, useState } from "react";
import PageHero from "../components/PageHero";
import StatTile from "../components/StatTile";
import SpendingChart from "../components/SpendingChart";
import CategoryDonut from "../components/CategoryDonut";
import TransactionForm from "../components/TransactionForm";
import TransactionList from "../components/TransactionList";
import { SEED_TRANSACTIONS, BUDGETS, formatINR } from "../data/dashboard";

export default function Dashboard() {
  const [transactions, setTransactions] = useState(SEED_TRANSACTIONS);

  const addTransaction = (tx) =>
    setTransactions((prev) => [{ id: Date.now(), ...tx }, ...prev]);

  const deleteTransaction = (id) =>
    setTransactions((prev) => prev.filter((t) => t.id !== id));

  // Derived totals + breakdowns recompute whenever transactions change.
  const { income, expense, balance, savingsRate, byCategory, spentByCat } =
    useMemo(() => {
      let income = 0;
      let expense = 0;
      const catMap = {};
      for (const t of transactions) {
        if (t.type === "income") income += t.amount;
        else {
          expense += t.amount;
          catMap[t.category] = (catMap[t.category] || 0) + t.amount;
        }
      }
      const byCategory = Object.entries(catMap).map(([name, value]) => ({
        name,
        value,
      }));
      const balance = income - expense;
      const savingsRate = income ? Math.round((balance / income) * 100) : 0;
      return {
        income,
        expense,
        balance,
        savingsRate,
        byCategory,
        spentByCat: catMap,
      };
    }, [transactions]);

  return (
    <>
      <PageHero
        eyebrow="Live demo"
        title="Your money, at a glance"
        subtitle="A real, interactive expense dashboard. Add or remove transactions and watch every chart update instantly."
      />

      <section className="container-x space-y-6 py-12">
        {/* Summary tiles */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <StatTile
            icon="Wallet"
            label="Balance"
            value={formatINR(balance)}
            delta="Net this period"
            tone="gold"
          />
          <StatTile
            icon="ArrowDownLeft"
            label="Income"
            value={formatINR(income)}
            delta="+ all sources"
            tone="up"
          />
          <StatTile
            icon="ArrowUpRight"
            label="Expenses"
            value={formatINR(expense)}
            delta="− all spending"
            tone="down"
          />
          <StatTile
            icon="PiggyBank"
            label="Savings rate"
            value={`${savingsRate}%`}
            delta={savingsRate >= 0 ? "On track" : "Overspending"}
            tone={savingsRate >= 0 ? "up" : "down"}
          />
        </div>

        {/* Chart + donut */}
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <SpendingChart />
          </div>
          <div>
            <CategoryDonut data={byCategory} />
          </div>
        </div>

        {/* Form + list */}
        <div className="grid gap-6 lg:grid-cols-3">
          <div>
            <TransactionForm onAdd={addTransaction} />
          </div>
          <div className="lg:col-span-2">
            <TransactionList
              transactions={transactions}
              onDelete={deleteTransaction}
            />
          </div>
        </div>

        {/* Budgets */}
        <div className="card-gold p-5 sm:p-6">
          <h3 className="display text-2xl tracking-wide text-white">
            Budget goals
          </h3>
          <p className="text-xs text-white/45">
            Caps update against your live spending.
          </p>
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {BUDGETS.map((b) => {
              const spent = spentByCat[b.name] || 0;
              const pct = Math.min(100, Math.round((spent / b.cap) * 100));
              const over = spent > b.cap;
              return (
                <div key={b.name}>
                  <div className="mb-1.5 flex items-center justify-between text-sm">
                    <span className="text-white/70">{b.name}</span>
                    <span
                      className={`font-mono text-xs ${
                        over ? "text-rose-400" : "text-white/45"
                      }`}
                    >
                      {formatINR(spent)} / {formatINR(b.cap)}
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        over ? "bg-rose-500" : "bg-gold-gradient"
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
