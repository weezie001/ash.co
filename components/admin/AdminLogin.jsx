"use client";
import { useState } from "react";

export default function AdminLogin() {
  const [form, setForm] = useState({ user: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    if (res.ok) {
      location.reload();
    } else {
      const data = await res.json().catch(() => ({}));
      setError(data.error || "Login failed");
      setBusy(false);
    }
  }

  return (
    <form className="login-box" onSubmit={submit}>
      <span className="eyebrow">Staff only</span>
      <h1 className="display">Store admin</h1>
      <div className="field">
        <label htmlFor="ad-user">Username</label>
        <input id="ad-user" value={form.user} onChange={(e) => setForm({ ...form, user: e.target.value })} autoComplete="username" required />
      </div>
      <div className="field">
        <label htmlFor="ad-pass">Password</label>
        <input id="ad-pass" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} autoComplete="current-password" required />
      </div>
      {error && <span className="err" role="alert" style={{ color: "var(--danger)", fontSize: 13 }}>{error}</span>}
      <button className="btn wide" disabled={busy}>
        {busy ? "Checking…" : "Sign in"}
      </button>
    </form>
  );
}
