export type ContentBlock =
  | { type: "heading"; level: 2 | 3 | 4; text: string }
  | { type: "paragraph"; text: string }
  | { type: "formula"; text: string }
  | { type: "list"; items: string[]; ordered?: boolean }
  | { type: "table"; headers: string[]; rows: string[][] }
  | { type: "exercise"; title: string; body: string[]; solution: string[] }
  | { type: "code"; title: string; language: string; code: string }
  | { type: "note"; text: string; variant?: "info" | "warning" | "success" };

export interface LectureDocument {
  id: string;
  num: string;
  slug: string;
  title: string;
  blocks: ContentBlock[];
}

export interface ModuleLectureMeta {
  slug: string;
  titleAr: string;
  subtitle: string;
  lectureNums: string[];
  intro: string;
  hasVisualizer?: boolean;
  visualizerComponent?: string;
}
