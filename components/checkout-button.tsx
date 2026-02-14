"use client";

import { useState } from "react";

export function CheckoutButton() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onClick = async () => {
    setLoading(true);
    setError(null);

    try {
      const eventRes = await fetch("/api/events", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ eventName: "checkout_intent" }),
      });
      if (!eventRes.ok) {
        console.warn("Failed to track checkout_intent");
      }

      const res = await fetch("/api/stripe/create-checkout-session", {
        method: "POST",
      });
      const data = await res.json();
      if (!res.ok || !data.url) {
        throw new Error(data.error || "決済セッション作成に失敗しました。");
      }
      window.location.href = data.url;
    } catch (e) {
      setError(e instanceof Error ? e.message : "エラーが発生しました。");
      setLoading(false);
    }
  };

  return (
    <div className="space-y-2">
      <button type="button" onClick={onClick} disabled={loading} className="btn-primary w-full md:w-auto">
        {loading ? "接続中..." : "7日無料トライアルを開始"}
      </button>
      {error ? <p className="text-sm text-red-600">{error}</p> : null}
    </div>
  );
}

