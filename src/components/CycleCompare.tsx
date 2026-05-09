import { useState } from "react";
import { motion } from "framer-motion";
import { Area, AreaChart, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { CYCLE_PATTERN } from "../data";

export function CycleCompare() {
  const [phase, setPhase] = useState<"before" | "after">("before");

  return (
    <section className="container-x py-16 md:py-24">
      <SectionHeader
        eyebrow="Mechanism · figure 3"
        title={<>From <span className="text-gold">eight peaks</span> to <span className="text-gold">one</span></>}
        body="Before the reform, German fuel prices oscillated up to eight times each day in classic Edgeworth cycles. After the reform, the law mechanically compresses the day into a single jump at noon."
      />

      <div className="mt-10 panel panel-pad">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <div className="flex gap-2 bg-ink/60 rounded-full p-1 border border-line">
            <PhaseTab active={phase === "before"} onClick={() => setPhase("before")}>
              Before reform
            </PhaseTab>
            <PhaseTab active={phase === "after"} onClick={() => setPhase("after")}>
              After reform (KPAnG)
            </PhaseTab>
          </div>
          <div className="text-xs text-muted">
            Y-axis: average deviation from daily mean price (c/l)
          </div>
        </div>

        <div className="h-72 md:h-80">
          <ResponsiveContainer>
            <AreaChart data={CYCLE_PATTERN} margin={{ top: 10, right: 18, bottom: 10, left: -8 }}>
              <defs>
                <linearGradient id="gradBefore" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#22c1c3" stopOpacity={0.7} />
                  <stop offset="100%" stopColor="#22c1c3" stopOpacity={0.05} />
                </linearGradient>
                <linearGradient id="gradAfter" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f6c026" stopOpacity={0.7} />
                  <stop offset="100%" stopColor="#f6c026" stopOpacity={0.05} />
                </linearGradient>
              </defs>
              <XAxis
                dataKey="hour"
                type="number"
                domain={[0, 24]}
                ticks={[0, 4, 8, 12, 16, 20, 24]}
                tickFormatter={(v) => `${v}:00`}
                stroke="rgba(255,255,255,0.2)"
              />
              <YAxis domain={[-3, 3]} stroke="rgba(255,255,255,0.2)" />
              <ReferenceLine y={0} stroke="rgba(255,255,255,0.18)" />
              <ReferenceLine x={12} stroke="#f6c026" strokeDasharray="4 4" strokeOpacity={0.6} label={{ value: "noon", position: "insideTop", fill: "#f6c026", fontSize: 11 }} />
              <Tooltip
                cursor={{ stroke: "rgba(255,255,255,0.25)" }}
                formatter={((value: unknown) => [Number(value).toFixed(2) + " c/l", "Δ from daily mean"]) as never}
                labelFormatter={(v) => `Hour ${Number(v).toFixed(2)}`}
              />
              <Area
                type="monotone"
                dataKey={phase}
                stroke={phase === "before" ? "#22c1c3" : "#f6c026"}
                strokeWidth={2.2}
                fill={phase === "before" ? "url(#gradBefore)" : "url(#gradAfter)"}
                isAnimationActive
                animationDuration={650}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-6 grid md:grid-cols-3 gap-4">
          <Tip
            title="Before the reform"
            body="7–8 cycles per day. Stations would adjust prices >20 times daily. Hard to know when to refuel."
            tone="info"
            active={phase === "before"}
          />
          <Tip
            title="After the reform"
            body="A single price increase shortly after 12:00. Lows now reliable between 7 a.m. and noon."
            tone="warn"
            active={phase === "after"}
          />
          <Tip
            title="Consumer takeaway"
            body="Search costs collapse — but if you can't time your refuel to the morning, you pay more."
            tone="neutral"
          />
        </div>
      </div>
    </section>
  );
}

function PhaseTab({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={`relative px-4 py-1.5 text-sm font-medium rounded-full transition ${
        active ? "text-ink" : "text-zinc-300 hover:text-white"
      }`}
    >
      {active && (
        <motion.span
          layoutId="phaseTab"
          className="absolute inset-0 bg-gold rounded-full"
          transition={{ type: "spring", stiffness: 500, damping: 32 }}
        />
      )}
      <span className="relative">{children}</span>
    </button>
  );
}

function Tip({ title, body, tone = "neutral", active }: { title: string; body: string; tone?: "info" | "warn" | "neutral"; active?: boolean }) {
  const ring =
    tone === "info"
      ? "border-diesel/30"
      : tone === "warn"
      ? "border-gold/30"
      : "border-line";
  return (
    <div className={`rounded-xl p-4 border ${ring} ${active ? "bg-white/[0.03]" : "bg-transparent"}`}>
      <div className="text-sm font-semibold text-white">{title}</div>
      <div className="text-sm text-muted mt-1">{body}</div>
    </div>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  body,
}: {
  eyebrow: string;
  title: React.ReactNode;
  body?: React.ReactNode;
}) {
  return (
    <div className="space-y-3 max-w-3xl">
      <div className="label-xs">{eyebrow}</div>
      <h2 className="h2">{title}</h2>
      {body && <p className="lead">{body}</p>}
    </div>
  );
}
