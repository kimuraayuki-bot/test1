import Link from "next/link";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export default async function TemplatesPage() {
  const supabase = await createSupabaseServerClient();
  const { data: templates, error } = await supabase
    .from("templates")
    .select("id, title, platform, category, tags")
    .eq("is_published", true)
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold">会員限定テンプレート</h1>
      <p className="text-sm text-slate-600">投稿文の本文をそのまま使い、必要箇所だけ差し替えて運用できます。</p>
      <div className="grid gap-4 md:grid-cols-2">
        {templates?.map((item) => (
          <Link key={item.id} href={`/templates/${item.id}`} className="panel block transition hover:-translate-y-0.5">
            <p className="text-xs font-semibold text-teal-700">{item.platform}</p>
            <h2 className="mt-1 text-lg font-bold">{item.title}</h2>
            <p className="mt-1 text-sm text-slate-600">カテゴリ: {item.category}</p>
            <p className="mt-2 text-xs text-slate-500">{item.tags?.join(" / ") || "タグなし"}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}

