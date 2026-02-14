import Link from "next/link";

export default function Home() {
  return (
    <div className="space-y-8">
      <section className="panel overflow-hidden bg-gradient-to-br from-teal-700 to-teal-900 text-white">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-4">
            <p className="text-sm tracking-widest text-teal-100">SMB GROWTH KIT</p>
            <h1 className="text-4xl font-black leading-tight md:text-5xl">
              中小企業のSNS運用を
              <br />
              最短で収益化する
            </h1>
            <p className="text-teal-50">
              業種別テンプレ、投稿カレンダー、改善チェックリストを会員限定で提供。
              7日無料で始めて、成果が出てから継続判断できます。
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/signup" className="btn-primary bg-[var(--accent)] hover:bg-orange-600">
                7日無料で開始
              </Link>
              <Link href="/pricing" className="btn-outline border-teal-200 text-teal-50 hover:bg-teal-800">
                料金を見る
              </Link>
            </div>
          </div>
          <div className="rounded-2xl bg-white/10 p-5 backdrop-blur">
            <h2 className="text-lg font-bold">今週の会員配信</h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li>Instagram商品紹介テンプレ x 5</li>
              <li>採用向けショート動画台本 x 3</li>
              <li>Xキャンペーン告知テンプレ x 4</li>
              <li>運用カレンダー（1週間分）</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <div className="panel">
          <h3 className="font-bold">登録制モデル</h3>
          <p className="mt-2 text-sm text-slate-600">月額 ¥2,980 / 7日無料で継続売上を構築。</p>
        </div>
        <div className="panel">
          <h3 className="font-bold">すぐ使える素材</h3>
          <p className="mt-2 text-sm text-slate-600">投稿本文、フック文、CTAをコピペ運用可能。</p>
        </div>
        <div className="panel">
          <h3 className="font-bold">毎週アップデート</h3>
          <p className="mt-2 text-sm text-slate-600">週1回新規テンプレ追加で継続理由を明確化。</p>
        </div>
      </section>
    </div>
  );
}
