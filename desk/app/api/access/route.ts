import { sql } from "@/lib/db";

const PLANS = new Set(["paper", "strategy", "operator"]);

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as
    | { name?: string; email?: string; plan?: string; note?: string }
    | null;
  const name = (body?.name ?? "").trim();
  const email = (body?.email ?? "").trim().toLowerCase();
  const plan = (body?.plan ?? "").trim();
  const note = (body?.note ?? "").trim().slice(0, 400);
  if (name.length < 2 || name.length > 80) return Response.json({ error: "Enter a name." }, { status: 400 });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 120) {
    return Response.json({ error: "Enter a valid email." }, { status: 400 });
  }
  if (!PLANS.has(plan)) return Response.json({ error: "Choose a plan." }, { status: 400 });
  await sql("insert into access_requests (name, email, plan, note) values ($1, $2, $3, $4)", [
    name,
    email,
    plan,
    note,
  ]);
  return Response.json({ ok: true });
}
