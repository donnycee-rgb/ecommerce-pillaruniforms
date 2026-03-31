"use client";

import * as React from "react";

export default function CheckoutPage() {
  const [step, setStep] = React.useState<1 | 2 | 3>(1);

  return (
    <main className="bg-off-white pb-20">
      <div className="mx-auto max-w-3xl px-4 pt-6 sm:px-6 lg:px-8">
        <h1 className="text-xl font-extrabold text-charcoal">Checkout</h1>

        <ol className="mt-4 flex items-center justify-between text-xs text-charcoal-light">
          {[
            ["Delivery Details", 1],
            ["M-Pesa Payment", 2],
            ["Confirmation", 3],
          ].map(([label, value]) => {
            const v = value as 1 | 2 | 3;
            const isActive = step === v;
            const isCompleted = step > v;
            return (
              <li key={label} className="flex flex-1 items-center">
                <button
                  type="button"
                  onClick={() => setStep(v)}
                  className="flex items-center gap-2"
                >
                  <span
                    className={`flex h-7 w-7 items-center justify-center rounded-full border text-[11px] font-semibold ${
                      isActive || isCompleted
                        ? "border-gold bg-gold text-charcoal"
                        : "border-charcoal-light/40 bg-off-white text-charcoal-light"
                    }`}
                  >
                    {v}
                  </span>
                  <span
                    className={`hidden text-[11px] font-semibold sm:inline ${
                      isActive ? "text-charcoal" : "text-charcoal-light"
                    }`}
                  >
                    {label}
                  </span>
                </button>
                {v !== 3 ? <div className="mx-2 h-px flex-1 bg-charcoal-light/20" /> : null}
              </li>
            );
          })}
        </ol>

        {step === 1 ? <StepDelivery onNext={() => setStep(2)} /> : null}
        {step === 2 ? <StepMpesa onBack={() => setStep(1)} onNext={() => setStep(3)} /> : null}
        {step === 3 ? <StepConfirmation /> : null}
      </div>
    </main>
  );
}

function StepDelivery({ onNext }: { onNext: () => void }) {
  return (
    <section className="mt-6 space-y-4 rounded-2xl border border-charcoal-light/20 bg-white p-4">
      <h2 className="text-sm font-semibold text-charcoal">Delivery Details</h2>
      <div className="grid gap-3 text-xs text-charcoal">
        <label className="space-y-1">
          <span>Full name</span>
          <input
            className="h-9 w-full rounded-lg border border-charcoal-light/40 bg-off-white px-3 text-xs outline-none focus:border-gold focus:ring-1 focus:ring-gold"
            placeholder="Parent or guardian name"
          />
        </label>
        <label className="space-y-1">
          <span>Phone number</span>
          <input
            className="h-9 w-full rounded-lg border border-charcoal-light/40 bg-off-white px-3 text-xs outline-none focus:border-gold focus:ring-1 focus:ring-gold"
            placeholder="07XX XXX XXX"
          />
        </label>
        <label className="space-y-1">
          <span>Email address</span>
          <input
            className="h-9 w-full rounded-lg border border-charcoal-light/40 bg-off-white px-3 text-xs outline-none focus:border-gold focus:ring-1 focus:ring-gold"
            placeholder="you@pillarsuniform.co.ke"
          />
        </label>
      </div>

      <div className="mt-2 space-y-2 text-xs text-charcoal">
        <p className="text-xs font-semibold uppercase tracking-wide text-charcoal-light">Delivery type</p>
        <div className="grid gap-2 sm:grid-cols-3">
          {["Pickup", "Home Delivery", "School Delivery"].map((label) => (
            <button
              key={label}
              type="button"
              className="rounded-xl border border-charcoal-light/40 bg-off-white px-3 py-2 text-left text-xs hover:border-gold hover:bg-gold-light"
            >
              <p className="font-semibold text-charcoal">{label}</p>
            </button>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={onNext}
        className="mt-4 h-10 w-full rounded-full bg-gold text-sm font-semibold text-charcoal hover:bg-gold/90"
      >
        Continue to Payment →
      </button>
    </section>
  );
}

function StepMpesa({ onBack, onNext }: { onBack: () => void; onNext: () => void }) {
  const [processing, setProcessing] = React.useState(false);

  return (
    <section className="mt-6 space-y-4 rounded-2xl border border-charcoal-light/20 bg-white p-4">
      <h2 className="text-sm font-semibold text-charcoal">M-Pesa Payment</h2>
      <p className="text-xs text-gold font-semibold">Order total: KES 0</p>

      <div className="space-y-2 text-xs text-charcoal">
        <label className="space-y-1">
          <span>M-Pesa number</span>
          <input
            className="h-9 w-full rounded-lg border border-charcoal-light/40 bg-off-white px-3 text-xs outline-none focus:border-gold focus:ring-1 focus:ring-gold"
            placeholder="07XX XXX XXX"
          />
        </label>
        <button
          type="button"
          disabled={processing}
          onClick={() => {
            setProcessing(true);
            window.setTimeout(() => {
              setProcessing(false);
              onNext();
            }, 3000);
          }}
          className="mt-2 h-10 w-full rounded-full bg-gold text-sm font-semibold text-charcoal hover:bg-gold/90 disabled:opacity-70"
        >
          {processing ? "Waiting for STK Push…" : "Pay via M-Pesa"}
        </button>
        {processing ? (
          <p className="mt-2 text-xs text-charcoal-light">
            STK Push sent to your phone. Check your M-Pesa pop-up and enter your PIN to complete the payment.
          </p>
        ) : null}
      </div>

      <div className="mt-3 rounded-xl bg-gold-light/60 p-3 text-xs text-charcoal">
        <p className="font-semibold">Pay via Paybill (alternative)</p>
        <p>Paybill: 000000</p>
        <p>Account: Your order number</p>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3 text-xs">
        <button type="button" onClick={onBack} className="text-charcoal-light hover:text-charcoal">
          ← Back to details
        </button>
      </div>
    </section>
  );
}

function StepConfirmation() {
  return (
    <section className="mt-6 space-y-3 rounded-2xl border border-charcoal-light/20 bg-white p-4 text-center">
      <p className="text-2xl font-extrabold text-gold">Order Confirmed!</p>
      <p className="text-sm text-charcoal">
        Thank you for ordering your child&apos;s school uniform with Pillars Uniform Centre.
      </p>
      <p className="text-xs text-charcoal-light">
        A confirmation SMS has been sent to your M-Pesa number with the order details and delivery timeline.
      </p>
      <div className="mt-3 flex flex-wrap items-center justify-center gap-3 text-xs">
        <button className="rounded-full border border-gold px-4 py-2 font-semibold text-gold hover:bg-gold-light">
          Track Your Order →
        </button>
        <button className="rounded-full bg-gold px-4 py-2 font-semibold text-charcoal hover:bg-gold/90">
          Continue Shopping
        </button>
      </div>
    </section>
  );
}

