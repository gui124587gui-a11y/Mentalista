export type Difficulty = "Iniciante" | "Intermediário" | "Avançado" | "Especialista" | "Mestre";

export type Suspect = {
  id: string;
  name: string;
  age: number;
  occupation: string;
  relation: string;
  profile: string;
  alibi: string;
  statement: string;
  known: string[];
};

export type Evidence = {
  id: string;
  name: string;
  type: "física" | "digital" | "documental" | "forense" | "fotográfica";
  origin: string;
  description: string;
  reveals: string;
  relatedTo: string[];
};

export type TimelineItem = { time: string; event: string; source: string };
export type DocumentItem = { id: string; title: string; kind: string; body: string };

export type CaseData = {
  id: number;
  title: string;
  codename: string;
  difficulty: Difficulty;
  minutes: number;
  synopsis: string;
  story: string;
  location: string;
  victim: { name: string; age: number; occupation: string; summary: string };
  suspects: Suspect[];
  witnesses: { name: string; role: string; statement: string }[];
  evidence: Evidence[];
  timeline: TimelineItem[];
  documents: DocumentItem[];
  methodOptions: { id: string; label: string }[];
  motiveOptions: { id: string; label: string }[];
  openingClueIds: string[];
};

export type CaseSecret = {
  culpritId: string;
  methodId: string;
  motiveId: string;
  explanation: string;
  trueTimeline: TimelineItem[];
  hints: [string, string, string];
  keyConnections: string[];
};

export type CaseStats = {
  startedAt: number;
  hintsUsed: number;
  aiQuestions: number;
  attempts: number;
  discovered: string[];
  important: string[];
};

export type PlayerProgress = {
  completed: number[];
  currentCase: number;
  stats: Record<string, CaseStats>;
};
