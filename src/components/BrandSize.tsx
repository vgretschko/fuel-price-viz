import { Bar, BarChart, Cell, LabelList, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { BRAND_EFFECT } from "../data";
import { SectionHeader } from "./CycleCompare";

const ROWS = BRAND_EFFECT.map((b) => ({
  size: b.size,
  count: b.count,
  e5: b.e5,
  diesel: b.diesel,
}));

export function BrandSize() {
  return (
    <section id="brand" className="container-x py-16 md:py-24">
      <SectionHeader
        eyebrow="Heterogeneity by brand size · table 2"
        title={<>Small &amp; independent stations <span className="text-gold">raised margins more</span></>}
        body={
          <>
            Following Assad et al. (2024), stations are grouped by chain size. Large brands
            (Aral, Shell, Esso, TotalEnergies, JET, Avia, Star, Eni, Raiffeisen) raised
            margins by ~0.8 c/l less than small / independent stations did.
          </>
        }
      />

      <div className="mt-10 panel panel-pad">
        <div className="h-80">
          <ResponsiveContainer>
            <BarChart data={ROWS} margin={{ top: 24, right: 24, bottom: 8, left: -8 }}>
              <XAxis dataKey="size" stroke="rgba(255,255,255,0.25)" />
              <YAxis domain={[0, 8]} stroke="rgba(255,255,255,0.25)" />
              <Tooltip
                formatter={((v: unknown, name: unknown) => [`+${Number(v).toFixed(2)} c/l`, name === "e5" ? "Gasoline" : "Diesel"]) as never}
              />
              <Bar dataKey="e5" name="Gasoline (E5)" fill="#f6c026" radius={[6, 6, 0, 0]}>
                <LabelList dataKey="e5" position="top" formatter={((v: unknown) => `+${Number(v).toFixed(2)}`) as never} fill="#f6c026" fontSize={12} />
                {ROWS.map((_, i) => <Cell key={i} />)}
              </Bar>
              <Bar dataKey="diesel" name="Diesel" fill="#22c1c3" radius={[6, 6, 0, 0]}>
                <LabelList dataKey="diesel" position="top" formatter={((v: unknown) => `+${Number(v).toFixed(2)}`) as never} fill="#22c1c3" fontSize={12} />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-6 grid md:grid-cols-3 gap-4">
          {BRAND_EFFECT.map((b) => (
            <div key={b.size} className="rounded-xl border border-line p-4">
              <div className="text-xs text-muted">{b.count} stations</div>
              <div className="text-base font-semibold text-white mt-0.5">{b.size}</div>
              <div className="mt-3 flex items-baseline gap-3">
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-gold/80">E5</div>
                  <div className="stat text-xl text-gold">+{b.e5.toFixed(2)}</div>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-diesel/80">Diesel</div>
                  <div className="stat text-xl text-diesel">+{b.diesel.toFixed(2)}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 text-sm text-muted">
          Large chains internalise the impact of their pricing on the market average and
          face stronger reputational and regulatory scrutiny. Smaller stations face weaker
          constraints — and were more willing to test higher post-noon prices.
        </div>
      </div>
    </section>
  );
}
