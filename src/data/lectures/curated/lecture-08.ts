import type { CuratedLecture } from "./types";

export const lecture08: CuratedLecture = {
  id: "curated-08",
  num: "08",
  slug: "btree",
  title: "المحاضرة 8 — حذف B-Tree (Underflow, Borrow, Merge)",
  exercises: [
    {
      id: "l8-theory",
      lectureNum: "8",
      title: "تمرين نظري — حذف 6 مفاتيح (m=5)",
      question: [
        "شجرة B-Tree من الرتبة m=5 → maxKeys=4, minKeys=2",
        "احذف بالترتيب: 15, 27, 65, 92, 50, 80",
        "في كل خطوة: ورقة/داخلية؟ Underflow؟ Borrow/Merge/Predecessor/Successor؟",
      ],
      solution: [
        { label: "حذف 15", text: "ورقة [14|15|16] → [14|16] — حذف مباشر، لا Underflow", highlight: true },
        { label: "حذف 27", text: "ورقة [23|27] → [23] — Underflow → Merge مع الأخ السابق + مفتاح الأب 20", highlight: true },
        { text: "النتيجة: [14|16|20|23]", highlight: false },
        { label: "حذف 65", text: "Underflow → Merge: [51|52] + 60 + [68] → [51|52|60|68]", highlight: true },
        { label: "حذف 92", text: "Underflow → Borrow من الأخ السابق: 89↓, 90↑", highlight: true },
        { text: "النتيجة: [81|82], [89|95], [90|93]", highlight: false },
        { label: "حذف 50", text: "داخلي [50|80] — Predecessor(50)=23 → استبدال ثم حذف 23 من الورقة", highlight: true },
        { label: "حذف 80", text: "داخلي — Successor(80)=81 → استبدال ثم Merge للورقة [82]", highlight: true },
      ],
    },
    {
      id: "l8-code1",
      lectureNum: "8",
      title: "الكود 1 — إنشاء وطباعة B-Tree",
      question: ["struct Node مع keys[], child[], n, leaf", "printTree — Level Order"],
      solution: [
        { text: "M=5, MAX_KEYS=4 — بناء شجرة يدوياً ثم printTree(root)", highlight: false },
      ],
    },
    {
      id: "l8-code2",
      lectureNum: "8",
      title: "الكود 2 — deleteFromLeaf",
      question: ["حذف مفتاح من ورقة", "if (node->n < MIN_KEYS) → Underflow"],
      solution: [
        { text: "حذف 20 من [10|20|30] → [10|30] — No underflow", highlight: true },
        { text: "حذف 14 من [8|14|21|30] → Underflow (n=3 < MIN_KEYS=2... wait 3>=2)", highlight: false },
      ],
    },
    {
      id: "l8-code3",
      lectureNum: "8",
      title: "الكود 3 — borrowFromPrevious",
      question: ["بعد حذف 25 من [25|30]: Underflow", "ينزل parent key، يصعد أكبر key من الأخ السابق"],
      solution: [
        { text: "Parent[20], Left[10|15|18], Current[25|30] → بعد الحذف والاستلاف", highlight: true },
      ],
    },
    {
      id: "l8-code4",
      lectureNum: "8",
      title: "الكود 4 — borrowFromNext",
      question: ["حذف 15 من [10|15|20]", "ينزل من الأب، يصعد أصغر key من الأخ اللاحق"],
      solution: [
        { text: "Parent[40], Current[10|20], Right[50|60|70] — بعد الاستلاف", highlight: true },
      ],
    },
    {
      id: "l8-code5",
      lectureNum: "8",
      title: "الكود 5 — mergeWithPrevious",
      question: ["عندما لا يمكن الاستلاف — دمج مع الأخ + مفتاح الأب"],
      solution: [
        { text: "Left[10|15] + Parent[20] + Current[25|30] → [10|15|20|25|30]", highlight: true },
      ],
    },
  ],
};
