import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const eventName = body?.eventName as string | undefined;

  if (!eventName) {
    return NextResponse.json({ error: "eventName is required" }, { status: 400 });
  }

  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ ok: true });
  }

  await supabase.from("events").insert({
    user_id: user.id,
    event_name: eventName,
  });

  return NextResponse.json({ ok: true });
}

