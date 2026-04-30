"use client";

import { useState } from "react";

interface IntakeForm {
  email: string;
  full_name: string;
  current_title: string;
  target_titles: string;
  target_locations: string;
  min_salary: string;
  remote_ok: boolean;
  resume_text: string;
  notes: string;
  plan: "starter_99" | "pro_299";
}

export default function IntakePage() {
  const [form, setForm] = useState<IntakeForm>({
    email: "",
    full_name: "",
    current_title: "",
    target_titles: "",
    target_locations: "",
    min_salary: "175000",
    remote_ok: true,
    resume_text: "",
    notes: "",
    plan: "starter_99",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const r = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await r.json();
      if (!r.ok) throw new Error(data.error || "checkout failed");
      window.location.href = data.url;
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : String(err));
      setSubmitting(false);
    }
  }

  function set<K extends keyof IntakeForm>(key: K, value: IntakeForm[K]) {
    setForm({ ...form, [key]: value });
  }

  const inputStyle: React.CSSProperties = {
    width: "100%", padding: 10, background: "#171717",
    border: "1px solid #404040", borderRadius: 6, color: "#fafafa",
    fontSize: 15, marginTop: 4, fontFamily: "inherit",
  };
  const labelStyle: React.CSSProperties = { display: "block", marginTop: 16, fontSize: 14, color: "#a3a3a3" };

  return (
    <main style={{ maxWidth: 640, margin: "0 auto", padding: "40px 24px" }}>
      <h1 style={{ fontSize: 32, marginBottom: 8 }}>Tell us about your search</h1>
      <p style={{ color: "#a3a3a3", marginTop: 0 }}>
        Takes 4 minutes. After payment we email you within 24h with a status report.
      </p>

      <form onSubmit={handleSubmit} style={{ marginTop: 24 }}>
        <label style={labelStyle}>Email</label>
        <input style={inputStyle} type="email" required value={form.email} onChange={e => set("email", e.target.value)} />

        <label style={labelStyle}>Full name (as on resume)</label>
        <input style={inputStyle} required value={form.full_name} onChange={e => set("full_name", e.target.value)} />

        <label style={labelStyle}>Current title</label>
        <input style={inputStyle} required value={form.current_title} onChange={e => set("current_title", e.target.value)} placeholder="e.g. Senior Data Analyst" />

        <label style={labelStyle}>Target titles (comma-separated)</label>
        <input style={inputStyle} required value={form.target_titles} onChange={e => set("target_titles", e.target.value)} placeholder="e.g. Senior Data Analyst, Analytics Engineer, BI Lead" />

        <label style={labelStyle}>Target locations (or &quot;remote&quot;)</label>
        <input style={inputStyle} required value={form.target_locations} onChange={e => set("target_locations", e.target.value)} placeholder="e.g. Chicago IL, NYC, remote-US" />

        <label style={labelStyle}>Minimum base salary (USD)</label>
        <input style={inputStyle} type="number" required value={form.min_salary} onChange={e => set("min_salary", e.target.value)} />

        <label style={{ ...labelStyle, marginTop: 18 }}>
          <input type="checkbox" checked={form.remote_ok} onChange={e => set("remote_ok", e.target.checked)} />{" "}
          Open to remote-only roles
        </label>

        <label style={labelStyle}>Paste your resume (plain text)</label>
        <textarea style={{ ...inputStyle, minHeight: 200, fontFamily: "monospace" }} required value={form.resume_text} onChange={e => set("resume_text", e.target.value)} />

        <label style={labelStyle}>Anything else we should know?</label>
        <textarea style={{ ...inputStyle, minHeight: 80 }} value={form.notes} onChange={e => set("notes", e.target.value)} placeholder="e.g. visa status, blocklisted companies, deal-breakers" />

        <label style={labelStyle}>Plan</label>
        <select style={inputStyle} value={form.plan} onChange={e => set("plan", e.target.value as "starter_99" | "pro_299")}>
          <option value="starter_99">Starter — 100 apps — $99</option>
          <option value="pro_299">Pro — 300 apps + cover letters — $299</option>
        </select>

        {error && <p style={{ color: "#ef4444", marginTop: 16 }}>{error}</p>}

        <button type="submit" disabled={submitting}
          style={{ marginTop: 24, padding: "14px 28px", background: submitting ? "#525252" : "#fafafa", color: "#0a0a0a", border: 0, borderRadius: 6, fontSize: 16, fontWeight: 600, cursor: submitting ? "not-allowed" : "pointer" }}>
          {submitting ? "Loading checkout..." : "Continue to payment →"}
        </button>
      </form>
    </main>
  );
}
