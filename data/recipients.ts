import { memories, type MemoryScene } from "./memories";
import { localizeMemories, type Language } from "./localization";

type MessageOverride = Partial<Pick<MemoryScene, "title" | "content">>;

export type RecipientProfile = {
  id: string;
  username: string;
  code: string;
  displayName: string;
  messages: Record<number, MessageOverride>;
};

export const recipients: RecipientProfile[] = [
  {
    id: "nayeong",
    username: "nayeong",
    code: "futureteacher",
    displayName: "Nayeong",
    messages: {
      15: {
        title: "Nayeonggg~",
        content: [
          "Please smoke less okayyy, it's not good for your health hahaha.",
          "Just kidding...",
          "well...",
          "maybe not completely kidding 😭",
          "Good luck with university!",
          "I hope you can become a teacher someday and help a lot of people.",
          "Be a nice teacher okay.",
          "Don't be too scary with your students hahaha.",
          "Poor kids 😭",
          "I'm really glad I got to know you.",
          "You're really quiet and calm, but you're also really caring toward the people around you.",
          "I really think being a leader fits you.",
          "And because we have the same MBTI, sometimes I'm like:",
          "“Hmm... maybe we're actually similar in some ways.”",
          "HAHAHAHA.",
          "I don't know if that's true or not 😭",
          "And don't forget me okayyy.",
          "Even if we don't talk that much later, when you see my name, don't ever think:",
          "“Who is this again?”",
          "I'M WARNING YOU 😭",
          "Also, sorry I couldn't give you more.",
          "Good luck with everything.",
          "And please take care of yourself too.",
          "See you again someday, Nayeong~",
          "See you again, future teacher 🫡",
        ],
      },
    },
  },
  {
    id: "surin",
    username: "surin",
    code: "janganjahil",
    displayName: "Surin",
    messages: {
      15: {
        title: "SURIIINNN 😭",
        content: [
          "Why are you sooo annoying hahaha.",
          "Seriously.",
          "You better watch out.",
          "Maybe I couldn't get my revenge in Indonesia...",
          "but someday when we meet again, I'm getting revenge for EVERYTHING 😭",
          "Oh yeah, I'm also sorry if sometimes when we talked, my answer had NOTHING to do with what you just said.",
          "I WAS LISTENING OKAY 😭",
          "The problem is...",
          "you speak sooo fast...",
          "BUT ALSO SO QUIETLY.",
          "Why???",
          "That's an evil combination for my English listening 😭😭😭",
          "Sometimes I'm literally just:",
          "“huh?”",
          "And then instead of asking you again...",
          "I just answer whatever I think you said.",
          "HAHAHAHA sorry 😭",
          "But seriously, thank you Surin.",
          "I really like your energy.",
          "You made our group way more fun and way less boring.",
          "Good luck with university okayyy.",
          "And maybe stop bullying everyone so much hahaha.",
          "See you again someday~",
          "And oh yeah...",
          "Arman said he misses you.",
          "I'm only delivering the message.",
          "I HAVE NOTHING TO DO WITH THIS 🙏😭",
        ],
      },
    },
  },
  {
    id: "jiheon",
    username: "jiheon",
    code: "score21",
    displayName: "Jiheon",
    messages: {
      15: {
        title: "YOOOO JIHEONNN.",
        content: [
          "I'm STILL not satisfied with our arcade games 😭",
          "First of all...",
          "there's NO WAY my archery score should've been that low.",
          "I still don't accept it.",
          "Second...",
          "you winning that second game was PURE LUCK.",
          "I kept killing myself somehow HAHAHAHA 😭",
          "But racing?",
          "HAHA.",
          "I WON.",
          "So the score is still **2–1**, okay?",
          "Please remember that very clearly.",
          "Next time we meet, we're continuing this.",
          "And I'm gonna make the gap even bigger 😭",
          "Btw, I really like your vibe.",
          "Talking with you just feels really easy.",
          "Whenever I tell you something, even your small reactions make me feel like you're actually listening to me.",
          "I really appreciate that.",
          "Maybe that's why I feel like you're already my best friend hahaha.",
          "I also really enjoyed discussing things with you.",
          "Project stuff, random stuff, whatever.",
          "It's just fun.",
          "Good luck with the military, brooo 🫡",
          "Maybe by the time you finish your military service, I'll already have graduated from university hahaha.",
          "So when we meet again, let's see who changed the most 😭",
          "Take care there, Jiheon.",
          "See you again someday.",
          "And remember...",
          "**2–1.**",
          "Next time I'm winning again hihii~",
        ],
      },
    },
  },
  {
    id: "yunho",
    username: "yunho",
    code: "makanterus",
    displayName: "Yunho",
    messages: {
      15: {
        title: "YUNHOOOO.",
        content: [
          "So apparently...",
          "you're NOT that quiet 😭",
          "At first I was like:",
          "“Wow, Yunho is really calm.”",
          "Quiet.",
          "Chill.",
          "Good boy.",
          "And then slowly...",
          "WHY DID YOU BECOME SO CHEEKY???",
          "😭😭😭",
          "I got fooled hahaha.",
          "And you really love eating too, huh 😭",
          "It's actually such a shame because there are still sooo many Indonesian foods I wanted you to try.",
          "My food list wasn't finished yet.",
          "So yeah...",
          "I guess you have to come back to Indonesia.",
          "No choice 🙏 HEHE.",
          "Good luck with the military too, little brother hahaha.",
          "Don't die 😭😭😭",
          "No but seriously, please stay healthy and take care of yourself there.",
          "And if I ever go to Korea someday, then it's YOUR turn to recommend good food to me.",
          "But remember:",
          "**NO PORK.**",
          "**NO ALCOHOL.**",
          "Don't you dare recommend me something weird 😭",
          "See you again someday, Yunho~",
          "Next time I wanna see if you're still cheeky...",
          "or if you've turned back into quiet Yunho again hahaha.",
        ],
      },
    },
  },
];

export function authenticateRecipient(username: string, code: string) {
  const normalizedUsername = username.trim().toLocaleLowerCase();
  const normalizedCode = code.trim().toLocaleLowerCase();
  return recipients.find(
    (recipient) =>
      recipient.username.toLocaleLowerCase() === normalizedUsername &&
      recipient.code.toLocaleLowerCase() === normalizedCode,
  );
}

export function memoriesForRecipient(recipient: RecipientProfile, language: Language = "en") {
  const personalizedMemories = memories.map((scene) => {
    const personalizedScene = {
      ...scene,
      ...recipient.messages[scene.id],
    };

    return personalizedScene;
  });

  return localizeMemories(personalizedMemories, language, recipient.id).map((scene) => {
    const withName = (value: string) =>
      value.replaceAll("{{name}}", recipient.displayName);

    return {
      ...scene,
      title: withName(scene.title),
      content: scene.content.map(withName),
    };
  });
}
