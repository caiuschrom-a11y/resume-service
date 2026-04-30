export default function Success({ searchParams }: { searchParams: { order_id?: string; dev?: string } }) {
  const dev = searchParams.dev === "1";
  return (
    <main style={{ maxWidth: 640, margin: "0 auto", padding: "60px 24px", textAlign: "center" }}>
      <h1 style={{ fontSize: 36 }}>You&apos;re in.</h1>
      <p style={{ color: "#a3a3a3", fontSize: 18 }}>
        {dev ? "(dev mode — no payment was charged) " : ""}
        Order <code style={{ background: "#171717", padding: "2px 8px", borderRadius: 4 }}>{searchParams.order_id}</code>.
      </p>
      <p>We&apos;ll email you within 24 hours with the status report.</p>
      <p style={{ marginTop: 48, fontSize: 14, color: "#737373" }}>
        Questions? Reply to the receipt email.
      </p>
    </main>
  );
}
