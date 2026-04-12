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
        { text: "「成年後見人」の申し立てを家庭裁判所に行う", nextNodeId: "apply_guardian" }
      ]
    },
    forge_signature: {
      id: "forge_signature",
      character: "takuya",
      speakerName: "拓也",
      text: [
        "「母のハンコなら私が持ってます。勝手に押せばバレないでしょう」",
        "私は母の署名を偽造し、契約を進めようとした。だが、不動産取引の場には司法書士が現れた。",
        "「お母様、こちらにサインをお願いします。……あ、お母様？ 私の言っていること分かりますか？」",
        "母は虚ろな目で宙を見ているだけ。司法書士はすぐに察したようだった。「……申し訳ありませんが、本人の意思が確認できない以上、この取引は進められません」",
        "契約は白紙になり、違約金だけが残った。法の壁は、愛情よりも厳格だった。"
      ],
      choices: []
    },
    pay_from_pocket: {
      id: "pay_from_pocket",
      character: "takuya",
      speakerName: "拓也",
      text: [
        "面倒な手続きは避けたい。毎月の赤字は私が被ることにした。父の遺産を崩し、月20万円を払い続けた。",
        "しかし、認知症の介護は長丁場だ。5年が過ぎた頃、私の貯金は1,000万円を超えて減っていた。自分の子供の学費さえ危うくなってきた。",
        "「もう、限界だ……」",
        "結局、実家は放置され、廃屋となった。私は母を救うための金で、自分たちの未来を削ってしまったのだ。"
      ],
      choices: []
    },
    apply_guardian: {
      id: "apply_guardian",
      character: "clerk",
      speakerName: "家庭裁判所の職員",
      text: [
        "裁判所に申し立てを行い、調査が始まった。後見人を誰にするか、という局面だ。",
        "「原則として親族が選ばれることが多いですが、財産額や親族間の関係によっては、弁護士や司法書士などの専門家が選ばれることもあります」"
      ],
      choices: [
        { text: "私が後見人になりたいと強く希望する", nextNodeId: "family_guardian" },
        { text: "公平性を考え、専門家に任せる道を選ぶ", nextNodeId: "professional_guardian" }
      ]
    },
    family_guardian: {
      id: "family_guardian",
      character: "takuya",
      speakerName: "拓也",
      text: [
        "家裁の判断で幸い私が後見人に選ばれた。これで母の実家を売り、施設費用に充てることができた。",
        "しかし、そこからが本当の苦闘だった。母の財産をすべて管理し、1円単位での報告書を毎年作り、裁判所に提出しなければならない。母のために買った1個のリンゴさえ、領収書がなければ「横領」を疑われる恐怖。",
        "母が亡くなるまで自由はない。「家族だから」という理由だけで背負うには、あまりに重すぎる法的な十字架だった。"
      ],
      choices: []
    },
    professional_guardian: {
      id: "professional_guardian",
      character: "takuya",
      speakerName: "拓也",
      text: [
        "専門家の司法書士が後見人に選ばれた。実家の売却手続きは非常にスムーズに進み、私は煩雑な事務作業から解放された。",
        "しかし、代償はあった。毎月3万円〜5万円のアドバイザー報酬が、母の預金から引かれ続けるのだ。数年経つと、その額は数百万に膨らんだ。",
        "「母さんの財産が、見知らぬ他人の報酬に消えていく……」",
        "心のどこかで、言いようのない虚しさが残った。でも、これが「専門家に頼る」という現実だった。"
      ],
      choices: []
    }
  }
};
