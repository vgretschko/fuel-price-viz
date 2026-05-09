import { motion } from "framer-motion";
import { Bar, BarChart, Cell, ErrorBar, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { MAIN_EFFECT } from "../data";
import { SectionHeader } from "./CycleCompare";

const data = [
  {
    label: "Gasoline (E5)",
    coef: MAIN_EFFECT.e5.coef,
    err: 1.96 * MAIN_EFFECT.e5.se,
    fill: "#f6c026",
    sig: "p < 0.001",
  },
  {
    label: "Diesel",
    coef: MAIN_EFFECT.diesel.coef,
    err: 1.96 * MAIN_EFFECT.diesel.se,
    fill: "#22c1c3",
    sig: "n.s.",
  },
];

export function Headline() {
  return (
    <section id="headline" className="container-x py-16 md:py-24">
      <SectionHeader
        eyebrow="The headline result · table 1"
        title={<>The reform raised gasoline margins by <span className="text-gold">≈6 cents per litre</span></>}
        body={
          <>
            Margin = retail price <em>net of taxes &amp; fees</em> minus a 3-day rolling
            average of Amsterdam–Rotterdam–Antwerp wholesale prices. Estimated by an
            interrupted time-series with station and weekday fixed effects, holiday
            controls, and two-way clustered standard errors (station × date).
          </>
        }
      />

      <div className="mt-10 grid md:grid-cols-5 gap-6">
        <div className="md:col-span-3 panel panel-pad">
          <div className="flex items-baseline justify-between mb-2">
            <div className="label-xs">Post-reform shift in retail margin</div>
            <div className="text-xs text-muted">95% CI · cents/litre</div>
          </div>
          <div className="h-72">
            <ResponsiveContainer>
              <BarChart data={data} margin={{ top: 30, right: 24, bottom: 8, left: -8 }} barGap={28}>
                <XAxis dataKey="label" stroke="rgba(255,255,255,0.25)" />
                <YAxis domain={[-2, 12]} stroke="rgba(255,255,255,0.25)" />
                <ReferenceLine y={0} stroke="rgba(255,255,255,0.25)" />
                <Tooltip
                  formatter={((_v: unknown, _name: unknown, p: { payload?: { coef: number; err: number; sig: string } }) => {
                    const r = p?.payload;
                    if (!r) return ["", "estimate"];
                    return [`${r.coef.toFixed(2)} ± ${r.err.toFixed(2)} c/l (${r.sig})`, "estimate"];
                  }) as never}
                />
                <Bar dataKey="coef" radius={[8, 8, 0, 0]}>
                  {data.map((d, i) => (
                    <Cell key={i} fill={d.fill} />
                  ))}
                  <ErrorBar dataKey="err" width={28} strokeWidth={2} stroke="rgba(255,255,255,0.7)" direction="y" />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="md:col-span-2 space-y-4">
          <ResultCard
            tone="positive"
            title="E5 gasoline"
            value="+5.74 c/l"
            ci="±2.58 c/l (95% CI)"
            note="Robust across all specifications. The dynamic ITS shows the effect peaks at ≈8 c/l in week 1 and stabilises just below 6 c/l."
          />
          <ResultCard
            tone="muted"
            title="Diesel"
            value="+2.34 c/l"
            ci="not significant"
            note="Pre-reform diesel margins were volatile (Iran-war shortage). Authors interpret the post-reform diesel point estimate as noise."
          />
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.55 }}
        className="mt-6 text-sm text-muted"
      >
        N = 423,823 station-day observations across 14,681 stations (E5).
        Standard errors clustered two-way at station and date.
      </motion.div>
    </section>
  );
}

function ResultCard({
  tone,
  title,
  value,
  ci,
  note,
}: {
  tone: "positive" | "muted";
  title: string;
  value: string;
  ci: string;
  note: string;
}) {
  return (
    <div className={`panel panel-pad ${tone === "positive" ? "ring-1 ring-gold/30 shadow-glow" : ""}`}>
      <div className="label-xs">{title}</div>
      <div className={`stat text-3xl mt-1 ${tone === "positive" ? "text-gold" : "text-diesel"}`}>{value}</div>
      <div className="text-xs text-muted">{ci}</div>
      <div className="mt-3 text-sm text-zinc-300 leading-relaxed">{note}</div>
    </div>
  );
}
