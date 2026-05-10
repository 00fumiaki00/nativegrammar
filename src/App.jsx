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
// LESSON DATA — 7 PHASES: NATIVE GRAMMAR FLOW
// ============================================================
const BLOCKS = [
  // ─── PHASE 1: 英語の設計図 ───────────────────────────────
  {
    id: 1,
    title: "英語の設計図",
    subtitle: "The Blueprint",
    icon: "🧬",
    color: "#00D9FF",
    description: "英語の文はすべて「主語＋動詞」の契約で動いている",
    lessons: [
      {
        id: "1-1",
        title: "主語と動詞の契約",
        subtitle: "The S-V Contract",
        intro: {
          situation: "英語で何かを言おうとするとき、どこから始めればいいかわからない",
          jp: "英語の文には必ず「誰が／何が」（S）と「どうする／どうだ」（V）がある。この2つが文の骨格。",
        },
        examples: [
          { en: "Dogs bark.", jp: "犬は吠える。（S=Dogs, V=bark）" },
          { en: "She laughs.", jp: "彼女は笑う。（S=She, V=laughs）" },
          { en: "It rains.", jp: "雨が降る。（S=It, V=rains）" },
        ],
        nativeFeel: "「SとVは親友」\nVなしでは文にならない。Sなしでも文にならない。\n英語では必ず「誰が」を明示する。",
        explanation:
          "英語の最小単位は「S＋V」。これだけで完全な文になる。日本語は主語を省けるが、英語は省けない。'Is raining.'はNG — 'It is raining.'が必要。'It'は意味のない形式主語でも、必ずSが要る。この「SとVの契約」を理解すると、どんな複雑な文も骨格が見えてくる。",
        mistakes: [
          { wrong: "Is cold today.", right: "It is cold today.", note: "天気・時間・距離の主語は形式的な 'it' を使う。意味はないが文法上必須。" },
          { wrong: "My friend, very kind.", right: "My friend is very kind.", note: "動詞なしでは文にならない。名詞句だけでは文が完成しない。" },
        ],
        quiz: [
          {
            type: "fill",
            question: "次の文に最適な語を選んでください。___ raining outside.",
            answer: "It's",
            choices: ["Is", "It's", "This is", "There"],
            explanation: "天気を表すときは形式主語 'It' が必要。It is raining = It's raining。",
          },
          {
            type: "fill",
            question: "She ___ very happy today.",
            answer: "is",
            choices: ["be", "is", "are", "am"],
            explanation: "She は三人称単数。現在形の be 動詞は 'is'。SとVの一致（主述一致）も大切。",
          },
          {
            type: "order",
            question: "並び替え：[the / sings / bird / beautifully]",
            answer: "The bird sings beautifully.",
            explanation: "S（The bird）+ V（sings）+ 副詞（beautifully）の順。",
          },
        ],
        flashcards: [
          { front: "英語の最小文", back: "S + V だけで完全な文\n例：Dogs bark. / She laughs. / It rains." },
          { front: "天気・時間の主語", back: "必ず 'It' を使う（形式主語）\nIt is cold. / It is 3 o'clock. / It is far." },
          { front: "主述一致（Subject-Verb Agreement）", back: "I am / You are / He is\nI go / She goes（三単現 -s）\nSは必ずVと形が合う" },
        ],
      },
      {
        id: "1-2",
        title: "動詞が文の形を決める",
        subtitle: "Verbs Design Sentences",
        intro: {
          situation: "単語は知っているのに文が作れない",
          jp: "動詞を聞いた瞬間に「後ろに何が来るか」がわかる。動詞が文の設計図を持っている。",
        },
        examples: [
          { en: "She arrived.", jp: "彼女は到着した。（動詞だけで完結）" },
          { en: "She bought a book.", jp: "彼女は本を買った。（動詞＋目的語）" },
          { en: "She gave me a gift.", jp: "彼女は私にプレゼントをくれた。（動詞＋2つの目的語）" },
        ],
        nativeFeel: "動詞は「設計図」。\narriveは後ろに何もいらない。\nbuyは「何を？」を要求する。\ngiveは「誰に？」「何を？」の両方を要求する。",
        explanation:
          "英語には5つの文型があり、どれになるかは動詞が決める。①SV（arrive, sleep）②SVC（be, become, feel）③SVO（buy, like, eat）④SVOO（give, tell, show）⑤SVOC（make, call, find）。動詞を覚えるとき、その動詞がどの型を取るかをセットで覚えると、文が自然に作れるようになる。",
        mistakes: [
          { wrong: "Please explain me the situation.", right: "Please explain the situation to me.", note: "explain は SVOO を取らない。'explain + O + to + 人' が正しい形。動詞ごとに設計図が違う。" },
          { wrong: "She became happy the job.", right: "She became happy with the job.", note: "become は SVC（become + 形容詞/名詞）。目的語は取らない。" },
        ],
        quiz: [
          {
            type: "fill",
            question: "She ___ her friend happy.（make の SVOC 形）",
            answer: "made",
            choices: ["did", "made", "became", "gave"],
            explanation: "make は SVOC を取る代表的な動詞。She made her friend happy = 彼女は友達を幸せにした。",
          },
          {
            type: "fill",
            question: "He gave ___ a book.（誰に？を埋める）",
            answer: "me",
            choices: ["me", "my", "I", "mine"],
            explanation: "give は SVOO（give + 人 + 物）。動詞の直後に来る「人」は目的格（me, him, her）を使う。",
          },
          {
            type: "order",
            question: "並び替え：[told / the truth / me / he]",
            answer: "He told me the truth.",
            explanation: "tell は SVOO（tell + 人 + 物）。He told me the truth.（彼は私に真実を話した）",
          },
        ],
        flashcards: [
          { front: "5文型の早見表", back: "SV — She arrived.\nSVC — She is happy.\nSVO — She bought a book.\nSVOO — She gave me a gift.\nSVOC — She made me happy." },
          { front: "explain の注意点", back: "explain + O + to + 人 ✓\nexplain + 人 + O ✗\n例：Explain the plan to me. ✓" },
          { front: "動詞の種類で後ろが変わる", back: "自動詞（後ろにOなし）: sleep, arrive, happen\n他動詞（後ろにOあり）: buy, use, love\nどちらも取れる動詞: run, move, open" },
        ],
      },
    ],
  },
  // ─── PHASE 2: 動詞の2つの顔 ─────────────────────────────
  {
    id: 2,
    title: "動詞の2つの顔",
    subtitle: "State vs. Action",
    icon: "🎭",
    color: "#A78BFA",
    description: "「状態」と「動作」— この区別がすべての文法ルールの根本",
    lessons: [
      {
        id: "2-1",
        title: "beの本質",
        subtitle: "The Essence of 'be'",
        intro: {
          situation: "「彼は医者だ」「彼女は疲れている」「彼らは東京にいる」を英語で言いたい",
          jp: "be動詞は「イコール記号（＝）」。左辺と右辺をつなぐ。存在・状態・属性を表す。",
        },
        examples: [
          { en: "She is a doctor.", jp: "彼女は医者だ。（属性：She = a doctor）" },
          { en: "He is tired.", jp: "彼は疲れている。（状態：He = tired）" },
          { en: "They are in Tokyo.", jp: "彼らは東京にいる。（場所：They = in Tokyo）" },
        ],
        nativeFeel: "be動詞は「＝」記号のイメージ。\n「誰が（S）」＝「何/どんな状態（C）」\n動き・動作はない。ただ「そういう状態だ」と言っている。",
        explanation:
          "be動詞（am/is/are/was/were）は英語で最もよく使われる動詞。3つの役割がある：①属性「She is a doctor.」②状態「He is tired.」③存在・場所「They are in Tokyo.」。be動詞の後ろには名詞（補語）か形容詞が来る。これをSVC文型という。Phase1で「動詞が設計図を持つ」と学んだが、be動詞の設計図は「S ＝ C」という等式。",
        mistakes: [
          { wrong: "He be tired.", right: "He is tired.", note: "主語に合わせてbe動詞を変化させる。He/She/It → is。I → am。You/We/They → are。" },
          { wrong: "She is have a car.", right: "She has a car.", note: "be動詞と一般動詞は一緒に使えない。「持っている」は have/has を単独で使う。" },
        ],
        quiz: [
          {
            type: "fill",
            question: "The children ___ in the park.",
            answer: "are",
            choices: ["is", "are", "am", "be"],
            explanation: "The children は複数形（= They）なので 'are' を使う。",
          },
          {
            type: "fill",
            question: "I ___ a student when I was young.",
            answer: "was",
            choices: ["were", "was", "am", "be"],
            explanation: "過去の状態。I の過去形 be 動詞は 'was'。",
          },
          {
            type: "order",
            question: "並び替え：[very / the coffee / is / hot]",
            answer: "The coffee is very hot.",
            explanation: "SVC文型。The coffee（S）+ is（V=be）+ very hot（C=形容詞句）。",
          },
        ],
        flashcards: [
          { front: "be動詞の変化", back: "現在：am（I）/ is（He/She/It）/ are（You/We/They）\n過去：was（I/He/She/It）/ were（You/We/They）" },
          { front: "be動詞の3つの役割", back: "①属性：She is a teacher.\n②状態：He is happy.\n③場所：They are here." },
          { front: "be動詞のイメージ", back: "「＝」記号。左辺（S）と右辺（C）をつなぐ。\n動きなし。ただ「そういう状態だ」と言う。" },
        ],
      },
      {
        id: "2-2",
        title: "状態動詞と動作動詞",
        subtitle: "Stative vs. Dynamic Verbs",
        intro: {
          situation: "「I am knowing the answer.」と言ったら直された。なぜ？",
          jp: "動詞には「動画になれる（動作）」と「動画になれない（状態）」の2種類がある。この区別が進行形ルールの根本。",
        },
        examples: [
          { en: "I know the answer. ✓", jp: "私は答えを知っている。（状態→進行形不可）" },
          { en: "She loves him. ✓", jp: "彼女は彼を愛している。（状態→進行形不可）" },
          { en: "He is running. ✓", jp: "彼は走っている。（動作→進行形OK）" },
        ],
        nativeFeel: "状態動詞は「スナップ写真」。\n動作動詞は「動いている動画」。\n写真は進行中にできない（している最中がない）。\nknowは「知っているかどうか」で、途中がない。",
        explanation:
          "状態動詞の主なグループ：①心・感情（know, believe, want, love, hate, prefer）②知覚（see, hear, smell, taste, feel）③所有（have, own, belong）④存在（be, exist, contain）。ただし同じ動詞が動作動詞にもなるケースがある：'I think he is right.'（状態）vs 'I am thinking about it.'（動作：考え中）。",
        mistakes: [
          { wrong: "I am wanting coffee.", right: "I want coffee.", note: "want は状態動詞。進行形にしない。「コーヒーが欲しい」という状態は常に存在する。" },
          { wrong: "She is knowing French.", right: "She knows French.", note: "know は状態動詞。「フランス語を知っている」という状態であり、動作ではない。" },
        ],
        quiz: [
          {
            type: "fill",
            question: "He ___ a big house in the countryside.（所有）",
            answer: "owns",
            choices: ["is owning", "owns", "own", "is owned"],
            explanation: "own（所有する）は状態動詞。進行形にしない。",
          },
          {
            type: "fill",
            question: "She ___ about the problem right now.（考え中）",
            answer: "is thinking",
            choices: ["thinks", "is thinking", "thought", "think"],
            explanation: "think が「考え中」という動作を表すときは進行形OK。「信じている」という状態なら 'thinks' を使う。",
          },
          {
            type: "order",
            question: "並び替え：[belong / this / does / to you / book]",
            answer: "Does this book belong to you?",
            explanation: "belong は状態動詞。進行形にしない。疑問文は does を使う。",
          },
        ],
        flashcards: [
          { front: "主な状態動詞", back: "心：know, believe, think, want, love, hate\n知覚：see, hear, smell, taste, feel\n所有：have, own, belong\n存在：be, exist, contain" },
          { front: "状態動詞のルール", back: "✗ I am knowing / am wanting / am owning\n✓ I know / want / own\n→ 進行形にしない" },
          { front: "think の2つの顔", back: "状態：I think he is right.（〜と思う）\n動作：I am thinking about it.（考え中）\n→ 意味によって使い分ける" },
        ],
      },
    ],
  },
  // ─── PHASE 3: 時間の見方 ─────────────────────────────────
  {
    id: 3,
    title: "時間の見方",
    subtitle: "Tense × Aspect",
    icon: "⏱",
    color: "#4F8EF7",
    description: "英語の時間表現は「いつ」より「どう見るか」が核心",
    lessons: [
      {
        id: "3-1",
        title: "時制とアスペクトの組み合わせ",
        subtitle: "Tense × Aspect Grid",
        intro: {
          situation: "「食べた」「食べていた」「食べてしまっていた」の違いがわからない",
          jp: "英語の時間表現には2つの軸がある：①時（過去/現在）②アスペクト（単純/進行/完了）。この組み合わせで全体が見えてくる。",
        },
        examples: [
          { en: "She ate. / She was eating. / She had eaten.", jp: "食べた（事実）/ 食べていた（途中）/ 食べ終えていた（前の完了）" },
          { en: "He works. / He is working. / He has worked.", jp: "働く（習慣）/ 働いている（今）/ 働いてきた（今も続く結果）" },
          { en: "I ran. / I was running. / I had been running.", jp: "走った（事実）/ 走っていた（途中）/ ずっと走り続けていた（前から続く）" },
        ],
        nativeFeel: "アスペクトは「カメラアングル」。\n単純＝カットされた1枚の写真（事実・習慣）\n進行＝録画中の動画（途中）\n完了＝結果として残っているもの（橋）",
        explanation:
          "時制（Tense）：過去か現在か（未来はwill/be going toで表現）。アスペクト（Aspect）：単純（Simple）・進行（Progressive：be+-ing）・完了（Perfect：have+過去分詞）。例えば「過去進行形」は「過去のある時点で進行中だった」= 'I was sleeping when he called.'（彼が電話したとき私は寝ていた）。時制とアスペクトを分けて考えると、英語の時間表現の全体地図が見える。",
        mistakes: [
          { wrong: "I was eating already when he called.", right: "I had already eaten when he called.", note: "「彼が電話する前にすでに食べ終わっていた」→ 過去より前の完了 = 過去完了形（had+過去分詞）。" },
          { wrong: "She has gone to Paris yesterday.", right: "She went to Paris yesterday.", note: "yesterday（特定の過去時点）があるときは現在完了を使えない。完全な過去＝過去形。" },
        ],
        quiz: [
          {
            type: "fill",
            question: "When I arrived, she ___ dinner.（到着した時、彼女は夕食を作っている途中だった）",
            answer: "was cooking",
            choices: ["cooked", "was cooking", "had cooked", "cooks"],
            explanation: "過去のある時点で進行中 = 過去進行形（was/were + -ing）。",
          },
          {
            type: "fill",
            question: "By the time he came, I ___ the book.（彼が来たときまでに、私はその本を読み終えていた）",
            answer: "had finished",
            choices: ["finished", "was finishing", "had finished", "have finished"],
            explanation: "過去のある時点より前に完了 = 過去完了形（had + 過去分詞）。",
          },
          {
            type: "order",
            question: "並び替え：[been / she / for / here / has / years / three]",
            answer: "She has been here for three years.",
            explanation: "「3年間ずっとここにいる（今も）」= 現在完了（has/have + 過去分詞）+ for + 期間。",
          },
        ],
        flashcards: [
          { front: "アスペクトの3種類", back: "単純：事実・習慣（She eats / She ate）\n進行：途中・動画（She is eating / was eating）\n完了：過去→現在の橋（She has eaten / had eaten）" },
          { front: "過去進行形の使い方", back: "was/were + -ing\n「〜していた（その最中）」\n例：I was sleeping when he called." },
          { front: "過去完了形の使い方", back: "had + 過去分詞\n「〜してしまっていた（さらに前の過去）」\n例：She had left when I arrived." },
        ],
      },
      {
        id: "3-2",
        title: "現在完了の核心",
        subtitle: "The Bridge from Past to Now",
        intro: {
          situation: "「I lost my wallet.」と「I've lost my wallet.」の違いがわからない",
          jp: "現在完了は「過去の出来事が今の状況をつくっている」という橋のような表現。単なる過去の事実とは違う。",
        },
        examples: [
          { en: "I've lost my wallet.", jp: "財布をなくしてしまった（→だから今困っている）" },
          { en: "She has lived here for ten years.", jp: "彼女は10年ここに住んでいる（今もそう）" },
          { en: "Have you ever been to Paris?", jp: "パリに行ったことある？（人生経験）" },
        ],
        nativeFeel: "「橋」のイメージ。\n過去の出来事が今の状況をつくっている。\n'I've lost my wallet.' = 過去に失った → 今も持っていない。\n'I lost it yesterday.' = ただの過去の事実。今との関係は語っていない。",
        explanation:
          "現在完了（have/has + 過去分詞）の主な使い方：①経験「Have you ever tried sushi?」②結果「I've broken my leg.」（だから今歩けない）③継続「She has worked here since 2020.」（今も）④完了「I've just finished.」（たった今終わった）。for（期間：for 3 years）とsince（起点：since 2020）は現在完了の定番。",
        mistakes: [
          { wrong: "I have seen him yesterday.", right: "I saw him yesterday.", note: "yesterday など「過去の特定時点」を示す言葉があると、現在完了は使えない。橋が壊れるから。" },
          { wrong: "She has went there.", right: "She has gone there.", note: "have の後ろは必ず「過去分詞」。go → went（過去）→ gone（過去分詞）。" },
        ],
        quiz: [
          {
            type: "fill",
            question: "I ___ this movie three times.（3回見たことがある）",
            answer: "have seen",
            choices: ["saw", "have seen", "was seeing", "see"],
            explanation: "人生の経験を表す現在完了。have/has + 過去分詞。",
          },
          {
            type: "fill",
            question: "She ___ here since she was born.（生まれてからずっとここに住んでいる）",
            answer: "has lived",
            choices: ["lived", "has lived", "is living", "was living"],
            explanation: "since（〜以来）+ 現在完了で「ある時点から今まで継続」を表す。",
          },
          {
            type: "order",
            question: "並び替え：[you / have / met / ever / a celebrity]",
            answer: "Have you ever met a celebrity?",
            explanation: "経験を聞く現在完了疑問文。Have + S + ever + 過去分詞...?",
          },
        ],
        flashcards: [
          { front: "現在完了の4用法", back: "経験：Have you ever...?\n結果：I've lost my key.（今もない）\n継続：She has worked here for 5 years.\n完了：I've just finished." },
          { front: "使えない言葉", back: "現在完了と一緒に使えない：\nyesterday / last year / in 2020 / then / ago\n→ 過去の特定時点を示す言葉は過去形を使う" },
          { front: "for と since", back: "for + 期間（長さ）: for three years, for a week\nsince + 起点（いつから）: since 2020, since Monday\n両方とも現在完了と使う" },
        ],
      },
    ],
  },
  // ─── PHASE 4: 文の拡張 ───────────────────────────────────
  {
    id: 4,
    title: "文の拡張",
    subtitle: "Expanding Sentences",
    icon: "🌿",
    color: "#00E5A0",
    description: "動詞が決めた骨格に、修飾語を加えて豊かな文へ",
    lessons: [
      {
        id: "4-1",
        title: "修飾語の置き場所",
        subtitle: "Where Modifiers Go",
        intro: {
          situation: "形容詞や副詞をどこに置けばいいか迷う",
          jp: "英語の修飾語には「置き場所のルール」がある。形容詞は名詞の前、副詞は柔軟だが核心に近い方が強調される。",
        },
        examples: [
          { en: "a beautiful old Italian wooden chair", jp: "美しい古いイタリア製の木の椅子（形容詞の順番）" },
          { en: "She speaks English fluently.", jp: "彼女は英語を流暢に話す。（副詞は文末）" },
          { en: "He almost always arrives on time.", jp: "彼はほぼいつも時間通りに来る。（頻度副詞の位置）" },
        ],
        nativeFeel: "形容詞の順番は「核心に近い方が大事」。\n木の椅子（材質）→ イタリア製（産地）→ 古い（年齢）→ 美しい（評価）\n評価は一番外側、材質が一番名詞に近い。",
        explanation:
          "形容詞の順序（OSASCOMP）：Opinion（評価）→ Size（大きさ）→ Age（年齢）→ Shape（形）→ Color（色）→ Origin（産地）→ Material（材質）→ Purpose（目的）。副詞の位置：頻度副詞（always, often, never）はbe動詞の後ろ・一般動詞の前。様態副詞（fluently, quickly）は文末が基本。",
        mistakes: [
          { wrong: "a wooden old beautiful Italian chair", right: "a beautiful old Italian wooden chair", note: "形容詞の順番は決まっている。Opinion → Age → Origin → Material の順。" },
          { wrong: "She always is late.", right: "She is always late.", note: "頻度副詞（always）はbe動詞の後ろに置く。" },
        ],
        quiz: [
          {
            type: "fill",
            question: "He ___ speaks too fast.（いつも）",
            answer: "always",
            choices: ["always", "never", "yet", "still"],
            explanation: "頻度副詞 always は一般動詞の前。He always speaks...。",
          },
          {
            type: "fill",
            question: "She bought a ___ French silk scarf.（美しい）",
            answer: "beautiful",
            choices: ["silk", "beautiful", "French", "old"],
            explanation: "Opinion（beautiful）は一番外側（名詞から遠い位置）。beautiful French silk scarf。",
          },
          {
            type: "order",
            question: "並び替え：[she / the / quickly / finished / test]",
            answer: "She quickly finished the test.",
            explanation: "様態副詞 quickly は動詞の直前か文末。She quickly finished... が自然。",
          },
        ],
        flashcards: [
          { front: "形容詞の順番 OSASCOMP", back: "Opinion → Size → Age → Shape → Color → Origin → Material → Purpose\n例：a beautiful little old round green French silver cooking pot" },
          { front: "頻度副詞の位置", back: "be動詞の後ろ: She is always happy.\n一般動詞の前: She always arrives early.\nalways / usually / often / sometimes / rarely / never" },
          { front: "様態副詞の位置", back: "基本は文末: She speaks fluently.\n目的語がある場合は目的語の後: She finished the test quickly.\n動詞の直前も可（強調）: She quickly left." },
        ],
      },
      {
        id: "4-2",
        title: "前置詞の感覚",
        subtitle: "Prepositions as Spatial Concepts",
        intro: {
          situation: "in/on/at、for/since/during の使い分けができない",
          jp: "前置詞は「空間感覚」から来ている。時間・場所・関係を「絵」でイメージすると覚えやすい。",
        },
        examples: [
          { en: "in a box / in Tokyo / in March", jp: "箱の中 / 東京という空間の中 / 3月という期間の中" },
          { en: "on the table / on Monday / on time", jp: "テーブルの表面上 / 月曜日という点上 / 時間という点ちょうど上" },
          { en: "at the door / at noon / at first", jp: "ドアという点で / 正午という点で / 最初の時点で" },
        ],
        nativeFeel: "in＝「中に包まれている」大きな空間・期間\non＝「表面に触れている」接触・特定の点\nat＝「一点」ピンポイント・具体的な場所・時刻",
        explanation:
          "場所：in（空間の内側）/ on（表面接触）/ at（一点）。時間：in（月・年・季節・時間帯）/ on（曜日・日付）/ at（時刻・時点）。注意：'in the morning' だが 'on Monday morning'。期間：for（継続期間）/ during（出来事と並行）/ since（起点から今まで）。",
        mistakes: [
          { wrong: "I arrived at Japan.", right: "I arrived in Japan.", note: "国・都市などの「空間の中」は in。at は具体的な場所の一点（at the station, at home）。" },
          { wrong: "She studied during 3 hours.", right: "She studied for 3 hours.", note: "「3時間の間」という継続期間は for。during は「〜の間に（出来事と並行して）」。" },
        ],
        quiz: [
          {
            type: "fill",
            question: "We met ___ a coffee shop in Shibuya.",
            answer: "at",
            choices: ["in", "on", "at", "by"],
            explanation: "具体的な場所の一点 = at。a coffee shop という建物の一点で会った。",
          },
          {
            type: "fill",
            question: "She was born ___ 1998.",
            answer: "in",
            choices: ["in", "on", "at", "for"],
            explanation: "年（1998年）という期間の中 = in。'in 1998, in March, in the morning'。",
          },
          {
            type: "order",
            question: "並び替え：[the / on / meet / let's / Friday]",
            answer: "Let's meet on Friday.",
            explanation: "曜日 = on。on Monday, on Friday, on Christmas Day。",
          },
        ],
        flashcards: [
          { front: "場所の前置詞", back: "in：空間の内側（in a room, in Tokyo）\non：表面接触（on the table, on the wall）\nat：一点（at the door, at school, at home）" },
          { front: "時間の前置詞", back: "in：月・年・季節・時間帯（in March, in 2020, in the morning）\non：曜日・日付（on Monday, on July 4th）\nat：時刻（at 3pm, at noon, at night）" },
          { front: "for / during / since", back: "for + 期間の長さ: for 3 hours, for a week\nduring + 名詞（出来事）: during the meeting\nsince + 起点: since 2020, since Monday" },
        ],
      },
    ],
  },
  // ─── PHASE 5: 疑問と否定の仕組み ─────────────────────────
  {
    id: 5,
    title: "疑問と否定の仕組み",
    subtitle: "Questions & Negation",
    icon: "❓",
    color: "#FFD166",
    description: "助動詞システムが疑問文・否定文のすべてを動かしている",
    lessons: [
      {
        id: "5-1",
        title: "助動詞システム",
        subtitle: "The Auxiliary Engine",
        intro: {
          situation: "疑問文・否定文を作るとき do/does/did をいつ使うか混乱する",
          jp: "英語の疑問文・否定文には「助動詞エンジン」が必要。一般動詞にはdo/does/did を、be動詞・モーダルにはそのままひっくり返す。",
        },
        examples: [
          { en: "She likes coffee. → Does she like coffee?", jp: "一般動詞 → does を使って疑問文に" },
          { en: "He is tired. → Is he tired?", jp: "be動詞 → そのままひっくり返す（does不要）" },
          { en: "She can swim. → Can she swim?", jp: "モーダル動詞 → そのままひっくり返す（does不要）" },
        ],
        nativeFeel: "do/does/did は「見えない助動詞」。\n肯定文では隠れているが、疑問・否定で姿を現す。\nbe動詞・モーダルは自分でひっくり返せるので do は不要。",
        explanation:
          "疑問文の公式：①be動詞→ Be + S + ...? ②一般動詞→ Do/Does/Did + S + 動詞の原形...? ③モーダル→ Modal + S + 動詞の原形...? 否定文：①be動詞→ S + be + not ②一般動詞→ S + don't/doesn't/didn't + 動詞の原形 ③モーダル→ S + modal + not。三人称単数現在（he/she/it）のとき does/doesn't を使い、動詞は原形に戻る。",
        mistakes: [
          { wrong: "Do you can swim?", right: "Can you swim?", note: "モーダル（can, will, should）は自分で疑問文を作れる。do は不要。" },
          { wrong: "She doesn't likes coffee.", right: "She doesn't like coffee.", note: "doesn't を使うとき動詞は原形に戻る。'likes' → 'like'。doesn't が三単現の役割を担うから。" },
        ],
        quiz: [
          {
            type: "fill",
            question: "___ she speak Japanese?（一般動詞・三人称単数）",
            answer: "Does",
            choices: ["Do", "Does", "Is", "Has"],
            explanation: "she（三人称単数）+ 一般動詞（speak）の疑問文 = Does。",
          },
          {
            type: "fill",
            question: "They ___ play tennis last weekend.（否定・過去）",
            answer: "didn't",
            choices: ["don't", "doesn't", "didn't", "wasn't"],
            explanation: "過去の否定（一般動詞）= didn't + 動詞の原形。",
          },
          {
            type: "order",
            question: "並び替え：[meet / you / where / did / him]",
            answer: "Where did you meet him?",
            explanation: "疑問詞 + did + S + 動詞の原形...? の語順。",
          },
        ],
        flashcards: [
          { front: "疑問文の3パターン", back: "be動詞: Is she happy? / Were they there?\n一般動詞: Do/Does/Did + S + 原形?\nモーダル: Can/Will/Should + S + 原形?" },
          { front: "否定文の作り方", back: "be動詞: She is not（isn't）happy.\n一般動詞: She doesn't/didn't like it.\nモーダル: She can't / won't / shouldn't." },
          { front: "do/does/did の使い分け", back: "現在・単数三人称: does/doesn't\n現在・その他: do/don't\n過去: did/didn't\n→ doesn't/didn't のあとは動詞を原形に！" },
        ],
      },
      {
        id: "5-2",
        title: "疑問文の語順感覚",
        subtitle: "Question Word Order",
        intro: {
          situation: "Wh疑問文で語順を間違える。「Where she lives?」と言ってしまう",
          jp: "疑問文では助動詞が主語の前に出る（倒置）。Wh疑問はその前に疑問詞を置くだけ。",
        },
        examples: [
          { en: "You are tired. → Are you tired?", jp: "Be動詞が前に出る（倒置）" },
          { en: "She works there. → Does she work there? → Where does she work?", jp: "do を足して倒置 → 疑問詞を頭に" },
          { en: "He can drive. → Can he drive? → What can he drive?", jp: "モーダルが前に出る → 疑問詞を頭に" },
        ],
        nativeFeel: "「助動詞が前に飛び出す」イメージ。\nShe does work there.（強調）→ Does she work there?（疑問）\n疑問詞（Where/What/Who/When/Why/How）は頭に来るだけ。\n語順は変わらない。",
        explanation:
          "Wh疑問文の語順：疑問詞 + 助動詞 + S + 動詞の原形。例外：疑問詞自体が主語の場合は倒置しない。'Who called you?'（Whoが主語→倒置なし）vs 'Who did you call?'（youが主語→倒置あり）。間接疑問文（文中の疑問）では語順が平叙文に戻る：'I know where she lives.'（where she livesは平叙文の語順）。",
        mistakes: [
          { wrong: "Where she lives?", right: "Where does she live?", note: "一般動詞の疑問文には does/did が必要。Where + does + S + 動詞の原形。" },
          { wrong: "Who did call you?", right: "Who called you?", note: "Who が主語のとき倒置は不要。'Who called you?' = 誰があなたに電話した？（Who = S）" },
        ],
        quiz: [
          {
            type: "fill",
            question: "___ does she go to work?（どうやって通勤している？）",
            answer: "How",
            choices: ["What", "How", "Where", "When"],
            explanation: "手段・方法を聞く疑問詞は How。How does she go to work?",
          },
          {
            type: "fill",
            question: "I don't know ___ he left.（なぜ彼が去ったのか）（間接疑問）",
            answer: "why",
            choices: ["why", "why did", "why he did", "that why"],
            explanation: "間接疑問文では疑問詞 + 平叙文の語順。I don't know why he left.（did は使わない）",
          },
          {
            type: "order",
            question: "並び替え：[you / did / yesterday / what / do]",
            answer: "What did you do yesterday?",
            explanation: "What（疑問詞）+ did（助動詞）+ you（S）+ do（動詞原形）+ yesterday。",
          },
        ],
        flashcards: [
          { front: "Wh疑問文の語順", back: "疑問詞 + 助動詞 + S + 動詞の原形\nWhere does she live?\nWhat did he say?\nHow can I help you?" },
          { front: "疑問詞が主語のとき", back: "倒置しない！\nWho called you?（Whoが主語）\nWhat happened?（Whatが主語）\n→ 倒置なし・did なし" },
          { front: "間接疑問文（文中の疑問）", back: "疑問詞 + 平叙文の語順\n✓ I know where she lives.\n✗ I know where does she live.\n→ 文中に来ると普通の語順に戻る" },
        ],
      },
    ],
  },
  // ─── PHASE 6: 視点の転換 ─────────────────────────────────
  {
    id: 6,
    title: "視点の転換",
    subtitle: "Shifting Perspective",
    icon: "🔄",
    color: "#FF6B6B",
    description: "受動態とモーダルは「誰の視点で、どの確度で語るか」",
    lessons: [
      {
        id: "6-1",
        title: "受動態の本質",
        subtitle: "The Essence of Passive Voice",
        intro: {
          situation: "受動態をただの文法変換として覚えているが、なぜ使うかわからない",
          jp: "受動態は「誰がしたか」より「何が起きたか/どうなったか」を前に出したいとき使う。視点の選択。",
        },
        examples: [
          { en: "Someone built this bridge in 1890.", jp: "→ This bridge was built in 1890.（誰が→不明/重要でない）" },
          { en: "People speak English worldwide.", jp: "→ English is spoken worldwide.（英語に注目）" },
          { en: "They arrested the suspect.", jp: "→ The suspect was arrested.（容疑者に注目、誰がしたかは省略）" },
        ],
        nativeFeel: "主語が「された側」になる。\n「何が起きたか」を語りたいとき、\n「誰がしたか」よりも「どうなったか」が大事なとき。\nニュースや科学文では受動態が自然。",
        explanation:
          "受動態の形：be + 過去分詞（+ by + 行為者）。「by + 行為者」は意図的に省略されることが多い（行為者が不明・不重要・言いたくないとき）。時制は be 動詞を変える：was/were built（過去）/ is built（現在）/ has been built（現在完了）/ will be built（未来）。受動態は動作の結果・状態の描写や、フォーマルな文で使われやすい。",
        mistakes: [
          { wrong: "The book was wrote by her.", right: "The book was written by her.", note: "受動態は be + 過去分詞。write の過去分詞は written（× wrote は過去形）。" },
          { wrong: "I was happened to find it.", right: "It happened that I found it. / I happened to find it.", note: "happen, occur, appear など自動詞は受動態にできない。" },
        ],
        quiz: [
          {
            type: "fill",
            question: "This novel ___ by a famous author in 1925.（書かれた）",
            answer: "was written",
            choices: ["wrote", "was written", "is written", "had written"],
            explanation: "過去の受動態 = was/were + 過去分詞。write → written。",
          },
          {
            type: "fill",
            question: "English ___ in many countries.（話されている）",
            answer: "is spoken",
            choices: ["speaks", "is spoken", "was spoken", "has spoken"],
            explanation: "現在の事実・習慣の受動態 = is/are + 過去分詞。",
          },
          {
            type: "order",
            question: "並び替え：[been / the / has / repaired / car]",
            answer: "The car has been repaired.",
            explanation: "現在完了受動態 = has/have + been + 過去分詞。",
          },
        ],
        flashcards: [
          { front: "受動態の形", back: "be + 過去分詞（+ by + 行為者）\n現在: is/are + 過去分詞\n過去: was/were + 過去分詞\n完了: has/have been + 過去分詞" },
          { front: "受動態を使う理由", back: "①行為者が不明: It was stolen.\n②行為者が重要でない: English is taught here.\n③意図的に隠す: Mistakes were made.\n④注目を出来事/結果に向ける" },
          { front: "注意：自動詞は受動態にできない", back: "happen, occur, appear, arrive, exist など\n✗ It was happened.\n✓ It happened.\n→ 目的語を持たない動詞は受動態にできない" },
        ],
      },
      {
        id: "6-2",
        title: "モーダルの確度スペクトラム",
        subtitle: "Modal Verbs: Degrees of Certainty",
        intro: {
          situation: "can/could/may/might/must/should の使い分けが曖昧",
          jp: "モーダル動詞は「断言→可能性→義務→許可」の確度スペクトラム。強さに差がある。",
        },
        examples: [
          { en: "It must be true. / It might be true. / It can't be true.", jp: "絶対そうだ / そうかもしれない / そのはずがない（推量の強さ）" },
          { en: "You must go. / You should go. / You can go.", jp: "絶対行かなければ / 行くべき / 行っていいよ（義務・許可）" },
          { en: "She can swim. / She could swim as a child.", jp: "今泳げる / 子供の頃泳げた（能力の現在・過去）" },
        ],
        nativeFeel: "確度の強さ：must（95%）> will（85%）> should（75%）> may（50%）> might（30%）\n義務の強さ：must > have to > should > ought to > could\n「強い言い方」vs「柔らかい言い方」の選択。",
        explanation:
          "推量：must（ほぼ確実）/ will（かなり確実）/ should（そのはず）/ may（かもしれない）/ might/could（ひょっとしたら）/ can't（あり得ない）。能力：can（今できる）/ could（過去できた・丁寧）/ be able to（より広い場面で使える）。義務・助言：must/have to（強制）/ should/ought to（助言）/ had better（警告）。注意：モーダルの後ろは必ず動詞の原形（to なし）。",
        mistakes: [
          { wrong: "You must to go.", right: "You must go.", note: "モーダル動詞の後ろは to なし の動詞原形。must go / can swim / should eat。" },
          { wrong: "She can to swim.", right: "She can swim.", note: "can の後も to なし。'be able to' は to ありだが、can は to 不要。" },
        ],
        quiz: [
          {
            type: "fill",
            question: "He ___ be at home — his car is in the driveway.（ほぼ確実）",
            answer: "must",
            choices: ["must", "might", "should", "could"],
            explanation: "証拠から高い確信 = must。車があるから家にいるはず。",
          },
          {
            type: "fill",
            question: "You ___ see a doctor. That cough sounds serious.（強い助言）",
            answer: "should",
            choices: ["must", "should", "may", "might"],
            explanation: "強い助言・勧め = should。should = 「〜すべき」。",
          },
          {
            type: "order",
            question: "並び替え：[she / be / might / late / today]",
            answer: "She might be late today.",
            explanation: "低い可能性の推量 = might。She might be late today.（今日遅れるかもしれない）",
          },
        ],
        flashcards: [
          { front: "推量のモーダル（強→弱）", back: "must（95%）: It must be true.\nwill（85%）: That will be John.\nmay（50%）: She may come.\nmight/could（30%）: It might rain.\ncan't（0%）: That can't be right." },
          { front: "義務・助言のモーダル", back: "must/have to：強制・義務\nshould/ought to：助言・すべき\nhad better：警告（しないと困る）\ncould：提案（〜してもいいかも）" },
          { front: "モーダルのルール", back: "①後ろは必ず動詞の原形（to なし）\n②過去形に見えても現在・丁寧の意味あり（could, would, might）\n③主語が変わっても形は変わらない（he must / she might）" },
        ],
      },
    ],
  },
  // ─── PHASE 7: 思考の接続 ─────────────────────────────────
  {
    id: 7,
    title: "思考の接続",
    subtitle: "Connecting Thoughts",
    icon: "🔗",
    color: "#F97316",
    description: "関係節と条件文で、複雑な考えを自然に繋げる",
    lessons: [
      {
        id: "7-1",
        title: "関係節の感覚",
        subtitle: "Relative Clauses",
        intro: {
          situation: "「私が昨日会った男性」を1文で言えない",
          jp: "関係節は「名詞に説明ラベルを貼る」技術。the man who called you（あなたに電話した男性）のように、名詞に文をくっつける。",
        },
        examples: [
          { en: "The man who called you is my brother.", jp: "あなたに電話した男性は私の兄です。（who = person）" },
          { en: "The book that I bought is interesting.", jp: "私が買った本は面白い。（that = thing）" },
          { en: "The city where I grew up is beautiful.", jp: "私が育った街は美しい。（where = place）" },
        ],
        nativeFeel: "名詞の後ろに「説明ラベル」を貼るイメージ。\nthe man [who called you]：[who called you] がラベル。\n関係詞はラベルの中で「名詞の代わり」をしている。",
        explanation:
          "関係詞の種類：who/that（人）/ which/that（物・事）/ where（場所）/ when（時）/ whose（所有）/ why（理由）。限定用法（ラベル必須）vs 非限定用法（補足情報）：My brother, who lives in Tokyo, is a doctor.（コンマあり→補足情報）。目的語になる関係詞は省略できる：The book (that) I bought...。",
        mistakes: [
          { wrong: "The man which called you.", right: "The man who called you.", note: "人には who（またはthat）を使う。which は物・事に使う。" },
          { wrong: "The city where I grew up there is beautiful.", right: "The city where I grew up is beautiful.", note: "関係詞が代わりになっているので、there や it を重複させない。" },
        ],
        quiz: [
          {
            type: "fill",
            question: "She's the person ___ helped me the most.（人）",
            answer: "who",
            choices: ["which", "who", "where", "what"],
            explanation: "人を修飾する関係詞 = who（またはthat）。",
          },
          {
            type: "fill",
            question: "This is the house ___ Shakespeare was born.（場所）",
            answer: "where",
            choices: ["which", "who", "where", "when"],
            explanation: "場所を修飾する関係詞 = where。",
          },
          {
            type: "order",
            question: "並び替え：[gave / I / the book / you / that / is / here]",
            answer: "The book that I gave you is here.",
            explanation: "The book [that I gave you] is here. — 関係節で「あなたにあげた」という情報を the book に付加。",
          },
        ],
        flashcards: [
          { front: "関係詞の種類", back: "who/that：人\nwhich/that：物・事\nwhere：場所\nwhen：時\nwhose：所有（whose + 名詞）\nwhy：理由（the reason why）" },
          { front: "目的格の関係詞は省略できる", back: "The book (that) I bought is good.\nThe man (who/that) I met was kind.\n→ 関係詞が目的語の場合は省略可" },
          { front: "限定 vs 非限定", back: "限定（コンマなし）: The book that I bought\n→ どの本かを特定する情報\n非限定（コンマあり）: The book, which I bought,\n→ 補足情報（なくても文が成立）" },
        ],
      },
      {
        id: "7-2",
        title: "条件文と現実からの距離",
        subtitle: "Conditionals: Real vs. Unreal",
        intro: {
          situation: "「もし〜なら」の文で時制がバラバラになる",
          jp: "条件文の時制は「現実からの距離」で決まる。現実に近いほど現在形、遠いほど過去・過去完了形になる。",
        },
        examples: [
          { en: "If it rains, I'll stay home.（Type 1）", jp: "もし雨が降ったら家にいます。（現実の可能性あり）" },
          { en: "If I were rich, I'd travel the world.（Type 2）", jp: "もし金持ちなら世界を旅するのに。（現実には金持ちじゃない）" },
          { en: "If I had studied, I would have passed.（Type 3）", jp: "もし勉強していたら合格していたのに。（過去の事実の逆）" },
        ],
        nativeFeel: "「現実からの距離」＝「時制が過去に退く」。\nType 1（可能性あり）: if + 現在形\nType 2（現実に反する）: if + 過去形（were/had）\nType 3（過去の事実の逆）: if + 過去完了\n動詞が「後ずさり」するほど、現実から離れていく。",
        explanation:
          "Type 1（Real Conditional）：If + S + 現在形, S + will + 原形。実際に起こりうる。Type 2（Unreal Present）：If + S + 過去形（were）, S + would + 原形。今の現実に反する仮定。Beは主語に関係なく were を使うのが正式（I were）。Type 3（Unreal Past）：If + S + 過去完了, S + would have + 過去分詞。過去の事実の逆。Mixed：If + 過去完了, S + would + 原形（過去の仮定が今に影響）。",
        mistakes: [
          { wrong: "If I will go there, I will see him.", right: "If I go there, I will see him.", note: "if 節（条件節）の中では will を使わない。未来のことでも現在形で表す。" },
          { wrong: "If I was you, I would apologize.", right: "If I were you, I would apologize.", note: "仮定法では主語が I でも be 動詞は were を使う（フォーマル・正式）。" },
        ],
        quiz: [
          {
            type: "fill",
            question: "If it ___ tomorrow, we'll cancel the picnic.（雨が降ったら）",
            answer: "rains",
            choices: ["will rain", "rains", "rained", "would rain"],
            explanation: "Type 1：if 節の中は現在形。未来のことでも will は使わない。",
          },
          {
            type: "fill",
            question: "If I ___ you, I would tell the truth.（あなたの立場なら）",
            answer: "were",
            choices: ["am", "was", "were", "would be"],
            explanation: "Type 2（仮定法過去）: if + were（主語に関わらず）。If I were you = あなたの立場だったら（実際はそうではない）。",
          },
          {
            type: "order",
            question: "並び替え：[studied / had / I / I / harder / would / if / passed / have]",
            answer: "If I had studied harder, I would have passed.",
            explanation: "Type 3：If + had + 過去分詞, would have + 過去分詞。過去の事実の逆の仮定。",
          },
        ],
        flashcards: [
          { front: "3つの条件文", back: "Type 1（可能性あり）: If it rains, I'll stay.\nType 2（今の逆）: If I were rich, I'd travel.\nType 3（過去の逆）: If I had known, I would have helped." },
          { front: "if節のルール", back: "if節の中では will/would を使わない\nType 1: if + 現在形（未来でも）\nType 2: if + 過去形/were\nType 3: if + had + 過去分詞" },
          { front: "仮定法のwere", back: "Type 2では主語に関わらず were を使う\nIf I were you...\nIf she were here...\nIf it were possible...\n（was も口語では使われるが were が正式）" },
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
