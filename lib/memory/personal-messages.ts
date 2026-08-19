import "server-only";

import type { PersonalMessage } from "@/data/recipients";
import { getSupabaseAdmin } from "@/lib/supabase/admin";

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === "string");
}

export async function getPersonalMessages(
  recipientId: string,
): Promise<PersonalMessage[]> {
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from("personal_messages")
    .select("slide_number, language, title, content")
    .eq("recipient_id", recipientId)
    .order("slide_number", { ascending: true });

  if (error) throw error;

  return (data ?? []).flatMap((message) => {
    if (
      (message.language !== "en" && message.language !== "ko") ||
      typeof message.slide_number !== "number" ||
      typeof message.title !== "string" ||
      !isStringArray(message.content)
    ) {
      return [];
    }

    return [{
      slideNumber: message.slide_number,
      language: message.language,
      title: message.title,
      content: message.content,
    }];
  });
}
