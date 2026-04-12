import { Scenario } from "../types";

export const scenarioGuardianship: Scenario = {
  id: "scenario7_guardianship",
  portraitPath: "/portraits/takuya.png",
  speakerName: "拓也",
  title: "母の家が売れない",
  description: "認知症の母を施設に入れるため、実家を売ろうとした矢先に立ちはだかる「成年後見」という見えない分厚い壁。",
  subtitle: "実家売却と成年後見人制度のリアル",
  school: "50代・長男",
  bio: "父を亡くし、重度の認知症になった母を地元のグループホームに入所させた50代の会社員。親の年金だけでは施設利用料が賄えず、空き家となった母名義の実家を売却して資金に充てようと考えたが、そこには「認知症の親の不動産は簡単に売れない」という高いハードルが待ち受けていた。",
  theme: "実家売却・認知症・成年後見人制度",
  tags: ["成年後見人", "認知症対策", "実家売却", "施設入居費用"],
  initialMoney: 500000,
  initialNodeId: "start",
  stats: [
    { label: "疲労度", value: 40, color: "orange" },
    { label: "母の残高", value: 30, color: "white" }
  ],
  nodes: {
    start: {
      id: "start",
      character: "takuya",
      speakerName: "拓也",
      text: [
        "父が亡くなり、重度の認知症を患う母をなんとかグループホームに預けた。",
        "……しかし、月の施設利用料は20万円。母の年金だけでは到底払いきれない。",
        "「誰も住んでいないから、母さん名義の『実家』を売却して、それを施設費用の元手にしよう」",
        "私はそう考え、地元の不動産屋へ向かった。"
      ],
      choices: [
        { text: "不動産屋に実家の売却を依頼する", nextNodeId: "realtor_refuse" }
      ]
    },
    realtor_refuse: {
      id: "realtor_refuse",
      character: "clerk",
      speakerName: "不動産屋の担当者",
      text: [
        "「なるほど、実家の売却ですね。お母様の名義ということですが、ご判断能力は……」",
        "「重度の認知症で、私の顔も分からない状態です。だから私が代わりに……」",
        "「あー、それはダメなんです。不動産の売買には『本人の意思能力』が必須でして。認知症が進んでいる場合、売買契約は無効になってしまいます」",
        "な、なんだって……！？ 本人の家なのに、本人のために売ることもできないのか！？"
      ],
      choices: [
        { text: "「親のハンコがあればいいでしょ」と署名を偽造する", nextNodeId: "forge_signature" },
        { text: "売却を諦め、自分の貯金から毎月補填する", nextNodeId: "pay_from_pocket" },
        { text: "「成年後見人」の申し立てを行う", nextNodeId: "apply_guardian" }
      ]
    },
    forge_signature: {
      id: "forge_signature",
      character: "takuya",
      speakerName: "拓也",
      text: [
        "「母のハンコなら私が持ってます。勝手に押せばバレないでしょう」",
        "私は母の署名を偽造し、契約を進めようとした。",
        "……しかし、不動産取引では最後に『司法書士による厳格な本人確認』が行われる。面談で母が自分の名前すら言えないことが発覚し、契約は即座に白紙となった。",
        "最悪の場合、有印私文書偽造などの違法行為になる。私は家を売れないばかりか、違約金まで請求されるはめになった。"
      ],
      choices: [] // BAD END
    },
    pay_from_pocket: {
      id: "pay_from_pocket",
      character: "takuya",
      speakerName: "拓也",
      text: [
        "厄介な手続きは避けたい。「自分がなんとか少しずつ負担しよう……」",
        "私は家をそのまま放置し、毎月10万円以上を自分の給料から捻出して母の施設代に充てた。",
        "……数年後。",
        "母は長生きしたが、私の老後資金は完全に底を突き、住宅ローンも限界を迎えた。親子の共倒れという、誰も望まない最悪の結末を迎えた。"
      ],
      choices: [] // BAD END
    },
    apply_guardian: {
      id: "apply_guardian",
      character: "clerk",
      speakerName: "家庭裁判所の職員",
      text: [
        "私は意を決して、家庭裁判所に「法定後見」の申し立てをした。",
        "医師の診断書を取り寄せ、大量の書類を作成して、費用も払い……数ヶ月後、なんとか私が母の『成年後見人』として選任された！",
        "「これで、裁判所の許可をもらえば、後見人である私が代わりに実家を売却できますね！」",
        "「はい。ただし……」",
        "職員は分厚いマニュアルを私に手渡した。"
      ],
      choices: [
        { text: "ただし、なんですか？", nextNodeId: "guardian_reality" }
      ]
    },
    guardian_reality: {
      id: "guardian_reality",
      character: "clerk",
      speakerName: "家庭裁判所の職員",
      text: [
        "「これからは、お母様が亡くなるまでずっと、お母様のすべての財産（通帳の1円単位まで）を管理し、毎年裁判所へ『収支報告』を行っていただきます。当然、お母様のお金を1円でもあなたの生活費に使えば横領にあたります」",
        "な……なんだって？",
        "実家を売るワンポイントだけの手続きだと思っていたのに、母の死までずっと厳しい監督下に置かれるというのだ。"
      ],
      choices: [
        { text: "重い十字架を背負う……", nextNodeId: "true_end" }
      ]
    },
    true_end: {
      id: "true_end",
      character: "takuya",
      speakerName: "拓也",
      text: [
        "無事に裁判所の許可が下りて母の実家は売れ、施設費用は確保できた。",
        "しかし、それからというもの、私は毎年1円単位でレシートをかき集め、母の収支報告書を作り続ける事務作業に追われている。",
        "認知症になってからでは、あまりにも遅かったし、代償が大きすぎた。",
        "「元気なうちに、『家族信託』や『任意後見』を結んでおいてくれれば……こんな苦労はしなくて済んだのに」",
        "私はため息をつきながら、明日提出する領収書の山に囲まれて眠りについた。"
      ],
      choices: [] // END (LEARNING END)
    }
  }
};
