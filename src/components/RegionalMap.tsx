import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import map from "../germany-map.json";
import { REGION_EFFECT, STATE_NAMES, STATE_TO_REGION, type GermanStateKey } from "../data";
import { SectionHeader } from "./CycleCompare";

type Fuel = "e5" | "diesel";

const REGION_COLORS: Record<string, string> = {
  West: "#3a3f44",
  North: "#3a4a52",
  East: "#4a3f5a",
  South: "#5a4538",
};

export function RegionalMap() {
  const [fuel, setFuel] = useState<Fuel>("e5");
  const [hover, setHover] = useState<{ name: string; region: string; effect: number } | null>(null);

  const effects = useMemo(() => {
    const m = new Map<string, number>();
    for (const r of REGION_EFFECT) m.set(r.region, r[fuel]);
    return m;
  }, [fuel]);

  const max = Math.max(...REGION_EFFECT.map((r) => r[fuel]));
  const min = Math.min(...REGION_EFFECT.map((r) => r[fuel]));

  function fillFor(stateId: string): string {
    const region = STATE_TO_REGION[stateId as GermanStateKey];
    const eff = effects.get(region) ?? 0;
    const t = (eff - min) / (max - min || 1);
    // gold gradient for E5, diesel cyan for diesel
    const base = fuel === "e5" ? [246, 192, 38] : [34, 193, 195];
    const dark = [40, 36, 30];
    const r = Math.round(dark[0] + t * (base[0] - dark[0]));
    const g = Math.round(dark[1] + t * (base[1] - dark[1]));
    const b = Math.round(dark[2] + t * (base[2] - dark[2]));
    return `rgb(${r},${g},${b})`;
  }

  return (
    <section id="region" className="container-x py-16 md:py-24">
      <SectionHeader
        eyebrow="Heterogeneity by region · table 3"
        title={<>The reform hit <span className="text-gold">Southern Germany</span> hardest</>}
        body={
          <>
            Reference category is West (NW, HE, RP, SL). Stations in Bavaria and Baden-Württemberg
            saw the largest margin increases — for both gasoline and diesel — likely reflecting
            higher willingness to pay and weaker competitive intensity.
          </>
        }
      />

      <div className="mt-10 grid lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3 panel panel-pad">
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
                  {f === "e5" ? "Gasoline" : "Diesel"}
                </button>
              ))}
            </div>
            <Legend min={min} max={max} fuel={fuel} />
          </div>

          <div className="relative aspect-[5/6] w-full">
            <svg viewBox={`0 0 ${map.width} ${map.height}`} className="w-full h-full">
              <g>
                {map.states.map((s) => {
                  const region = STATE_TO_REGION[s.id as GermanStateKey] ?? "West";
                  const effect = effects.get(region) ?? 0;
                  return (
                    <motion.path
                      key={s.id}
                      d={s.d}
                      fill={fillFor(s.id)}
                      stroke="rgba(255,255,255,0.18)"
                      strokeWidth={0.7}
                      whileHover={{ scale: 1.005, opacity: 0.95 }}
                      style={{ originX: "50%", originY: "50%" }}
                      onMouseEnter={() =>
                        setHover({
                          name: STATE_NAMES[s.id as GermanStateKey] ?? s.name,
                          region,
                          effect,
                        })
                      }
                      onMouseLeave={() => setHover(null)}
                      className="transition-colors"
                    />
                  );
                })}
              </g>
              {hover && (
                <g>
                  <text x="14" y="32" fill="#f6c026" fontSize="14" fontWeight="600">
                    {hover.name}
                  </text>
                  <text x="14" y="52" fill="#9aa0a6" fontSize="12">
                    {hover.region} · post-reform margin {hover.effect >= 0 ? "+" : ""}{hover.effect.toFixed(2)} c/l
                  </text>
                </g>
              )}
            </svg>
            {!hover && (
              <div className="absolute top-4 left-4 text-xs text-muted">
                Hover the map → see the regional effect
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-2 space-y-3">
          {[...REGION_EFFECT]
            .sort((a, b) => b[fuel] - a[fuel])
            .map((r) => (
              <div
                key={r.region}
                className="panel panel-pad"
                style={{ borderColor: r.ref ? "rgba(255,255,255,0.15)" : "rgba(246,192,38,0.25)" }}
              >
                <div className="flex items-baseline justify-between">
                  <div>
                    <div className="label-xs">{r.ref ? "Reference: West" : `${r.region} Germany`}</div>
                    <div className="text-xs text-muted mt-1">
                      {r.states.map((s) => (
                        <span
                          key={s}
                          className="inline-block mr-1.5 px-1.5 py-0.5 rounded text-[10px]"
                          style={{ background: REGION_COLORS[r.region], color: "white" }}
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`stat text-2xl ${fuel === "e5" ? "text-gold" : "text-diesel"}`}>
                      +{r[fuel].toFixed(2)}
                      <span className="text-sm text-muted font-normal"> c/l</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>
    </section>
  );
}

function Legend({ min, max, fuel }: { min: number; max: number; fuel: Fuel }) {
  const grad =
    fuel === "e5"
      ? "linear-gradient(to right, rgb(40,36,30), rgb(246,192,38))"
      : "linear-gradient(to right, rgb(40,36,30), rgb(34,193,195))";
  return (
    <div className="text-xs text-muted">
      <div className="flex items-center gap-2">
        <span>{min.toFixed(1)} c/l</span>
        <span className="inline-block h-2 w-32 rounded-full" style={{ background: grad }} />
        <span>{max.toFixed(1)} c/l</span>
      </div>
    </div>
  );
}
