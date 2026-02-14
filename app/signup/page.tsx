"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export default function SignupPage() {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const email = String(formData.get("email") || "").trim();
    const password = String(formData.get("password") || "");

    const supabase = createSupabaseBrowserClient();
    const { error: signUpError } = await supabase.auth.signUp({ email, password });

    if (signUpError) {
      setError(signUpError.message);
      setLoading(false);
      return;
    }

    await fetch("/api/events", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ eventName: "signup" }),
    });

    window.location.href = "/dashboard";
  }

  return (
    <section className="panel mx-auto max-w-lg">
      <h1 className="text-2xl font-bold">新規登録</h1>
      <p className="mt-1 text-sm text-slate-600">7日無料で開始できます。</p>
      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <label className="label">
          メールアドレス
          <input name="email" type="email" required className="field" />
        </label>
        <label className="label">
          パスワード（8文字以上）
          <input name="password" type="password" minLength={8} required className="field" />
        </label>
        <button className="btn-primary w-full" type="submit" disabled={loading}>
          {loading ? "登録中..." : "登録してはじめる"}
        </button>
        {error ? <p className="text-sm text-red-600">{error}</p> : null}
      </form>
      <p className="mt-4 text-sm text-slate-600">
        すでにアカウントがある場合は <Link href="/login" className="text-teal-700 underline">ログイン</Link>
      </p>
    </section>
  );
}

