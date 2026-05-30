import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { SPEND_TREND, formatINR } from "../data/dashboard";

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-gold-500/30 bg-ink-800/95 px-3 py-2 shadow-glow backdrop-blur">
      <p className="font-mono text-[11px] uppercase tracking-widest text-white/50">
        {label}
      </p>
      <p className="font-mono text-sm font-bold text-gold-300">
        {formatINR(payload[0].value)}
      </p>
    </div>
  );
}

export default function SpendingChart() {
  return (
    <div className="card-gold p-5 sm:p-6">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="display text-2xl tracking-wide text-white">
            Spending trend
          </h3>
          <p className="text-xs text-white/45">Last 12 weeks</p>
        </div>
        <span className="rounded-full bg-gold-500/10 px-3 py-1 font-mono text-xs text-gold-300 ring-1 ring-gold-500/25">
          ₹ / week
        </span>
      </div>

      <div className="h-60 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={SPEND_TREND}
            margin={{ top: 5, right: 5, left: -18, bottom: 0 }}
          >
            <defs>
              <linearGradient id="goldFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ffc01f" stopOpacity={0.55} />
                <stop offset="100%" stopColor="#ffc01f" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="rgba(255,255,255,0.06)"
              vertical={false}
            />
            <XAxis
              dataKey="week"
              tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `${v / 1000}k`}
            />
            <Tooltip
              content={<ChartTooltip />}
              cursor={{ stroke: "rgba(255,180,0,0.3)", strokeWidth: 1 }}
            />
            <Area
              type="monotone"
              dataKey="spend"
              stroke="#ffb400"
              strokeWidth={2.5}
              fill="url(#goldFill)"
              dot={false}
              activeDot={{ r: 5, fill: "#ffd24a", stroke: "#0a0a0f" }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
