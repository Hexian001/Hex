import { MONTHLY_HISTORY } from "@/lib/history";

function money(value: number) {
  const abs = Math.abs(value).toFixed(2);
  if (value > 0) return `+$${abs}`;
  if (value < 0) return `-$${abs}`;
  return `$${abs}`;
}

export default function PerformancePage() {
  return (
    <main>
      <section className="hero">
        <div className="kicker">Operator record</div>
        <h1>Month by month, not one lifetime total.</h1>
        <p className="lede">
          These are closed-trade results from the Hexvi books through December 2026. They are history, not a forecast, and they are not customer returns.
        </p>
      </section>
      <table>
        <thead>
          <tr>
            <th>Bot</th>
            <th>Month</th>
            <th>Trades</th>
            <th>Closed PnL</th>
          </tr>
        </thead>
        <tbody>
          {MONTHLY_HISTORY.map((row) => (
            <tr key={`${row.bot}-${row.month}`}>
              <td>{row.bot}</td>
              <td>{row.month}</td>
              <td>{row.trades}</td>
              <td className={row.net >= 0 ? "gain" : "loss"}>{money(row.net)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}
