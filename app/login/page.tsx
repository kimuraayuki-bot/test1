"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export default function LoginPage() {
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
    const { error: loginError } = await supabase.auth.signInWithPassword({ email, password });

    if (loginError) {
      setError(loginError.message);
      setLoading(false);
      return;
    }

    window.location.href = "/dashboard";
  }

  return (
    <section className="panel mx-auto max-w-lg">
      <h1 className="text-2xl font-bold">ログイン</h1>
      <p className="mt-1 text-sm text-slate-600">会員コンテンツにアクセスします。</p>
      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <label className="label">
          メールアドレス
          <input name="email" type="email" required className="field" />
        </label>
        <label className="label">
          パスワード
          <input name="password" type="password" required className="field" />
        </label>
        <button className="btn-primary w-full" type="submit" disabled={loading}>
          {loading ? "ログイン中..." : "ログイン"}
        </button>
        {error ? <p className="text-sm text-red-600">{error}</p> : null}
      </form>
      <p className="mt-4 text-sm text-slate-600">
        はじめて利用する場合は <Link href="/signup" className="text-teal-700 underline">新規登録</Link>
      </p>
    </section>
  );
}

