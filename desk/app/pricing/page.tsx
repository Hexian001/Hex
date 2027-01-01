import { PricingForm } from "@/components/pricing-form";

const PLANS = [
  { name: "Paper Desk", price: "$49", detail: "Strategy catalog, paper scans, and the monthly record." },
  { name: "Strategy Service", price: "$149", detail: "Everything in Paper Desk, plus the labeled playbook notes for client reviews." },
  { name: "Operator", price: "$399", detail: "A private desk for your own book, with entry halt and paper position controls." },
];

export default function PricingPage() {
  return (
    <main>
      <section className="hero">
        <div className="kicker">Plans</div>
        <h1>Sell the desk as a subscription.</h1>
        <p className="lede">Checkout is not connected. A request saves the lead and takes no payment.</p>
      </section>
      <section className="grid">
        {PLANS.map((plan) => (
          <article className="card" key={plan.name}>
            <div className="tag">{plan.price} / month</div>
            <h2>{plan.name}</h2>
            <p>{plan.detail}</p>
          </article>
        ))}
      </section>
      <PricingForm />
    </main>
  );
}
