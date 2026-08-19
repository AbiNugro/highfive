import "server-only";

import { createHash, randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { getSupabaseAdmin } from "@/lib/supabase/admin";

const SESSION_COOKIE = "highfive_session";
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7;

type SessionRecipient = {
  id: string;
  username: string;
  displayName: string;
};

function hashSessionToken(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

async function removeSessionToken(token: string) {
  const supabase = getSupabaseAdmin();
  await supabase
    .from("recipient_sessions")
    .delete()
    .eq("token_hash", hashSessionToken(token));
}

export async function createRecipientSession(recipientId: string) {
  const cookieStore = await cookies();
  const previousToken = cookieStore.get(SESSION_COOKIE)?.value;

  if (previousToken) {
    await removeSessionToken(previousToken);
  }

  const token = randomBytes(32).toString("hex");
  const expiresAt = new Date(Date.now() + SESSION_TTL_SECONDS * 1000);
  const supabase = getSupabaseAdmin();
  const { error } = await supabase.from("recipient_sessions").insert({
    recipient_id: recipientId,
    token_hash: hashSessionToken(token),
    expires_at: expiresAt.toISOString(),
  });

  if (error) throw error;

  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires: expiresAt,
    priority: "high",
  });
}

export async function getSessionRecipient(): Promise<SessionRecipient | null> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return null;

  const supabase = getSupabaseAdmin();
  const { data: session, error: sessionError } = await supabase
    .from("recipient_sessions")
    .select("recipient_id")
    .eq("token_hash", hashSessionToken(token))
    .gt("expires_at", new Date().toISOString())
    .maybeSingle();

  if (sessionError) throw sessionError;
  if (!session) return null;

  const { data: recipient, error: recipientError } = await supabase
    .from("recipients")
    .select("id, username, display_name")
    .eq("id", session.recipient_id)
    .eq("is_active", true)
    .maybeSingle();

  if (recipientError) throw recipientError;
  if (!recipient) return null;

  return {
    id: recipient.id,
    username: recipient.username,
    displayName: recipient.display_name,
  };
}

export async function destroyRecipientSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;

  try {
    if (token) {
      await removeSessionToken(token);
    }
  } finally {
    cookieStore.set(SESSION_COOKIE, "", {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 0,
    });
  }
}
