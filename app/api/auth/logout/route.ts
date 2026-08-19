import { destroyRecipientSession } from "@/lib/auth/session";

export async function POST() {
  try {
    await destroyRecipientSession();
    return Response.json({ ok: true });
  } catch {
    return Response.json({ error: "service_unavailable" }, { status: 503 });
  }
}
