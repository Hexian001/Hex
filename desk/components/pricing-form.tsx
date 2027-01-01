"use client";

import { FormEvent, useState } from "react";

export function PricingForm() {
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setError("");
    const formEl = event.currentTarget;
    const form = new FormData(formEl);
    const response = await fetch("/api/access", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        name: form.get("name"),
        email: form.get("email"),
        plan: form.get("plan"),
        note: form.get("note"),
      }),
    });
    const data = await response.json();
    if (!response.ok) {
      setError(data.error ?? "Could not save the request.");
      return;
    }
    setMessage("Request saved. No payment was taken.");
    formEl.reset();
  }

  return (
    <form className="card" onSubmit={onSubmit}>
      <div className="tag">Request access</div>
      <label htmlFor="name">Name</label>
      <input id="name" name="name" required />
      <label htmlFor="email">Email</label>
      <input id="email" name="email" type="email" required />
      <label htmlFor="plan">Plan</label>
      <select id="plan" name="plan" defaultValue="strategy">
        <option value="paper">Paper Desk</option>
        <option value="strategy">Strategy Service</option>
        <option value="operator">Operator</option>
      </select>
      <label htmlFor="note">Note</label>
      <textarea id="note" name="note" rows={3} />
      <div className="row">
        <button className="btn" type="submit">Send request</button>
      </div>
      {message ? <p className="gain">{message}</p> : null}
      {error ? <p className="loss">{error}</p> : null}
    </form>
  );
}
