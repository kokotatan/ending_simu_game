import { Scenario } from "../types";

export const scenarioTaxOptimization: Scenario = {
  id: "scenario5_tax_optimization",
  portraitPath: "/portraits/mr_f.png",
  speakerName: "Fさん",
  title: "1億円の節税設計",
  description: "総資産約4億4,000万円。放置すれば1億円超の相続税が待ち受ける中、家族を守るための「生前の相続設計」が始まる。",
  subtitle: "90代父の相続税〈1億2850万円→3953万円〉",
  school: "60代・資産家一族",
  bio: "広大な土地と多額の資産を持つ90代の父親を持つ60代の男性。当初の他社試算では相続税が約1億2,850万円にも上ると言われ、驚愕する。相続が発生してからでは遅いと悟り、専門家と共に「生前からの相続設計」を開始する。崖地の評価減、小規模宅地等の特例、そして代償分割……次々と繰り出される節税の最適解を見つけ出し、無事に資産を守り抜けるか。",
  theme: "土地評価・小規模宅地等の特例・代償分割",
  tags: ["相続税", "土地評価", "生前対策", "代償分割", "特例"],
  initialMoney: 440000000,
  initialNodeId: "start",
  stats: [
    { label: "相続税（予想）", value: 90, color: "red" }, // This value will represent tax burden
    { label: "家族の安心", value: 20, color: "white" }
  ],
  nodes: {
    start: {
      id: "start",
      character: "mr_f",
      speakerName: "Fさん",
      text: [
        "90代の父は、広大な実家の土地と多額の資産を持っていた。ある日、他社に簡易査定を依頼したところ、総資産は約4億4,000万円と試算された。",
        "「お父様が亡くなられた場合、相続税は約1億2,850万円になります」",
        "その額に私は絶句した。そんな現金、いくらなんでもすぐには用意できない。",
        "父はまだ健在だが、いつ何時「その時」が来るか分からない。私はどう動くべきだろうか？"
      ],
      choices: [
        { text: "相続専門のコンサルタントに事前相談（費用400万円）", nextNodeId: "consult_expert" },
        { text: "まだ元気だし、亡くなってから考える", nextNodeId: "do_nothing" }
      ]
    },
    do_nothing: {
      id: "do_nothing",
      character: "mr_f",
      speakerName: "Fさん",
      text: [
        "「まあ、まだ父も元気だし、縁起でもないから後にしよう」",
        "……それから半年後。父が急逝した。",
        "悲しみに暮れる間もなく、容赦なく相続税の申告期限（10ヶ月）が迫りくる。",
        "慌てて手続きを始めたものの、生前の準備が一切なかったため、土地は「一律の宅地」として約2億円という高額な評価をされてしまった。さらに遺産分割でも揉め、無残にも当初の試算通り約1億2,850万円の税金が確定した。",
        "私は、先祖代々の土地を切り売りして納税する羽目になり、大きな後悔を残した……。"
      ],
      choices: [] // GAME OVER
    },
    consult_expert: {
      id: "consult_expert",
      character: "tax_accountant",
      speakerName: "相続実務士・税理士",
      text: [
        "私は400万円のコンサルティング費用を支払い、生前からの「相続設計」を依頼した。",
        "【💡節税ポイント】生前に費用を支払うことで、相続財産となる現金が400万円圧縮され、相続税率40％区分において既に約160万円の節税効果が生まれました！",
        "専門家は言った。「まずは、他社で約2億円とされた広大な実家の『土地評価の再検討』を行います。測量図と照らし合わせましょう」"
      ],
      choices: [
        { text: "土地の評価を精査する", nextNodeId: "evaluate_land" }
      ]
    },
    evaluate_land: {
      id: "evaluate_land",
      character: "mr_f",
      speakerName: "Fさん",
      text: [
        "専門家と共に現地調査を行った結果、敷地の奥に「急傾斜地（がけ地）」や「山林」が含まれていることが判明した。",
        "「これらをすべて『一体の宅地』として評価するのは損です。利用の難しさを踏まえて区分評価すべきです」",
        "結果、宅地部分：約5,710万円、雑種地：約4,380万円、山林・傾斜地：約454万円と、精緻に切り分けることに成功した！",
        "さらに、自宅敷地の評価を大きく下げるための『最強の特例』を使えるか検討に入った。"
      ],
      choices: [
        { text: "「小規模宅地等の特例」を適用する", nextNodeId: "apply_exception" },
        { text: "特例は難しそうなので使わない", nextNodeId: "evaluate_fail" }
      ]
    },
    evaluate_fail: {
      id: "evaluate_fail",
      character: "mr_f",
      speakerName: "Fさん",
      text: [
        "面倒な制度を使うのはやめておいた。",
        "結果的に土地の評価額はまだまだ高く、高額な税金が課されることになってしまった……。"
      ],
      choices: [] // GAME OVER
    },
    apply_exception: {
      id: "apply_exception",
      character: "tax_accountant",
      speakerName: "相続実務士・税理士",
      text: [
        "「自宅敷地の評価を最大80％減額できる『小規模宅地等の特例』を活用しましょう。」",
        "配偶者（つまり母親）が自宅を相続する前提で、330㎡分について約1,921万円の評価減を適用した。",
        "これら土地の精査と特例適用により、当初約2億円とされた土地評価は、なんと【8,623万円】まで大幅に圧縮された！",
        "……それから半年後、設計図を書き上げた矢先に父が他界した。"
      ],
      choices: [
        { text: "悲しみを乗り越え、設計図通りに遺産分割を行う", nextNodeId: "division" }
      ]
    },
    division: {
      id: "division",
      character: "mr_f",
      speakerName: "Fさん",
      text: [
        "父の死は悲しいが、私には迷いはなかった。生前からの確かな指針がある。",
        "土地評価が固まり、いよいよ誰が何を相続するかを決める「遺産分割」だ。",
        "専門家からの提案は、二次相続（母の相続）まで見据えたものだった。",
        "「土地は母親、現預金は長男（Fさん）」という分割にするのがベストだが、それだと金額のバランスが悪い。どうやって調整すべきか？"
      ],
      choices: [
        { text: "私が現金で「代償金」を母に支払って調整する", nextNodeId: "compensatory_division" },
        { text: "土地を細かく分筆して母と半分ずつ共有する", nextNodeId: "share_division" }
      ]
    },
    share_division: {
      id: "share_division",
      character: "mr_f",
      speakerName: "Fさん",
      text: [
        "土地を無理やり共有名義にした結果、将来母が亡くなった時の二次相続で権利関係が複雑化し、大揉めする原因を作ってしまった……。"
      ],
      choices: [] // GAME OVER
    },
    compensatory_division: {
      id: "compensatory_division",
      character: "tax_accountant",
      speakerName: "相続実務士・税理士",
      text: [
        "「素晴らしい！それが『代償分割』です」",
        "母が土地（約1億544万円）を中心に相続し、私が代償金として5,071万8000円を母に支払うことで、評価ベースで母と私がぴったり50％ずつ相続することになった。",
        "これにより、母の取得分は『配偶者の税額軽減』の特例の範囲内に綺麗に収まり、**母の相続税は0円**となった！"
      ],
      choices: [
        { text: "私の分の相続税を納付する", nextNodeId: "tax_payment" }
      ]
    },
    tax_payment: {
      id: "tax_payment",
      character: "mr_f",
      speakerName: "Fさん",
      text: [
        "私は相続した預金から、無理なく自分の分の相続税3,953万7,000円を納付した。",
        "当初の試算「約1億2,850万円」から見ると、なんと約9,000万円もの税額を適法に削減できたことになる。",
        "生前に父と共に作った設計図が、この現実のリスクから私たち家族を救ってくれたのだ。準備こそが全てを分けるのだと、私は深く実感した。"
      ],
      choices: [] // TRUE END
    }
  }
};
