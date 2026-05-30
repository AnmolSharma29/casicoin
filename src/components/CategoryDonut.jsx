import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { CATEGORIES, formatINR } from "../data/dashboard";

function DonutTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const { name, value } = payload[0];
  return (
    <div className="rounded-lg border border-gold-500/30 bg-ink-800/95 px-3 py-2 shadow-glow backdrop-blur">
      <p className="text-xs font-semibold text-white">{name}</p>
      <p className="font-mono text-sm font-bold text-gold-300">
        {formatINR(value)}
      </p>
    </div>
  );
}

/**
 * Donut of expense totals per category.
 * `data` = [{ name, value }]
 */
export default function CategoryDonut({ data }) {
  const total = data.reduce((sum, d) => sum + d.value, 0);
  const colorOf = (name) =>
    CATEGORIES.find((c) => c.name === name)?.color || "#7c5a13";

  return (
    <div className="card-gold p-5 sm:p-6">
      <h3 className="display text-2xl tracking-wide text-white">
        Where it goes
      </h3>
      <p className="text-xs text-white/45">Expenses by category</p>

      <div className="mt-2 flex flex-col items-center gap-4 sm:flex-row">
        <div className="relative h-44 w-44 shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                innerRadius={52}
                outerRadius={80}
                paddingAngle={3}
                stroke="none"
              >
                {data.map((d) => (
                  <Cell key={d.name} fill={colorOf(d.name)} />
                ))}
              </Pie>
              <Tooltip content={<DonutTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-mono text-[10px] uppercase tracking-widest text-white/40">
              Total
            </span>
            <span className="font-mono text-lg font-bold text-white">
              {formatINR(total)}
            </span>
          </div>
        </div>

        <ul className="grid flex-1 grid-cols-2 gap-x-4 gap-y-2 sm:grid-cols-1">
          {data.map((d) => (
            <li key={d.name} className="flex items-center gap-2 text-sm">
              <span
                className="h-2.5 w-2.5 shrink-0 rounded-full"
                style={{ background: colorOf(d.name) }}
              />
              <span className="text-white/65">{d.name}</span>
              <span className="ml-auto font-mono text-xs text-white/45">
                {total ? Math.round((d.value / total) * 100) : 0}%
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
