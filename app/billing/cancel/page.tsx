import Link from "next/link";

export default function BillingCancelPage() {
  return (
    <section className="panel max-w-2xl space-y-3">
      <h1 className="text-2xl font-bold">決済はキャンセルされました</h1>
      <p className="text-slate-600">準備ができたらいつでも再開できます。</p>
      <Link href="/pricing" className="btn-primary">料金ページに戻る</Link>
    </section>
  );
}

