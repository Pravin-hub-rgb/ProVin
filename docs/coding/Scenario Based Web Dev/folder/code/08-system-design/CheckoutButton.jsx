import { useMemo, useState } from "react";

export default function CheckoutButton({ amount }) {
  // Created ONCE when the checkout page mounts, not per click
  const idempotencyKey = useMemo(() => crypto.randomUUID(), []);
  const [status, setStatus] = useState("idle");   // idle | paying | paid | error
  const [message, setMessage] = useState("");

  const pay = async () => {
    if (status === "paying") return;   // UX guard (not the real protection)
    setStatus("paying");
    try {
      const res = await fetch("http://localhost:4100/api/pay", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Idempotency-Key": idempotencyKey,   // same key on every retry of this checkout
        },
        body: JSON.stringify({ amount }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Payment failed");
      setStatus("paid");
      setMessage(`Payment ${data.paymentId} succeeded`);
    } catch (err) {
      setStatus("error");
      setMessage(err.message);
    }
  };

  return (
    <div>
      <button onClick={pay} disabled={status === "paying" || status === "paid"}>
        {status === "paying" ? "Processing…" : `Pay ₹${amount}`}
      </button>
      {message && <p>{message}</p>}
    </div>
  );
}
