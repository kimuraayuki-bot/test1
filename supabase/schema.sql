create extension if not exists "pgcrypto";

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  role text not null default 'user' check (role in ('user', 'admin')),
  created_at timestamptz not null default now()
);

create table if not exists public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references public.profiles(id) on delete cascade,
  stripe_customer_id text unique,
  stripe_subscription_id text unique,
  status text not null default 'inactive' check (status in ('trialing', 'active', 'past_due', 'canceled', 'unpaid', 'inactive')),
  current_period_end timestamptz,
  trial_end timestamptz,
  cancel_at_period_end boolean not null default false,
  updated_at timestamptz not null default now()
);

create table if not exists public.templates (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  platform text not null check (platform in ('Instagram', 'X', 'LinkedIn')),
  category text not null,
  body text not null,
  tags text[] not null default '{}',
  is_published boolean not null default true,
  created_by uuid not null references public.profiles(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete set null,
  event_name text not null,
  created_at timestamptz not null default now()
);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email)
  values (new.id, coalesce(new.email, ''))
  on conflict (id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_subscriptions_updated_at on public.subscriptions;
create trigger set_subscriptions_updated_at
before update on public.subscriptions
for each row execute function public.set_updated_at();

drop trigger if exists set_templates_updated_at on public.templates;
create trigger set_templates_updated_at
before update on public.templates
for each row execute function public.set_updated_at();

alter table public.profiles enable row level security;
alter table public.subscriptions enable row level security;
alter table public.templates enable row level security;
alter table public.events enable row level security;

drop policy if exists "profiles are readable by owner" on public.profiles;
create policy "profiles are readable by owner"
on public.profiles
for select
using (auth.uid() = id);

drop policy if exists "profiles insert by owner" on public.profiles;
create policy "profiles insert by owner"
on public.profiles
for insert
with check (auth.uid() = id);

drop policy if exists "profiles update by owner" on public.profiles;
create policy "profiles update by owner"
on public.profiles
for update
using (auth.uid() = id)
with check (auth.uid() = id);

drop policy if exists "subscriptions readable by owner" on public.subscriptions;
create policy "subscriptions readable by owner"
on public.subscriptions
for select
using (auth.uid() = user_id);

drop policy if exists "subscriptions upsert by owner" on public.subscriptions;
create policy "subscriptions upsert by owner"
on public.subscriptions
for all
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

drop policy if exists "templates readable by active subscribers" on public.templates;
create policy "templates readable by active subscribers"
on public.templates
for select
using (
  is_published = true
  and exists (
    select 1
    from public.subscriptions s
    where s.user_id = auth.uid()
      and s.status in ('trialing', 'active')
  )
);

drop policy if exists "templates admin full access" on public.templates;
create policy "templates admin full access"
on public.templates
for all
using (
  exists (
    select 1 from public.profiles p
    where p.id = auth.uid() and p.role = 'admin'
  )
)
with check (
  exists (
    select 1 from public.profiles p
    where p.id = auth.uid() and p.role = 'admin'
  )
);

drop policy if exists "events insert by authenticated users" on public.events;
create policy "events insert by authenticated users"
on public.events
for insert
with check (auth.uid() = user_id or user_id is null);

drop policy if exists "events read own" on public.events;
create policy "events read own"
on public.events
for select
using (auth.uid() = user_id);

with seed_owner as (
  select id as created_by from public.profiles order by created_at asc limit 1
)
insert into public.templates (title, platform, category, body, tags, is_published, created_by)
select seed.title, seed.platform, seed.category, seed.body, seed.tags, seed.is_published, owner.created_by
from (
  values
  ('飲食店ランチ告知テンプレ', 'Instagram', '販促', '【本日のランチ】\n今日のおすすめは〇〇です。\n数量限定なのでお早めに。\nご来店お待ちしています。', '{飲食,販促,Instagram}'::text[], true),
  ('美容室空き枠案内テンプレ', 'Instagram', '予約促進', '【明日の空き枠】\n11:00 / 14:30 に空きがあります。\nDMでご予約ください。', '{美容,予約,時短}'::text[], true),
  ('士業コラム告知テンプレ', 'X', '認知拡大', '最新コラム公開: 〇〇のポイント3選。\n実務で使える形で解説しました。', '{士業,コラム,X}'::text[], true),
  ('B2B導入事例テンプレ', 'LinkedIn', '営業', '導入事例を公開しました。\n導入前: 〇〇\n導入後: 〇〇\n詳細はプロフィールURLへ。', '{B2B,事例,LinkedIn}'::text[], true),
  ('EC新商品発売テンプレ', 'Instagram', '商品訴求', '【新発売】〇〇が登場。\n特長は3つ: 1) 〇〇 2) 〇〇 3) 〇〇\n本日から販売開始。', '{EC,新商品,Instagram}'::text[], true),
  ('不動産内見会テンプレ', 'Instagram', '集客', '【週末内見会】\n日時: 〇月〇日 10:00-16:00\n予約不要、現地でお待ちしています。', '{不動産,イベント,集客}'::text[], true),
  ('求人募集テンプレ', 'X', '採用', '【採用情報】\n〇〇職を募集します。\n働き方: 〇〇\n応募はDMまたは採用ページへ。', '{採用,求人,X}'::text[], true),
  ('顧客の声紹介テンプレ', 'Instagram', '信頼構築', '【お客様の声】\n「〇〇で助かりました」\nご利用ありがとうございます。', '{レビュー,信頼,Instagram}'::text[], true),
  ('セミナー告知テンプレ', 'LinkedIn', 'リード獲得', '無料オンラインセミナー開催。\nテーマ: 〇〇\n申込はこちら: 〇〇', '{セミナー,リード,LinkedIn}'::text[], true),
  ('キャンペーン終了間近テンプレ', 'Instagram', '販促', '【残り48時間】\n〇〇キャンペーンはまもなく終了。\nこの機会をお見逃しなく。', '{キャンペーン,販促,Instagram}'::text[], true),
  ('業務Tips配信テンプレ', 'X', '教育', '今日の業務改善Tips: 〇〇\n5分でできるのでぜひ試してください。', '{Tips,教育,X}'::text[], true),
  ('比較表案内テンプレ', 'LinkedIn', '検討促進', '競合比較表を公開しました。\n選定ポイントを1枚に整理しています。', '{比較,検討,LinkedIn}'::text[], true),
  ('店舗イベント告知テンプレ', 'Instagram', '来店促進', '【今週末イベント】\n〇〇体験会を開催します。\n参加特典あり。', '{店舗,イベント,Instagram}'::text[], true),
  ('無料相談枠告知テンプレ', 'X', 'リード獲得', '今週の無料相談枠を開放しました。\n先着5枠です。', '{相談,リード,X}'::text[], true),
  ('導入手順解説テンプレ', 'LinkedIn', '教育', 'はじめての方向けに導入手順をまとめました。\n3ステップで開始できます。', '{導入,教育,LinkedIn}'::text[], true),
  ('季節商材訴求テンプレ', 'Instagram', '販促', '季節限定の〇〇を開始しました。\n期間限定なのでお早めに。', '{季節,販促,Instagram}'::text[], true),
  ('障壁解消Q&Aテンプレ', 'X', '営業', 'よくある質問: 〇〇は必要ですか？\n回答: 〇〇です。', '{FAQ,営業,X}'::text[], true),
  ('成功事例ショートテンプレ', 'Instagram', '実績訴求', '【成功事例】\n導入3か月で〇〇達成。\nやったことはこの3つ。', '{成功事例,Instagram}'::text[], true),
  ('失敗回避チェックテンプレ', 'LinkedIn', '教育', 'よくある失敗を防ぐチェックリストを公開。\n開始前に確認してください。', '{チェックリスト,LinkedIn}'::text[], true),
  ('月末締め投稿テンプレ', 'X', '継続運用', '今月もありがとうございました。\n来月の予定は〇〇です。', '{運用,継続,X}'::text[], true)
) as seed(title, platform, category, body, tags, is_published)
cross join seed_owner owner
where not exists (select 1 from public.templates);

