import Link from "next/link";

export default function BillingSuccessPage() {
  return (
    <section className="panel max-w-2xl space-y-3">
      <h1 className="text-2xl font-bold">トライアル開始が完了しました</h1>
      <p className="text-slate-600">会員テンプレートをすぐ利用できます。</p>
      <Link href="/templates" className="btn-primary">テンプレを見る</Link>
    </section>
  );
}

