"use server";

import { revalidatePath } from "next/cache";
import { createSupabaseServerClient } from "@/lib/supabase/server";

async function ensureAdmin() {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("Unauthorized");
  }

  const { data: profile } = await supabase.from("profiles").select("role").eq("id", user.id).single();
  if (!profile || profile.role !== "admin") {
    throw new Error("Forbidden");
  }

  return { supabase, userId: user.id };
}

export async function createTemplate(formData: FormData) {
  const { supabase, userId } = await ensureAdmin();

  const title = String(formData.get("title") || "").trim();
  const platform = String(formData.get("platform") || "Instagram").trim();
  const category = String(formData.get("category") || "").trim();
  const body = String(formData.get("body") || "").trim();
  const tags = String(formData.get("tags") || "")
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);
  const isPublished = formData.get("isPublished") === "on";

  if (!title || !category || !body) {
    throw new Error("必須項目が不足しています。");
  }

  const { error } = await supabase.from("templates").insert({
    title,
    platform,
    category,
    body,
    tags,
    is_published: isPublished,
    created_by: userId,
  });

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/admin/templates");
  revalidatePath("/templates");
}

export async function updateTemplate(formData: FormData) {
  const { supabase } = await ensureAdmin();

  const id = String(formData.get("id") || "");
  const title = String(formData.get("title") || "").trim();
  const platform = String(formData.get("platform") || "Instagram").trim();
  const category = String(formData.get("category") || "").trim();
  const body = String(formData.get("body") || "").trim();
  const tags = String(formData.get("tags") || "")
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);
  const isPublished = formData.get("isPublished") === "on";

  const { error } = await supabase
    .from("templates")
    .update({
      title,
      platform,
      category,
      body,
      tags,
      is_published: isPublished,
    })
    .eq("id", id);

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/admin/templates");
  revalidatePath("/templates");
}

export async function deleteTemplate(formData: FormData) {
  const { supabase } = await ensureAdmin();
  const id = String(formData.get("id") || "");

  const { error } = await supabase.from("templates").delete().eq("id", id);
  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/admin/templates");
  revalidatePath("/templates");
}

