import Link from "next/link";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { isActiveSubscription } from "@/lib/subscription";

export default async function DashboardPage() {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return null;
  }

  const [{ data: subscription }, { data: profile }] = await Promise.all([
    supabase
      .from("subscriptions")
      .select("status, trial_end, current_period_end, cancel_at_period_end")
      .eq("user_id", user.id)
      .maybeSingle(),
    supabase.from("profiles").select("role").eq("id", user.id).maybeSingle(),
  ]);

  const active = isActiveSubscription(subscription?.status);

  return (
    <div className="space-y-6">
      <section className="panel">
        <h1 className="text-2xl font-bold">ダッシュボード</h1>
        <p className="mt-2 text-sm text-slate-600">ログイン中: {user.email}</p>
        <div className="mt-4 rounded-xl bg-slate-100 p-4 text-sm">
          <p>
            サブスク状態: <span className="font-bold">{subscription?.status ?? "未契約"}</span>
          </p>
          <p>トライアル終了: {subscription?.trial_end ? new Date(subscription.trial_end).toLocaleDateString("ja-JP") : "-"}</p>
          <p>次回更新日: {subscription?.current_period_end ? new Date(subscription.current_period_end).toLocaleDateString("ja-JP") : "-"}</p>
        </div>
        <div className="mt-5 flex flex-wrap gap-3">
          {active ? (
            <Link href="/templates" className="btn-primary">会員テンプレを見る</Link>
          ) : (
            <Link href="/pricing" className="btn-primary">7日無料トライアルを開始</Link>
          )}
          {profile?.role === "admin" ? <Link href="/admin/templates" className="btn-outline">管理画面</Link> : null}
        </div>
      </section>
    </div>
  );
}

