import type { Metadata } from "next";
import { Noto_Sans_JP } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { logout } from "@/lib/actions/auth";

const notoSansJp = Noto_Sans_JP({
  variable: "--font-noto-sans-jp",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SNS利益化テンプレ会員",
  description: "中小事業者向けSNS運用テンプレ会員アプリ",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <html lang="ja">
      <body className={`${notoSansJp.variable} antialiased`}>
        <header className="sticky top-0 z-20 border-b border-white/20 bg-slate-950/90 backdrop-blur">
          <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 text-slate-100">
            <Link href="/" className="font-bold tracking-wide">
              SNS利益化テンプレ会員
            </Link>
            <div className="flex items-center gap-3 text-sm">
              <Link href="/pricing" className="nav-link">
                料金
              </Link>
              <Link href="/faq" className="nav-link">
                FAQ
              </Link>
              {user ? (
                <>
                  <Link href="/dashboard" className="nav-link">
                    ダッシュボード
                  </Link>
                  <form action={logout}>
                    <button type="submit" className="btn-outline">
                      ログアウト
                    </button>
                  </form>
                </>
              ) : (
                <>
                  <Link href="/login" className="btn-outline">
                    ログイン
                  </Link>
                  <Link href="/signup" className="btn-primary">
                    無料で開始
                  </Link>
                </>
              )}
            </div>
          </nav>
        </header>
        <main className="mx-auto min-h-[calc(100vh-64px)] w-full max-w-6xl px-4 py-8">
          {children}
        </main>
      </body>
    </html>
  );
}
