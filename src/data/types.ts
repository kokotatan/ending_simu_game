// ── 型定義 ──────────────────────────────────

export type Choice = {
  text: string;
  nextNodeId: string;
};

export type Node = {
  id: string;
  character: string;
  speakerName?: string;
  text: string[];
  choices: Choice[];
};

export type Scenario = {
  id: string;
  portraitPath: string;
  speakerName: string;
  title: string;
  description: string;
  subtitle: string;
  school: string;
  bio: string;
  theme: string;
  tags: string[];
  initialMoney: number;
  initialNodeId: string;
  nodes: Record<string, Node>;
  stats: {
    label: string;
    value: number; // 0 to 100
    color: string;
  }[];
};
