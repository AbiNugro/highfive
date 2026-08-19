import { memories, type MemoryScene } from "./memories";
import { localizeMemories, type Language } from "./localization";

type MessageOverride = Pick<MemoryScene, "title" | "content">;

export type RecipientProfile = {
  id: string;
  username: string;
  displayName: string;
};

export type PersonalMessage = MessageOverride & {
  slideNumber: number;
  language: Language;
};

export type LoginResponse = {
  recipient: RecipientProfile;
  messages: PersonalMessage[];
};

export function memoriesForRecipient(
  recipient: RecipientProfile,
  personalMessages: PersonalMessage[],
  language: Language = "en",
) {
  const localizedMemories = localizeMemories(memories, language);
  const messagesForLanguage = new Map(
    personalMessages
      .filter((message) => message.language === language)
      .map((message) => [message.slideNumber, message]),
  );

  return localizedMemories.map((scene) => {
    const personalizedScene = messagesForLanguage.get(scene.id);
    const withName = (value: string) =>
      value.replaceAll("{{name}}", recipient.displayName);

    return {
      ...scene,
      ...personalizedScene,
      title: withName(personalizedScene?.title ?? scene.title),
      content: (personalizedScene?.content ?? scene.content).map(withName),
    };
  });
}
