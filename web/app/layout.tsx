import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "applywell — apply to 100 senior roles in 24 hours",
  description: "Concierge auto-apply for senior candidates. We hit Workday, Ashby, and Workable — the ATSes LazyApply and Sonara cannot.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "system-ui, -apple-system, sans-serif", margin: 0, background: "#0a0a0a", color: "#e5e5e5" }}>
        {children}
      </body>
    </html>
  );
}
