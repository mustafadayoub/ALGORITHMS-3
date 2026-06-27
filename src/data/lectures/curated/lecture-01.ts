import type { CuratedLecture } from "./types";

/** شجرة تمرين 1 بعد البناء: 40,20,60,10,30,50,70 */
const BST_EX1_INITIAL = {
  value: 40,
  left: {
    value: 20,
    left: { value: 10 },
    right: { value: 30 },
  },
  right: {
    value: 60,
    left: { value: 50 },
    right: { value: 70 },
  },
};

export const lecture01: CuratedLecture = {
  id: "curated-01",
  num: "01",
  slug: "bst",
  title: "المحاضرة 1 — شجرة البحث الثنائية BST",
  exercises: [
    {
      id: "l1-ex1",
      lectureNum: "1",
      title: "تمرين شامل 1",
      question: [
        "القيم: 40, 20, 60, 10, 30, 50, 70",
        "1. بناء BST بالترتيب المعطى",
        "2. إدراج 55",
        "3. حذف 20",
        "4. احسب: عدد العقد، الورقات، الارتفاع",
        "5. بحث عن 45 — مسار البحث",
        "6. Inorder Traversal",
      ],
      treeSpec: BST_EX1_INITIAL,
      treeLabel: "الشجرة بعد البناء (قبل إدراج 55)",
      solution: [
        { label: "الجذر", text: "40" },
        { label: "الورقات (أولاً)", text: "10، 30، 50، 70 — العدد = 4" },
        { label: "الارتفاع", text: "2" },
        { label: "Inorder", text: "10 20 30 40 50 60 70", highlight: true },
        { text: "── بعد إدراج 55: 55 > 40 → يمين → 55 < 60 → يسار → 55 > 50 → يمين 50" },
        { text: "── حذف 20 (ابنان): Successor = 30. استبدل 20 بـ 30، احذف 30 الأصلية" },
        { label: "الورقات (بعد الحذف)", text: "10، 55، 70 — العدد = 3", highlight: true },
        { label: "بحث 45", text: "40 → 60 → 50 → null — غير موجود", highlight: true },
        { label: "مسار البحث", text: "40 → 60 → 50 → null" },
      ],
    },
    {
      id: "l1-ex2",
      lectureNum: "1",
      title: "تمرين شامل 2",
      question: [
        "القيم: 45, 25, 65, 15, 35, 55, 75, 10, 20, 30, 40",
        "1. بناء BST | 2. إدراج 50 | 3. حذف 25",
        "4. عدد العقد، الورقات، الارتفاع | 5. بحث 60",
      ],
      solution: [
        { label: "الجذر", text: "45" },
        { label: "الورقات", text: "10، 20، 30، 40، 55، 75 — العدد = 6" },
        { label: "Inorder", text: "10 15 20 25 30 35 40 45 55 65 75", highlight: true },
        { text: "إدراج 50: 45 → 65 → 55 → يسار 55 (فارغ) → إدراج 50 يسار 55" },
        { text: "حذف 25 (ابنان): Successor = 30. استبدل 25 بـ 30، احذف 30" },
        { label: "الورقات (نهائي)", text: "10، 20، 40، 50، 75 — العدد = 5", highlight: true },
        { label: "بحث 60", text: "45 → 65 → 55 → null — غير موجود", highlight: true },
      ],
    },
    {
      id: "l1-ex3",
      lectureNum: "1",
      title: "تمرين شامل 3",
      question: [
        "القيم: 50, 30, 70, 20, 40, 60, 80, 35, 45, 65",
        "إدراج: 32, 75 | بحث: 65, 55 | حذف: 35, 70",
        "احسب: عقد، ورقات، ارتفاع | Pre/In/Post order",
        "Parent/Children للعقد 60، 30، 75 | Successor/Predecessor لـ 60",
      ],
      solution: [
        { label: "بحث 65", text: "50 → 70 → 60 → 65 — Found ✓", highlight: true },
        { label: "بحث 55", text: "50 → 70 → 60 → null — غير موجود", highlight: true },
        { label: "حذف 35", text: "حالة ابن واحد — ربط 40 مع 32", highlight: true },
        { label: "حذف 70", text: "حالة ابنان — Successor = 75", highlight: true },
        { label: "عدد العقد", text: "10", highlight: true },
        { label: "الورقات", text: "20، 32، 45، 65، 80 — العدد = 5", highlight: true },
        { label: "الارتفاع", text: "3 (50→30→40→32)", highlight: true },
        { label: "Inorder", text: "20 30 32 40 45 50 60 65 75 80" },
        { label: "Preorder", text: "50 30 20 40 32 45 75 60 65 80" },
        { label: "Postorder", text: "20 32 45 40 30 65 60 80 75 50" },
        { text: "Parent/Children: 60→(75,[65]) | 30→(50,[20,40]) | 75→(50,[60,80])" },
        { label: "Successor(60)", text: "65", highlight: true },
        { label: "Predecessor(60)", text: "50", highlight: true },
      ],
    },
  ],
};
