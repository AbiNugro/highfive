import { createRecipientSession } from "@/lib/auth/session";
import { getPersonalMessages } from "@/lib/memory/personal-messages";
import { getSupabaseAdmin } from "@/lib/supabase/admin";

type LoginRequest = {
  username?: unknown;
  password?: unknown;
};

export async function POST(request: Request) {
  let body: LoginRequest;

  try {
    body = (await request.json()) as LoginRequest;
  } catch {
    return Response.json({ error: "invalid_request" }, { status: 400 });
  }

  const username = typeof body.username === "string" ? body.username.trim() : "";
  const password = typeof body.password === "string" ? body.password.trim() : "";

  if (!username || !password || username.length > 32 || password.length > 128) {
    return Response.json({ error: "invalid_credentials" }, { status: 401 });
  }

  try {
    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase.rpc("verify_recipient", {
      login_username: username,
      login_password: password,
    });

    if (error) throw error;

    const row = Array.isArray(data) ? data[0] : null;
    if (!row) {
      return Response.json({ error: "invalid_credentials" }, { status: 401 });
    }

    const messages = await getPersonalMessages(row.id);

    await createRecipientSession(row.id);

    return Response.json({
      recipient: {
        id: row.id,
        username: row.username,
        displayName: row.display_name,
      },
      messages,
    });
  } catch {
    return Response.json({ error: "service_unavailable" }, { status: 503 });
  }
}
