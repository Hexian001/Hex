import { STRATEGIES } from "@/lib/strategies";

export default function StrategiesPage() {
  return (
    <main>
      <section className="hero">
        <div className="kicker">Catalog</div>
        <h1>Labeled playbooks.</h1>
        <p className="lede">Hexvi4 and Hexvi5 currently share the ladder 2 to 12 rules. The other desks do not.</p>
      </section>
      <section className="grid">
        {STRATEGIES.map((strategy) => (
          <article className="card" key={strategy.id}>
            <div className="tag">{strategy.status === "live-desk" ? "Current desk" : "Archived"}</div>
            <h2>{strategy.name}</h2>
            <p>{strategy.market} · {strategy.timeframe} · {strategy.family}</p>
            <p><strong>Entry.</strong> {strategy.entry}</p>
            <p><strong>Exit.</strong> {strategy.exit}</p>
            <p><strong>Stop.</strong> {strategy.stop}</p>
            <p>{strategy.note}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
