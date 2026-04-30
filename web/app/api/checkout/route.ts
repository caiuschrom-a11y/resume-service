import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { promises as fs } from "fs";
import path from "path";
import crypto from "crypto";

const PLAN_PRICES: Record<string, { amount: number; description: string; apps: number }> = {
  starter_99: { amount: 9900, description: "applywell — 100 senior-role applications", apps: 100 },
  pro_299: { amount: 29900, description: "applywell — 300 apps + per-role cover letters", apps: 300 },
};

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const plan = body.plan ?? "starter_99";
    const price = PLAN_PRICES[plan];
    if (!price) {
      return NextResponse.json({ error: "invalid plan" }, { status: 400 });
    }
    if (!body.email || !body.resume_text || !body.target_titles) {
      return NextResponse.json({ error: "missing required fields" }, { status: 400 });
    }

    const orderId = crypto.randomBytes(8).toString("hex");
    const intakeDir = process.env.PRODUCTS_DATA_DIR
      ? path.join(process.env.PRODUCTS_DATA_DIR, "resume-service", "intake")
      : path.join(process.cwd(), "..", "data", "intake");
    await fs.mkdir(intakeDir, { recursive: true });
    await fs.writeFile(
      path.join(intakeDir, `${orderId}.json`),
      JSON.stringify({ ...body, order_id: orderId, plan, status: "pending_payment", created_at: new Date().toISOString() }, null, 2),
    );

    const secretKey = process.env.STRIPE_SECRET_KEY;
    if (!secretKey) {
      // Dev mode: skip Stripe, return a fake success URL so the form flow can be tested.
      return NextResponse.json({
        url: `${req.nextUrl.origin}/success?order_id=${orderId}&dev=1`,
        order_id: orderId,
        _dev_mode: "STRIPE_SECRET_KEY not set; intake saved but payment skipped",
      });
    }

    const stripe = new Stripe(secretKey, { apiVersion: "2024-11-20.acacia" });
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      payment_method_types: ["card"],
      line_items: [{
        price_data: {
          currency: "usd",
          product_data: { name: price.description },
          unit_amount: price.amount,
        },
        quantity: 1,
      }],
      customer_email: body.email,
      metadata: { order_id: orderId, plan },
      success_url: `${req.nextUrl.origin}/success?order_id=${orderId}`,
      cancel_url: `${req.nextUrl.origin}/intake`,
    });
    return NextResponse.json({ url: session.url, order_id: orderId });
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : String(e);
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
