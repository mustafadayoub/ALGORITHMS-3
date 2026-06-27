export interface SolutionLine {
  label?: string;
  text: string;
  highlight?: boolean;
}

export interface CuratedExercise {
  id: string;
  lectureNum: string;
  title: string;
  question: string[];
  treeSpec?: import("@/lib/trees/generic-tree").TreeSpec;
  treeLabel?: string;
  solution: SolutionLine[];
  notes?: string[];
  code?: { title: string; language: string; content: string };
}

export interface CuratedLecture {
  id: string;
  num: string;
  slug: string;
  title: string;
  exercises: CuratedExercise[];
}
