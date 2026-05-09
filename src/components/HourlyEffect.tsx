import { useState } from "react";
import { Bar, BarChart, Cell, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { HOURLY_EFFECT } from "../data";
import { SectionHeader } from "./CycleCompare";

type Fuel = "e5" | "diesel";

export function HourlyEffect() {
  const [fuel, setFuel] = useState<Fuel>("e5");

  const data = HOURLY_EFFECT.map((d) => ({
    hour: d.hour,
    label: `${String(d.hour).padStart(2, "0")}:00`,
    value: d[fuel],
  }));

  const minHour = data.reduce((a, b) => (a.value < b.value ? a : b));
  const maxHour = data.reduce((a, b) => (a.value > b.value ? a : b));

  return (
    <section id="hourly" className="container-x py-16 md:py-24">
      <SectionHeader
        eyebrow="Intraday effect · figure 5"
        title={<>When should you refuel? <span className="text-gold">7 a.m.</span> – <span className="text-gold">noon</span>.</>}
        body={
          <>
            Hourly treatment effects θ<sub>h</sub> from the dynamic ITS, relative to the midnight
            baseline. Negative bars = lower margins (better for consumers).
            The reform compressed price discovery into a single morning–noon window.
          </>
        }
      />

      <div className="mt-10 panel panel-pad">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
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
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-good" />below baseline</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-bad" />above baseline</span>
          </div>
        </div>

        <div className="h-80">
          <ResponsiveContainer>
            <BarChart data={data} margin={{ top: 16, right: 8, bottom: 8, left: -10 }}>
              <XAxis
                dataKey="hour"
                interval={1}
                tickFormatter={(v) => `${String(v).padStart(2, "0")}h`}
                stroke="rgba(255,255,255,0.25)"
              />
              <YAxis domain={[-6, 6]} stroke="rgba(255,255,255,0.25)" />
              <ReferenceLine y={0} stroke="rgba(255,255,255,0.25)" />
              <ReferenceLine
                x={12}
                stroke="#f6c026"
                strokeDasharray="4 4"
                strokeOpacity={0.6}
                label={{ value: "noon hike", fill: "#f6c026", fontSize: 11, position: "insideTop" }}
              />
              <Tooltip
                cursor={{ fill: "rgba(255,255,255,0.05)" }}
                formatter={((v: unknown) => [`${Number(v).toFixed(2)} c/l`, "Δ vs midnight"]) as never}
                labelFormatter={(v) => `${String(v).padStart(2, "0")}:00`}
              />
              <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                {data.map((d, i) => (
                  <Cell key={i} fill={d.value < 0 ? "#22c55e" : "#ef4444"} fillOpacity={0.85} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-6 grid sm:grid-cols-2 gap-4">
          <Callout
            tone="good"
            title={`Cheapest hour: ${String(minHour.hour).padStart(2, "0")}:00`}
            body={`At ${minHour.value.toFixed(1)} c/l below the midnight baseline, the morning trough is now systematic and predictable.`}
          />
          <Callout
            tone="bad"
            title={`Most expensive hour: ${String(maxHour.hour).padStart(2, "0")}:00`}
            body={`At +${maxHour.value.toFixed(1)} c/l above midnight, the noon hike is built into the law itself.`}
          />
        </div>
      </div>
    </section>
  );
}

function Callout({ tone, title, body }: { tone: "good" | "bad"; title: string; body: string }) {
  const c = tone === "good" ? "border-good/40 bg-good/5" : "border-bad/40 bg-bad/5";
  const t = tone === "good" ? "text-good" : "text-bad";
  return (
    <div className={`rounded-xl p-4 border ${c}`}>
      <div className={`text-sm font-semibold ${t}`}>{title}</div>
      <div className="text-sm text-zinc-300 mt-1">{body}</div>
    </div>
  );
}
