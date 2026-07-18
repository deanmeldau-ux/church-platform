import { NextRequest, NextResponse } from "next/server";

// Payfast ITN (Instant Transaction Notification) handler
// Payfast posts to this URL when a payment completes
export async function POST(req: NextRequest) {
  try {
    const text = await req.text();
    const params = new URLSearchParams(text);
    const data = Object.fromEntries(params.entries());

    const paymentStatus = data["payment_status"];
    const amount = data["amount_gross"];
    const paymentId = data["m_payment_id"];

    console.log(`[Payfast ITN] ${paymentId} | Status: ${paymentStatus} | Amount: R${amount}`);

    if (paymentStatus === "COMPLETE") {
      // TODO: record donation in Supabase
      // await supabase.from("donations").insert({ payment_id: paymentId, amount_gross: amount, ... })
      console.log(`[Payfast ITN] Donation R${amount} confirmed`);
    }

    // Payfast expects HTTP 200 with no body
    return new NextResponse(null, { status: 200 });
  } catch (err) {
    console.error("[Payfast ITN]", err);
    return new NextResponse(null, { status: 200 }); // Always 200 to Payfast
  }
}
