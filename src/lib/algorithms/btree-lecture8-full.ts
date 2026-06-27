/** شجرة B-Tree m=5 — تمرين محاضرة 8 الكامل (حذف 15→27→65→92→50→80) */

import type { BTreeDeleteStep } from "./btree-delete-demo";

export interface BTreeFullDeleteState {
  id: string;
  title: string;
  deleteKey?: number;
  steps: BTreeDeleteStep[];
}

/** الشجرة الأولية — من سياق PDF (جذر [50|80]) */
const INITIAL: BTreeDeleteStep = {
  action: "done",
  message: "الشجرة الأولية — m=5, maxKeys=4, minKeys=2",
  levels: [
    [{ id: "r", keys: [50, 80] }],
    [
      { id: "i20", keys: [20] },
      { id: "i607075", keys: [60, 70, 75] },
      { id: "i9095", keys: [90, 95] },
    ],
    [
      { id: "l141516", keys: [14, 15, 16] },
      { id: "l2327", keys: [23, 27] },
      { id: "l5152", keys: [51, 52] },
      { id: "l6568", keys: [65, 68] },
      { id: "l7273", keys: [72, 73] },
      { id: "l818289", keys: [81, 82, 89] },
      { id: "l9293", keys: [92, 93] },
    ],
  ],
};

export const LECTURE8_FULL_DELETE: BTreeFullDeleteState[] = [
  {
    id: "init",
    title: "الشجرة الأولية",
    steps: [INITIAL],
  },
  {
    id: "del-15",
    title: "حذف 15",
    deleteKey: 15,
    steps: [
      {
        action: "delete",
        message: "15 في ورقة [14|15|16] — حذف مباشر من ورقة",
        levels: [
          [{ id: "r", keys: [50, 80] }],
          [
            { id: "i20", keys: [20] },
            { id: "i607075", keys: [60, 70, 75] },
            { id: "i9095", keys: [90, 95] },
          ],
          [
            { id: "l141516", keys: [14, 15, 16] },
            { id: "l2327", keys: [23, 27] },
            { id: "l5152", keys: [51, 52] },
            { id: "l6568", keys: [65, 68] },
            { id: "l7273", keys: [72, 73] },
            { id: "l818289", keys: [81, 82, 89] },
            { id: "l9293", keys: [92, 93] },
          ],
        ],
      },
      {
        action: "done",
        message: "→ [14|16] — n=2 = minKeys — No Underflow ✓",
        levels: [
          [{ id: "r", keys: [50, 80] }],
          [
            { id: "i20", keys: [20] },
            { id: "i607075", keys: [60, 70, 75] },
            { id: "i9095", keys: [90, 95] },
          ],
          [
            { id: "l1416", keys: [14, 16] },
            { id: "l2327", keys: [23, 27] },
            { id: "l5152", keys: [51, 52] },
            { id: "l6568", keys: [65, 68] },
            { id: "l7273", keys: [72, 73] },
            { id: "l818289", keys: [81, 82, 89] },
            { id: "l9293", keys: [92, 93] },
          ],
        ],
      },
    ],
  },
  {
    id: "del-27",
    title: "حذف 27",
    deleteKey: 27,
    steps: [
      {
        action: "delete",
        message: "حذف 27 من [23|27] → [23] — Underflow (n=1 < minKeys=2)",
        levels: [
          [{ id: "r", keys: [50, 80] }],
          [{ id: "i20", keys: [20] }, { id: "i607075", keys: [60, 70, 75] }, { id: "i9095", keys: [90, 95] }],
          [
            { id: "l1416", keys: [14, 16] },
            { id: "l23", keys: [23] },
            { id: "l5152", keys: [51, 52] },
            { id: "l6568", keys: [65, 68] },
            { id: "l7273", keys: [72, 73] },
            { id: "l818289", keys: [81, 82, 89] },
            { id: "l9293", keys: [92, 93] },
          ],
        ],
      },
      {
        action: "underflow",
        message: "الأخ السابق [14|16] لا يملك > minKeys — لا Borrow",
        levels: [
          [{ id: "r", keys: [50, 80] }],
          [{ id: "i20", keys: [20] }, { id: "i607075", keys: [60, 70, 75] }, { id: "i9095", keys: [90, 95] }],
          [
            { id: "l1416", keys: [14, 16] },
            { id: "l23", keys: [23] },
            { id: "l5152", keys: [51, 52] },
            { id: "l6568", keys: [65, 68] },
            { id: "l7273", keys: [72, 73] },
            { id: "l818289", keys: [81, 82, 89] },
            { id: "l9293", keys: [92, 93] },
          ],
        ],
      },
      {
        action: "merge",
        message: "Merge: [14|16] + Parent[20] + [23] → [14|16|20|23] — حذف 20 من الأب",
        levels: [
          [{ id: "r", keys: [50, 80] }],
          [
            { id: "l14162023", keys: [14, 16, 20, 23] },
            { id: "i607075", keys: [60, 70, 75] },
            { id: "i9095", keys: [90, 95] },
          ],
          [
            { id: "l5152", keys: [51, 52] },
            { id: "l6568", keys: [65, 68] },
            { id: "l7273", keys: [72, 73] },
            { id: "l818289", keys: [81, 82, 89] },
            { id: "l9293", keys: [92, 93] },
          ],
        ],
      },
    ],
  },
  {
    id: "del-65",
    title: "حذف 65",
    deleteKey: 65,
    steps: [
      {
        action: "delete",
        message: "حذف 65 من [65|68] → [68] — Underflow",
        levels: [
          [{ id: "r", keys: [50, 80] }],
          [
            { id: "l14162023", keys: [14, 16, 20, 23] },
            { id: "i607075", keys: [60, 70, 75] },
            { id: "i9095", keys: [90, 95] },
          ],
          [
            { id: "l5152", keys: [51, 52] },
            { id: "l68", keys: [68] },
            { id: "l7273", keys: [72, 73] },
            { id: "l818289", keys: [81, 82, 89] },
            { id: "l9293", keys: [92, 93] },
          ],
        ],
      },
      {
        action: "merge",
        message: "Merge: [51|52] + Parent[60] + [68] → [51|52|60|68] — الأب [60|70|75] → [70|75]",
        levels: [
          [{ id: "r", keys: [50, 80] }],
          [
            { id: "l14162023", keys: [14, 16, 20, 23] },
            { id: "i7075", keys: [70, 75] },
            { id: "i9095", keys: [90, 95] },
          ],
          [
            { id: "l51526068", keys: [51, 52, 60, 68] },
            { id: "l7273", keys: [72, 73] },
            { id: "l818289", keys: [81, 82, 89] },
            { id: "l9293", keys: [92, 93] },
          ],
        ],
      },
    ],
  },
  {
    id: "del-92",
    title: "حذف 92",
    deleteKey: 92,
    steps: [
      {
        action: "delete",
        message: "حذف 92 من [92|93] → [93] — Underflow",
        levels: [
          [{ id: "r", keys: [50, 80] }],
          [
            { id: "l14162023", keys: [14, 16, 20, 23] },
            { id: "i7075", keys: [70, 75] },
            { id: "i9095", keys: [90, 95] },
          ],
          [
            { id: "l51526068", keys: [51, 52, 60, 68] },
            { id: "l7273", keys: [72, 73] },
            { id: "l818289", keys: [81, 82, 89] },
            { id: "l93", keys: [93] },
          ],
        ],
      },
      {
        action: "borrow-prev",
        message: "Borrow: 89↑ للأب، 90↓ لـ [93] → Left[81|82], Parent[89|95], Current[90|93]",
        levels: [
          [{ id: "r", keys: [50, 80] }],
          [
            { id: "l14162023", keys: [14, 16, 20, 23] },
            { id: "i7075", keys: [70, 75] },
            { id: "i8995", keys: [89, 95] },
          ],
          [
            { id: "l51526068", keys: [51, 52, 60, 68] },
            { id: "l7273", keys: [72, 73] },
            { id: "l8182", keys: [81, 82] },
            { id: "l9093", keys: [90, 93] },
          ],
        ],
      },
    ],
  },
  {
    id: "del-50",
    title: "حذف 50",
    deleteKey: 50,
    steps: [
      {
        action: "predecessor",
        message: "50 في جذر داخلي [50|80] — Predecessor(50) = 23",
        levels: [
          [{ id: "r", keys: [50, 80] }],
          [
            { id: "l14162023", keys: [14, 16, 20, 23] },
            { id: "i7075", keys: [70, 75] },
            { id: "i8995", keys: [89, 95] },
          ],
          [
            { id: "l51526068", keys: [51, 52, 60, 68] },
            { id: "l7273", keys: [72, 73] },
            { id: "l8182", keys: [81, 82] },
            { id: "l9093", keys: [90, 93] },
          ],
        ],
      },
      {
        action: "done",
        message: "استبدال 50 بـ 23 → الجذر [23|80] — حذف 23 من الورقة → [14|16|20] — No Underflow",
        levels: [
          [{ id: "r", keys: [23, 80] }],
          [
            { id: "l141620", keys: [14, 16, 20] },
            { id: "i7075", keys: [70, 75] },
            { id: "i8995", keys: [89, 95] },
          ],
          [
            { id: "l51526068", keys: [51, 52, 60, 68] },
            { id: "l7273", keys: [72, 73] },
            { id: "l8182", keys: [81, 82] },
            { id: "l9093", keys: [90, 93] },
          ],
        ],
      },
    ],
  },
  {
    id: "del-80",
    title: "حذف 80",
    deleteKey: 80,
    steps: [
      {
        action: "successor",
        message: "80 في جذر [23|80] — Successor(80) = 81",
        levels: [
          [{ id: "r", keys: [23, 80] }],
          [
            { id: "l141620", keys: [14, 16, 20] },
            { id: "i7075", keys: [70, 75] },
            { id: "i8995", keys: [89, 95] },
          ],
          [
            { id: "l51526068", keys: [51, 52, 60, 68] },
            { id: "l7273", keys: [72, 73] },
            { id: "l8182", keys: [81, 82] },
            { id: "l9093", keys: [90, 93] },
          ],
        ],
      },
      {
        action: "delete",
        message: "استبدال 80 بـ 81 → الجذر [23|81] — حذف 81 من [81|82] → [82] Underflow",
        levels: [
          [{ id: "r", keys: [23, 81] }],
          [
            { id: "l141620", keys: [14, 16, 20] },
            { id: "i7075", keys: [70, 75] },
            { id: "i8995", keys: [89, 95] },
          ],
          [
            { id: "l51526068", keys: [51, 52, 60, 68] },
            { id: "l7273", keys: [72, 73] },
            { id: "l82", keys: [82] },
            { id: "l9093", keys: [90, 93] },
          ],
        ],
      },
      {
        action: "merge",
        message: "Merge: [82] + Parent[89] + [90|93] → [82|89|90|93] — الشجرة النهائية",
        levels: [
          [{ id: "r", keys: [23, 81] }],
          [
            { id: "l141620", keys: [14, 16, 20] },
            { id: "i7075", keys: [70, 75] },
            { id: "l82899093", keys: [82, 89, 90, 93] },
          ],
          [
            { id: "l51526068", keys: [51, 52, 60, 68] },
            { id: "l7273", keys: [72, 73] },
          ],
        ],
      },
    ],
  },
];

/** كل الخطوات مسطّحة للتنقل خطوة بخطوة */
export function flattenLecture8DeleteSteps(): BTreeDeleteStep[] {
  const out: BTreeDeleteStep[] = [];
  for (const block of LECTURE8_FULL_DELETE) {
    for (const step of block.steps) {
      out.push({
        ...step,
        message: block.deleteKey
          ? `[حذف ${block.deleteKey}] ${step.message}`
          : step.message,
      });
    }
  }
  return out;
}

export const LECTURE8_DELETE_KEYS = [15, 27, 65, 92, 50, 80];
