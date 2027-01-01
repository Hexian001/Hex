import Link from "next/link";

export default function HomePage() {
  return (
    <main>
      <section className="hero">
        <div className="kicker">Strategy service</div>
        <h1>A desk customers can subscribe to, without handing over a wallet.</h1>
        <p className="lede">
          Hexvi Desk packages the MFI playbooks into a paper trading service: labeled strategies,
          live public prices, a signal read, and a monthly record. Live exchange orders stay off.
        </p>
        <div className="row">
          <Link className="btn" href="/desk">Open the paper desk</Link>
          <Link className="btn ghost" href="/pricing">See plans</Link>
        </div>
      </section>
      <section className="grid">
        <article className="card">
          <div className="tag">01</div>
          <h2>Playbooks</h2>
          <p>Each strategy is labeled with its entry, exit, and stop rules, including the Sep 15 nostop-2 book.</p>
        </article>
        <article className="card">
          <div className="tag">02</div>
          <h2>Paper fills</h2>
          <p>The desk reads closed public candles and books paper tickets against a $10,000 practice balance.</p>
        </article>
        <article className="card">
          <div className="tag">03</div>
          <h2>Monthly record</h2>
          <p>Performance is shown month by month, so a strong September cannot hide a weak December.</p>
        </article>
      </section>
    </main>
  );
}
