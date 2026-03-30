import { QuizQuestion } from './types';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    category: 'Java',
    question: {
      en: "Which concept allows a class to inherit properties and methods from another class?",
      jp: "クラスが別のクラスからプロパティやメソッドを継承（けいしょう）できるようにする概念（がいねん）は何ですか？"
    },
    options: {
      en: ["Encapsulation", "Inheritance", "Polymorphism", "Abstraction"],
      jp: ["カプセル化（か）", "継承（けいしょう）", "多態性（たたいせい）", "抽象化（ちゅうしょうか）"]
    },
    correctIndex: 1,
    tip: {
      en: "In Japanese interviews, use 'Keishou' for Inheritance. Explain it as 'reusing code efficiently'.",
      jp: "面接（めんせつ）では「継承（けいしょう）」という言葉（ことば）を使（つか）います。「コードを効率的（こうりつてき）に再利用（さいりよう）する」と説明（せつめい）しましょう。"
    }
  },
  {
    id: 2,
    category: 'Java',
    question: {
      en: "What is it called when a subclass provides a specific implementation of a method that is already defined in its superclass?",
      jp: "サブクラスが、スーパークラスですでに定義（ていぎ）されているメソッドの具体的（ぐたいてき）な実装（じっそう）を提供（ていきょう）することを何と呼びますか？"
    },
    options: {
      en: ["Overloading", "Overriding", "Interface", "Constructor"],
      jp: ["オーバーロード", "オーバーライド", "インターフェース", "コンストラクタ"]
    },
    correctIndex: 1,
    tip: {
      en: "When explaining bugs in a stand-up, be direct but polite. Say: 'Mondai ga arimasu' (There is a problem).",
      jp: "スタンドアップミーティングでバグを説明（せつめい）するときは、「問題（もんだい）があります」と丁寧（ていねい）に伝（つた）えましょう。"
    }
  },
  {
    id: 3,
    category: 'SQL',
    question: {
      en: "Which SQL join returns all records when there is a match in either left or right table records?",
      jp: "左右（さゆう）どちらかのテーブルに一致（いっち）するレコードがある場合に、すべてのレコードを返すSQL結合（けつごう）はどれですか？"
    },
    options: {
      en: ["INNER JOIN", "LEFT JOIN", "RIGHT JOIN", "FULL OUTER JOIN"],
      jp: ["内部結合（ないぶけつごう）", "左外部結合（ひだりがいぶけつごう）", "右外部結合（みぎがいぶけつごう）", "完全外部結合（かんぜんがいぶけつごう）"]
    },
    correctIndex: 3,
    tip: {
      en: "Japanese firms value precision. When discussing queries, mention 'Seigyo' (Control) and 'Kouritsu' (Efficiency).",
      jp: "日本（にほん）の企業（きぎょう）は正確（せいかく）さを重視（じゅうし）します。クエリの話（はなし）をするときは「制御（せいぎょ）」や「効率（こうりつ）」という言葉（ことば）を添（そ）えましょう。"
    }
  }
];

export const UI_STRINGS = {
  en: {
    title: "SakuraTech Prep",
    subtitle: "Bridge your career to Japan",
    quizTab: "Technical Quiz",
    interviewTab: "AI Mock Interview",
    startQuiz: "Start Quiz",
    next: "Next",
    finish: "Finish",
    score: "Your Score",
    businessTip: "Japanese Business Tip",
    chatPlaceholder: "Type your Jikoshoukai here...",
    aiIntro: "Konnichiwa! I am your AI Sensei. Please introduce yourself in Japanese.",
    feedback: "AI Feedback",
    switchLang: "日本語へ切り替え",
  },
  jp: {
    title: "サクラテック・プレップ",
    subtitle: "日本（にほん）へのキャリアの架（か）け橋（はし）",
    quizTab: "技術（ぎじゅつ）クイズ",
    interviewTab: "AI模擬面接（もぎめんせつ）",
    startQuiz: "クイズを開始（かいし）",
    next: "次（つぎ）へ",
    finish: "終了（しゅうりょう）",
    score: "あなたのスコア",
    businessTip: "日本（にほん）のビジネスチップ",
    chatPlaceholder: "自己紹介（じこしょうかい）を入力（にゅうりょく）してください...",
    aiIntro: "こんにちは！私はAI先生（せんせい）です。日本語（にほんご）で自己紹介（じこしょうかい）をしてください。",
    feedback: "AIフィードバック",
    switchLang: "Switch to English",
  }
};
