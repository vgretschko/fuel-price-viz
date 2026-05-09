import { useState } from "react";
import {
  Area,
  CartesianGrid,
  ComposedChart,
  Line,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { TIME_SERIES } from "../data";
import { SectionHeader } from "./CycleCompare";

type Fuel = "e5" | "diesel";

export function TimeSeries() {
  const [fuel, setFuel] = useState<Fuel>("e5");
  const dataKey = fuel;
  const counterKey = fuel === "e5" ? "counterE5" : "counterDiesel";
  const color = fuel === "e5" ? "#f6c026" : "#22c1c3";

  return (
    <section id="series" className="container-x py-16 md:py-24">
      <SectionHeader
        eyebrow="Counterfactual · figure 2"
        title={<>Margins jumped at the cutoff — <span className="text-gold">but only for gasoline</span></>}
        body={
          <>
            Observed station-level margins (solid) versus the pre-reform counterfactual
            extrapolation (dashed). Day 0 = 1 April 2026, the day the noon-cap took effect.
          </>
        }
      />

      <div className="mt-10 panel panel-pad">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <div className="flex gap-2 bg-ink/60 rounded-full p-1 border border-line">
            {(["e5", "diesel"] as Fuel[]).map((f) => (
              <button
                key={f}
                onClick={() => setFuel(f)}
                className={`px-4 py-1.5 text-sm font-medium rounded-full transition ${
                  fuel === f ? (f === "e5" ? "bg-gold text-ink" : "bg-diesel text-ink") : "text-zinc-300 hover:text-white"
                }`}
              >
                {f === "e5" ? "Gasoline (E5)" : "Diesel"}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-4 text-xs text-muted">
            <span className="flex items-center gap-1.5">
              <span className="inline-block h-1 w-4 rounded" style={{ background: color }} /> observed margin
            </span>
            <span className="flex items-center gap-1.5">
              <span className="inline-block h-1 w-4 border-t border-dashed" style={{ borderColor: "#9aa0a6" }} /> counterfactual
            </span>
          </div>
        </div>

        <div className="h-80">
          <ResponsiveContainer>
            <ComposedChart data={TIME_SERIES} margin={{ top: 16, right: 24, bottom: 8, left: -8 }}>
              <defs>
                <linearGradient id="seriesGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={color} stopOpacity={0.35} />
                  <stop offset="100%" stopColor={color} stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="rgba(255,255,255,0.06)" />
              <XAxis
                dataKey="day"
                tickFormatter={(d: number) => (d === 0 ? "1 Apr" : d > 0 ? `+${d}` : `${d}`)}
                stroke="rgba(255,255,255,0.25)"
              />
              <YAxis stroke="rgba(255,255,255,0.25)" />
              <ReferenceLine x={0} stroke="#f6c026" strokeDasharray="4 4" strokeOpacity={0.7} label={{ value: "KPAnG", fill: "#f6c026", fontSize: 11, position: "insideTop" }} />
              <Tooltip
                formatter={((v: unknown, name: unknown) => {
                  const label = name === counterKey ? "counterfactual" : "observed";
                  return [`${Number(v).toFixed(2)} c/l`, label];
                }) as never}
                labelFormatter={(d) => `Day ${d}`}
              />
              <Area
                type="monotone"
                dataKey={dataKey}
                fill="url(#seriesGrad)"
                stroke={color}
                strokeWidth={2.5}
                isAnimationActive
                animationDuration={800}
              />
              <Line
                type="monotone"
                dataKey={counterKey}
                stroke="#9aa0a6"
                strokeWidth={1.5}
                strokeDasharray="6 4"
                dot={false}
                isAnimationActive={false}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-5 text-sm text-muted">
          Note: this panel uses an illustrative reconstruction tracking the paper's
          interrupted-time-series fit — the regression-table point estimates are
          authoritative.
        </div>
      </div>
    </section>
  );
}
