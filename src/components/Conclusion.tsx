import { PAPER } from "../data";

export function Conclusion() {
  return (
    <section className="container-x py-16 md:py-24">
      <div className="panel panel-pad relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-72 h-72 bg-gold/15 rounded-full blur-3xl" aria-hidden />
        <div className="relative max-w-3xl">
          <div className="label-xs">Conclusion</div>
          <h2 className="h2 mt-2">
            Transparency, yes. Cheaper fuel, no.
          </h2>
          <p className="lead mt-5">
            The {PAPER.reformName} reform succeeded at one objective and undermined another.
            Intraday cycles collapsed from eight peaks to one — search costs fell. But
            average gasoline margins rose by about <span className="text-gold font-semibold">6 cents per litre</span>,
            with the smallest stations and Southern Germany leading the increase.
          </p>
          <p className="lead mt-4">
            The pattern fits the theoretical concern: by making pricing more predictable,
            a <em>price-cap regulation</em> can also tacit-coordinate it. Whether the margin
            increase persists or erodes as competition adjusts is the question for the
            statutory one-year evaluation.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={PAPER.url}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-gold text-ink font-semibold px-5 py-2.5 text-sm hover:brightness-110 transition"
            >
              Read the full paper (PDF)
            </a>
            <a
              href="#headline"
              className="rounded-full border border-line bg-panel text-zinc-200 font-medium px-5 py-2.5 text-sm hover:border-zinc-600 transition"
            >
              Back to results ↑
            </a>
          </div>

          <div className="mt-10 grid sm:grid-cols-2 gap-5 text-sm">
            <div>
              <div className="label-xs">Citation</div>
              <div className="mt-2 text-zinc-300 leading-relaxed">
                Jung, L., Schildknecht, J., Gregor, L., &amp; Haucap, J. ({PAPER.date}).{" "}
                <em>{PAPER.title} {PAPER.subtitle}</em>. ZEW – Leibniz Centre for European
                Economic Research / DICE.
              </div>
            </div>
            <div>
              <div className="label-xs">About this visualisation</div>
              <div className="mt-2 text-zinc-300 leading-relaxed">
                Built end-to-end with Claude (Anthropic) — the agent read the PDF, extracted
                the regression tables, and generated this page. All numbers traceable to
                tables 1–3 and figures 3 &amp; 5.
              </div>
            </div>
          </div>
        </div>
      </div>
      <footer className="mt-12 text-xs text-muted text-center pb-8">
        Visualization for AI-presentation use. Data and findings © the original authors.
      </footer>
    </section>
  );
}
