import { DeskClient } from "@/components/desk-client";

export default function DeskPage() {
  return (
    <main>
      <section className="hero">
        <div className="kicker">Operator desk</div>
        <h1>Scan, paper fill, halt.</h1>
        <p className="lede">This book is practice capital. A fill here never reaches an exchange.</p>
      </section>
      <DeskClient />
    </main>
  );
}
