import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { promises as fs } from "fs";
import path from "path";

export async function POST(req: NextRequest) {
  const sig = req.headers.get("stripe-signature");
  const secretKey = process.env.STRIPE_SECRET_KEY;
  const whSecret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!sig || !secretKey || !whSecret) {
    return NextResponse.json({ error: "stripe not configured" }, { status: 500 });
  }

  const stripe = new Stripe(secretKey, { apiVersion: "2024-11-20.acacia" });
  const raw = await req.text();
  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(raw, sig, whSecret);
  } catch (e: unknown) {
    return NextResponse.json({ error: `signature failed: ${e instanceof Error ? e.message : e}` }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const orderId = session.metadata?.order_id;
    if (!orderId) return NextResponse.json({ error: "no order_id in metadata" }, { status: 400 });

    const intakeDir = process.env.PRODUCTS_DATA_DIR
      ? path.join(process.env.PRODUCTS_DATA_DIR, "resume-service", "intake")
      : path.join(process.cwd(), "..", "data", "intake");

    const filePath = path.join(intakeDir, `${orderId}.json`);
    try {
      const existing = JSON.parse(await fs.readFile(filePath, "utf-8"));
      existing.status = "paid";
      existing.paid_at = new Date().toISOString();
      existing.stripe_session_id = session.id;
      existing.amount_paid_cents = session.amount_total;
      await fs.writeFile(filePath, JSON.stringify(existing, null, 2));
    } catch (e) {
      // Order file missing — log but don't fail the webhook (Stripe will retry)
      console.error(`webhook: order file missing for ${orderId}`, e);
    }

    // Move to ready-for-fulfillment queue
    const queueDir = path.join(intakeDir, "..", "ready");
    await fs.mkdir(queueDir, { recursive: true });
    await fs.copyFile(filePath, path.join(queueDir, `${orderId}.json`));
  }

  return NextResponse.json({ received: true });
}
