import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { MAIN_EFFECT, REGION_EFFECT } from "../data";
import { SectionHeader } from "./CycleCompare";

const REGIONS = REGION_EFFECT.map((r) => r.region);

export function Calculator() {
  const [litres, setLitres] = useState(60);
  const [perWeek, setPerWeek] = useState(1);
  const [region, setRegion] = useState<string>("South");
  const [fuel, setFuel] = useState<"e5" | "diesel">("e5");

  const baseline = fuel === "e5" ? MAIN_EFFECT.e5.coef : MAIN_EFFECT.diesel.coef;
  const regional = REGION_EFFECT.find((r) => r.region === region)?.[fuel] ?? baseline;

  const numbers = useMemo(() => {
    const litresPerYear = litres * perWeek * 52;
    const extraCentsPerLitre = regional;
    const extraEurPerYear = (litresPerYear * extraCentsPerLitre) / 100;
    const extraEurPerMonth = extraEurPerYear / 12;
    const extraEurPerFill = (litres * extraCentsPerLitre) / 100;
    return {
      litresPerYear,
      extraEurPerYear,
      extraEurPerMonth,
      extraEurPerFill,
    };
  }, [litres, perWeek, regional]);

  return (
    <section id="calc" className="container-x py-16 md:py-24">
      <SectionHeader
        eyebrow="Personal cost"
        title={<>How much more do <span className="text-gold">you</span> pay?</>}
        body={
          <>
            Plug in your refueling habits. The math uses the regional point estimate for
            your fuel type — i.e. the additional margin your station is now likely
            charging on top of the wholesale benchmark.
          </>
        }
      />

      <div className="mt-10 grid lg:grid-cols-5 gap-6">
        <div className="lg:col-span-2 panel panel-pad space-y-5">
          <Field label="Fuel">
            <div className="flex gap-2 bg-ink/60 rounded-full p-1 border border-line">
              {(["e5", "diesel"] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setFuel(f)}
                  className={`flex-1 px-3 py-1.5 text-sm font-medium rounded-full transition ${
                    fuel === f ? (f === "e5" ? "bg-gold text-ink" : "bg-diesel text-ink") : "text-zinc-300"
                  }`}
                >
                  {f === "e5" ? "Gasoline" : "Diesel"}
                </button>
              ))}
            </div>
          </Field>

          <Field label="Region">
            <div className="grid grid-cols-4 gap-1.5 bg-ink/60 rounded-xl p-1 border border-line">
              {REGIONS.map((r) => (
                <button
                  key={r}
                  onClick={() => setRegion(r)}
                  className={`px-2 py-1.5 text-xs font-medium rounded-lg transition ${
                    region === r ? "bg-white text-ink" : "text-zinc-300 hover:text-white"
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </Field>

          <Field label={`Tank size (litres) — ${litres} L`}>
            <input
              type="range"
              min={20}
              max={120}
              step={1}
              value={litres}
              onChange={(e) => setLitres(parseInt(e.target.value))}
              className="w-full accent-gold"
            />
          </Field>

          <Field label={`Fills per week — ${perWeek}×`}>
            <input
              type="range"
              min={0.25}
              max={5}
              step={0.25}
              value={perWeek}
              onChange={(e) => setPerWeek(parseFloat(e.target.value))}
              className="w-full accent-gold"
            />
          </Field>

          <div className="text-xs text-muted">
            Estimated additional margin charged to {region}-region stations: <span className="text-white font-mono">{regional.toFixed(2)} c/l</span>.
          </div>
        </div>

        <div className="lg:col-span-3 grid sm:grid-cols-2 gap-4">
          <BigNumber
            label="Per fill"
            value={`+${numbers.extraEurPerFill.toFixed(2)} €`}
            sub={`${litres} L × ${regional.toFixed(2)} c/l`}
            tone="primary"
          />
          <BigNumber
            label="Per month"
            value={`+${numbers.extraEurPerMonth.toFixed(2)} €`}
            sub={`${perWeek}× per week`}
          />
          <BigNumber
            label="Per year"
            value={`+${numbers.extraEurPerYear.toFixed(0)} €`}
            sub={`${numbers.litresPerYear.toLocaleString()} L`}
            tone="accent"
          />
          <BigNumber
            label="Annual fuel volume"
            value={`${numbers.litresPerYear.toLocaleString()} L`}
            sub="that's a lot of refuels"
          />

          <motion.div
            key={`${fuel}-${region}-${litres}-${perWeek}`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="sm:col-span-2 panel panel-pad bg-gold/5 border-gold/30"
          >
            <div className="text-sm text-zinc-200">
              In the {fuel === "e5" ? "gasoline" : "diesel"} case, a {litres}L driver in
              <span className="text-gold font-semibold"> {region} Germany </span>
              who refuels {perWeek}× per week now pays roughly
              <span className="text-gold font-semibold"> {Math.round(numbers.extraEurPerYear)}€ </span>
              more per year — purely as a result of the noon-cap reform.
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <div className="label-xs mb-2">{label}</div>
      {children}
    </label>
  );
}

function BigNumber({
  label,
  value,
  sub,
  tone = "default",
}: {
  label: string;
  value: string;
  sub: string;
  tone?: "default" | "primary" | "accent";
}) {
  const ring =
    tone === "primary" ? "ring-1 ring-gold/30 shadow-glow" : tone === "accent" ? "ring-1 ring-gold/40 shadow-glow" : "";
  const text =
    tone === "primary" || tone === "accent" ? "text-gold" : "text-white";
  return (
    <div className={`panel panel-pad ${ring}`}>
      <div className="label-xs">{label}</div>
      <div className={`stat text-3xl md:text-4xl mt-2 ${text}`}>{value}</div>
      <div className="text-xs text-muted mt-2">{sub}</div>
    </div>
  );
}
