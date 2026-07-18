"use client";
import { useState } from "react";

const amounts = [50, 100, 200, 500];

export default function DonatePage() {
  const [selected, setSelected] = useState<number | null>(null);
  const [custom, setCustom] = useState("");
  const [recurring, setRecurring] = useState(false);

  const finalAmount = custom ? parseFloat(custom) : selected;

  function handleGive() {
    if (!finalAmount || finalAmount < 10) {
      alert("Please enter an amount of at least R10.");
      return;
    }

    // Payfast sandbox form submit
    const form = document.createElement("form");
    form.method = "POST";
    form.action = process.env.NEXT_PUBLIC_PAYFAST_SANDBOX === "true"
      ? "https://sandbox.payfast.co.za/eng/process"
      : "https://www.payfast.co.za/eng/process";

    const fields: Record<string, string> = {
      merchant_id: "10000100",
      merchant_key: "46f0cd694581a",
      return_url: `${window.location.origin}/donate/thank-you`,
      cancel_url: `${window.location.origin}/donate`,
      notify_url: `${window.location.origin}/api/payfast-itn`,
      name_first: "",
      name_last: "",
      email_address: "",
      m_payment_id: `tithe-${Date.now()}`,
      amount: finalAmount.toFixed(2),
      item_name: recurring ? "Monthly Tithe" : "Tithe / Donation",
      item_description: "Freely given — thank you for your generosity.",
      ...(recurring
        ? {
            subscription_type: "1",
            billing_date: new Date().toISOString().split("T")[0],
            recurring_amount: finalAmount.toFixed(2),
            frequency: "3",
            cycles: "0",
          }
        : {}),
    };

    for (const [key, value] of Object.entries(fields)) {
      const input = document.createElement("input");
      input.type = "hidden";
      input.name = key;
      input.value = value;
      form.appendChild(input);
    }

    document.body.appendChild(form);
    form.submit();
  }

  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <p className="text-white/40 text-xs tracking-[0.4em] uppercase mb-4">Support the work</p>
      <h1 className="text-4xl font-extralight text-white mb-4">Give</h1>
      <p className="text-white/50 text-sm leading-relaxed mb-12 max-w-md">
        Giving is an act of worship, not a requirement. There are no membership fees,
        no obligations. Give what you feel led to give, when you feel led to give it.
      </p>

      {/* Amount selector */}
      <div className="mb-8">
        <p className="text-white/40 text-xs tracking-widest uppercase mb-4">Select amount (ZAR)</p>
        <div className="grid grid-cols-4 gap-2 mb-4">
          {amounts.map((a) => (
            <button
              key={a}
              onClick={() => { setSelected(a); setCustom(""); }}
              className={`py-3 text-sm border transition-all ${
                selected === a && !custom
                  ? "border-white text-white bg-white/5"
                  : "border-white/20 text-white/50 hover:border-white/50 hover:text-white"
              }`}
            >
              R{a}
            </button>
          ))}
        </div>
        <input
          type="number"
          min={10}
          placeholder="Other amount"
          value={custom}
          onChange={(e) => { setCustom(e.target.value); setSelected(null); }}
          className="w-full py-3 px-4 text-sm border border-white/20 bg-[#0a0a0a] text-white placeholder-white/30 focus:outline-none focus:border-white/40"
        />
      </div>

      {/* Frequency */}
      <div className="mb-10">
        <p className="text-white/40 text-xs tracking-widest uppercase mb-4">Frequency</p>
        <div className="flex gap-2">
          <button
            onClick={() => setRecurring(false)}
            className={`flex-1 py-3 text-sm border transition-all ${
              !recurring
                ? "border-white text-white bg-white/5"
                : "border-white/20 text-white/50 hover:border-white/50"
            }`}
          >
            Once off
          </button>
          <button
            onClick={() => setRecurring(true)}
            className={`flex-1 py-3 text-sm border transition-all ${
              recurring
                ? "border-[#c9a84c] text-[#c9a84c] bg-[#c9a84c]/5"
                : "border-white/20 text-white/50 hover:border-white/50"
            }`}
          >
            Monthly
          </button>
        </div>
      </div>

      {/* Give button */}
      <button
        onClick={handleGive}
        disabled={!finalAmount}
        className="w-full py-4 text-sm tracking-widest uppercase border border-[#c9a84c] text-[#c9a84c] hover:bg-[#c9a84c] hover:text-black transition-all disabled:opacity-30 disabled:cursor-not-allowed"
      >
        {finalAmount
          ? `Give R${Number(finalAmount).toLocaleString("en-ZA")}${recurring ? " / month" : ""}`
          : "Give freely"}
      </button>

      <p className="text-white/25 text-xs mt-6 leading-relaxed text-center">
        Payments are processed securely via Payfast. You will be redirected to Payfast to complete your gift.
        Cancel any time. No login required.
      </p>
    </div>
  );
}
