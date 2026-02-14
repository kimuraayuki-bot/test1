# SNS利益化テンプレ会員（MVP）

Next.js + Supabase + Stripe で構築した登録制Webアプリです。

## 機能

- メール認証（新規登録 / ログイン）
- 月額サブスク（\2,980、7日無料トライアル）
- Stripe Checkout + Webhook
- サブスク状態ベースのアクセス制御
- 会員限定テンプレ閲覧
- 管理画面テンプレCRUD
- FAQ / 特商法 / プライバシーポリシー

## セットアップ

1. 依存インストール

```bash
npm install
```

2. 環境変数を設定

`.env.example` を `.env.local` にコピーして値を設定してください。

```bash
cp .env.example .env.local
```

3. Supabase SQL適用

`supabase/schema.sql` を Supabase SQL Editor で実行してください。

4. Stripe設定

- `STRIPE_PRICE_ID` に月額プランの Price ID を設定
- Webhook endpoint を `POST /api/stripe/webhook` に向ける
- 署名シークレットを `STRIPE_WEBHOOK_SECRET` に設定

5. 開発起動

```bash
npm run dev
```

## 管理者付与

初期ユーザーを管理者にする場合:

```sql
update public.profiles
set role = 'admin'
where email = 'your-admin-email@example.com';
```

## テスト観点

- 未ログインで `/dashboard` `/templates` `/admin` にアクセスできない
- 課金前ユーザーが `/templates` にアクセスすると `/pricing` に飛ぶ
- Checkout完了後に `subscriptions.status` が `trialing` になる
- `customer.subscription.updated/deleted` で状態同期される
- 管理者のみ `/admin/templates` でCRUD可能

## デプロイ

- Web: Vercel
- DB/Auth: Supabase
- 決済: Stripe

本番では `NEXT_PUBLIC_SITE_URL` を本番ドメインへ変更してください。

