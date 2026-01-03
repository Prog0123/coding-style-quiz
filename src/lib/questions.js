export const questions = [
  {
    id: 1,
    text: "新機能を実装するとき、最初に何をする？",
    options: [
      { text: "設計図を書いてから実装", scores: { architect: 3, hacker: 0, tester: 1 } },
      { text: "とりあえずコードを書いて動かす", scores: { architect: 0, hacker: 3, tester: 0 } },
      { text: "テストケースを先に考える", scores: { architect: 1, hacker: 0, tester: 3 } },
      { text: "既存コードをリファクタリング", scores: { architect: 2, hacker: 1, tester: 1 } }
    ]
  },
  {
    id: 2,
    text: "コードレビューで一番気になるのは？",
    options: [
      { text: "アーキテクチャの整合性", scores: { architect: 3, hacker: 0, tester: 1 } },
      { text: "動作するかどうか", scores: { architect: 0, hacker: 3, tester: 1 } },
      { text: "テストカバレッジ", scores: { architect: 1, hacker: 0, tester: 3 } },
      { text: "コードの可読性", scores: { architect: 2, hacker: 1, tester: 2 } }
    ]
  },
  {
    id: 3,
    text: "バグを見つけたらまず何をする？",
    options: [
      { text: "根本原因を徹底的に調査", scores: { architect: 3, hacker: 0, tester: 2 } },
      { text: "とりあえず修正して動かす", scores: { architect: 0, hacker: 3, tester: 0 } },
      { text: "再現テストを書く", scores: { architect: 1, hacker: 0, tester: 3 } },
      { text: "影響範囲を調べる", scores: { architect: 2, hacker: 1, tester: 2 } }
    ]
  },
  {
    id: 4,
    text: "「技術的負債」への考え方は？",
    options: [
      { text: "絶対に作らない", scores: { architect: 3, hacker: 0, tester: 2 } },
      { text: "スピード優先、後でリファクタ", scores: { architect: 0, hacker: 3, tester: 0 } },
      { text: "測定可能な形で管理", scores: { architect: 2, hacker: 1, tester: 3 } },
      { text: "ビジネス価値次第", scores: { architect: 1, hacker: 2, tester: 1 } }
    ]
  },
  {
    id: 5,
    text: "新しい技術への向き合い方は？",
    options: [
      { text: "枯れた技術を使う", scores: { architect: 3, hacker: 0, tester: 2 } },
      { text: "最新技術をすぐ試したい", scores: { architect: 0, hacker: 3, tester: 0 } },
      { text: "ベンチマークを見てから", scores: { architect: 2, hacker: 1, tester: 3 } },
      { text: "チームの習熟度で決める", scores: { architect: 2, hacker: 1, tester: 2 } }
    ]
  }
];

export const resultTypes = {
  architect: {
    title: "🏗️ アーキテクト型",
    description: "設計とアーキテクチャを重視。長期的な保守性と拡張性を考えるタイプ。",
    strengths: ["設計力", "先を見通す力", "システム全体の把握"],
    tips: "完璧を求めすぎず、時にはスピードも意識してみよう"
  },
  hacker: {
    title: "⚡ ハッカー型",
    description: "スピードと実装力が武器。まず動かして、後から改善するタイプ。",
    strengths: ["実装スピード", "柔軟性", "試行錯誤力"],
    tips: "たまには設計に時間をかけることも大切"
  },
  tester: {
    title: "🧪 テスター型",
    description: "品質とテストを重視。堅牢なコードを書くことを大切にするタイプ。",
    strengths: ["品質保証", "バグ発見力", "信頼性"],
    tips: "完璧なテストより、まず動くものを作ることも大事"
  }
};