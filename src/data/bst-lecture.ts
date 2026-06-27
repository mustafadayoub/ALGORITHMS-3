export interface LectureExercise {
  id: string;
  title: string;
  values: number[];
  steps: {
    label: string;
    action: "insert" | "delete" | "search";
    value: number;
    expectedNote?: string;
  }[];
  solution: {
    inorder?: string;
    leaves?: number[];
    leafCount?: number;
    height?: number;
    nodeCount?: number;
    searchPaths?: { value: number; path: string; found: boolean }[];
    successor?: { node: number; value: number };
    predecessor?: { node: number; value: number };
    deleteCases?: { value: number; case: string }[];
    traversals?: { pre?: string; in?: string; post?: string };
  };
}

export const lecture1Exercises: LectureExercise[] = [
  {
    id: "ex1",
    title: "التمرين الشامل 1",
    values: [40, 20, 60, 10, 30, 50, 70],
    steps: [
      { label: "بناء الشجرة", action: "insert", value: 0 },
      { label: "إدراج 55", action: "insert", value: 55 },
      { label: "حذف 20 (ابنان + Successor)", action: "delete", value: 20 },
      { label: "بحث عن 45", action: "search", value: 45 },
    ],
    solution: {
      inorder: "10 20 30 40 50 55 60 70 (قبل الحذف) → بعد حذف 20: 10 30 40 50 55 60 70",
      leaves: [10, 55, 70],
      leafCount: 3,
      height: 2,
      searchPaths: [
        {
          value: 45,
          path: "40 → 60 → 50 → null",
          found: false,
        },
      ],
    },
  },
  {
    id: "ex2",
    title: "التمرين الشامل 2",
    values: [45, 25, 65, 15, 35, 55, 75, 10, 20, 30, 40],
    steps: [
      { label: "بناء الشجرة", action: "insert", value: 0 },
      { label: "إدراج 50", action: "insert", value: 50 },
      { label: "حذف 25", action: "delete", value: 25 },
      { label: "بحث عن 60", action: "search", value: 60 },
    ],
    solution: {
      inorder: "10 15 20 25 30 35 40 45 50 55 65 75 (بعد إدراج 50)",
      leaves: [10, 20, 40, 50, 75],
      leafCount: 5,
      searchPaths: [
        {
          value: 60,
          path: "45 → 65 → 55 → null",
          found: false,
        },
      ],
    },
  },
  {
    id: "ex3",
    title: "التمرين الشامل 3",
    values: [50, 30, 70, 20, 40, 60, 80, 35, 45, 65],
    steps: [
      { label: "بناء الشجرة", action: "insert", value: 0 },
      { label: "إدراج 32", action: "insert", value: 32 },
      { label: "إدراج 75", action: "insert", value: 75 },
      { label: "بحث عن 65", action: "search", value: 65 },
      { label: "بحث عن 55", action: "search", value: 55 },
      { label: "حذف 35 (ابن واحد)", action: "delete", value: 35 },
      { label: "حذف 70 (ابنان + Successor)", action: "delete", value: 70 },
    ],
    solution: {
      searchPaths: [
        { value: 65, path: "50 → 70 → 60 → 65", found: true },
        { value: 55, path: "50 → 70 → 60 → null", found: false },
      ],
      deleteCases: [
        { value: 35, case: "ابن واحد — ربط 40 مع 32" },
        { value: 70, case: "ابنان — Successor = 75" },
      ],
      nodeCount: 10,
      leaves: [20, 32, 45, 65, 80],
      leafCount: 5,
      height: 3,
      successor: { node: 60, value: 65 },
      predecessor: { node: 60, value: 50 },
      traversals: {
        in: "20 30 32 40 45 50 60 65 75 80",
        pre: "50 30 20 40 32 45 75 60 65 80",
        post: "20 32 45 40 30 65 60 80 75 50",
      },
    },
  },
];
