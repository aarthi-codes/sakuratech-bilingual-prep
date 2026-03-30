import { QuizQuestion } from './types';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // --- VOCABULARY (Lessons 26-50) ---
  {
    id: 1,
    category: 'Vocabulary',
    question: {
      en: "Which word means 'to attend' or 'to participate' (e.g., in a meeting)?",
      jp: "「会議（かいぎ）に（　　）」の（　　）に入（はい）る言葉（ことば）は何ですか？"
    },
    options: {
      en: ["Attend / Participate", "Look for", "Be late", "Take out"],
      jp: ["出席（しゅっせき）します", "探（さが）します", "遅（おく）れます", "出（だ）します"]
    },
    correctIndex: 0,
    explanation: {
      en: "Minna No Nihongo Lesson 26: 'Shusseki-shimasu' means to attend. Note: 'Sanka-shimasu' is also common.",
      jp: "みんなの日本語（にほんご）第（だい）26課（か）：「出席（しゅっせき）します」は会議（かいぎ）などに参加（さんか）するときに使（つか）います。"
    }
  },
  {
    id: 2,
    category: 'Vocabulary',
    question: {
      en: "What is the word for 'garbage' or 'trash'?",
      jp: "「（　　）を捨（す）てます」の（　　）に入（はい）る言葉（ことば）は何ですか？"
    },
    options: {
      en: ["Place", "Garbage", "Tool", "Gas"],
      jp: ["場所（ばしょ）", "ごみ", "道具（どうぐ）", "ガス"]
    },
    correctIndex: 1,
    explanation: {
      en: "Lesson 26: 'Gomi' is the general term for trash. 'Gomi o sutemasu' means to throw away trash.",
      jp: "第（だい）26課（か）：「ごみ」は捨（す）てるものです。「ごみを捨（す）てます」と言（い）います。"
    }
  },
  {
    id: 3,
    category: 'Vocabulary',
    question: {
      en: "What does '運動（うんどう）します' mean?",
      jp: "「運動（うんどう）します」の意味（いみ）は何（なん）ですか。"
    },
    options: {
      en: ["To take a nap", "To exercise", "To drive", "To cook"],
      jp: ["昼寝（ひるね）します", "運動（うんどう）します", "運転（うんてん）します", "料理（りょうり）します"]
    },
    correctIndex: 1,
    explanation: {
      en: "Lesson 26: '運動（うんどう）します' means to exercise or work out.",
      jp: "第（だい）26課（か）：『運動（うんどう）します』は、体（からだ）を動（うご）かすことです。"
    }
  },
  {
    id: 4,
    category: 'Vocabulary',
    question: {
      en: "Choose the correct word for 'To succeed'.",
      jp: "「成功（せいこう）します」を選（えら）んでください。"
    },
    options: {
      en: ["To fail", "To succeed", "To try", "To quit"],
      jp: ["失敗（しっぱい）します", "成功（せいこう）します", "試（ため）します", "辞（や）めます"]
    },
    correctIndex: 1,
    explanation: {
      en: "Lesson 27: '成功（せいこう）します' means to succeed.",
      jp: "第（だい）27課（か）：『成功（せいこう）します』は、うまくいった時（とき）に使（つか）います。"
    }
  },
  {
    id: 5,
    category: 'Vocabulary',
    question: {
      en: "What does '連絡（れんらく）します' mean?",
      jp: "「連絡（れんらく）します」の意味（いみ）は何（なん）ですか。"
    },
    options: {
      en: ["To contact", "To forget", "To remember", "To study"],
      jp: ["連絡（れんらく）します", "忘（わす）れます", "覚（おぼ）えます", "勉強（べんきょう）します"]
    },
    correctIndex: 0,
    explanation: {
      en: "Lesson 28: '連絡（れんらく）します' means to get in touch or contact someone.",
      jp: "第（だい）28課（か）：『連絡（れんらく）します』は、誰（だれ）かに伝（つた）えることです。"
    }
  },
  // --- GRAMMAR (Potential, Conditional, etc.) ---
  {
    id: 6,
    category: 'Grammar',
    question: {
      en: "Which is the correct potential form (can eat) of 'Tabemasu'?",
      jp: "「食（た）べます」の可能形（かのうけい）はどれですか？"
    },
    options: {
      en: ["Taberu", "Taberaremasu", "Taberu", "Tabesasaseru"],
      jp: ["食（た）べる", "食（た）べられます", "食（た）べる", "食（た）べさせます"]
    },
    correctIndex: 1,
    explanation: {
      en: "Lesson 27: For Group 2 verbs (Ichidan), replace -masu with -raremasu for the potential form.",
      jp: "第（だい）27課（か）：2グループの動詞（どうし）は「〜ます」を「〜られます」に変（か）えて可能形（かのうけい）を作（つく）ります。"
    }
  },
  {
    id: 7,
    category: 'Grammar',
    question: {
      en: "Choose the correct conditional form (if it rains) of 'Furimasu'.",
      jp: "「雨（あめ）が（　　）、ピクニックに行（い）きません」の（　　）に入（はい）る言葉（ことば）は何ですか？"
    },
    options: {
      en: ["Fureba", "Furu", "Futtara", "Fureba"],
      jp: ["降（ふ）れば", "降（ふ）る", "降（ふ）ったら", "降（ふ）れば"]
    },
    correctIndex: 0,
    explanation: {
      en: "Lesson 35: The '-ba' conditional form for Group 1 verbs is formed by changing the 'u' sound to 'e' + 'ba'.",
      jp: "第（だい）35課（か）：1グループの動詞（どうし）は「う段（だん）」を「え段（だん）」に変（か）えて「ば」を付（つ）けます。"
    }
  },
  {
    id: 8,
    category: 'Grammar',
    question: {
      en: "Which is the humble form (Kenjougo) of 'Ikimasu' (to go)?",
      jp: "「行（い）きます」の謙譲語（けんじょうご）はどれですか？"
    },
    options: {
      en: ["Mairimasu", "Irasshaimasu", "Oide-ni-narimasu", "Ikaremasu"],
      jp: ["参（まい）ります", "いらっしゃいます", "おいでになります", "行（い）かれます"]
    },
    correctIndex: 0,
    explanation: {
      en: "Lesson 50: 'Mairimasu' is the humble equivalent of 'Ikimasu' and 'Kimasu'.",
      jp: "第（だい）50課（か）：「参（まい）ります」は「行（い）く」「来（く）る」の謙譲語（けんじょうご）です。"
    }
  },
  {
    id: 9,
    category: 'Grammar',
    question: {
      en: "Which is the correct Causative form of '行（い）きます'?",
      jp: "「行（い）きます」の使役形（しえきけい）はどれですか。"
    },
    options: {
      en: ["Ikaseru", "Ikareru", "Ikaseru", "Ikaseru"],
      jp: ["行（い）かせる", "行（い）かれる", "行（い）かせる", "行（い）かせる"]
    },
    correctIndex: 0,
    explanation: {
      en: "Causative Form (Group 1): Change the last vowel to 'a' and add 'seru'.",
      jp: "使役形（しえきけい）（第（だい）1グループ）：最後（さいご）の音（おと）を『あ』段（だん）に変（か）えて『せる』を付（つ）けます。"
    }
  },
  // --- KANJI ---
  {
    id: 10,
    category: 'Kanji',
    question: {
      en: "What is the reading of the kanji '計画'?",
      jp: "「計画（　　）」の読（よ）み方（かた）は何ですか？"
    },
    options: {
      en: ["Keikaku", "Keiga", "Kaikaku", "Kekka"],
      jp: ["けいかく", "けいが", "かいかく", "けっか"]
    },
    correctIndex: 0,
    explanation: {
      en: "Kanji: 計 (Measure) + 画 (Picture/Plan) = Keikaku (Plan).",
      jp: "漢字（かんじ）：計（けい）＋画（かく）＝計画（けいかく）。"
    }
  },
  {
    id: 11,
    category: 'Kanji',
    question: {
      en: "What does the kanji '道具' mean?",
      jp: "「道具（どうぐ）」の意味（いみ）は何ですか？"
    },
    options: {
      en: ["Tool", "Furniture", "Machine", "Vehicle"],
      jp: ["道具（どうぐ）", "家具（かぐ）", "機械（きかい）", "乗り物（のりもの）"]
    },
    correctIndex: 0,
    explanation: {
      en: "Kanji: 道 (Way) + 具 (Tool) = Dougu (Tool/Equipment).",
      jp: "漢字（かんじ）：道（みち）＋具（ぐ）＝道具（どうぐ）。"
    }
  },
  {
    id: 12,
    category: 'Kanji',
    question: {
      en: "What is the reading of '病院'?",
      jp: "「病院（びょういん）」の読（よ）み方（かた）は何（なん）ですか。"
    },
    options: {
      en: ["Biyouin", "Byouin", "Byouin", "Byouin"],
      jp: ["びよういん", "びょういん", "びょういん", "びょういん"]
    },
    correctIndex: 1,
    explanation: {
      en: "病院（びょういん） means 'Hospital'.",
      jp: "病院（びょういん）は、病気（びょうき）の時（とき）に行（い）く場所（ばしょ）です。"
    }
  },
  {
    id: 13,
    category: 'Kanji',
    question: {
      en: "Choose the correct Kanji for 'To drink' (Nomu).",
      jp: "「飲（の）む」の漢字（かんじ）を選（えら）んでください。"
    },
    options: {
      en: ["食（た）べる", "飲（の）む", "読（よ）む", "休（やす）む"],
      jp: ["食（た）べる", "飲（の）む", "読（よ）む", "休（やす）む"]
    },
    correctIndex: 1,
    explanation: {
      en: "飲（の）む is the Kanji for 'to drink'.",
      jp: "飲（の）むは、水（みず）やお茶（ちゃ）などを飲（の）む時（とき）の漢字（かんじ）です。"
    }
  },
  {
    id: 14,
    category: 'Vocabulary',
    question: {
      en: "What is the meaning of '準備（じゅんび）します'?",
      jp: "「準備（じゅんび）します」の意味（いみ）は何（なん）ですか。"
    },
    options: {
      en: ["To clean", "To prepare", "To finish", "To start"],
      jp: ["掃除（そうじ）します", "準備（じゅんび）します", "終（お）わります", "始（はじ）めます"]
    },
    correctIndex: 1,
    explanation: {
      en: "Lesson 30: '準備（じゅんび）します' means to prepare or get ready.",
      jp: "第（だい）30課（か）：『準備（じゅんび）します』は、用意（ようい）をすることです。"
    }
  },
  {
    id: 15,
    category: 'Vocabulary',
    question: {
      en: "What is the meaning of '相談（そうだん）します'?",
      jp: "「相談（そうだん）します」の意味（いみ）は何（なん）ですか。"
    },
    options: {
      en: ["To consult", "To fight", "To play", "To sleep"],
      jp: ["相談（そうだん）します", "喧嘩（けんか）します", "遊（あそ）びます", "寝（ね）ます"]
    },
    correctIndex: 0,
    explanation: {
      en: "Lesson 35: '相談（そうだん）します' means to consult or discuss with someone.",
      jp: "第（だい）35課（か）：『相談（そうだん）します』は、誰（だれ）かに意見（いけん）を聞（き）くことです。"
    }
  },
  {
    id: 16,
    category: 'Grammar',
    question: {
      en: "Which is the correct Honorific form (Keigo) of '食（た）べます'?",
      jp: "「食（た）べます」の尊敬語（そんけいご）はどれですか。"
    },
    options: {
      en: ["Tabemasu", "Meshiagarimasu", "Itadakimasu", "Mairimasu"],
      jp: ["食（た）べます", "召（め）し上（あ）がります", "いただきます", "参（まい）ります"]
    },
    correctIndex: 1,
    explanation: {
      en: "Lesson 49: 'Meshiagarimasu' is the honorific equivalent of 'Tabemasu' and 'Nomu'.",
      jp: "第（だい）49課（か）：『召（め）し上（あ）がります』は『食（た）べる』『飲（の）む』の尊敬語（そんけいご）です。"
    }
  },
  {
    id: 17,
    category: 'Grammar',
    question: {
      en: "Which is the correct Humble form (Kenjougo) of '見（み）ます'?",
      jp: "「見（み）ます」の謙譲語（けんじょうご）はどれですか。"
    },
    options: {
      en: ["Mimasu", "Goranninarimasu", "Haishinshimasu", "Mairimasu"],
      jp: ["見（み）ます", "ご覧（らん）になります", "拝見（はいけん）します", "参（まい）ります"]
    },
    correctIndex: 2,
    explanation: {
      en: "Lesson 50: 'Haishinshimasu' (Haikenshimasu) is the humble equivalent of 'Mimasu'.",
      jp: "第（だい）50課（か）：『拝見（はいけん）します』は『見（み）る』の謙譲語（けんじょうご）です。"
    }
  },
  {
    id: 18,
    category: 'Kanji',
    question: {
      en: "What is the reading of '新聞'?",
      jp: "「新聞（しんぶん）」の読（よ）み方（かた）は何（なん）ですか。"
    },
    options: {
      en: ["Shinbun", "Zasshi", "Hon", "Tegami"],
      jp: ["しんぶん", "ざっし", "ほん", "てがみ"]
    },
    correctIndex: 0,
    explanation: {
      en: "新聞（しんぶん） means 'Newspaper'.",
      jp: "新聞（しんぶん）は、ニュースが書（か）いてある紙（かみ）のことです。"
    }
  },
  {
    id: 19,
    category: 'Kanji',
    question: {
      en: "What is the reading of '電車'?",
      jp: "「電車（でんしゃ）」の読（よ）み方（かた）は何（なん）ですか。"
    },
    options: {
      en: ["Densha", "Jidousha", "Jitensha", "Hikouki"],
      jp: ["でんしゃ", "じどうしゃ", "じてんしゃ", "ひこうき"]
    },
    correctIndex: 0,
    explanation: {
      en: "電車（でんしゃ） means 'Train'.",
      jp: "電車（でんしゃ）は、電気（でんき）で動（うご）く乗（の）り物（のりもの）です。"
    }
  },
  {
    id: 20,
    category: 'Vocabulary',
    question: {
      en: "What is the meaning of '注意（ちゅうい）します'?",
      jp: "「注意（ちゅうい）します」の意味（いみ）は何（なん）ですか。"
    },
    options: {
      en: ["To pay attention", "To sleep", "To eat", "To run"],
      jp: ["注意（ちゅうい）します", "寝（ね）ます", "食（た）べます", "走（はし）ります"]
    },
    correctIndex: 0,
    explanation: {
      en: "Lesson 33: '注意（ちゅうい）します' means to pay attention or be careful.",
      jp: "第（だい）33課（か）：『注意（ちゅうい）します』は、気（き）をつけることです。"
    }
  }
];

export const UI_STRINGS = {
  en: {
    title: "NihonNode N4 Prep",
    subtitle: "Master JLPT N4 with Minna No Nihongo",
    quizTab: "N4 Quiz",
    interviewTab: "AI Conversation",
    startQuiz: "Start Quiz",
    next: "Next",
    finish: "Finish",
    score: "Your Score",
    explanation: "Grammar Explanation",
    chatPlaceholder: "Practice N4 Japanese here...",
    aiIntro: "Konnichiwa! I am your AI Sensei. Let's practice JLPT N4 grammar and vocabulary.",
    feedback: "AI Feedback",
    switchLang: "日本語へ切り替え",
    selectCategory: "Select Category",
    all: "All Categories",
    vocabulary: "Vocabulary",
    grammar: "Grammar",
    kanji: "Kanji",
  },
  jp: {
    title: "ニホンノード N4 プレップ",
    subtitle: "みんなの日本語（にほんご）でN4をマスター",
    quizTab: "N4クイズ",
    interviewTab: "AI会話（かいわ）",
    startQuiz: "クイズを開始（かいし）",
    next: "次（つぎ）へ",
    finish: "終了（しゅうりょう）",
    score: "あなたのスコア",
    explanation: "文法（ぶんぽう）の解説（かいせつ）",
    chatPlaceholder: "N4の日本語（にほんご）を練習（れんしゅう）しましょう...",
    aiIntro: "こんにちは！私はAI先生（せんせい）です。JLPT N4の文法（ぶんぽう）と語彙（ごい）を練習（れんしゅう）しましょう。",
    feedback: "AIフィードバック",
    switchLang: "Switch to English",
    selectCategory: "カテゴリーを選択（せんたく）",
    all: "すべてのカテゴリー",
    vocabulary: "語彙（ごい）",
    grammar: "文法（ぶんぽう）",
    kanji: "漢字（かんじ）",
  }
};
