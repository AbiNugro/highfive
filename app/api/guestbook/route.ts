import { getSessionRecipient } from "@/lib/auth/session";
import { GUESTBOOK_MESSAGE_LIMIT } from "@/lib/guestbook/constants";
import { getSupabaseAdmin } from "@/lib/supabase/admin";

type GuestbookRequest = {
  message?: unknown;
  language?: unknown;
};

export async function POST(request: Request) {
  let body: GuestbookRequest;

  try {
    body = (await request.json()) as GuestbookRequest;
  } catch {
    return Response.json({ error: "invalid_request" }, { status: 400 });
  }

  const message = typeof body.message === "string" ? body.message.trim() : "";
  const language = body.language === "ko" ? "ko" : "en";

  if (!message || message.length > GUESTBOOK_MESSAGE_LIMIT) {
    return Response.json({ error: "invalid_message" }, { status: 400 });
  }

  try {
    const recipient = await getSessionRecipient();
    if (!recipient) {
      return Response.json({ error: "unauthorized" }, { status: 401 });
    }

    const supabase = getSupabaseAdmin();
    const { error } = await supabase
      .from("guestbook_messages")
      .insert({
        recipient_id: recipient.id,
        message,
        language,
      });

    if (error) throw error;

    return Response.json({ ok: true });
  } catch {
    return Response.json({ error: "service_unavailable" }, { status: 503 });
  }
}
