import Link from "next/link";
import { CheckoutButton } from "@/components/checkout-button";

export default function PricingPage() {
  return (
    <div className="grid gap-6 md:grid-cols-[1.2fr_0.8fr]">
      <section className="panel">
        <p className="text-xs font-semibold tracking-widest text-teal-700">PRICING</p>
        <h1 className="mt-2 text-3xl font-black">月額 \2,980</h1>
        <p className="mt-2 text-slate-600">7日間無料トライアル。期間内キャンセル可。</p>
        <ul className="mt-5 space-y-2 text-sm text-slate-700">
          <li>業種別SNS投稿テンプレ（毎週追加）</li>
          <li>投稿カレンダーと運用チェックリスト</li>
          <li>会員限定アーカイブ</li>
        </ul>
        <div className="mt-6">
          <CheckoutButton />
        </div>
      </section>
      <section className="panel">
        <h2 className="text-xl font-bold">導入ステップ</h2>
        <ol className="mt-4 space-y-3 text-sm text-slate-700">
          <li>1. 会員登録</li>
          <li>2. 7日無料トライアルを開始</li>
          <li>3. 会員限定テンプレを活用</li>
          <li>4. 毎週更新で運用を継続改善</li>
        </ol>
        <p className="mt-6 text-sm text-slate-600">
          まずは <Link href="/signup" className="text-teal-700 underline">無料登録</Link> 後に決済を開始してください。
        </p>
      </section>
    </div>
  );
}

