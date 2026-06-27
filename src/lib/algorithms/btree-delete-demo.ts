/** سيناريوهات حذف B-Tree — من محاضرة 8 (Borrow / Merge / Underflow) */

export interface BTreeDisplayNode {
  id: string;
  keys: number[];
}

export type BTreeDeleteAction =
  | "delete"
  | "underflow"
  | "borrow-prev"
  | "borrow-next"
  | "merge"
  | "predecessor"
  | "successor"
  | "done";

export interface BTreeDeleteStep {
  action: BTreeDeleteAction;
  message: string;
  levels: BTreeDisplayNode[][];
}

export interface BTreeDeleteScenario {
  id: string;
  title: string;
  m: number;
  minKeys: number;
  steps: BTreeDeleteStep[];
}

export const BTREE_DELETE_SCENARIOS: BTreeDeleteScenario[] = [
  {
    id: "direct",
    title: "الكود 2 — حذف مباشر (لا Underflow)",
    m: 5,
    minKeys: 2,
    steps: [
      {
        action: "delete",
        message: "حذف 20 من ورقة [10 | 20 | 30]",
        levels: [[{ id: "L", keys: [10, 20, 30] }]],
      },
      {
        action: "done",
        message: "النتيجة [10 | 30] — n=2 ≥ minKeys=2 → No underflow ✓",
        levels: [[{ id: "L", keys: [10, 30] }]],
      },
    ],
  },
  {
    id: "borrow-prev",
    title: "الكود 3 — استلاف من الأخ السابق",
    m: 5,
    minKeys: 2,
    steps: [
      {
        action: "delete",
        message: "قبل الحذف: Parent[20], Left[10|15|18], Current[25|30]",
        levels: [
          [{ id: "P", keys: [20] }],
          [
            { id: "L", keys: [10, 15, 18] },
            { id: "C", keys: [25, 30] },
          ],
        ],
      },
      {
        action: "delete",
        message: "حذف 25 من Current → [30] — Underflow (n=1 < minKeys=2)",
        levels: [
          [{ id: "P", keys: [20] }],
          [
            { id: "L", keys: [10, 15, 18] },
            { id: "C", keys: [30] },
          ],
        ],
      },
      {
        action: "underflow",
        message: "Underflow — Left لديه 3 مفاتيح (> minKeys) → Borrow من السابق",
        levels: [
          [{ id: "P", keys: [20] }],
          [
            { id: "L", keys: [10, 15, 18] },
            { id: "C", keys: [30] },
          ],
        ],
      },
      {
        action: "borrow-prev",
        message: "18↑ للأب، 20↓ للـ Current → Current=[20|30], Left=[10|15], Parent=[18]",
        levels: [
          [{ id: "P", keys: [18] }],
          [
            { id: "L", keys: [10, 15] },
            { id: "C", keys: [20, 30] },
          ],
        ],
      },
      {
        action: "done",
        message: "Borrow from previous sibling — كما في PDF محاضرة 8",
        levels: [
          [{ id: "P", keys: [18] }],
          [
            { id: "L", keys: [10, 15] },
            { id: "C", keys: [20, 30] },
          ],
        ],
      },
    ],
  },
  {
    id: "borrow-next",
    title: "الكود 4 — استلاف من الأخ اللاحق",
    m: 5,
    minKeys: 2,
    steps: [
      {
        action: "delete",
        message: "Parent[40], Current[10|20], Right[50|60|70]",
        levels: [
          [{ id: "P", keys: [40] }],
          [
            { id: "C", keys: [10, 20] },
            { id: "R", keys: [50, 60, 70] },
          ],
        ],
      },
      {
        action: "delete",
        message: "حذف 20 → Current=[10] — Underflow",
        levels: [
          [{ id: "P", keys: [40] }],
          [
            { id: "C", keys: [10] },
            { id: "R", keys: [50, 60, 70] },
          ],
        ],
      },
      {
        action: "borrow-next",
        message: "40↓ للـ Current، 50↑ للأب → Current=[10|40], Parent=[50], Right=[60|70]",
        levels: [
          [{ id: "P", keys: [50] }],
          [
            { id: "C", keys: [10, 40] },
            { id: "R", keys: [60, 70] },
          ],
        ],
      },
      {
        action: "done",
        message: "Borrow from next sibling ✓",
        levels: [
          [{ id: "P", keys: [50] }],
          [
            { id: "C", keys: [10, 40] },
            { id: "R", keys: [60, 70] },
          ],
        ],
      },
    ],
  },
  {
    id: "merge",
    title: "الكود 5 — دمج Merge",
    m: 5,
    minKeys: 2,
    steps: [
      {
        action: "delete",
        message: "Parent[20], Left[10|15], Current[25|30] — لا يمكن الاستلاف",
        levels: [
          [{ id: "P", keys: [20] }],
          [
            { id: "L", keys: [10, 15] },
            { id: "C", keys: [25, 30] },
          ],
        ],
      },
      {
        action: "delete",
        message: "حذف 25 → Current=[30] — Underflow",
        levels: [
          [{ id: "P", keys: [20] }],
          [
            { id: "L", keys: [10, 15] },
            { id: "C", keys: [30] },
          ],
        ],
      },
      {
        action: "merge",
        message: "Merge: Left + Parent[20] + Current → [10|15|20|30]",
        levels: [[{ id: "M", keys: [10, 15, 20, 30] }]],
      },
      {
        action: "done",
        message: "Parent فارغ — دمج كامل كما في محاضرة 8",
        levels: [[{ id: "M", keys: [10, 15, 20, 30] }]],
      },
    ],
  },
  {
    id: "lecture8-15-27",
    title: "تمرين نظري m=5 — حذف 15 ثم 27",
    m: 5,
    minKeys: 2,
    steps: [
      {
        action: "delete",
        message: "حذف 15 من ورقة [14|15|16] → [14|16] — حذف مباشر",
        levels: [[{ id: "a", keys: [14, 16] }]],
      },
      {
        action: "done",
        message: "n=2 = minKeys — لا Underflow",
        levels: [[{ id: "a", keys: [14, 16] }]],
      },
      {
        action: "delete",
        message: "حذف 27 من [23|27] → [23] — Underflow",
        levels: [[{ id: "b", keys: [23] }]],
      },
      {
        action: "merge",
        message: "Merge مع الأخ [14|16] + مفتاح الأب 20 → [14|16|20|23]",
        levels: [[{ id: "c", keys: [14, 16, 20, 23] }]],
      },
      {
        action: "done",
        message: "كما في حل PDF — محاضرة 8",
        levels: [[{ id: "c", keys: [14, 16, 20, 23] }]],
      },
    ],
  },
];
