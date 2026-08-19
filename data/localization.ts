import type { MemoryScene, Photo } from "./memories";

export type Language = "en" | "ko";

export type InterfaceCopy = {
  languageLabel: string;
  login: {
    loading: string;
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
    finaleButton: string;
    error: string;
  };
  story: {
    logout: string;
    backToLogin: string;
    swipe: string;
    sendToFinish: string;
    scrollHint: string;
    scribble: string;
    progressLabel: (current: number, total: number) => string;
    publicFinalHelp: string;
    finalHelp: string;
    gestureHelp: string;
    endingAnnouncement: (title: string) => string;
    memoryAnnouncement: (current: number, title: string) => string;
  };
  guestbook: {
    messageLabel: string;
    emptyError: string;
    sendError: string;
  };
  finale: {
    galleryLabel: string;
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
      loading: "Opening the memory archive...",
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
      finaleButton: "See our memories",
      error: "Brooo 😭 try again.",
    },
    story: {
      logout: "Log out",
      backToLogin: "Back to login",
      swipe: "swipe · drag",
      sendToFinish: "send to finish",
      scrollHint: "scroll a little ↓",
      scribble: "memories keep moving",
      progressLabel: (current, total) => `Memory ${current} of ${total}`,
      publicFinalHelp:
        "This is the public memory gallery. Use the back button to return to login.",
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
      sendError: "It didn't send 😭 try again.",
    },
    finale: {
      galleryLabel: "Some of my favorite memories, moving continuously",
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
      loading: "추억 보관함을 여는 중...",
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
      finaleButton: "우리의 추억 보기",
      error: "에이이 😭 다시 해봐.",
    },
    story: {
      logout: "로그아웃",
      backToLogin: "로그인으로 돌아가기",
      swipe: "밀어서 넘기기",
      sendToFinish: "보내면 진짜 끝",
      scrollHint: "조금만 더 내려봐 ↓",
      scribble: "추억은 계속 흘러가",
      progressLabel: (current, total) => `추억 ${current} / ${total}`,
      publicFinalHelp:
        "공개 추억 갤러리야. 로그인 화면으로 돌아가려면 뒤로 가기 버튼을 눌러 줘.",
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
      sendError: "전송이 안 됐어 ㅠㅠ 다시 해봐.",
    },
    finale: {
      galleryLabel: "우리가 함께한 추억 사진이 천천히 움직이고 있어요",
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

const koreanPhotoCopy = new Map<string, Pick<Photo, "alt" | "caption">>([
  ["/photos/login/login-01.webp", { alt: "High Five 팀이 함께 찍은 거울 셀카", caption: "우리의 거울 셀카" }],
  ["/photos/login/login-02.webp", { alt: "교실에서 함께 생일을 축하하는 친구들", caption: "생일 서프라이즈" }],
  ["/photos/login/login-03.webp", { alt: "High Five 프로젝트와 이름표, 3등 상장", caption: "우리 진짜 해냈다" }],
  ["/photos/finale/memory-01.webp", { alt: "교실 테이블에 둘러앉아 셀카를 찍는 친구들" }],
  ["/photos/finale/memory-02.webp", { alt: "교실 테이블에 모여 함께 웃는 팀원들" }],
  ["/photos/finale/memory-03.webp", { alt: "교실에서 함께 포즈를 취한 프로그램 참가자들" }],
  ["/photos/finale/memory-04.webp", { alt: "영화관 좌석에 나란히 앉은 친구들" }],
  ["/photos/finale/memory-05.webp", { alt: "식당에서 함께 식사하는 친구들" }],
  ["/photos/finale/memory-06.webp", { alt: "나무 다리 위에서 함께 포즈를 취한 친구들" }],
  ["/photos/finale/memory-07.webp", { alt: "다 함께 즐겁게 찍은 단체 셀카" }],
  ["/photos/finale/memory-08.webp", { alt: "저녁 식사를 위해 한 테이블에 모인 친구들" }],
  ["/photos/finale/memory-09.webp", { alt: "교실 테이블에 둘러앉아 시간을 보내는 친구들" }],
  ["/photos/finale/memory-10.webp", { alt: "음식이 놓인 긴 테이블 주위에서 웃는 친구들" }],
  ["/photos/finale/memory-11.webp", { alt: "행사 무대에서 포즈를 취한 World Friends Korea 참가자들" }],
  ["/photos/finale/memory-12.webp", { alt: "바닥에 둘러앉아 프로젝트를 함께 만드는 팀원들" }],
  ["/photos/finale/memory-13.webp", { alt: "3등 상장을 들고 기뻐하는 팀원들" }],
  ["/photos/finale/memory-14.webp", { alt: "프로젝트와 상장 옆에서 함께 포즈를 취한 팀원들" }],
  ["/photos/finale/memory-15.webp", { alt: "프로젝트 옆에서 하이파이브 포즈를 취한 팀원들" }],
  ["/photos/finale/memory-16.webp", { alt: "상장을 들고 함께 셀카를 찍는 친구들" }],
  ["/photos/finale/memory-17.webp", { alt: "행사장에서 수상 결과를 보여 주는 팀원들" }],
  ["/photos/finale/memory-18.webp", { alt: "라디오 스튜디오 안에서 함께 포즈를 취한 친구들" }],
  ["/photos/finale/memory-19.webp", { alt: "강당 계단에서 하이파이브 포즈를 취한 친구들" }],
  ["/photos/finale/memory-20.webp", { alt: "강당 계단에서 카메라 쪽으로 손을 뻗은 친구들" }],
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
): MemoryScene[] {
  return scenes.map((scene) => {
    const translatedScene = language === "ko" ? koreanScenes[scene.id] : undefined;

    return {
      ...scene,
      ...translatedScene,
      photos: localizePhotos(scene.photos, language),
    };
  });
}
