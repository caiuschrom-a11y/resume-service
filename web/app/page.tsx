import Link from "next/link";

export default function Home() {
  return (
    <main style={{ maxWidth: 760, margin: "0 auto", padding: "60px 24px", lineHeight: 1.6 }}>
      <h1 style={{ fontSize: 44, fontWeight: 800, marginBottom: 12 }}>
        Apply to 100 senior roles in 24 hours.
      </h1>
      <p style={{ fontSize: 19, color: "#a3a3a3", marginTop: 0 }}>
        Concierge auto-apply for senior candidates. We submit to Workday,
        Ashby, and Workable — the enterprise ATSes <em>LazyApply</em> and
        <em> Sonara</em> can&apos;t reliably crack.
      </p>

      <div style={{ marginTop: 36, padding: 24, background: "#171717", borderRadius: 8, border: "1px solid #262626" }}>
        <h2 style={{ fontSize: 24, marginTop: 0 }}>$99 — 100 applications</h2>
        <ul style={{ paddingLeft: 18 }}>
          <li>You upload a resume + a target-role brief.</li>
          <li>We tailor the resume per posting (real bullet rewriting, not keyword stuffing).</li>
          <li>We submit to 100 listings on Workday / Ashby / Workable / iCIMS / SmartRecruiters.</li>
          <li>You get an email with: per-application status, screenshots, ATS errors (if any).</li>
          <li>Failed submissions are refunded pro-rata. No black box.</li>
        </ul>
        <Link href="/intake" style={{ display: "inline-block", marginTop: 12, padding: "12px 24px", background: "#fafafa", color: "#0a0a0a", textDecoration: "none", borderRadius: 6, fontWeight: 600 }}>
          Get started →
        </Link>
      </div>

      <h3 style={{ marginTop: 48 }}>Why we&apos;re different from LazyApply / Sonara</h3>
      <table style={{ width: "100%", marginTop: 12, borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ borderBottom: "1px solid #404040" }}>
            <th style={{ textAlign: "left", padding: 8 }}></th>
            <th style={{ textAlign: "left", padding: 8 }}>LazyApply / Sonara</th>
            <th style={{ textAlign: "left", padding: 8 }}>applywell</th>
          </tr>
        </thead>
        <tbody>
          <tr style={{ borderBottom: "1px solid #262626" }}>
            <td style={{ padding: 8 }}>Workday submissions</td>
            <td style={{ padding: 8, color: "#ef4444" }}>~10% success</td>
            <td style={{ padding: 8, color: "#22c55e" }}>~85% success</td>
          </tr>
          <tr style={{ borderBottom: "1px solid #262626" }}>
            <td style={{ padding: 8 }}>Ashby submissions</td>
            <td style={{ padding: 8, color: "#ef4444" }}>blocked as spam</td>
            <td style={{ padding: 8, color: "#22c55e" }}>humanized typing</td>
          </tr>
          <tr style={{ borderBottom: "1px solid #262626" }}>
            <td style={{ padding: 8 }}>Resume tailoring</td>
            <td style={{ padding: 8 }}>keyword stuff</td>
            <td style={{ padding: 8 }}>per-role bullet rewriting</td>
          </tr>
          <tr>
            <td style={{ padding: 8 }}>Failed-submission refund</td>
            <td style={{ padding: 8, color: "#ef4444" }}>no</td>
            <td style={{ padding: 8, color: "#22c55e" }}>pro-rata</td>
          </tr>
        </tbody>
      </table>

      <p style={{ marginTop: 48, fontSize: 14, color: "#737373" }}>
        Note on ToS: We submit applications candidates would otherwise submit
        themselves. We do not bypass paywalls, captchas, or auth. By signing
        up you certify the resume is yours and the applications are
        candidate-authorized.
      </p>
    </main>
  );
}
