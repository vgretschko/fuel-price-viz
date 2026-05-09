import { motion } from "framer-motion";
import { PAPER } from "../data";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-40" aria-hidden />
      <div className="container-x relative pt-24 md:pt-32 pb-16 md:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="space-y-6"
        >
          <span className="pill bg-gold/10 text-gold border border-gold/20">
            <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
            ZEW · DICE · April 2026
          </span>

          <h1 className="h1 max-w-4xl">
            Predictable prices,<br />
            <span className="text-gold">higher margins?</span>
          </h1>
          <p className="lead max-w-3xl">
            On 1 April 2026, Germany allowed petrol stations to raise prices only{" "}
            <span className="text-white font-semibold">once a day, at noon</span>.
            What did consumers actually get? An interactive look at the first
            empirical evaluation of the {PAPER.reformName} reform.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-3">
            <a href="#headline" className="rounded-full bg-gold text-ink font-semibold px-5 py-2.5 text-sm hover:brightness-110 transition">
              See the result →
            </a>
            <a
              href={PAPER.url}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-line bg-panel text-zinc-200 font-medium px-5 py-2.5 text-sm hover:border-zinc-600 transition"
            >
              Read the paper
            </a>
          </div>

          <div className="pt-12 grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5 max-w-4xl">
            <KeyFact label="Stations covered" value="≈15,000" note="all of Germany via MTS-K" />
            <KeyFact label="Price hikes/day" value="1" note="down from 20+" />
            <KeyFact label="Effect on E5 margin" value="+6 c/l" note="statistically significant" highlight />
            <KeyFact label="Effect on diesel" value="≈ 0" note="not significant" />
          </div>

          <div className="pt-10 text-xs text-muted">
            Authors: {PAPER.authors.join(", ")} · {PAPER.affiliations.join(" · ")}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function KeyFact({
  label,
  value,
  note,
  highlight,
}: {
  label: string;
  value: string;
  note: string;
  highlight?: boolean;
}) {
  return (
    <div className={`panel panel-pad ${highlight ? "ring-1 ring-gold/40 shadow-glow" : ""}`}>
      <div className="label-xs">{label}</div>
      <div className={`stat text-2xl md:text-4xl mt-2 ${highlight ? "text-gold" : "text-white"}`}>
        {value}
      </div>
      <div className="text-xs text-muted mt-2">{note}</div>
    </div>
  );
}
