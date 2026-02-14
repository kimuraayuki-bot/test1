export default function FaqPage() {
  return (
    <section className="panel max-w-3xl space-y-4">
      <h1 className="text-2xl font-bold">FAQ</h1>
      <div>
        <h2 className="font-semibold">無料期間中に解約できますか？</h2>
        <p className="text-sm text-slate-600">はい。7日以内なら課金されません。</p>
      </div>
      <div>
        <h2 className="font-semibold">どんな業種向けですか？</h2>
        <p className="text-sm text-slate-600">飲食、美容、士業、B2Bサービス向けの雛形を順次追加します。</p>
      </div>
      <div>
        <h2 className="font-semibold">更新頻度は？</h2>
        <p className="text-sm text-slate-600">毎週1回、新しいテンプレを追加します。</p>
      </div>
    </section>
  );
}

