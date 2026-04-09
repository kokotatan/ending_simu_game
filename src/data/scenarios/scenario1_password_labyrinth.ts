import type { Scenario } from "../types";

export const scenarioPasswordLabyrinth: Scenario = {
  id: "password_labyrinth",
  portraitPath: "/portraits/yoshiaki.png",
  speakerName: "義明",
  title: "鍵のかかったさよなら",
  subtitle: "68歳・元エンジニア",
  school: "東京工業大学 / 元システムエンジニア",
  description: "余命を宣告された元エンジニアが、自分のデジタル遺品を整理しようとする。だが、パスワードの迷宮、紐付いた口座、消せない記録……現代の「デジタル終活」は、想像以上に険しかった。",
  bio: "40年間エンジニアとして働いてきた。無口で実直な性格。最近、余命宣告を受け、遺される家族のためにデジタルデータの整理を始めたが、「パスワードを残すべきか」という問いに行き当たった。",
  theme: "「技術で守る、最後の愛」",
  tags: ["デジタル終活", "実直", "孤軍奮闘"],
  initialMoney: 1500000,
  initialNodeId: "pl_intro",
  stats: [
    { label: "デジタル遺品の混乱度", value: 80, color: "orange" },
    { label: "心の整理度", value: 10, color: "white" },
    { label: "体調", value: 80, color: "red" },
  ],
  nodes: {

    // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    // 第1章：始まり
    // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

    pl_intro: {
      id: "pl_intro",
      character: "grandpa_hacker",
      speakerName: "義明",
      text: [
        "……先生に「余命は一年ほどです」と告げられた日から、私の時間の感じ方が変わった。",
        "今日は和子が孫の運動会で外出している。家に一人だ。",
        "私はパソコンを開き、メモ帳に文字を打ち込んだ。",
        "　　『自分が死んだら、この家には何が残るのか』",
        "不動産、預貯金……それらは弁護士に頼める。",
        "だが、このパソコンの中の無数のアカウントと、膨大なデータは？",
        "私は一つ深呼吸をして、作業を始めることにした。",
      ],
      choices: [
        { text: "まずサブスクリプションの一覧を出す", nextNodeId: "pl_subscription_list" },
        { text: "パスワード管理から着手する", nextNodeId: "pl_password_problem" },
      ],
    },

    // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    // 分岐A：サブスクリプション地獄
    // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

    pl_subscription_list: {
      id: "pl_subscription_list",
      character: "grandpa_hacker",
      speakerName: "義明",
      text: [
        "クレジットカードの明細を1年分印刷する。数えてみると……月額サービスが11件。",
        "動画配信、音楽、ニュースサイト、クラウドストレージ、アマチュア無線の情報誌……",
        "月々で見ると大したことはないが、合計すると年間15万円近い。",
        "私が死んだ後も、和子が気づかなければ引き落とされ続ける。",
        "どこから手をつければいい？",
      ],
      choices: [
        { text: "手当たり次第にログインして解約を試みる", nextNodeId: "pl_cancel_chaos" },
        { text: "まず一覧表に整理してから進める", nextNodeId: "pl_make_list" },
      ],
    },

    pl_cancel_chaos: {
      id: "pl_cancel_chaos",
      character: "grandpa_hacker",
      speakerName: "義明",
      text: [
        "動画配信サービスにアクセスする。パスワードを入力……「ログインできませんでした」。",
        "以前と変えたのかもしれない。パスワードの再発行を試みると——",
        "「登録メールアドレスに確認コードを送りました」",
        "……そのメールアドレスは、5年前に閉鎖したプロバイダのものだった。",
        "別のサービスを試す。「このアカウントは2段階認証が有効です」。",
        "スマートフォンが必要らしいが、和子のものは今、彼女が持って出かけている。",
        "2時間が経過した。解約できたサービスはゼロだった。",
      ],
      choices: [
        { text: "カード会社に電話して強制停止を頼む", nextNodeId: "pl_call_card_company" },
        { text: "後回しにしてパスワード管理に移る", nextNodeId: "pl_password_problem" },
      ],
    },

    pl_call_card_company: {
      id: "pl_call_card_company",
      character: "bored_clerk",
      speakerName: "カード会社 オペレーター",
      text: [
        "「はい、○○カードでございます。ご用件はなんでしょうか」",
        "私は事情を話した。すると——",
        "「カードそのものの停止は可能ですが、加盟店が独自に保持している契約情報は残り、別の支払い方法に切り替えて課金が継続するケースがございます」",
        "「各サービスに直接解約をご申請いただくのが確実です」",
        "……結局、一件ずつやるしかないのか。",
        "だが、そのためにはパスワードを解決しなければならない。",
      ],
      choices: [
        { text: "まず一覧表に整理しなおす（最初からやり直し）", nextNodeId: "pl_make_list" },
        { text: "和子が帰ってくるまで待つ", nextNodeId: "pl_wait_for_wife" },
      ],
    },

    pl_wait_for_wife: {
      id: "pl_wait_for_wife",
      character: "old_mother",
      speakerName: "和子",
      text: [
        "運動会から帰った和子は、私の疲れた顔を見てすぐに察したようだった。",
        "「……何かあったの？」",
        "私は観念して、全てを話した。サブスクリプションのこと、パスワードのこと、余命のこと。",
        "和子は黙って聞いていた。長い沈黙の後、彼女はこう言った。",
        "「一人で抱え込まないで。私も一緒にやるわ」",
        "その言葉で、私の肩から何かが降りた気がした。",
        "二人で取り組むことにして、まずリストを作ることから始めた。",
      ],
      choices: [
        { text: "二人でリストを作成する", nextNodeId: "pl_make_list" },
      ],
    },

    pl_make_list: {
      id: "pl_make_list",
      character: "grandpa_hacker",
      speakerName: "義明",
      text: [
        "スプレッドシートにサービス名、URL、登録メールアドレスを列挙していく。",
        "11件のうち、パスワードがわかるものは4件だけだった。",
        "残り7件は「どこかに書いた気がする」という状態だ。",
        "しかしリストにすることで、全体像が見えた。これで作業ができる。",
        "——ちょうどその時、引き出しを漁っていた和子が声を上げた。",
        "「ねえ、この付箋……『パスワード一覧』って書いてあるけど？」",
      ],
      choices: [
        { text: "付箋を使って一気に解約を進める", nextNodeId: "pl_sticky_notes_found" },
        { text: "付箋は危険だ——ちゃんとした管理方法に移行する", nextNodeId: "pl_migrate_passwords" },
      ],
    },

    pl_sticky_notes_found: {
      id: "pl_sticky_notes_found",
      character: "grandpa_hacker",
      speakerName: "義明",
      text: [
        "付箋にはほとんどのパスワードが書いてあった。",
        "解約作業はスムーズに進んだ。8件を一日で解約できた。",
        "だが後日、和子から聞いた話でゾッとした。",
        "「お義姉さんが遊びに来た時に、その付箋見てたわよ。ニコニコしながら写真撮ってた気がするけど」",
        "……万が一、悪意のある人間の目に触れていたら？",
        "遺族のために残した情報が、トラブルの火種になることもある。",
      ],
      choices: [
        { text: "残りのアカウントも安全な方法で管理し直す", nextNodeId: "pl_migrate_passwords" },
        { text: "もうここまでで十分だと割り切る", nextNodeId: "pl_digital_will" },
      ],
    },

    pl_migrate_passwords: {
      id: "pl_migrate_passwords",
      character: "grandpa_hacker",
      speakerName: "義明",
      text: [
        "エンジニアとしての矜持が出た。パスワードマネージャーを導入することにした。",
        "ただし、マスターパスワードそのものが「死後に家族に伝わらない」という問題が残る。",
        "調べると、いくつかの方法があるようだ。",
        "1. エンディングノートにマスターパスワードだけを記す",
        "2. 信頼できる人間に封筒で預ける",
        "3. 弁護士に死後委任として預ける",
      ],
      choices: [
        { text: "エンディングノートに記す（最も手軽）", nextNodeId: "pl_digital_will" },
        { text: "封筒に入れて娘に預ける", nextNodeId: "pl_envelope_to_daughter" },
        { text: "弁護士に預ける（確実だが費用がかかる）", nextNodeId: "pl_lawyer_deposit" },
      ],
    },

    pl_envelope_to_daughter: {
      id: "pl_envelope_to_daughter",
      character: "grandpa_hacker",
      speakerName: "義明",
      text: [
        "封筒に書いた。「私が死んだら開けてください。デジタルアカウント一覧」。",
        "娘の千恵に電話をした。久しぶりの父からの着信に、少し警戒した声だった。",
        "「あのな、一つ、頼み事があるんだが……」",
        "「……うん、わかった。大切に保管しとく」",
        "電話を切った後、娘は少し泣いていたかもしれない。",
        "親として、こういう会話を避けてきた時間を少し後悔した。",
      ],
      choices: [
        { text: "次に、隠しデータの問題に向き合う", nextNodeId: "pl_hidden_folder" },
      ],
    },

    pl_lawyer_deposit: {
      id: "pl_lawyer_deposit",
      character: "angry_clerk",
      speakerName: "弁護士",
      text: [
        "「死後事務委任契約の中に、デジタルアカウントの処理を含めることは可能です」",
        "費用は数十万円。だが、完全に第三者が管理することへの安心感は別格だ。",
        "「ただし、私どもが管理するのはご指定の範囲に限られます。すべて洗い出していただく必要があります」",
        "結局、自分でリストを作ることが前提なのだ、と分かった。",
        "それでも、この「仕組み」を作ることに意味がある。私は契約することにした。",
      ],
      choices: [
        { text: "次に、隠しデータの問題に向き合う", nextNodeId: "pl_hidden_folder" },
      ],
    },

    // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    // 分岐B：パスワード問題から開始した場合
    // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

    pl_password_problem: {
      id: "pl_password_problem",
      character: "grandpa_hacker",
      speakerName: "義明",
      text: [
        "私はパスワードを一切、家族に教えていない。",
        "エンジニアとしての習性だ。セキュリティ上、当然だと思っていた。",
        "だが、今それが問題になっている。",
        "私が死んだ後、和子はこのパソコンすら開けないだろう。",
        "どうするべきか？",
      ],
      choices: [
        { text: "エンディングノートにパスワードをまとめる", nextNodeId: "pl_digital_will" },
        { text: "パスワードマネージャーを導入して整理する", nextNodeId: "pl_migrate_passwords" },
      ],
    },

    pl_digital_will: {
      id: "pl_digital_will",
      character: "grandpa_hacker",
      speakerName: "義明",
      text: [
        "エンディングノートの「デジタル情報」の欄に記入していく。",
        "・スマートフォンのPIN",
        "・メインメールアドレスとパスワード",
        "・銀行のネットバンキングのID（パスワードは別紙）",
        "・サブスクリプション一覧（解約済みに○印）",
        "書き終えると、不思議なほど気持ちが落ち着いた。",
        "人生の大半はデジタルの海に溶けていたが、それを「言葉」にすることで陸に上がった気がした。",
      ],
      choices: [
        { text: "最後に、隠しフォルダの問題に向き合う", nextNodeId: "pl_hidden_folder" },
      ],
    },

    // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    // 第3章：隠しフォルダ
    // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

    pl_hidden_folder: {
      id: "pl_hidden_folder",
      character: "grandpa_hacker",
      speakerName: "義明",
      text: [
        "Cドライブの奥深く。「temp_backup」という無害な名前のフォルダがある。",
        "その中には——一人旅の写真が4000枚。日記が12年分。",
        "老後、妻に言えなかった時間の記録。浮気でも犯罪でもない。",
        "ただ、「一人の自分」でいたかった時間の残滓だ。",
        "家族に見せたくない理由は説明できない。ただ、見られたくない。",
        "どうすべきか？",
      ],
      choices: [
        { text: "「ごみ箱」に入れて削除する", nextNodeId: "pl_delete_mistake" },
        { text: "完全削除ソフトでデータを消す", nextNodeId: "pl_secure_delete" },
        { text: "信頼できる友人に消してもらうよう頼む", nextNodeId: "pl_entrust_friend" },
        { text: "和子に話して、判断を委ねる", nextNodeId: "pl_confess_to_wife" },
      ],
    },

    pl_delete_mistake: {
      id: "pl_delete_mistake",
      character: "grandpa_hacker",
      speakerName: "義明",
      text: [
        "ごみ箱に移して、「空にする」を押した。",
        "……しかしここで気づく。",
        "ごみ箱の「削除」は、データを「見えなくする」だけだ。",
        "専門のソフトを使えば、削除済みのファイルは復元できる。",
        "エンジニアとして、それを知らないはずがない——なぜ忘れていたのだろう。",
        "冷静になれていなかった証拠だ。改めて、正しい方法で処理しなければ。",
      ],
      choices: [
        { text: "完全削除ソフトを使い直す", nextNodeId: "pl_secure_delete" },
        { text: "もう和子に話してしまおう", nextNodeId: "pl_confess_to_wife" },
      ],
    },

    pl_secure_delete: {
      id: "pl_secure_delete",
      character: "grandpa_hacker",
      speakerName: "義明",
      text: [
        "かつて職場で使っていたデータ消去ソフトを思い出した。",
        "「Eraser」。フリーソフトだが、米国防総省基準の消去方式が使える。",
        "12年分の日記と4000枚の写真が、静かに、完全に消えていった。",
        "——喪失感がある。だが、後悔はない。",
        "これは「処分」ではなく、「送り届けた」のだ。私から宇宙へ。",
      ],
      choices: [
        { text: "これで全ての準備が整った", nextNodeId: "pl_good_end" },
      ],
    },

    pl_entrust_friend: {
      id: "pl_entrust_friend",
      character: "grandpa_hacker",
      speakerName: "義明",
      text: [
        "旧友の田中に電話した。大学時代から50年の付き合いだ。",
        "「……分かった。お前の死後、必ず俺が処分する。誓う」",
        "しかし、問題が残る。",
        "田中が私より先に死んだら？ 彼がパスワードを忘れたら？",
        "完璧な解決策はないのかもしれない。",
        "だが、人を信じることも、一つの終活なのだと今は思う。",
      ],
      choices: [
        { text: "これで全ての準備が整った", nextNodeId: "pl_good_end" },
      ],
    },

    pl_confess_to_wife: {
      id: "pl_confess_to_wife",
      character: "old_mother",
      speakerName: "和子",
      text: [
        "私の話を黙って聞いた和子は、少し考えてから言った。",
        "「……見ないわよ。あなたが消してほしいなら、消すわ。でも、見ない」",
        "「あなたが一人でいたかった時間は、あなたのものよ」",
        "私は、50年間一緒にいてもなお、この人のことを知り切れていないと感じた。",
        "和子の手が、そっとキーボードの上に重なった。",
        "「一緒に、消そうか」",
      ],
      choices: [
        { text: "二人でデータを消す", nextNodeId: "pl_good_end" },
      ],
    },

    // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    // エンディング
    // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

    pl_good_end: {
      id: "pl_good_end",
      character: "system",
      speakerName: "後日談",
      text: [
        "翌月、義明はデジタル終活を完了させた。",
        "エンディングノートには、アカウント一覧と、和子へのメッセージが綴られていた。",
        "「このパソコンが壊れたら捨てていい。あとはよろしく頼む。感謝している」",
        "それから9ヶ月後、義明は自宅で静かに息を引き取った。",
        "和子はエンディングノートを開き、一つ一つ手続きを進めた。",
        "泣きながら、でも迷わずに。",
        "────────────────────────",
        "　結末：鍵を、渡した人",
        "────────────────────────",
        "【 デジタル終活のポイント 】",
        "・サブスクは「一覧リスト」が命。明細から全件洗い出しを。",
        "・ごみ箱削除は不完全。完全消去にはデータ消去ソフトが必要。",
        "・エンディングノートの「デジタル情報」欄は現代の必須項目。",
      ],
      choices: [],
    },
  },
};
