import { getSessionRecipient } from "@/lib/auth/session";
import { getPersonalMessages } from "@/lib/memory/personal-messages";

export const dynamic = "force-dynamic";

const noStoreHeaders = { "Cache-Control": "no-store" };

export async function GET() {
  try {
    const recipient = await getSessionRecipient();

    if (!recipient) {
      return Response.json(
        { error: "unauthorized" },
        { status: 401, headers: noStoreHeaders },
      );
    }

    const messages = await getPersonalMessages(recipient.id);

    return Response.json(
      { recipient, messages },
      { headers: noStoreHeaders },
    );
  } catch {
    return Response.json(
      { error: "service_unavailable" },
      { status: 503, headers: noStoreHeaders },
    );
  }
}
