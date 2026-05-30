import { Coins } from "lucide-react";

/**
 * Infinite scrolling gold banner. Items repeat seamlessly.
 */
export default function Marquee({
  items = [
    "Track every coin",
    "Beat your budget",
    "Zero spreadsheets",
    "Stack your savings",
    "Own your data",
    "Watch it grow",
  ],
}) {
  const row = [...items, ...items];
  return (
    <div className="relative flex w-full overflow-hidden border-y border-gold-500/20 bg-gradient-to-r from-gold-700/10 via-gold-500/10 to-gold-700/10 py-4">
      <div className="flex shrink-0 animate-marquee items-center gap-8 pr-8">
        {row.map((item, i) => (
          <span key={i} className="flex items-center gap-8">
            <span className="display whitespace-nowrap text-xl tracking-wider text-gold-200/90">
              {item}
            </span>
            <Coins className="h-4 w-4 shrink-0 text-gold-400" />
          </span>
        ))}
      </div>
      {/* duplicate for seamless loop */}
      <div
        aria-hidden="true"
        className="flex shrink-0 animate-marquee items-center gap-8 pr-8"
      >
        {row.map((item, i) => (
          <span key={i} className="flex items-center gap-8">
            <span className="display whitespace-nowrap text-xl tracking-wider text-gold-200/90">
              {item}
            </span>
            <Coins className="h-4 w-4 shrink-0 text-gold-400" />
          </span>
        ))}
      </div>
    </div>
  );
}
