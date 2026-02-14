import { createTemplate, deleteTemplate, updateTemplate } from "@/lib/actions/templates";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export default async function AdminTemplatesPage() {
  const supabase = await createSupabaseServerClient();
  const { data: templates, error } = await supabase
    .from("templates")
    .select("id, title, platform, category, body, tags, is_published")
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return (
    <div className="space-y-8">
      <section className="panel">
        <h1 className="text-2xl font-bold">テンプレ管理</h1>
        <form action={createTemplate} className="mt-5 grid gap-4 md:grid-cols-2">
          <label className="label md:col-span-2">
            タイトル
            <input name="title" required className="field" />
          </label>
          <label className="label">
            プラットフォーム
            <select name="platform" className="field" defaultValue="Instagram">
              <option>Instagram</option>
              <option>X</option>
              <option>LinkedIn</option>
            </select>
          </label>
          <label className="label">
            カテゴリ
            <input name="category" required className="field" />
          </label>
          <label className="label md:col-span-2">
            本文
            <textarea name="body" required className="field min-h-36" />
          </label>
          <label className="label md:col-span-2">
            タグ（カンマ区切り）
            <input name="tags" className="field" />
          </label>
          <label className="inline-flex items-center gap-2 text-sm">
            <input type="checkbox" name="isPublished" defaultChecked /> 公開する
          </label>
          <div>
            <button type="submit" className="btn-primary">新規作成</button>
          </div>
        </form>
      </section>

      <section className="space-y-4">
        {templates?.map((item) => (
          <article className="panel" key={item.id}>
            <form action={updateTemplate} className="grid gap-3 md:grid-cols-2">
              <input type="hidden" name="id" value={item.id} />
              <label className="label md:col-span-2">
                タイトル
                <input name="title" defaultValue={item.title} className="field" required />
              </label>
              <label className="label">
                プラットフォーム
                <select name="platform" defaultValue={item.platform} className="field">
                  <option>Instagram</option>
                  <option>X</option>
                  <option>LinkedIn</option>
                </select>
              </label>
              <label className="label">
                カテゴリ
                <input name="category" defaultValue={item.category} className="field" required />
              </label>
              <label className="label md:col-span-2">
                本文
                <textarea name="body" defaultValue={item.body} className="field min-h-28" required />
              </label>
              <label className="label md:col-span-2">
                タグ
                <input name="tags" defaultValue={(item.tags || []).join(",")} className="field" />
              </label>
              <label className="inline-flex items-center gap-2 text-sm">
                <input type="checkbox" name="isPublished" defaultChecked={item.is_published} /> 公開する
              </label>
              <div className="flex gap-2">
                <button className="btn-primary" type="submit">更新</button>
              </div>
            </form>
            <form action={deleteTemplate} className="mt-3">
              <input type="hidden" name="id" value={item.id} />
              <button className="btn-outline border-red-300 text-red-700" type="submit">
                削除
              </button>
            </form>
          </article>
        ))}
      </section>
    </div>
  );
}

