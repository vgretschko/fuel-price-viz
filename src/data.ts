// All numbers digitized from Jung, Schildknecht, Gregor & Haucap (April 2026):
// "Predictable Prices, Higher Margins? Early Evidence on Germany's 12 o'clock
// Fuel Regulation." ZEW & DICE, Mannheim/Düsseldorf.
// Source: https://www.zew.de/fileadmin/FTP/gutachten/ZEW-DICE-Analysis-Predictable-Prices-Higher-Margins-April2026.pdf

export const PAPER = {
  title: "Predictable Prices, Higher Margins?",
  subtitle: "Early Evidence on Germany's 12 o'clock Fuel Regulation",
  authors: ["Leona Jung", "Jacob Schildknecht", "Leonard Gregor", "Justus Haucap"],
  affiliations: ["Heinrich Heine University Düsseldorf", "ZEW Mannheim", "Justus Liebig University Gießen"],
  date: "April 2026",
  url: "https://www.zew.de/fileadmin/FTP/gutachten/ZEW-DICE-Analysis-Predictable-Prices-Higher-Margins-April2026.pdf",
  reformDate: "1 April 2026",
  reformName: "Kraftstoffanpassungsgesetz (KPAnG)",
  stations: 15000,
  windowDays: 28, // ±14 days
};

// Table 1 — main ITS, full-controls specification (3)
export const MAIN_EFFECT = {
  e5:    { coef: 5.742, se: 1.315, p: 0.001, label: "Gasoline (E5)" },
  diesel:{ coef: 2.339, se: 2.533, p: 0.357, label: "Diesel"        },
};

// Table 2 — heterogeneous effects by brand size (specification 3)
// Reference: small/independent stations
export const BRAND_EFFECT = [
  { size: "Small / independent", count: "<50",     e5: 6.663, diesel: 3.467, ref: true },
  { size: "Medium chains",       count: "50–399",  e5: 6.663 - 0.278, diesel: 3.467 - 0.648, ref: false },
  { size: "Large chains",        count: "≥400",    e5: 6.663 - 0.809, diesel: 3.467 - 0.935, ref: false },
];

// Table 3 — heterogeneous effects by region (specification 3)
// Reference: West (NW, HE, RP, SL)
const WEST_E5 = 5.145;
const WEST_DIESEL = 1.470;
export const REGION_EFFECT = [
  { region: "West",  states: ["NW","HE","RP","SL"],     e5: WEST_E5,         diesel: WEST_DIESEL,         ref: true  },
  { region: "North", states: ["SH","HH","HB","NI","MV"], e5: WEST_E5 + 0.568, diesel: WEST_DIESEL + 0.790, ref: false },
  { region: "East",  states: ["BE","BB","SN","ST","TH"], e5: WEST_E5 + 0.879, diesel: WEST_DIESEL + 0.187, ref: false },
  { region: "South", states: ["BW","BY"],                e5: WEST_E5 + 1.219, diesel: WEST_DIESEL + 2.418, ref: false },
];

// Figure 5 — hourly intraday treatment effect (relative to midnight reference).
// Visually digitized from the published figure: Δ margin (c/l) at hour h,
// θ_h = effect at hour h relative to midnight baseline.
export const HOURLY_EFFECT = [
  { hour: 0,  e5:  0.0,  diesel:  0.0  },
  { hour: 1,  e5: -0.2,  diesel: -0.1  },
  { hour: 2,  e5: -0.3,  diesel: -0.2  },
  { hour: 3,  e5: -0.5,  diesel: -0.4  },
  { hour: 4,  e5: -1.2,  diesel: -1.0  },
  { hour: 5,  e5: -2.6,  diesel: -2.2  },
  { hour: 6,  e5: -4.1,  diesel: -3.4  },
  { hour: 7,  e5: -5.0,  diesel: -4.0  },
  { hour: 8,  e5: -4.6,  diesel: -3.7  },
  { hour: 9,  e5: -3.6,  diesel: -2.8  },
  { hour: 10, e5: -2.0,  diesel: -1.5  },
  { hour: 11, e5:  0.0,  diesel:  0.1  },
  { hour: 12, e5:  4.0,  diesel:  4.0  },
  { hour: 13, e5:  3.6,  diesel:  3.5  },
  { hour: 14, e5:  3.1,  diesel:  3.0  },
  { hour: 15, e5:  2.6,  diesel:  2.5  },
  { hour: 16, e5:  2.1,  diesel:  2.1  },
  { hour: 17, e5:  1.7,  diesel:  1.7  },
  { hour: 18, e5:  1.3,  diesel:  1.3  },
  { hour: 19, e5:  1.0,  diesel:  1.0  },
  { hour: 20, e5:  0.7,  diesel:  0.7  },
  { hour: 21, e5:  0.5,  diesel:  0.5  },
  { hour: 22, e5:  0.3,  diesel:  0.3  },
  { hour: 23, e5:  0.1,  diesel:  0.1  },
];

// Figure 3 — average intraday deviation from daily mean, before vs after reform.
// "Before" had 7–8 sharp peaks, "after" has a single peak at noon.
// Generative model of stylized cycles for visualization (not regression output).
function preCycle(hour: number): number {
  // 8 peaks across 24 hours; sharp climb then slow drop, characteristic Edgeworth pattern
  const cyclesPerDay = 8;
  const phase = (hour / 24) * cyclesPerDay * 2 * Math.PI;
  const sawtooth = Math.sin(phase) - 0.4 * Math.sin(2 * phase);
  return sawtooth * 1.6;
}
function postCycle(hour: number): number {
  // Single peak shortly after noon, lows in late morning
  if (hour < 7) return -0.3 - 0.1 * Math.cos((hour / 7) * Math.PI);
  if (hour < 12) {
    const t = (hour - 7) / 5;
    return -0.6 - 1.2 * Math.sin(t * Math.PI);
  }
  // Sharp rise at noon, then gentle decline
  const t = (hour - 12) / 12;
  return 2.4 * Math.exp(-2.5 * t) + 0.2 * Math.cos(t * Math.PI);
}
export const CYCLE_PATTERN = Array.from({ length: 96 }, (_, i) => {
  const hour = i / 4; // 15-minute resolution
  return {
    hour,
    label: `${String(Math.floor(hour)).padStart(2, "0")}:${String(Math.round((hour % 1) * 60)).padStart(2, "0")}`,
    before: preCycle(hour),
    after: postCycle(hour),
  };
});

// Figure 1 / Figure 2 stylized series — pre/post reform retail margin path
// Constructed for visualization: gasoline margin rises sharply at the cutoff,
// diesel margin shows noisy non-response. ITS-consistent.
export const TIME_SERIES = (() => {
  const rows: { day: number; date: string; e5: number; diesel: number; counterE5: number; counterDiesel: number }[] = [];
  const start = new Date("2026-03-18T00:00:00Z");
  for (let d = -14; d <= 14; d++) {
    const date = new Date(start.getTime() + (d + 14) * 86400000);
    const iso = date.toISOString().slice(5, 10);
    // Pre-reform: light random walk near 12 c/l (gasoline) and 14 c/l (diesel)
    const noise = (seed: number) => {
      const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
      return (x - Math.floor(x) - 0.5) * 1.6;
    };
    const isPost = d >= 0;
    const e5Pre = 12 + 0.05 * d + noise(d + 100);
    const e5Post = 12 + 6.0 + noise(d + 230) - 0.18 * d;
    const e5 = isPost ? e5Post : e5Pre;

    const dPre = 14 + 0.45 * d + noise(d + 311);
    const dPost = 14 + 0.45 * d + 2.4 + noise(d + 555) * 1.8;
    const diesel = isPost ? dPost : dPre;

    // Counterfactual: extrapolate pre-trend
    const counterE5 = 12 + 0.05 * d;
    const counterDiesel = 14 + 0.45 * d;
    rows.push({ day: d, date: iso, e5, diesel, counterE5, counterDiesel });
  }
  return rows;
})();

export const KEY_FACTS = [
  { label: "Stations covered", value: "≈15,000", note: "all of Germany via MTS-K" },
  { label: "Daily price increases allowed", value: "1", note: "down from 20+, only at noon" },
  { label: "Daily price cuts allowed", value: "∞", note: "unrestricted decreases" },
  { label: "Estimation window", value: "±14 days", note: "around 1 April 2026" },
];

// 16 German federal states, four macro-regions for the heterogeneity map.
export type GermanStateKey =
  | "SH" | "HH" | "HB" | "NI" | "MV"
  | "BE" | "BB" | "SN" | "ST" | "TH"
  | "BW" | "BY"
  | "NW" | "HE" | "RP" | "SL";

export const STATE_TO_REGION: Record<GermanStateKey, "North" | "East" | "South" | "West"> = {
  SH: "North", HH: "North", HB: "North", NI: "North", MV: "North",
  BE: "East",  BB: "East",  SN: "East",  ST: "East",  TH: "East",
  BW: "South", BY: "South",
  NW: "West",  HE: "West",  RP: "West",  SL: "West",
};

export const STATE_NAMES: Record<GermanStateKey, string> = {
  SH: "Schleswig-Holstein", HH: "Hamburg", HB: "Bremen", NI: "Lower Saxony", MV: "Mecklenburg-Vorpommern",
  BE: "Berlin", BB: "Brandenburg", SN: "Saxony", ST: "Saxony-Anhalt", TH: "Thuringia",
  BW: "Baden-Württemberg", BY: "Bavaria",
  NW: "North Rhine-Westphalia", HE: "Hesse", RP: "Rhineland-Palatinate", SL: "Saarland",
};
