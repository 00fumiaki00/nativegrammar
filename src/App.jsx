import { useState, useEffect } from "react";

// ============================================================
// DESIGN TOKENS
// ============================================================
const C = {
  bg: "#06090F",
  card: "#0D1424",
  card2: "#111827",
  border: "#1C2A44",
  border2: "#243352",
  text: "#E8EDF8",
  textMuted: "#7B8DB0",
  textDim: "#4A5A7A",
  blue: "#4F8EF7",
  cyan: "#00D9FF",
  green: "#00E5A0",
  yellow: "#FFD166",
  red: "#FF6B6B",
  purple: "#A78BFA",
};

// ============================================================
// LESSON DATA
// ============================================================
const BLOCKS = [
  {
    id: 1,
    title: "時間の感覚",
    subtitle: "Time & Reality",
    icon: "⏳",
    color: C.cyan,
    description: "ネイティブは「今との距離」で時間を捉えている",
    lessons: [
      {
        id: "1-1",
        title: "今まさに起きていること",
        subtitle: "Present Progressive",
        intro: {
          situation: "友達に「今何してる？」と聞かれたとき",
          jp: "動作が「今この瞬間」進行中であることを伝えたい",
        },
        examples: [
          { en: "I'm cooking dinner right now.", jp: "今ちょうど夕食を作っているところ。" },
          { en: "She's studying for her exam.", jp: "彼女は試験勉強中だよ。" },
          { en: "They're building a new park nearby.", jp: "近くに新しい公園を作っているんだ。" },
        ],
        nativeFeel: "「今この瞬間、動き続けている映像」が頭に浮かぶ感じ",
        explanation:
          "ネイティブが be + -ing を使うとき、頭の中には「動いている映像（動画）」があります。静止画ではなく動画。'I cook.'（静止画）vs 'I'm cooking.'（動画）。この違いが感覚の核心です。また、「近い将来の予定」にも使えます：'I'm meeting him tomorrow.'（もう決まってる）",
        mistakes: [
          { wrong: "I am knowing the answer.", right: "I know the answer.", note: "know, love, want などの「状態動詞」は進行形にしない（状態は動画にならない）" },
          { wrong: "She is always lose her keys.", right: "She is always losing her keys.", note: "always と進行形を組み合わせると「いつも〜してばかり」という感情的ニュアンスになる" },
        ],
        quiz: [
          {
            type: "fill",
            question: "彼は今電話中です。He ___ on the phone right now.",
            answer: "is talking",
            choices: ["talks", "is talking", "talked", "has talked"],
            explanation: "「今この瞬間進行中」→ is talking",
          },
          {
            type: "fill",
            question: "私たちは来週引っ越します（もう決定）。We ___ next week.",
            answer: "are moving",
            choices: ["move", "will move", "are moving", "moved"],
            explanation: "確定した近未来の予定にも進行形を使う",
          },
          {
            type: "order",
            question: "次の単語を並び替えて文を作ろう：[currently / she / a / is / writing / novel]",
            answer: "She is currently writing a novel.",
            explanation: "She is currently writing a novel. — 副詞 currently は be と -ing の間か文末に",
          },
        ],
        flashcards: [
          { front: "be + -ing の核心イメージ", back: "「今まさに動いている映像（動画）」\n静止画（knows）→ 動画（is knowing ×）" },
          { front: "I'm meeting him tomorrow.", back: "明日彼に会う予定（もう確定している）\n→ 近未来の確定予定にも使える" },
          { front: "She's always losing her keys.", back: "彼女はいつも鍵をなくしてばかり。\n→ always + 進行形 = ちょっとうんざりのニュアンス" },
        ],
      },
      {
        id: "1-2",
        title: "今もつながっている過去",
        subtitle: "Present Perfect",
        intro: {
          situation: "過去にしたことが「今」に影響しているとき",
          jp: "「〜したことがある」「〜してしまった」など、過去と現在をつなぎたい",
        },
        examples: [
          { en: "I've lost my wallet.", jp: "財布をなくしてしまった（だから今困っている）。" },
          { en: "She has lived here for ten years.", jp: "彼女はここに10年住んでいる（今もそう）。" },
          { en: "Have you ever been to Paris?", jp: "パリに行ったことある？" },
        ],
        nativeFeel: "「過去の出来事が今の状況をつくっている」感じ。橋のように過去と今をつないでいる。",
        explanation:
          "過去形との違いが日本人にとって一番難しいポイントです。'I lost my wallet yesterday.'（過去形）= ただの過去の事実。'I've lost my wallet.'（現在完了）= だから今財布がない、という「今」への影響があります。for（期間）やsince（起点）と一緒によく使います。",
        mistakes: [
          { wrong: "I have seen him yesterday.", right: "I saw him yesterday.", note: "yesterday など「過去を特定する言葉」があれば現在完了は使えない。完全に切り離された過去だから。" },
          { wrong: "Did you ever try sushi?", right: "Have you ever tried sushi?", note: "経験を聞くときは現在完了。「今までの人生で」という感覚。" },
        ],
        quiz: [
          {
            type: "fill",
            question: "彼女はすでに宿題を終わらせた（今も終わってる状態）。She ___ her homework.",
            answer: "has already finished",
            choices: ["finished", "has already finished", "had finished", "finishes"],
            explanation: "already（すでに）+ 現在完了で「完了」を表す",
          },
          {
            type: "fill",
            question: "私は3年間この会社で働いています。I ___ here for three years.",
            answer: "have worked",
            choices: ["work", "worked", "have worked", "am working"],
            explanation: "for + 期間 → 現在完了（今も継続中）",
          },
          {
            type: "order",
            question: "[ever / have / you / Japanese / food / tried]？",
            answer: "Have you ever tried Japanese food?",
            explanation: "Have you ever + 過去分詞？→ 経験を聞く定番パターン",
          },
        ],
        flashcards: [
          { front: "現在完了の核心イメージ", back: "過去と現在をつなぐ橋\n「〜した → だから今〜だ」" },
          { front: "I lost vs I've lost", back: "I lost my wallet. → ただの過去の事実\nI've lost my wallet. → 今も財布がない（影響が現在にある）" },
          { front: "for と since の使い分け", back: "for + 期間（for two years）\nsince + 起点（since 2020, since Monday）" },
        ],
      },
      {
        id: "1-3",
        title: "完全に終わった過去",
        subtitle: "Simple Past",
        intro: {
          situation: "過去の出来事を「もう終わったこと」として話すとき",
          jp: "今とは切り離された、完結した過去の出来事を伝えたい",
        },
        examples: [
          { en: "I went to Tokyo last weekend.", jp: "先週末、東京に行った。" },
          { en: "She called me three times yesterday.", jp: "彼女は昨日3回電話してきた。" },
          { en: "We met at a coffee shop in 2019.", jp: "私たちは2019年にカフェで出会った。" },
        ],
        nativeFeel: "「もう終わったこと」を過去においてくる感じ。今とは関係ない切り離されたエピソード。",
        explanation:
          "過去形はシンプルです。「あのとき〜した」という、今と切り離された過去の事実を伝えます。yesterday, last week, in 2020, ago などと一緒に使うことが多いです。これらの言葉があると「特定の過去」を指すので、現在完了は使えません。",
        mistakes: [
          { wrong: "I goed to the store.", right: "I went to the store.", note: "go の過去形は went（不規則変化）。go-went-gone を丸ごと覚えよう。" },
          { wrong: "Did she went?", right: "Did she go?", note: "Did を使った疑問文では動詞は原形に戻す。" },
        ],
        quiz: [
          {
            type: "fill",
            question: "彼は昨日図書館で勉強した。He ___ at the library yesterday.",
            answer: "studied",
            choices: ["studies", "studied", "has studied", "is studying"],
            explanation: "yesterday（昨日）があるので過去形。study → studied",
          },
          {
            type: "fill",
            question: "あなたはどこで彼女と会ったの？Where ___ you meet her?",
            answer: "did",
            choices: ["do", "did", "have", "were"],
            explanation: "過去の疑問文は did + 動詞の原形",
          },
          {
            type: "order",
            question: "[moved / they / new / a / last / into / year / house]",
            answer: "They moved into a new house last year.",
            explanation: "last year（去年）→ 過去形 moved",
          },
        ],
        flashcards: [
          { front: "過去形の核心イメージ", back: "「今と切り離された完結した過去」\nもう終わったこと、今には関係ない" },
          { front: "過去形と一緒に使う言葉", back: "yesterday / last week / in 2020\nago / when I was a child / that day" },
          { front: "不規則動詞の基本", back: "go-went-gone\nhave-had-had\nsee-saw-seen\ntake-took-taken" },
        ],
      },
      {
        id: "1-4",
        title: "現実から距離を置く話し方",
        subtitle: "Subjunctive / Conditionals",
        intro: {
          situation: "「もし〜だったら」と現実とは違う話をするとき",
          jp: "「距離感」を出すことで「本気じゃない」「夢の話」というニュアンスを伝えたい",
        },
        examples: [
          { en: "If I had more money, I would travel the world.", jp: "もっとお金があれば、世界中を旅するのに。（でも実際はない）" },
          { en: "I wish I could fly.", jp: "空を飛べたらなあ。（実際には飛べない）" },
          { en: "Could you open the window?", jp: "窓を開けてもらえますか？（could = 丁寧さの距離感）" },
        ],
        nativeFeel: "過去形を使うことで「今の現実から遠ざかる」感覚。距離が丁寧さや非現実を生む。",
        explanation:
          "英語の仮定法の秘密は「過去形 = 距離」という感覚です。If I were you（were は過去形）→ 「私はあなたではない」という現実からの距離。Could you...?（could は過去形）→ can より丁寧に聞こえるのも「距離感」があるから。距離 = 遠慮 = 丁寧さ、です。",
        mistakes: [
          { wrong: "If I was you, I would apologize.", right: "If I were you, I would apologize.", note: "仮定法では主語が I でも was ではなく were を使うのが正式。ただし口語では was も広く使われる。" },
          { wrong: "I wish I have more time.", right: "I wish I had more time.", note: "wish の後は過去形（現実からの距離）。" },
        ],
        quiz: [
          {
            type: "fill",
            question: "もし私が鳥だったら、飛べるのに。If I ___ a bird, I could fly.",
            answer: "were",
            choices: ["am", "was", "were", "be"],
            explanation: "仮定法 → If I were（現実からの距離）",
          },
          {
            type: "fill",
            question: "彼がもっと一生懸命勉強していたら、合格していたのに。If he ___ harder, he would have passed.",
            answer: "had studied",
            choices: ["studies", "studied", "had studied", "has studied"],
            explanation: "過去の事実に反する仮定 → had + 過去分詞",
          },
          {
            type: "order",
            question: "[quit / I / job / wish / my / could / I]",
            answer: "I wish I could quit my job.",
            explanation: "I wish I could... 「〜できたらなあ」",
          },
        ],
        flashcards: [
          { front: "仮定法の核心イメージ", back: "「過去形 = 現実からの距離」\n距離 = 非現実 or 丁寧さ" },
          { front: "If I were you...", back: "もし私があなたなら...\n（I am not you という現実からの距離）" },
          { front: "Could you vs Can you", back: "Can you help? → ふつうのお願い\nCould you help? → より丁寧（距離感がある分、遠慮がある）" },
        ],
      },
    ],
  },
  {
    id: 2,
    title: "確信のスペクトラム",
    subtitle: "Certainty Spectrum",
    icon: "🎚️",
    color: C.purple,
    description: "助動詞は「どのくらい確信があるか」のメーター",
    lessons: [
      {
        id: "2-1",
        title: "低確信から高確信へ",
        subtitle: "Modal Verbs: might → will",
        intro: {
          situation: "「〜かもしれない」から「絶対〜だ」まで伝えたいとき",
          jp: "どのくらい確信があるかを、助動詞のグラデーションで表現したい",
        },
        examples: [
          { en: "It might rain tomorrow.", jp: "明日、雨が降るかもしれない。（30%くらい？）" },
          { en: "She could be at home.", jp: "彼女は家にいるかも。（可能性として考えられる）" },
          { en: "He must be tired after that.", jp: "あれだけやれば疲れているはずだ。（ほぼ確信）" },
        ],
        nativeFeel: "助動詞はメーター。might（弱） → could → should → must → will（強）",
        explanation:
          "日本人が特に混乱するのが must と have to の違い。must は「自分の判断・確信」、have to は「外からのルール・義務」です。'You must try this!'（これ絶対食べてみて！：自分の強い勧め）vs 'You have to wear a seatbelt.'（シートベルトをしなければならない：ルール）",
        mistakes: [
          { wrong: "He might can do it.", right: "He might be able to do it.", note: "助動詞を2つ並べることはできない。might + can → might be able to" },
          { wrong: "You must go there yesterday.", right: "You had to go there yesterday.", note: "must に過去形はない。過去の義務は had to を使う。" },
        ],
        quiz: [
          {
            type: "fill",
            question: "彼女はまだオフィスにいるかもしれない。She ___ still be in the office.",
            answer: "might",
            choices: ["will", "must", "might", "should"],
            explanation: "確信が低い推量 → might",
          },
          {
            type: "fill",
            question: "彼はずっと走っていた。疲れているはずだ。He ___ be exhausted.",
            answer: "must",
            choices: ["might", "could", "must", "should"],
            explanation: "証拠から強く推量する → must",
          },
          {
            type: "order",
            question: "[there / could / a / be / mistake / some]",
            answer: "There could be some mistake.",
            explanation: "could be = 「〜の可能性がある」",
          },
        ],
        flashcards: [
          { front: "確信のメーター（低→高）", back: "might (30%) → could (40%) → should (70%) → must (90%) → will (99%)" },
          { front: "must vs have to", back: "must = 自分の判断・確信\nhave to = 外部のルール・義務" },
          { front: "should の2つの意味", back: "① 〜すべき（アドバイス）\n② 〜のはずだ（70%くらいの推量）" },
        ],
      },
      {
        id: "2-2",
        title: "丁寧さと可能性のwould・could",
        subtitle: "would & could for Politeness",
        intro: {
          situation: "お願いをしたり、提案したりするとき",
          jp: "would と could を使って、ソフトで丁寧な言い方をマスターしたい",
        },
        examples: [
          { en: "Would you like some coffee?", jp: "コーヒーはいかがですか？" },
          { en: "Could you speak more slowly?", jp: "もう少しゆっくり話してもらえますか？" },
          { en: "I would rather stay home tonight.", back: "今夜は家にいたいな。（would rather = 〜の方が好み）" },
        ],
        nativeFeel: "would と could は「クッション」。直接的すぎない、やわらかい距離感を作る。",
        explanation:
          "Would you mind...? は特に覚えておきたい表現です。「〜してもらっても構いませんか？」という非常に丁寧なお願い。答えるときは 'No, not at all.'（もちろん、いいですよ）が正解。'Yes.'（はい）と答えると「はい、嫌です」という意味になってしまう罠があります！",
        mistakes: [
          { wrong: "Would you mind to open the door?", right: "Would you mind opening the door?", note: "Would you mind の後は -ing 形（動名詞）" },
          { wrong: "I will rather have tea.", right: "I would rather have tea.", note: "would rather は固定表現。would を will に変えない。" },
        ],
        quiz: [
          {
            type: "fill",
            question: "塩を取ってもらえますか？___ you pass the salt?",
            answer: "Could",
            choices: ["Can", "Could", "Will", "Would"],
            explanation: "Could you...? = 丁寧なお願い（Can より丁寧）",
          },
          {
            type: "fill",
            question: "Would you mind ___? （窓を閉める）",
            answer: "closing the window",
            choices: ["to close the window", "close the window", "closing the window", "closed the window"],
            explanation: "Would you mind + -ing",
          },
          {
            type: "order",
            question: "[I / tea / would / have / coffee / rather / than]",
            answer: "I would rather have tea than coffee.",
            explanation: "would rather A than B = B より A の方が好き",
          },
        ],
        flashcards: [
          { front: "Would you mind + -ing?", back: "〜してもらっても構いませんか？\n答え方：No, not at all. / Of course not.（OK）\nYes.（嫌です←罠！）" },
          { front: "would rather", back: "〜の方がいい\nI'd rather stay home. = 家にいたい\nwould rather A than B = B より A" },
          { front: "Could vs Can（お願い）", back: "Can you help? → カジュアルなお願い\nCould you help? → より丁寧（距離感がある）" },
        ],
      },
    ],
  },
  {
    id: 3,
    title: "話題の共有感覚",
    subtitle: "Articles: a vs the",
    icon: "💬",
    color: C.yellow,
    description: "a は「初登場」、the は「お互いわかってる、あれのこと」",
    lessons: [
      {
        id: "3-1",
        title: "a と the の感覚をつかむ",
        subtitle: "Definite vs Indefinite Articles",
        intro: {
          situation: "「犬を飼っている」と言いたいとき — a dog? the dog?",
          jp: "a と the の使い分けは「相手がその情報を知っているかどうか」",
        },
        examples: [
          { en: "I saw a dog in the park.", jp: "公園で犬を見た。（初登場、どの犬かはわからない）" },
          { en: "The dog was really cute.", jp: "その犬が本当にかわいかった。（さっきの話の犬）" },
          { en: "Can you close the door?", jp: "ドア閉めてもらえる？（この部屋のドアのこと、お互いわかってる）" },
        ],
        nativeFeel: "a = 「えーと、ある〜が」（相手はまだ知らない）\nthe = 「ほら、あの〜」（お互いわかってる）",
        explanation:
          "the の核心は「共有情報」です。「お互いわかってる」ものに使います。①前に出てきたもの ②文脈から明らかなもの（the sun, the moon） ③世界に一つしかないもの（the president） ④後ろに限定語句がつくもの（the book I borrowed）。a は「どれかひとつ」「カテゴリの一員」を紹介するイメージです。",
        mistakes: [
          { wrong: "I go to the school by bus.", right: "I go to school by bus.", note: "school, church, hospital などは「機能・目的」で使う場合は無冠詞。the school = 特定の建物。" },
          { wrong: "She is a best student in class.", right: "She is the best student in class.", note: "最上級には必ず the をつける。「クラスで一番」は唯一の存在。" },
        ],
        quiz: [
          {
            type: "fill",
            question: "私はウサギを飼っている。___ rabbit is really fluffy.",
            answer: "The",
            choices: ["A", "An", "The", "—"],
            explanation: "私が飼っている特定のウサギ → The（共有情報）",
          },
          {
            type: "fill",
            question: "彼女は医者だ。She is ___ doctor.",
            answer: "a",
            choices: ["a", "an", "the", "—"],
            explanation: "職業 = 「医者というカテゴリの一員」→ a",
          },
          {
            type: "order",
            question: "[on / the / is / book / table / the]",
            answer: "The book is on the table.",
            explanation: "特定の本・特定のテーブル → the",
          },
        ],
        flashcards: [
          { front: "a の核心イメージ", back: "「初登場・相手はまだ知らない」\n「どれかひとつ、カテゴリの一員」\n例：I have a cat. / She's a teacher." },
          { front: "the の核心イメージ", back: "「お互いわかってる、あれのこと」\n前に出てきた / 文脈で明らか / 世界に一つ\n例：Close the door. / The sun is bright." },
          { front: "無冠詞になるとき", back: "機能・目的で使う場所：at school / in bed / at home\n抽象的な概念：Love is beautiful.\n複数の一般論：Dogs are loyal." },
        ],
      },
    ],
  },
  {
    id: 4,
    title: "アイデアのつなぎ方",
    subtitle: "Connecting Ideas",
    icon: "🔗",
    color: C.green,
    description: "「どうつなぎたいか」で接続詞を選ぶ",
    lessons: [
      {
        id: "4-1",
        title: "追加・対比・理由でつなぐ",
        subtitle: "Conjunctions & Connectors",
        intro: {
          situation: "2つの文をつなげてよりスムーズに話したいとき",
          jp: "「そして」「でも」「なぜなら」に相当する英語の感覚をつかむ",
        },
        examples: [
          { en: "I was tired, but I kept working.", jp: "疲れていたけど、働き続けた。（対比）" },
          { en: "She studied hard, so she passed.", jp: "一生懸命勉強したから、合格した。（結果）" },
          { en: "Although it was raining, we went out.", jp: "雨が降っていたけれど、出かけた。（対比・譲歩）" },
        ],
        nativeFeel: "接続詞は「思考の流れのサイン」。どこに向かっているか読者にヒントを与える。",
        explanation:
          "but と however / although の違いを理解しましょう。but は同じ文の中で使います。however は文の先頭に来て、前の文との対比を示します。although は「〜にもかかわらず」という譲歩節を作ります。また、because（なぜなら）と so（だから）は混乱しやすいですが、because は理由、so は結果を導きます。",
        mistakes: [
          { wrong: "Because I was tired, but I kept working.", right: "Although I was tired, I kept working.", note: "because と but を一緒に使わない。because は理由、but は対比—両方は不要。" },
          { wrong: "I like coffee. However I don't drink it at night.", right: "I like coffee. However, I don't drink it at night.", note: "However の後にはカンマが必要。" },
        ],
        quiz: [
          {
            type: "fill",
            question: "彼女は病気だったが、学校に来た。___ she was sick, she came to school.",
            answer: "Although",
            choices: ["Because", "Although", "So", "And"],
            explanation: "「〜にもかかわらず」の譲歩 → Although",
          },
          {
            type: "fill",
            question: "私はお腹が空いていた。___、何も食べなかった。I was hungry. ___, I didn't eat anything.",
            answer: "However",
            choices: ["Because", "Although", "However", "So"],
            explanation: "文と文をつなぐ対比 → However（文頭、カンマ付き）",
          },
          {
            type: "order",
            question: "[not / had / we / car / because / walk / to / had / a / we]",
            answer: "We had to walk because we didn't have a car.",
            explanation: "because = 理由を導く（後ろに主語+動詞の節）",
          },
        ],
        flashcards: [
          { front: "追加のつなぎ言葉", back: "and / also / in addition / moreover / furthermore\n「そして、さらに」" },
          { front: "対比のつなぎ言葉", back: "but / however / although / even though / while\n「でも、にもかかわらず」" },
          { front: "理由・結果のつなぎ言葉", back: "理由：because / since / as\n結果：so / therefore / as a result" },
        ],
      },
    ],
  },
  {
    id: 5,
    title: "強調と焦点",
    subtitle: "Emphasis & Focus",
    icon: "🔦",
    color: C.blue,
    description: "語順と能動/受動で「何を伝えたいか」が変わる",
    lessons: [
      {
        id: "5-1",
        title: "文末に来た情報が最も強い",
        subtitle: "Word Order & Emphasis",
        intro: {
          situation: "「私が食べたのはケーキではなくクッキーだ」と強調したいとき",
          jp: "英語では語順や構文を変えることで自然に強調できる",
        },
        examples: [
          { en: "It was JOHN who called you.", jp: "あなたに電話したのはジョンだよ。（It is ... that 強調構文）" },
          { en: "The book was written by a teenager.", jp: "その本は10代の人が書いた。（受動態：「本」を主語にしたい）" },
          { en: "Never have I seen such a thing.", jp: "そんなものは見たことがない。（倒置で強調）" },
        ],
        nativeFeel: "文の最後に来た情報が最も強くなる。受動態は「主語を変えるための道具」。",
        explanation:
          "受動態を使う主な理由は：① 動作の対象を主語にしたい ② 誰がやったかわからない or 言いたくない ③ 誰がやったかは重要でない。'Mistakes were made.'（間違いが起きた）— 誰がやったか言わずに済む政治家が好む表現。受動態 = 「行為者を隠す・目立たなくする」道具です。",
        mistakes: [
          { wrong: "The cake was eaten by me.", right: "I ate the cake.", note: "受動態をわざわざ使う理由がない場合は能動態の方が自然。" },
          { wrong: "It was me who ate the cake.", right: "It was I who ate the cake.", note: "厳密な文法では It is/was + 主格。ただし口語では me も広く使われる。" },
        ],
        quiz: [
          {
            type: "fill",
            question: "この橋は100年前に建てられた。This bridge ___ 100 years ago.",
            answer: "was built",
            choices: ["built", "was built", "has built", "is built"],
            explanation: "建てたのが誰かより「橋」が主役 → 受動態 was built",
          },
          {
            type: "fill",
            question: "私に電話してきたのは田中さんだ。It was Mr. Tanaka ___ called me.",
            answer: "who",
            choices: ["that", "who", "which", "what"],
            explanation: "人を強調する It is/was ... who 構文",
          },
          {
            type: "order",
            question: "[was / the / broken / window / by / someone]",
            answer: "The window was broken by someone.",
            explanation: "窓が主役 → The window was broken by someone.",
          },
        ],
        flashcards: [
          { front: "受動態を使う理由", back: "① 対象を主語にしたい\n② 誰がやったか不明・言いたくない\n③ 行為者より行為の結果が重要" },
          { front: "強調構文 It is ... that/who", back: "It was JOHN who called. → ジョンが電話した（強調）\nIt was YESTERDAY that I met her. → 昨日（強調）" },
          { front: "情報の重さと語順", back: "英語は文末が最も強い。\n新情報・強調したい情報は文末に持っていく。" },
        ],
      },
    ],
  },
  {
    id: 6,
    title: "動詞のかたまり",
    subtitle: "Verb Chunks",
    icon: "🧩",
    color: C.cyan,
    description: "フレーズ動詞は意味のかたまりとして覚える",
    lessons: [
      {
        id: "6-1",
        title: "句動詞を感覚でつかむ",
        subtitle: "Phrasal Verbs",
        intro: {
          situation: "「諦める」「調べる」「乗り越える」を英語で言いたいとき",
          jp: "日常英語の多くは「動詞+前置詞」のチャンク（かたまり）でできている",
        },
        examples: [
          { en: "Don't give up. You can do it!", jp: "諦めないで。あなたならできる！" },
          { en: "I'll look into the problem.", jp: "その問題を調べてみます。" },
          { en: "She got over her cold quickly.", jp: "彼女はすぐに風邪から回復した。" },
        ],
        nativeFeel: "動詞+前置詞 = ひとつの意味のかたまり。バラバラに訳さず丸ごと覚える。",
        explanation:
          "前置詞のイメージが理解の鍵です。up = 上昇・完了・増加（give up = 諦める、eat up = 全部食べる）。out = 外へ・完全に（find out = 見つける、wear out = 疲れ切る）。over = 越える（get over = 克服する）。into = 中へ・調べる（look into = 調べる）。前置詞の感覚を理解すれば、意味が推測できるようになります。",
        mistakes: [
          { wrong: "Please look after it.", right: "Please look after it. ✓", note: "look after = 世話をする（これは正しい）。look at = 見る、look for = 探す、など区別が大事。" },
          { wrong: "I'll turn off it.", right: "I'll turn it off.", note: "目的語が代名詞（it, them）の場合は動詞と前置詞の間に入れる。" },
        ],
        quiz: [
          {
            type: "fill",
            question: "彼女は英語学習を諦めなかった。She didn't ___ learning English.",
            answer: "give up",
            choices: ["give up", "give out", "give in", "give away"],
            explanation: "give up = 諦める",
          },
          {
            type: "fill",
            question: "その情報を調べてみます。I'll ___ the information.",
            answer: "look into",
            choices: ["look at", "look into", "look after", "look up"],
            explanation: "look into = 調べる、探究する",
          },
          {
            type: "order",
            question: "[it / turn / off / please]",
            answer: "Please turn it off.",
            explanation: "代名詞（it）は動詞と前置詞の間：turn it off",
          },
        ],
        flashcards: [
          { front: "up のイメージ", back: "上昇・完了・増加\ngive up（諦める）/ eat up（全部食べる）\nspeed up（速くする）/ show up（現れる）" },
          { front: "out のイメージ", back: "外へ・完全に\nfind out（発見する）/ wear out（疲れ果てる）\nrun out（なくなる）/ figure out（理解する）" },
          { front: "代名詞と句動詞", back: "Turn the lights off. / Turn off the lights. どちらも○\nTurn them off. ○ / Turn off them. ✗\n→ 代名詞は必ず間に入れる" },
        ],
      },
    ],
  },
  {
    id: 7,
    title: "話し言葉と書き言葉",
    subtitle: "Spoken vs Written",
    icon: "🗣️",
    color: C.green,
    description: "教科書英語とネイティブの実際の話し言葉のギャップ",
    lessons: [
      {
        id: "7-1",
        title: "リアルな話し言葉を知る",
        subtitle: "Colloquial English",
        intro: {
          situation: "映画やドラマを見ていて「え、これどういう意味？」となるとき",
          jp: "教科書には載っていない口語表現を理解・使えるようになりたい",
        },
        examples: [
          { en: "Gonna go now. Catch you later!", jp: "もう行くよ。またね！（going to + see you later）" },
          { en: "Wanna grab some coffee?", jp: "コーヒーでも飲まない？（want to）" },
          { en: "Dunno, maybe tomorrow?", jp: "わかんない、明日かな？（don't know）" },
        ],
        nativeFeel: "話し言葉は「省エネ」。速く・楽に伝えるために音が融合する。",
        explanation:
          "口語では音の連結・省略が起きます：going to → gonna / want to → wanna / got to → gotta / have got to → hafta / don't know → dunno / kind of → kinda / out of → outta。これらはカジュアルな会話では普通ですが、フォーマルな場面や書き言葉では使いません。「破っていいルール」と「破ってはいけないルール」の境界線を理解することが大切。",
        mistakes: [
          { wrong: "使用場面の間違い", right: "", note: "gonna/wanna はカジュアルな会話OK。メール・ビジネス・面接では使わない。" },
          { wrong: "I'm gonna to go.", right: "I'm gonna go.", note: "gonna = going to なので、to は不要。I'm gonna go. が正しい。" },
        ],
        quiz: [
          {
            type: "fill",
            question: "「今夜映画見ない？」をカジュアルに：___ watch a movie tonight?",
            answer: "Wanna",
            choices: ["Would you like to", "Do you want to", "Wanna", "Shall we"],
            explanation: "wanna = want to （カジュアルな口語）",
          },
          {
            type: "fill",
            question: "\"gonna\" を正式な英語に直すと？",
            answer: "going to",
            choices: ["gone to", "going to", "goes to", "got to"],
            explanation: "gonna = going to",
          },
          {
            type: "order",
            question: "[check / gotta / I / email / my]",
            answer: "I gotta check my email.",
            explanation: "gotta = have got to（〜しなければ）のカジュアル形",
          },
        ],
        flashcards: [
          { front: "口語の省略一覧", back: "going to → gonna\nwant to → wanna\ngot to → gotta\nkind of → kinda\ndon't know → dunno\nout of → outta" },
          { front: "破っていいルール vs 破ってはいけないルール", back: "OK：文末に前置詞（Who did you talk to?）\nOK：文末に and/but（カジュアルな会話）\nNG：二重否定（I don't know nothing.）\nNG：主語の省略（*Is raining.）" },
          { front: "gonna の正しい使い方", back: "I'm gonna go. ✓（I'm going to go.）\nI'm gonna to go. ✗（to が重複）\nI gonna go. ✗（be 動詞が必要）" },
        ],
      },
    ],
  },
];

// Flatten all lessons
const ALL_LESSONS = BLOCKS.flatMap((b) => b.lessons.map((l) => ({ ...l, blockId: b.id, blockColor: b.color })));

// ============================================================
// UTILITY HOOKS
// ============================================================
function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const stored = localStorage.getItem(key);
      return stored ? JSON.parse(stored) : initial;
    } catch {
      return initial;
    }
  });
  const set = (v) => {
    const next = typeof v === "function" ? v(value) : v;
    setValue(next);
    localStorage.setItem(key, JSON.stringify(next));
  };
  return [value, set];
}

// ============================================================
// SMALL UI COMPONENTS
// ============================================================
function Badge({ children, color = C.blue }) {
  return (
    <span
      style={{
        background: color + "22",
        color,
        border: `1px solid ${color}44`,
        borderRadius: 20,
        padding: "2px 10px",
        fontSize: 12,
        fontWeight: 600,
        letterSpacing: 0.5,
      }}
    >
      {children}
    </span>
  );
}

function Button({ children, onClick, variant = "primary", style = {}, disabled = false }) {
  const base = {
    border: "none",
    borderRadius: 10,
    padding: "10px 22px",
    fontFamily: "inherit",
    fontSize: 14,
    fontWeight: 600,
    cursor: disabled ? "not-allowed" : "pointer",
    transition: "all 0.18s",
    opacity: disabled ? 0.5 : 1,
  };
  const variants = {
    primary: { background: C.blue, color: "#fff" },
    secondary: { background: C.card2, color: C.text, border: `1px solid ${C.border}` },
    ghost: { background: "transparent", color: C.textMuted, border: `1px solid ${C.border}` },
    danger: { background: C.red + "22", color: C.red, border: `1px solid ${C.red}44` },
    success: { background: C.green + "22", color: C.green, border: `1px solid ${C.green}44` },
  };
  return (
    <button onClick={disabled ? undefined : onClick} style={{ ...base, ...variants[variant], ...style }}>
      {children}
    </button>
  );
}

function Card({ children, style = {}, onClick }) {
  return (
    <div
      onClick={onClick}
      style={{
        background: C.card,
        border: `1px solid ${C.border}`,
        borderRadius: 14,
        padding: 20,
        cursor: onClick ? "pointer" : "default",
        transition: onClick ? "border-color 0.2s, transform 0.1s" : undefined,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function ProgressBar({ value, color = C.blue, height = 6 }) {
  return (
    <div style={{ background: C.border, borderRadius: 99, height, overflow: "hidden" }}>
      <div
        style={{
          background: color,
          width: `${Math.min(100, Math.max(0, value))}%`,
          height: "100%",
          borderRadius: 99,
          transition: "width 0.5s ease",
        }}
      />
    </div>
  );
}

// ============================================================
// STATS SCREEN
// ============================================================
function StatsScreen({ progress, streak, onClose }) {
  const completedCount = Object.values(progress).filter((p) => p.completed).length;
  const totalLessons = ALL_LESSONS.length;
  const allQuizScores = Object.values(progress)
    .filter((p) => p.quizScore !== undefined)
    .map((p) => p.quizScore);
  const avgScore = allQuizScores.length
    ? Math.round(allQuizScores.reduce((a, b) => a + b, 0) / allQuizScores.length)
    : 0;

  return (
    <div style={{ padding: 24 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 28 }}>
        <button onClick={onClose} style={{ background: "none", border: "none", color: C.textMuted, fontSize: 22, cursor: "pointer" }}>
          ←
        </button>
        <h2 style={{ fontSize: 22, fontWeight: 700, color: C.text }}>学習統計</h2>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 20 }}>
        {[
          { label: "🔥 連続学習", value: `${streak}日`, color: C.yellow },
          { label: "✅ 完了レッスン", value: `${completedCount}/${totalLessons}`, color: C.green },
          { label: "🎯 平均正答率", value: `${avgScore}%`, color: C.blue },
          { label: "📚 総レッスン数", value: totalLessons, color: C.purple },
        ].map((s) => (
          <Card key={s.label} style={{ textAlign: "center" }}>
            <div style={{ fontSize: 13, color: C.textMuted, marginBottom: 6 }}>{s.label}</div>
            <div style={{ fontSize: 28, fontWeight: 800, color: s.color }}>{s.value}</div>
          </Card>
        ))}
      </div>

      <h3 style={{ fontSize: 16, fontWeight: 700, color: C.text, marginBottom: 14 }}>ブロック別進捗</h3>
      {BLOCKS.map((block) => {
        const blockLessons = block.lessons;
        const done = blockLessons.filter((l) => progress[l.id]?.completed).length;
        const pct = blockLessons.length ? Math.round((done / blockLessons.length) * 100) : 0;
        return (
          <div key={block.id} style={{ marginBottom: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
              <span style={{ fontSize: 13, color: C.text }}>
                {block.icon} {block.title}
              </span>
              <span style={{ fontSize: 13, color: C.textMuted }}>
                {done}/{blockLessons.length}
              </span>
            </div>
            <ProgressBar value={pct} color={block.color} />
          </div>
        );
      })}
    </div>
  );
}

// ============================================================
// REVIEW SCREEN
// ============================================================
function ReviewScreen({ progress, onClose }) {
  const wrongLessons = ALL_LESSONS.filter((l) => progress[l.id]?.wrongAnswers?.length > 0);
  const [current, setCurrent] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  if (wrongLessons.length === 0) {
    return (
      <div style={{ padding: 24 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 28 }}>
          <button onClick={onClose} style={{ background: "none", border: "none", color: C.textMuted, fontSize: 22, cursor: "pointer" }}>
            ←
          </button>
          <h2 style={{ fontSize: 22, fontWeight: 700, color: C.text }}>復習</h2>
        </div>
        <div style={{ textAlign: "center", padding: 60, color: C.textMuted }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>🎉</div>
          <div style={{ fontSize: 16 }}>間違えた問題はありません！</div>
        </div>
      </div>
    );
  }

  const lesson = wrongLessons[current];
  const wrong = progress[lesson.id]?.wrongAnswers || [];
  const q = lesson.quiz[wrong[0]] || lesson.quiz[0];

  return (
    <div style={{ padding: 24 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 28 }}>
        <button onClick={onClose} style={{ background: "none", border: "none", color: C.textMuted, fontSize: 22, cursor: "pointer" }}>
          ←
        </button>
        <h2 style={{ fontSize: 22, fontWeight: 700, color: C.text }}>復習</h2>
        <Badge color={C.yellow}>{wrongLessons.length}レッスン</Badge>
      </div>

      <div style={{ fontSize: 13, color: C.textMuted, marginBottom: 8 }}>
        {current + 1} / {wrongLessons.length} — {lesson.title}
      </div>

      <Card style={{ marginBottom: 16 }}>
        <div style={{ fontSize: 15, color: C.text, marginBottom: 16, lineHeight: 1.7 }}>{q?.question}</div>
        {!showAnswer ? (
          <Button onClick={() => setShowAnswer(true)}>答えを見る</Button>
        ) : (
          <div>
            <div style={{ background: C.green + "11", border: `1px solid ${C.green}33`, borderRadius: 10, padding: 14, marginBottom: 12 }}>
              <div style={{ fontSize: 13, color: C.green, fontWeight: 600, marginBottom: 4 }}>正解</div>
              <div style={{ fontSize: 15, color: C.text }}>{q?.answer}</div>
            </div>
            <div style={{ fontSize: 13, color: C.textMuted, lineHeight: 1.6 }}>{q?.explanation}</div>
          </div>
        )}
      </Card>

      {showAnswer && (
        <div style={{ display: "flex", gap: 10 }}>
          {current > 0 && (
            <Button variant="ghost" onClick={() => { setCurrent((c) => c - 1); setShowAnswer(false); }}>
              ← 前へ
            </Button>
          )}
          {current < wrongLessons.length - 1 ? (
            <Button onClick={() => { setCurrent((c) => c + 1); setShowAnswer(false); }}>
              次へ →
            </Button>
          ) : (
            <Button variant="success" onClick={onClose}>
              復習完了 ✓
            </Button>
          )}
        </div>
      )}
    </div>
  );
}

// ============================================================
// QUIZ COMPONENT
// ============================================================
function QuizSection({ quiz, lessonId, onComplete, progress, setProgress }) {
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState(null);
  const [input, setInput] = useState("");
  const [checked, setChecked] = useState(false);
  const [correct, setCorrect] = useState(null);
  const [score, setScore] = useState(0);
  const [wrongIdxs, setWrongIdxs] = useState([]);
  const [finished, setFinished] = useState(false);

  const q = quiz[idx];
  const total = quiz.length;

  const check = () => {
    const userAns = q.type === "order" ? input.trim() : selected;
    const isCorrect = userAns?.toLowerCase().trim() === q.answer?.toLowerCase().trim();
    setCorrect(isCorrect);
    setChecked(true);
    if (isCorrect) setScore((s) => s + 1);
    else setWrongIdxs((w) => [...w, idx]);
  };

  const next = () => {
    if (idx + 1 < total) {
      setIdx((i) => i + 1);
      setSelected(null);
      setInput("");
      setChecked(false);
      setCorrect(null);
    } else {
      const finalScore = Math.round(((score + (correct ? 1 : 0)) / total) * 100);
      setProgress((prev) => ({
        ...prev,
        [lessonId]: {
          ...prev[lessonId],
          completed: true,
          quizScore: finalScore,
          wrongAnswers: wrongIdxs,
          completedAt: new Date().toISOString(),
        },
      }));
      setFinished(true);
      onComplete(finalScore);
    }
  };

  if (finished) return null;

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
        <span style={{ fontSize: 13, color: C.textMuted }}>
          問題 {idx + 1} / {total}
        </span>
        <span style={{ fontSize: 13, color: C.blue }}>
          {score} 正解
        </span>
      </div>
      <ProgressBar value={(idx / total) * 100} />

      <Card style={{ marginTop: 16, marginBottom: 16 }}>
        <div style={{ fontSize: 15, color: C.text, marginBottom: 18, lineHeight: 1.7 }}>{q.question}</div>

        {q.type === "fill" && q.choices && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {q.choices.map((c) => {
              let bg = C.card2;
              let border = C.border;
              let color = C.text;
              if (checked) {
                if (c === q.answer) { bg = C.green + "22"; border = C.green; color = C.green; }
                else if (c === selected && !correct) { bg = C.red + "22"; border = C.red; color = C.red; }
              } else if (c === selected) {
                border = C.blue;
              }
              return (
                <button
                  key={c}
                  onClick={() => !checked && setSelected(c)}
                  style={{
                    background: bg,
                    border: `1px solid ${border}`,
                    borderRadius: 10,
                    padding: "10px 14px",
                    color,
                    fontFamily: "inherit",
                    fontSize: 14,
                    cursor: checked ? "default" : "pointer",
                    textAlign: "left",
                    transition: "all 0.15s",
                  }}
                >
                  {c}
                </button>
              );
            })}
          </div>
        )}

        {q.type === "order" && (
          <input
            value={input}
            onChange={(e) => !checked && setInput(e.target.value)}
            placeholder="英文を入力してください..."
            style={{
              width: "100%",
              background: C.card2,
              border: `1px solid ${checked ? (correct ? C.green : C.red) : C.border}`,
              borderRadius: 10,
              padding: "12px 14px",
              color: C.text,
              fontFamily: "inherit",
              fontSize: 14,
              outline: "none",
            }}
          />
        )}
      </Card>

      {checked && (
        <div
          style={{
            background: correct ? C.green + "11" : C.red + "11",
            border: `1px solid ${correct ? C.green + "44" : C.red + "44"}`,
            borderRadius: 12,
            padding: 14,
            marginBottom: 14,
          }}
        >
          <div style={{ fontSize: 14, fontWeight: 700, color: correct ? C.green : C.red, marginBottom: 4 }}>
            {correct ? "✓ 正解！" : "✗ 惜しい！"}
          </div>
          {!correct && (
            <div style={{ fontSize: 13, color: C.text, marginBottom: 6 }}>
              正解：<strong>{q.answer}</strong>
            </div>
          )}
          <div style={{ fontSize: 13, color: C.textMuted, lineHeight: 1.6 }}>{q.explanation}</div>
        </div>
      )}

      <div style={{ display: "flex", gap: 10 }}>
        {!checked ? (
          <Button onClick={check} disabled={q.type === "fill" ? !selected : !input.trim()}>
            確認する
          </Button>
        ) : (
          <Button onClick={next}>{idx + 1 < total ? "次の問題 →" : "結果を見る →"}</Button>
        )}
      </div>
    </div>
  );
}

// ============================================================
// FLASHCARD COMPONENT
// ============================================================
function FlashCards({ cards }) {
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  return (
    <div>
      <div style={{ fontSize: 13, color: C.textMuted, marginBottom: 12 }}>
        {idx + 1} / {cards.length}
      </div>

      <div
        onClick={() => setFlipped((f) => !f)}
        style={{
          background: flipped ? C.blue + "11" : C.card2,
          border: `1px solid ${flipped ? C.blue + "44" : C.border}`,
          borderRadius: 14,
          padding: 30,
          minHeight: 140,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          textAlign: "center",
          marginBottom: 16,
          transition: "all 0.2s",
        }}
      >
        <div>
          <div style={{ fontSize: 11, color: C.textMuted, marginBottom: 10, letterSpacing: 1 }}>
            {flipped ? "▼ 答え" : "▲ タップして答えを見る"}
          </div>
          <div style={{ fontSize: 15, color: C.text, lineHeight: 1.7, whiteSpace: "pre-line" }}>
            {flipped ? cards[idx].back : cards[idx].front}
          </div>
        </div>
      </div>

      <div style={{ display: "flex", gap: 10 }}>
        <Button variant="ghost" onClick={() => { setIdx((i) => Math.max(0, i - 1)); setFlipped(false); }} disabled={idx === 0}>
          ←
        </Button>
        <Button variant="ghost" onClick={() => { setIdx((i) => Math.min(cards.length - 1, i + 1)); setFlipped(false); }} disabled={idx === cards.length - 1}>
          →
        </Button>
      </div>
    </div>
  );
}

// ============================================================
// LESSON DETAIL SCREEN
// ============================================================
function LessonScreen({ lesson, block, onBack, progress, setProgress }) {
  const [step, setStep] = useState(0);
  const [quizDone, setQuizDone] = useState(false);
  const [finalScore, setFinalScore] = useState(null);

  const lessonProgress = progress[lesson.id] || {};
  const isCompleted = lessonProgress.completed;

  const steps = [
    { label: "導入", icon: "💡" },
    { label: "例文", icon: "📝" },
    { label: "感覚", icon: "🧠" },
    { label: "解説", icon: "📖" },
    { label: "間違い", icon: "⚠️" },
    { label: "練習", icon: "✏️" },
    { label: "カード", icon: "🃏" },
  ];

  return (
    <div style={{ maxWidth: 680, margin: "0 auto" }}>
      {/* Header */}
      <div
        style={{
          background: `linear-gradient(135deg, ${block.color}22, ${C.card})`,
          borderBottom: `1px solid ${C.border}`,
          padding: "20px 24px",
          position: "sticky",
          top: 0,
          zIndex: 10,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
          <button onClick={onBack} style={{ background: "none", border: "none", color: C.textMuted, fontSize: 22, cursor: "pointer", lineHeight: 1 }}>
            ←
          </button>
          <div>
            <div style={{ fontSize: 11, color: block.color, fontWeight: 600, letterSpacing: 1, marginBottom: 2 }}>
              {block.icon} {block.title}
            </div>
            <div style={{ fontSize: 18, fontWeight: 700, color: C.text }}>{lesson.title}</div>
          </div>
          {isCompleted && <Badge color={C.green}>✓ 完了</Badge>}
        </div>

        {/* Step tabs */}
        <div style={{ display: "flex", gap: 6, overflowX: "auto", paddingBottom: 2 }}>
          {steps.map((s, i) => (
            <button
              key={i}
              onClick={() => setStep(i)}
              style={{
                background: step === i ? block.color : C.card2,
                border: `1px solid ${step === i ? block.color : C.border}`,
                borderRadius: 20,
                padding: "5px 12px",
                color: step === i ? "#fff" : C.textMuted,
                fontFamily: "inherit",
                fontSize: 12,
                fontWeight: 600,
                cursor: "pointer",
                whiteSpace: "nowrap",
                flexShrink: 0,
              }}
            >
              {s.icon} {s.label}
            </button>
          ))}
        </div>
      </div>

      <div style={{ padding: 24 }}>
        {/* Step 0: 導入 */}
        {step === 0 && (
          <div>
            <h3 style={{ fontSize: 16, fontWeight: 700, color: block.color, marginBottom: 16 }}>こう言いたいとき</h3>
            <Card style={{ marginBottom: 16 }}>
              <div style={{ fontSize: 13, color: C.textMuted, marginBottom: 6 }}>状況</div>
              <div style={{ fontSize: 15, color: C.text, lineHeight: 1.7 }}>
                📌 {lesson.intro.situation}
              </div>
            </Card>
            <Card>
              <div style={{ fontSize: 13, color: C.textMuted, marginBottom: 6 }}>伝えたいこと</div>
              <div style={{ fontSize: 15, color: C.text, lineHeight: 1.7 }}>
                💬 {lesson.intro.jp}
              </div>
            </Card>
            <Button style={{ marginTop: 20 }} onClick={() => setStep(1)}>
              例文を見る →
            </Button>
          </div>
        )}

        {/* Step 1: 例文 */}
        {step === 1 && (
          <div>
            <h3 style={{ fontSize: 16, fontWeight: 700, color: block.color, marginBottom: 8 }}>
              例文を3つ見てみよう
            </h3>
            <p style={{ fontSize: 13, color: C.textMuted, marginBottom: 16 }}>何か共通点に気づく？</p>
            {lesson.examples.map((ex, i) => (
              <Card key={i} style={{ marginBottom: 12 }}>
                <div style={{ fontSize: 16, color: block.color, fontWeight: 600, marginBottom: 8, fontStyle: "italic" }}>
                  "{ex.en}"
                </div>
                <div style={{ fontSize: 14, color: C.textMuted }}>{ex.jp}</div>
              </Card>
            ))}
            <Button style={{ marginTop: 8 }} onClick={() => setStep(2)}>
              ネイティブの感覚を見る →
            </Button>
          </div>
        )}

        {/* Step 2: ネイティブの感覚 */}
        {step === 2 && (
          <div>
            <h3 style={{ fontSize: 16, fontWeight: 700, color: block.color, marginBottom: 16 }}>
              ネイティブの感覚を一言で
            </h3>
            <div
              style={{
                background: `linear-gradient(135deg, ${block.color}22, ${block.color}11)`,
                border: `1px solid ${block.color}44`,
                borderRadius: 16,
                padding: 28,
                textAlign: "center",
                marginBottom: 24,
              }}
            >
              <div style={{ fontSize: 32, marginBottom: 12 }}>🧠</div>
              <div style={{ fontSize: 17, color: C.text, fontWeight: 600, lineHeight: 1.6, whiteSpace: "pre-line" }}>
                {lesson.nativeFeel}
              </div>
            </div>
            <Button onClick={() => setStep(3)}>詳しい解説へ →</Button>
          </div>
        )}

        {/* Step 3: 解説 */}
        {step === 3 && (
          <div>
            <h3 style={{ fontSize: 16, fontWeight: 700, color: block.color, marginBottom: 16 }}>
              詳しい解説
            </h3>
            <Card>
              <div style={{ fontSize: 15, color: C.text, lineHeight: 1.85 }}>{lesson.explanation}</div>
            </Card>
            <Button style={{ marginTop: 20 }} onClick={() => setStep(4)}>
              よくある間違いを見る →
            </Button>
          </div>
        )}

        {/* Step 4: 間違い */}
        {step === 4 && (
          <div>
            <h3 style={{ fontSize: 16, fontWeight: 700, color: C.yellow, marginBottom: 16 }}>
              ⚠️ 日本人がやりがちな間違い
            </h3>
            {lesson.mistakes.map((m, i) => (
              <Card key={i} style={{ marginBottom: 14 }}>
                <div style={{ display: "flex", gap: 10, marginBottom: 10 }}>
                  <span
                    style={{
                      background: C.red + "22",
                      color: C.red,
                      border: `1px solid ${C.red}44`,
                      borderRadius: 6,
                      padding: "2px 8px",
                      fontSize: 11,
                      fontWeight: 700,
                      flexShrink: 0,
                    }}
                  >
                    ✗ 間違い
                  </span>
                  <span style={{ fontSize: 14, color: C.red, fontStyle: "italic" }}>{m.wrong || "(使い方に注意)"}</span>
                </div>
                {m.right && (
                  <div style={{ display: "flex", gap: 10, marginBottom: 10 }}>
                    <span
                      style={{
                        background: C.green + "22",
                        color: C.green,
                        border: `1px solid ${C.green}44`,
                        borderRadius: 6,
                        padding: "2px 8px",
                        fontSize: 11,
                        fontWeight: 700,
                        flexShrink: 0,
                      }}
                    >
                      ✓ 正しい
                    </span>
                    <span style={{ fontSize: 14, color: C.green, fontStyle: "italic" }}>{m.right}</span>
                  </div>
                )}
                <div style={{ fontSize: 13, color: C.textMuted, lineHeight: 1.65 }}>💡 {m.note}</div>
              </Card>
            ))}
            <Button style={{ marginTop: 8 }} onClick={() => setStep(5)}>
              練習問題へ →
            </Button>
          </div>
        )}

        {/* Step 5: Quiz */}
        {step === 5 && (
          <div>
            <h3 style={{ fontSize: 16, fontWeight: 700, color: block.color, marginBottom: 16 }}>
              ✏️ 練習問題
            </h3>
            {quizDone ? (
              <div style={{ textAlign: "center", padding: "30px 0" }}>
                <div style={{ fontSize: 48, marginBottom: 12 }}>
                  {finalScore >= 80 ? "🎉" : finalScore >= 50 ? "👍" : "💪"}
                </div>
                <div style={{ fontSize: 24, fontWeight: 800, color: finalScore >= 80 ? C.green : finalScore >= 50 ? C.yellow : C.red, marginBottom: 8 }}>
                  {finalScore}%
                </div>
                <div style={{ fontSize: 14, color: C.textMuted, marginBottom: 24 }}>
                  {finalScore >= 80 ? "素晴らしい！" : finalScore >= 50 ? "惜しい！復習しよう" : "フラッシュカードで復習しよう"}
                </div>
                <Button onClick={() => setStep(6)}>フラッシュカードへ →</Button>
              </div>
            ) : (
              <QuizSection
                quiz={lesson.quiz}
                lessonId={lesson.id}
                progress={progress}
                setProgress={setProgress}
                onComplete={(score) => {
                  setFinalScore(score);
                  setQuizDone(true);
                }}
              />
            )}
          </div>
        )}

        {/* Step 6: Flashcards */}
        {step === 6 && (
          <div>
            <h3 style={{ fontSize: 16, fontWeight: 700, color: block.color, marginBottom: 16 }}>
              🃏 復習フラッシュカード
            </h3>
            <FlashCards cards={lesson.flashcards} />
            <div style={{ marginTop: 24 }}>
              <Button variant="success" onClick={onBack}>
                ← レッスン一覧に戻る
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ============================================================
// HOME SCREEN
// ============================================================
function HomeScreen({ progress, streak, onSelectLesson, onShowStats, onShowReview }) {
  const totalLessons = ALL_LESSONS.length;
  const completedCount = Object.values(progress).filter((p) => p.completed).length;
  const overallPct = totalLessons ? Math.round((completedCount / totalLessons) * 100) : 0;

  return (
    <div style={{ maxWidth: 680, margin: "0 auto" }}>
      {/* Hero */}
      <div
        style={{
          background: `linear-gradient(135deg, #0D1D3A, #06090F)`,
          borderBottom: `1px solid ${C.border}`,
          padding: "32px 24px 24px",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
          <div>
            <div style={{ fontSize: 11, color: C.cyan, fontWeight: 700, letterSpacing: 2, marginBottom: 4 }}>
              NATIVE GRAMMAR
            </div>
            <h1 style={{ fontSize: 26, fontWeight: 800, color: C.text, lineHeight: 1.2 }}>
              ネイティブ感覚で<br />英語文法を学ぶ
            </h1>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 11, color: C.textMuted, marginBottom: 2 }}>🔥 連続学習</div>
            <div style={{ fontSize: 28, fontWeight: 800, color: C.yellow }}>{streak}日</div>
          </div>
        </div>

        <div style={{ marginBottom: 8 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
            <span style={{ fontSize: 13, color: C.textMuted }}>総合進捗</span>
            <span style={{ fontSize: 13, color: C.blue }}>{completedCount}/{totalLessons} レッスン完了</span>
          </div>
          <ProgressBar value={overallPct} color={C.blue} height={8} />
        </div>
      </div>

      {/* Quick actions */}
      <div style={{ padding: "16px 24px", display: "flex", gap: 10, borderBottom: `1px solid ${C.border}` }}>
        <Button variant="ghost" onClick={onShowStats} style={{ flex: 1, textAlign: "center" }}>
          📊 統計
        </Button>
        <Button variant="ghost" onClick={onShowReview} style={{ flex: 1, textAlign: "center" }}>
          🔁 復習
        </Button>
      </div>

      {/* Blocks */}
      <div style={{ padding: "20px 24px" }}>
        <h2 style={{ fontSize: 16, fontWeight: 700, color: C.text, marginBottom: 16 }}>7つの学習ブロック</h2>
        {BLOCKS.map((block) => {
          const blockLessons = block.lessons;
          const done = blockLessons.filter((l) => progress[l.id]?.completed).length;
          const pct = blockLessons.length ? Math.round((done / blockLessons.length) * 100) : 0;
          const isComplete = done === blockLessons.length && blockLessons.length > 0;

          return (
            <div key={block.id} style={{ marginBottom: 20 }}>
              {/* Block header */}
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                <div
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 10,
                    background: block.color + "22",
                    border: `1px solid ${block.color}44`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 18,
                    flexShrink: 0,
                  }}
                >
                  {block.icon}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ fontSize: 15, fontWeight: 700, color: C.text }}>{block.title}</span>
                    {isComplete && <Badge color={C.green}>✓ 完了</Badge>}
                  </div>
                  <div style={{ fontSize: 12, color: C.textMuted }}>{block.subtitle} · {done}/{blockLessons.length}</div>
                </div>
              </div>

              <ProgressBar value={pct} color={block.color} height={4} />

              {/* Lessons */}
              <div style={{ marginTop: 10, display: "flex", flexDirection: "column", gap: 8 }}>
                {blockLessons.map((lesson) => {
                  const lp = progress[lesson.id] || {};
                  return (
                    <div
                      key={lesson.id}
                      onClick={() => onSelectLesson(lesson, block)}
                      style={{
                        background: C.card,
                        border: `1px solid ${lp.completed ? block.color + "44" : C.border}`,
                        borderRadius: 12,
                        padding: "12px 16px",
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        gap: 12,
                        transition: "border-color 0.2s",
                      }}
                    >
                      <div
                        style={{
                          width: 32,
                          height: 32,
                          borderRadius: 8,
                          background: lp.completed ? block.color + "33" : C.card2,
                          border: `1px solid ${lp.completed ? block.color : C.border}`,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: 14,
                          flexShrink: 0,
                        }}
                      >
                        {lp.completed ? "✓" : "▶"}
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 14, fontWeight: 600, color: C.text, marginBottom: 2 }}>{lesson.title}</div>
                        <div style={{ fontSize: 12, color: C.textMuted }}>{lesson.subtitle}</div>
                      </div>
                      {lp.quizScore !== undefined && (
                        <Badge color={lp.quizScore >= 80 ? C.green : lp.quizScore >= 50 ? C.yellow : C.red}>
                          {lp.quizScore}%
                        </Badge>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ============================================================
// MAIN APP
// ============================================================
export default function App() {
  const [progress, setProgress] = useLocalStorage("ng_progress", {});
  const [streak, setStreak] = useLocalStorage("ng_streak", 0);
  const [lastStudy, setLastStudy] = useLocalStorage("ng_last_study", null);
  const [screen, setScreen] = useState("home"); // home | lesson | stats | review
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [selectedBlock, setSelectedBlock] = useState(null);

  // Update streak on load
  useEffect(() => {
    const today = new Date().toDateString();
    if (lastStudy !== today) {
      const yesterday = new Date(Date.now() - 86400000).toDateString();
      setStreak(lastStudy === yesterday ? streak + 1 : 1);
      setLastStudy(today);
    }
  }, []);

  const handleSelectLesson = (lesson, block) => {
    setSelectedLesson(lesson);
    setSelectedBlock(block);
    setScreen("lesson");
  };

  return (
    <div style={{ minHeight: "100vh", background: C.bg, color: C.text }}>
      {screen === "home" && (
        <HomeScreen
          progress={progress}
          streak={streak}
          onSelectLesson={handleSelectLesson}
          onShowStats={() => setScreen("stats")}
          onShowReview={() => setScreen("review")}
        />
      )}
      {screen === "lesson" && selectedLesson && (
        <LessonScreen
          lesson={selectedLesson}
          block={selectedBlock}
          onBack={() => setScreen("home")}
          progress={progress}
          setProgress={setProgress}
        />
      )}
      {screen === "stats" && (
        <StatsScreen progress={progress} streak={streak} onClose={() => setScreen("home")} />
      )}
      {screen === "review" && (
        <ReviewScreen progress={progress} onClose={() => setScreen("home")} />
      )}
    </div>
  );
}
