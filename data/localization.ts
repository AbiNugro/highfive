import type { MemoryScene, Photo } from "./memories";

export type Language = "en" | "ko";

export type InterfaceCopy = {
  languageLabel: string;
  login: {
    archive: string;
    eyebrow: string;
    titleBefore: string;
    teamName: string;
    titleAfter: string;
    intro: string;
    nameLabel: string;
    namePlaceholder: string;
    passwordLabel: string;
    passwordPlaceholder: string;
    button: string;
    error: string;
  };
  story: {
    swipe: string;
    sendToFinish: string;
    scrollHint: string;
    scribble: string;
    progressLabel: (current: number, total: number) => string;
    finalHelp: string;
    gestureHelp: string;
    endingAnnouncement: (title: string) => string;
    memoryAnnouncement: (current: number, title: string) => string;
  };
  guestbook: {
    messageLabel: string;
    emptyError: string;
  };
  finale: {
    galleryLabel: string;
    quit: string;
  };
  audio: {
    unavailable: (title: string) => string;
    play: (title: string) => string;
    mute: (title: string) => string;
  };
};

export const interfaceCopy: Record<Language, InterfaceCopy> = {
  en: {
    languageLabel: "Change language",
    login: {
      archive: "HIGH FIVE MEMORY ARCHIVE",
      eyebrow: "TEAM CHECK-IN · 5/5",
      titleBefore: "Yooo, is this the",
      teamName: "High Five team",
      titleAfter: "? 👀",
      intro: "I made something for you hehe.",
      nameLabel: "Your name",
      namePlaceholder: "e.g. nayeong",
      passwordLabel: "Secret password 👀",
      passwordPlaceholder: "your secret word",
      button: "Let me in",
      error: "Brooo 😭 try again.",
    },
    story: {
      swipe: "swipe · drag",
      sendToFinish: "send to finish",
      scrollHint: "scroll a little ↓",
      scribble: "memories keep moving",
      progressLabel: (current, total) => `Memory ${current} of ${total}`,
      finalHelp:
        "This is the final memory. Swipe right or use the left arrow key to go back, or use the quit button to return to login.",
      gestureHelp:
        "Swipe or drag left and right to move between memories. You can also use the left and right arrow keys.",
      endingAnnouncement: (title) => `Ending: ${title}`,
      memoryAnnouncement: (current, title) => `Memory ${current}: ${title}`,
    },
    guestbook: {
      messageLabel: "Your message",
      emptyError: "Write something first, okay?",
    },
    finale: {
      galleryLabel: "Some of my favorite memories, moving continuously",
      quit: "Quit ↗",
    },
    audio: {
      unavailable: (title) => `${title} is unavailable`,
      play: (title) => `Play ${title}`,
      mute: (title) => `Mute ${title}`,
    },
  },
  ko: {
    languageLabel: "언어 바꾸기",
    login: {
      archive: "HIGH FIVE 추억 보관함",
      eyebrow: "팀원 확인 · 5/5",
      titleBefore: "요오오, 혹시",
      teamName: "High Five 팀",
      titleAfter: " 맞아? 👀",
      intro: "너희를 위해 뭔가 만들어 봤어 ㅎㅎ",
      nameLabel: "이름",
      namePlaceholder: "예: nayeong",
      passwordLabel: "비밀 암호 👀",
      passwordPlaceholder: "우리만 아는 비밀 단어",
      button: "들어가 볼까",
      error: "에이이 😭 다시 해봐.",
    },
    story: {
      swipe: "밀어서 넘기기",
      sendToFinish: "보내면 진짜 끝",
      scrollHint: "조금만 더 내려봐 ↓",
      scribble: "추억은 계속 흘러가",
      progressLabel: (current, total) => `추억 ${current} / ${total}`,
      finalHelp:
        "마지막 추억이야. 오른쪽으로 밀거나 왼쪽 화살표 키를 누르면 돌아갈 수 있고, 나가기 버튼을 누르면 로그인 화면으로 이동해.",
      gestureHelp:
        "좌우로 밀거나 드래그해서 추억을 넘겨 봐. 키보드의 왼쪽과 오른쪽 화살표 키도 사용할 수 있어.",
      endingAnnouncement: (title) => `마지막: ${title}`,
      memoryAnnouncement: (current, title) => `추억 ${current}: ${title}`,
    },
    guestbook: {
      messageLabel: "나에게 남길 말",
      emptyError: "뭐라도 먼저 써줘어어 ㅠㅠ",
    },
    finale: {
      galleryLabel: "우리가 함께한 추억 사진이 천천히 움직이고 있어요",
      quit: "나가기 ↗",
    },
    audio: {
      unavailable: (title) => `${title}을(를) 재생할 수 없어`,
      play: (title) => `${title} 재생하기`,
      mute: (title) => `${title} 소리 끄기`,
    },
  },
};

type SceneTranslation = Pick<MemoryScene, "kicker" | "title" | "content" | "date"> &
  Partial<Pick<MemoryScene, "doodle" | "guestbook" | "finaleText">>;

const koreanScenes: Record<number, SceneTranslation> = {
  1: {
    kicker: "첫 페이지",
    title: "안녀어어엉 {{name}}!!",
    content: [
      "이걸 언제 읽게 될지는 모르겠지만 ㅋㅋㅋ, 우리 함께했던 시간 속 작은 이야기들을 여기 남겨두고 싶었어.",
      "너희를 만나게 돼서 진짜 진짜 좋았어.",
      "진심으로.",
      "너희는 내가 처음 사귄 한국인 친구들이고, 사실 첫 외국인 친구들이기도 해 ㅠㅠ",
      "그러니까... 당연히 이 추억들을 쉽게 잊을 수가 없지.",
      "처음에는 우리가 이렇게 가까워질 거라고 진짜 생각도 못 했어.",
      "그냥 만나서, 한 팀이 되고, 프로그램 끝나면 거기서 끝일 줄 알았거든.",
      "근데 이제는 진짜 너희가 보고 싶다 ㅋㅋㅋ",
    ],
    date: "01 · 다시 안녕",
  },
  2: {
    kicker: "작은 고백",
    title: "사실 더 많이 얘기하고 싶었어 ㅠㅠ",
    content: [
      "솔직히 말하면...",
      "그 3주 동안 사실 너희랑 훨씬 더 많이 얘기하고 싶었어.",
      "물어보고 싶은 것도 진짜 많았고.",
      "그냥 별거 아닌 얘기도 하고, 아무 말이나 막 나누고 싶었어.",
      "근데 가끔은 내가 말을 잘못할까 봐 무서웠어 ㅠㅠ",
      "서로 오해할까 봐.",
      "내가 무슨 말 하는지 너희가 못 알아들을까 봐.",
      "아니면 실수로 너희를 불편하게 하는 말을 할까 봐.",
      "그래서 가끔은 그냥 조용히 웃기만 했어 ㅋㅋㅋ",
      "말하기 싫어서 그런 건 절대 아니야 ㅠㅠ",
      "가끔 내 영어가 그냥 증발해 버렸을 뿐이야.",
    ],
    date: "02 · 솔직히",
    doodle: "흐음...",
  },
  3: {
    kicker: "7월 29일",
    title: "우리가 처음 만난 날",
    content: [
      "우리 7월 29일에 처음 만났지?",
      "그날 진짜 너무 궁금했던 게 기억나.",
      "“나는 누구랑 한 팀이 될까?”",
      "“어떤 사람들일까?”",
      "“우리 잘 지낼 수 있을까?”",
      "그리고 너희를 만났는데...",
      "흐으음.",
      "알고 보니 다들 이상한 애들이더라.",
      "ㅋㅋㅋㅋㅋ 농담이야 ㅠㅠ",
    ],
    date: "03 · 첫 만남",
  },
  4: {
    kicker: "비공식 가족",
    title: "내가 만든 우리 가족관계도",
    content: [
      "너희가 한 가족이라면 역할은 꽤 뻔한 것 같아 ㅋㅋㅋ",
      "나영이는 첫째.",
      "조용하고 차분하지만 사실 누구보다 다들 잘 챙겨줘.",
      "수린이는 둘째.",
      "주요 업무는 모두를 귀찮게 하는 것 ㅠㅠ",
      "그리고 윤호는 막내.",
      "처음에는 제일 조용했지.",
      "**처음에는.**",
      "근데 마지막쯤에는 너도 완전 장난꾸러기가 됐어 ㅠㅠ",
      "나 제대로 속았잖아.",
      "그리고 지헌이는...",
      "왠지 내 형제 같은 느낌은 아니야 ㅋㅋㅋ",
      "항상 옆자리에 앉다가 어느새 제일 친한 친구가 된 반 친구 같은 느낌?",
      "너랑 얘기하고 의견 나누는 게 진짜 좋았어.",
      "왜인지는 모르겠는데, 그냥 너랑 대화하면 정말 편해.",
      "아무튼...",
      "이게 내 공식 가족관계도야.",
      "이의 제기 금지 🙏",
    ],
    date: "04 · 가족관계도",
  },
  5: {
    kicker: "조금 진지한 얘기",
    title: "사실 이 일 때문에 정말 미안했어",
    content: [
      "너희가 모르는 사람들이랑 놀러 갔다고 말했던 거 기억나?",
      "음...",
      "그 얘기를 우리 운영진한테 했어.",
      "그리고 우리 운영진이 너희 운영진한테도 말했더라고.",
      "그걸 알고 나서 나는 이랬어:",
      "“아... 큰일 났다.”",
      "ㅠㅠ",
      "너희가 혼날까 봐 무서웠어.",
      "아니면 무슨 벌이라도 받을까 봐.",
      "근데 내가 제일 무서웠던 건...",
      "너희가 나한테 화내는 거였어.",
      "막 이런 식으로:",
      "“Abi 완전 고자질쟁이네 ㅠㅠ”",
      "ㅋㅋㅋㅋㅋ",
      "그날 진짜 이 생각을 엄청 많이 했어.",
      "그 일 때문에 우리 사이가 어색해질까 봐 무서웠거든.",
    ],
    date: "05 · 미안했던 일",
    doodle: "앗",
  },
  6: {
    kicker: "일단 내 말 좀 들어봐",
    title: "근데 진짜 내 말부터 들어줘 ㅠㅠ",
    content: [
      "너희를 고자질하려던 건 절대 아니었어 ㅠㅠ",
      "너희가 인도네시아에 오기 전부터 교수님이랑 운영진이 계속 우리한테 말했거든:",
      "“한국 친구들을 잘 챙겨 주세요.”",
      "예전에도 안 좋은 일이 몇 번 있었다고 했어.",
      "그래서 너희가 막 알게 된 사람들이랑 어딘가 갔다고 했을 때...",
      "걱정됐어.",
      "진짜 많이.",
      "계속 이런 생각만 들었어:",
      "“혹시 무슨 일 생기면 어떡하지?”",
      "너희한테 진짜 무슨 일이 생기면 내가 너무 죄책감 들 것 같았거든.",
      "그래서 말했던 거야.",
      "내가 처리한 방식이 제일 좋은 방법은 아니었을 수도 있어.",
      "그리고 그 일 때문에 화났거나 불편했다면...",
      "진짜 미안해.",
      "그냥 너희가 걱정됐어 ㅠㅠ",
      "그게 다야.",
    ],
    date: "06 · 걱정",
    doodle: "내 말 들어봐",
  },
  7: {
    kicker: "제일 놀랐던 순간",
    title: "그리고... 내 생일 ㅠㅠ",
    content: [
      "아 이건 진짜.",
      "너희가 어떻게 내 생일을 기억했는지 아직도 모르겠어 ㅠㅠ",
      "그리고 월요일에 진짜 서프라이즈까지 준비했다고???",
      "10분만 기다리라고 했을 때 나는 진짜 아무 의심도 안 했어.",
      "그냥 이런 생각만 했지:",
      "“왜 내가 10분을 기다려야 하지 ㅠㅠ”",
      "우리 Elsa도 데리러 가야 했잖아, 맞지?",
      "그래서 나는 진짜 아무것도 몰랐어.",
      "그러다 너희가 내 생일 서프라이즈를 준비하고 있었다는 걸 알았고...",
      "내 머릿속은 그냥:",
      "잠깐.",
      "뭐라고???",
      "나를 위해서???",
      "ㅠㅠㅠ",
    ],
    date: "07 · 서프라이즈",
    doodle: "10분",
  },
  8: {
    kicker: "그때 그 감정들",
    title: "나 진짜 울 뻔했어 ㅠㅠ",
    content: [
      "그 순간 기분이 진짜 이상했어.",
      "행복했냐고?",
      "응.",
      "슬펐냐고?",
      "응.",
      "감동했냐고?",
      "응.",
      "놀랐냐고?",
      "그것도 완전 응 ㅠㅠ",
      "모든 감정이 한꺼번에 섞여 있었어.",
      "왜냐하면 솔직히...",
      "내 생일을 그렇게 축하받은 건 처음이었거든.",
      "그래서 내 반응이 조금 이상해 보였을 수도 있어 ㅋㅋㅋ",
      "기쁘지 않아서 그런 게 아니야.",
      "진짜 정말 기뻤어.",
      "그냥 뭘 해야 할지 몰랐을 뿐이야 ㅠㅠ",
      "‘고마워’라는 말만으로는 부족한 것 같고.",
      "그렇다고 울기엔 부끄럽고.",
      "그래서 그냥...",
      "시스템이 멈춘 사람처럼 가만히 서 있었어 ㅠㅠ",
    ],
    date: "08 · 울 뻔함",
    doodle: "ㅠㅠ",
  },
  9: {
    kicker: "너희 모두에게",
    title: "정말 고마워어어",
    content: [
      "그 일에 내가 어떻게 보답해야 할지 아직도 모르겠어.",
      "진짜로.",
      "그냥 정말 정말 정말 고맙다는 말밖에는 못 하겠다.",
      "너희가 어디를 가든 항상 좋은 사람들을 만나면 좋겠어.",
      "대학생활도 다 잘 풀렸으면 좋겠고.",
      "군대 가는 친구들은 꼭 몸조심하고.",
      "그리고 그냥...",
      "삶이 너희한테 늘 다정했으면 좋겠어.",
      "너희가 나한테 정말 잘해 줬으니까.",
      "다른 사람들도 너희에게 똑같이 잘해 줬으면 좋겠어.",
      "그게 다야.",
      "나 이런 감정적인 말 진짜 못 해 ㅠㅠ",
    ],
    date: "09 · 고마워",
    doodle: "고마워",
  },
  10: {
    kicker: "우리 프로젝트",
    title: "우리 프로젝트 얘기인데...",
    content: [
      "아 맞다, 내가 프로젝트를 거의 혼자 다 한 것처럼 보였다면 미안해 ㅠㅠ",
      "가끔 너희가 이렇게 생각할까 봐 걱정됐어:",
      "“그럼 우리는 뭘 해야 하는 거야???”",
      "ㅋㅋㅋㅋㅋ",
      "너희가 참여하는 게 싫어서 그런 건 절대 아니야.",
      "오히려 내가 너희를 충분히 참여시키지 못했어.",
      "그냥 내가 IoT에 너무 신나 버렸어 ㅠㅠ",
      "나도 이런 프로젝트를 직접 만져보는 게 처음이었거든.",
      "그래서 부품 하나가 드디어 작동할 때마다 이랬어:",
      "“잠깐, 이게 된다고???”",
      "그리고 바로:",
      "“이것도 추가하면 어떨까?”",
      "“저건?”",
      "“서보 모터도 넣어 볼까?”",
      "“센서 하나 더?”",
      "ㅠㅠㅠ",
      "그러고는 그냥 계속 만들어 버렸어.",
      "아무튼...",
      "미안해 얘들아 ㅋㅋㅋ",
      "그래도 걱정하지 마, 나는 진짜 재밌게 했어.",
    ],
    date: "10 · 프로젝트 모드",
  },
  11: {
    kicker: "그 다리 사건",
    title: "그래도 그 다리가 제일 웃겼어",
    content: [
      "우리 프로젝트 생각만 하면...",
      "난 항상 **그 다리**가 떠올라 ㅠㅠ",
      "“자동으로 열리게 하면 어때?”",
      "“근데 누가 아직 다 안 건넜으면?”",
      "ㅠㅠㅠ",
      "우리는 왜 그 조그만 다리를 국가 비상사태처럼 심각하게 토론한 거야???",
      "ㅋㅋㅋㅋㅋ",
      "근데 솔직히 재밌었어.",
      "그렇게 서로 의견 내고 토론하는 시간이 진짜 좋았어.",
      "이제 생각하면 그냥 웃겨.",
      "그 작은 다리 하나가 너무 많은 드라마를 만들었어 ㅠㅠ",
    ],
    date: "11 · 그 다리",
  },
  12: {
    kicker: "3주",
    title: "3주가 왜 이렇게 빨리 지나간 거야??",
    content: [
      "프로그램 시작 전에는 3주가 엄청 길 것 같았어.",
      "진짜로.",
      "나는 이랬거든:",
      "“와... 무려 3주나.”",
      "근데 너희랑 그 시간을 보내니까...",
      "왜 이렇게 빨리 끝난 거야 ㅠㅠ",
      "이제 막 서로 편해지기 시작했고.",
      "이제 막 덜 어색해지기 시작했고.",
      "이제 막 장난도 더 많이 치기 시작했는데.",
      "그러다 갑자기...",
      "너희가 벌써 집에 갈 시간이 됐더라.",
      "이제는 아침마다 ‘안녕’이라고 해 주는 사람도 없고.",
      "더는 이런 말도 없네:",
      "“내일 봐!”",
      "그때는 그 말들이 너무 당연했는데.",
      "지금은 그 말이 조금 그립다 ㅋㅋㅋ",
    ],
    date: "12 · 너무 빨라",
    doodle: "3주",
  },
  13: {
    kicker: "사람은 만나고 또 떠나고",
    title: "사람은 정말 왔다가 가는구나",
    content: [
      "이제 우리 모두 다시 각자의 삶으로 돌아가겠지.",
      "대학교.",
      "군대.",
      "각자 할 일로 바쁘게 지내고.",
      "아마 천천히 연락도 줄어들 수 있어.",
      "솔직히...",
      "그건 자연스러운 일이야.",
      "괜찮아.",
      "근데.",
      "다시 모르는 사이가 되지는 말자 ㅠㅠ",
      "언젠가 내가 너희 스토리에 답장했는데 너희가 이러면:",
      "“누구세요?”",
      "진짜 가만 안 둔다.",
      "ㅋㅋㅋㅋㅋ",
      "적어도 이것만은 기억해 줘:",
      "“아아아 Abi... 그중에 제일 잘생긴 애.”",
      "ㅋㅋㅋ 😎",
      "그거면 충분해.",
    ],
    date: "13 · 낯선 사람 금지",
    doodle: "추신",
  },
  14: {
    kicker: "진짜 마지막으로",
    title: "마지막으로 한 가지만...",
    content: [
      "같이 있는 동안 내가 너희를 귀찮게 한 적이 있다면 미안해.",
      "기분 나쁜 말을 한 적이 있다면 그것도 미안하고.",
      "가끔 내가 재미없었을 수도 있고.",
      "너무 조용했을 수도 있고.",
      "내 일에만 너무 빠져 있었을 수도 있어.",
      "나도 모르게 너희에게 상처 주는 말이나 행동을 했다면...",
      "정말 미안해.",
      "나도 아직 배우는 게 많아.",
      "그래도 솔직히, 너희를 만나게 돼서 진짜 너무 행복했어.",
      "딱 3주였어.",
      "겨우 3주.",
      "근데 그 짧은 시간이 벌써 너희를 그리워하기엔 충분했나 봐 ㅠㅠ",
      "아 왜 이렇게 점점 슬퍼지는 거야 ㅋㅋㅋ",
      "자, 이제 그만.",
      "나는 ‘안녕’이라고 말하고 싶지 않아.",
      "다시는 못 만날 것 같은 느낌이잖아.",
      "그러니까...",
      "그냥 **다시 만나자**고 하자.",
      "언제가 될지는 모르고.",
      "어디가 될지도 모르지만.",
      "그래도 언젠가는 꼭 다시 만나야 해.",
      "나 잊지 마.",
      "진심이야 ㅠㅠ",
    ],
    date: "14 · 다시 만나",
    doodle: "다시 만나",
  },
  15: {
    kicker: "너만을 위한 말",
    title: "너에게 남기는 작은 메시지",
    content: ["이 페이지는 이 앨범을 연 사람에 따라 달라져."],
    date: "15 · 너만을 위해",
    doodle: "너에게",
  },
  16: {
    kicker: "아무 말이나",
    title: "아무 말이나 남겨 줘... 👀",
    content: [
      "하고 싶은 말 아무거나 써 줘.",
      "메시지도 좋고, 갑자기 떠오른 생각도 좋고, 그냥 ‘안녕’만 해도 돼 ㅋㅋㅋ",
      "그러고 나면 마법이 일어날 거야 ✨",
    ],
    date: "16 · 네 차례",
    doodle: "말해 줘!",
    guestbook: {
      placeholder: "아무 말이나 남겨 줘어어...",
      buttonLabel: "보내기 →",
      successTitle: "야아아, 고마워어 ♡",
      successContent: [],
    },
  },
  17: {
    kicker: "마지막으로 한 번 더",
    title: "모든 순간, 정말 고마워",
    content: ["함께 웃고, 떠들고, 추억을 만들어 줘서 ♡"],
    date: "17 · 소중한 추억들",
    finaleText: [
      "이 추억의 한 부분이 되어 줘서 고마워.",
      "언젠가, 어딘가에서 꼭 다시 만나자 🤍",
    ],
  },
};

const koreanRecipientMessages: Record<string, Record<number, Pick<MemoryScene, "title" | "content">>> = {
  nayeong: {
    15: {
      title: "나여어어엉~",
      content: [
        "담배 좀 덜 피워어어, 건강에 안 좋아 ㅋㅋㅋ",
        "농담이야...",
        "음...",
        "완전 농담은 아닐지도 ㅠㅠ",
        "대학생활도 파이팅!",
        "언젠가 꼭 선생님이 돼서 많은 사람들에게 도움을 줄 수 있으면 좋겠어.",
        "좋은 선생님이 되어야 해.",
        "학생들한테 너무 무섭게 하지는 말고 ㅋㅋㅋ",
        "애들이 불쌍하잖아 ㅠㅠ",
        "너를 알게 돼서 진짜 좋았어.",
        "넌 정말 조용하고 차분하지만, 주변 사람들을 진심으로 잘 챙겨 주는 것 같아.",
        "나는 리더 역할이 너랑 정말 잘 어울린다고 생각해.",
        "그리고 MBTI도 같아서 가끔 이런 생각이 들어:",
        "“흐음... 어쩌면 우리 은근 비슷한 점이 있나?”",
        "ㅋㅋㅋㅋㅋ",
        "진짜인지는 나도 모르겠어 ㅠㅠ",
        "그리고 나 잊으면 안 돼에에.",
        "나중에 우리가 자주 연락하지 않더라도, 내 이름을 보고 절대 이렇게 생각하지 마:",
        "“이 사람 누구였지?”",
        "진짜 경고한다 ㅠㅠ",
        "그리고 더 많이 챙겨 주지 못해서 미안해.",
        "앞으로 하는 일 전부 잘됐으면 좋겠어.",
        "너 자신도 꼭 잘 챙기고.",
        "언젠가 다시 만나자, 나영아~",
        "다시 만날 때는 진짜 선생님이 되어 있으려나 🫡",
      ],
    },
  },
  surin: {
    15: {
      title: "수리이이인 ㅠㅠ",
      content: [
        "너는 왜 그렇게 사람을 약 올려 ㅋㅋㅋ",
        "진짜로.",
        "너 조심해.",
        "인도네시아에서는 복수를 못 했지만...",
        "언젠가 다시 만나면 그동안 당한 거 **전부** 복수할 거야 ㅠㅠ",
        "아 맞다, 우리가 얘기할 때 가끔 내 대답이 네 말이랑 전혀 상관없었던 것도 미안해.",
        "나 듣고는 있었어 진짜야 ㅠㅠ",
        "문제는...",
        "네가 말을 너어어무 빨리 하는데...",
        "목소리는 또 너무 작아.",
        "왜 그러는 거야???",
        "내 영어 듣기에는 최악의 조합이야 ㅠㅠㅠ",
        "가끔 나는 진짜 그냥:",
        "“응...?”",
        "그러고 다시 물어보는 대신...",
        "내가 알아들은 것 같은 말에 그냥 아무 대답이나 했어.",
        "ㅋㅋㅋㅋㅋ 미안 ㅠㅠ",
        "그래도 진짜 고마워, 수린아.",
        "난 네 에너지가 정말 좋아.",
        "네 덕분에 우리 팀이 훨씬 재밌었고 하나도 지루하지 않았어.",
        "대학생활도 파이팅이야아아.",
        "그리고 이제 모두를 조금만 덜 괴롭혀 ㅋㅋㅋ",
        "언젠가 다시 만나자~",
        "아, 그리고...",
        "Arman이 네가 보고 싶대.",
        "나는 그냥 전달만 하는 거야.",
        "나랑은 진짜 아무 상관 없어 🙏ㅠㅠ",
      ],
    },
  },
  jiheon: {
    15: {
      title: "요오오오 지허어어언.",
      content: [
        "나 아직도 우리 오락실 게임 결과 인정 못 해 ㅠㅠ",
        "일단...",
        "내 양궁 점수가 그렇게 낮을 리가 없어.",
        "아직도 못 받아들이겠어.",
        "그리고 두 번째...",
        "네가 두 번째 게임에서 이긴 건 그냥 완전 운이었어.",
        "나는 왜 계속 나 혼자 죽고 있었던 거야 ㅋㅋㅋㅋㅋ ㅠㅠ",
        "근데 레이싱은?",
        "하하.",
        "내가 이겼지.",
        "그러니까 아직 점수는 **2–1**이야, 알겠지?",
        "아주 정확하게 기억해 둬.",
        "다음에 만나면 이어서 하는 거다.",
        "그때는 점수 차를 더 벌려 줄게 ㅠㅠ",
        "근데 진짜 네 분위기가 좋아.",
        "너랑 얘기하면 그냥 정말 편해.",
        "내가 무슨 말을 해도 작은 반응 하나하나가 진짜 내 얘기를 듣고 있다는 느낌을 줬어.",
        "그게 정말 고마웠어.",
        "그래서인지 벌써 네가 내 베스트 프렌드처럼 느껴지는 것 같아 ㅋㅋㅋ",
        "너랑 이런저런 얘기 나누는 것도 정말 재밌었어.",
        "프로젝트 얘기든, 아무 말이든, 뭐든지.",
        "그냥 재밌어.",
        "군대도 잘 다녀와, brooo 🫡",
        "네가 전역할 때쯤이면 나는 벌써 대학을 졸업했을지도 몰라 ㅋㅋㅋ",
        "그러니까 다시 만날 때 누가 제일 많이 변했는지 보자 ㅠㅠ",
        "거기서 몸조심해, 지헌아.",
        "언젠가 다시 만나자.",
        "그리고 기억해...",
        "**2–1.**",
        "다음에도 내가 이길 거야 히히~",
      ],
    },
  },
  yunho: {
    15: {
      title: "윤호오오오.",
      content: [
        "그러니까 결론은...",
        "너 전혀 조용한 애 아니더라 ㅠㅠ",
        "처음에는 내가 이랬어:",
        "“와, 윤호 진짜 차분하다.”",
        "조용하고.",
        "느긋하고.",
        "착한 아이인 줄 알았는데.",
        "조금씩 시간이 지나니까...",
        "왜 그렇게 장난꾸러기가 된 거야???",
        "ㅠㅠㅠ",
        "나 완전 속았잖아 ㅋㅋㅋ",
        "그리고 너 진짜 먹는 것도 좋아하더라 ㅠㅠ",
        "아직 먹여 보고 싶었던 인도네시아 음식이 너어어무 많아서 진짜 아쉬워.",
        "내 음식 리스트 아직 안 끝났어.",
        "그러니까...",
        "너 다시 인도네시아에 와야겠다.",
        "선택권 없어 🙏 헤헤.",
        "군대도 잘 다녀와, 막내야 ㅋㅋㅋ",
        "죽으면 안 돼 ㅠㅠㅠ",
        "아니 진짜로, 꼭 건강하고 거기서 몸 잘 챙겨.",
        "그리고 내가 언젠가 한국에 가면 그때는 **네가** 맛있는 음식 추천해 줘야 해.",
        "근데 기억해:",
        "**돼지고기 안 돼.**",
        "**술도 안 돼.**",
        "이상한 거 추천할 생각은 하지도 마 ㅠㅠ",
        "언젠가 다시 만나자, 윤호야~",
        "다음에 볼 때도 여전히 장난꾸러기인지...",
        "아니면 다시 조용한 윤호로 돌아갔는지 보고 싶다 ㅋㅋㅋ",
      ],
    },
  },
};

const koreanPhotoCopy = new Map<string, Pick<Photo, "alt" | "caption">>([
  ["photo-1507525428034-b723cf961d3e", { alt: "잔잔한 바닷가의 파도", caption: "바람, 파도, 그리고 우리 이야기" }],
  ["photo-1490750967868-88aa4486c946", { alt: "오후의 작은 꽃들", caption: "조그마한 추억 하나" }],
  ["photo-1500530855697-b586d89ba3ee", { alt: "산 뒤로 지는 노을", caption: "따뜻했던 오후" }],
  ["photo-1500534314209-a25ddb2bd429", { alt: "탁 트인 풍경 속 긴 길", caption: "지도는 없어도 돼" }],
  ["photo-1528605248644-14dd04022da1", { alt: "한 테이블에 모인 친구들", caption: "제일 시끄러운 테이블" }],
  ["photo-1529156069898-49953e39b3ac", { alt: "함께 웃고 있는 친구들", caption: "멀쩡한 사진은 없어" }],
  ["photo-1530103862676-de8c9debad1d", { alt: "파티에 걸린 풍선들", caption: "깜짝 파티" }],
  ["photo-1529333166437-7750a6dd5a70", { alt: "나란히 걷는 친구들", caption: "같은 방향으로" }],
]);

function localizePhoto(photo: Photo, language: Language): Photo {
  if (language === "en") return photo;
  const photoId = [...koreanPhotoCopy.keys()].find((id) => photo.src.includes(id));
  return photoId ? { ...photo, ...koreanPhotoCopy.get(photoId) } : photo;
}

export function localizePhotos(photos: Photo[], language: Language): Photo[] {
  return photos.map((photo) => localizePhoto(photo, language));
}

export function localizeMemories(
  scenes: MemoryScene[],
  language: Language,
  recipientId?: string,
): MemoryScene[] {
  const recipientMessages =
    language === "ko" && recipientId ? koreanRecipientMessages[recipientId] : undefined;

  return scenes.map((scene) => {
    const translatedScene = language === "ko" ? koreanScenes[scene.id] : undefined;
    const personalizedScene = recipientMessages?.[scene.id];

    return {
      ...scene,
      ...translatedScene,
      ...personalizedScene,
      photos: localizePhotos(scene.photos, language),
    };
  });
}
