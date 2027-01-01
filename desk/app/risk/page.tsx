export default function RiskPage() {
  return (
    <main>
      <section className="hero">
        <div className="kicker">Risk</div>
        <h1>What this service will and will not do.</h1>
        <p className="lede">
          Hexvi Desk is a paper service. It does not custody funds, place live orders, or promise profit.
        </p>
      </section>
      <section className="grid">
        <article className="card">
          <h2>Paper only</h2>
          <p>Tickets use public prices and a practice balance. No customer API keys are collected.</p>
        </article>
        <article className="card">
          <h2>Entry halt</h2>
          <p>The desk can stop new paper entries while leaving open paper positions visible.</p>
        </article>
        <article className="card">
          <h2>No advice</h2>
          <p>Signals are rule reads. They are not personal investment advice and they can lose money in live markets.</p>
        </article>
      </section>
    </main>
  );
}
