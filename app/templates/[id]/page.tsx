import { notFound } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function TemplateDetailPage({ params }: Props) {
  const { id } = await params;
  const supabase = await createSupabaseServerClient();

  const { data: template, error } = await supabase
    .from("templates")
    .select("id, title, platform, category, body, tags")
    .eq("id", id)
    .eq("is_published", true)
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }

  if (!template) {
    notFound();
  }

  await supabase.from("events").insert({ event_name: "template_view" });

  return (
    <article className="panel max-w-3xl">
      <p className="text-xs font-semibold text-teal-700">{template.platform}</p>
      <h1 className="mt-1 text-3xl font-black">{template.title}</h1>
      <p className="mt-2 text-sm text-slate-600">カテゴリ: {template.category}</p>
      <div className="mt-5 rounded-xl bg-white p-5">
        <pre className="whitespace-pre-wrap text-sm leading-relaxed text-slate-800">{template.body}</pre>
      </div>
      <p className="mt-4 text-xs text-slate-500">タグ: {template.tags?.join(", ") || "なし"}</p>
    </article>
  );
}

