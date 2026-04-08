// ========================================
// シナリオデータの型定義
// ========================================

/** TIPS：ゲーム中に獲得できる終活の豆知識 */
export interface Tip {
  id: string;
  title: string;
  body: string;
  /** 獲得条件ラベル（例: "失敗から学んだ"、"正解！"） */
  acquiredLabel: "success" | "failure" | "info";
}

/** プレイヤーパラメーター */
export interface PlayerParams {
  /** 体力（残り行動数イメージ） */
  energy: number;
  /** 所持金（交通費・書類代など） */
  money: number;
  /** ストレス値（高いほど苦しい） */
  stress: number;
}

/** パラメーターの増減指定 */
export interface ParamDelta {
  energy?: number;
  money?: number;
  stress?: number;
}

/** 選択肢 */
export interface Choice {
  id: string;
  label: string;
  /** この選択肢を選んだときに遷移するノードID */
  nextNodeId: string;
  /** 選択肢を表示する条件（省略時は常に表示） */
  condition?: (params: PlayerParams) => boolean;
  /** 選択時に獲得するTIPSのIDリスト */
  tipIds?: string[];
  /** 選択時のパラメーター変化 */
  paramDelta?: ParamDelta;
}

/** ゲームの1シーン（ステートマシンのノード） */
export interface SceneNode {
  id: string;
  /** ナレーターや人物のセリフ・説明文（配列の場合は順番に表示） */
  text: string | string[];
  /** 現在地ラベル（例: "〇〇銀行 窓口"） */
  location?: string;
  /** 話しているキャラクター名 */
  speaker?: string;
  /** 選択肢リスト（空の場合はシナリオ終了） */
  choices: Choice[];
  /** このシーンに到達した時点で自動獲得するTIPSのIDリスト */
  autoTipIds?: string[];
}

/** シナリオ全体 */
export interface Scenario {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  /** シナリオを通じて体験するキャラクター */
  character: {
    name: string;
    age: number;
    profile: string;
  };
  /** プレイヤー初期パラメーター */
  initialParams: PlayerParams;
  /** 開始ノードID */
  startNodeId: string;
  /** 全シーンノードの辞書（id → SceneNode） */
  nodes: Record<string, SceneNode>;
  /** シナリオ内で登場するTIPS全定義 */
  tips: Record<string, Tip>;
}
