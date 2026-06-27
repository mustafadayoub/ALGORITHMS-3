import type { CuratedLecture } from "./types";

export const lecture10: CuratedLecture = {
  id: "curated-10",
  num: "10",
  slug: "red-black",
  title: "Red-Black Tree — Recoloring + LL/RR/LR/RL",
  exercises: [
    {
      id: "l10-ex1",
      lectureNum: "10",
      title: "التمرين 1 — Recoloring",
      question: [
        "أدخل بالترتيب: 7, 3, 18, 10, 22, 8",
        "ارسم الشجرة بعد كل إدراج — حدد متى Recoloring",
      ],
      solution: [
        { text: "7 → جذر أسود", highlight: false },
        { text: "3 → أحمر يسار 7 — لا fix", highlight: false },
        { text: "18 → أحمر يمين 7 — لا fix", highlight: false },
        { text: "10 → Recoloring: 7 أسود، 3 و18 أسود، أو إعادة تلوين حسب fixInsert", highlight: true },
        { text: "22, 8 → استمر Recoloring أو دوران حسب حالة العم", highlight: false },
        { text: "الجذر دائماً أسود — العقد الجديدة حمراء", highlight: true },
      ],
    },
    {
      id: "l10-ex2",
      lectureNum: "10",
      title: "التمرين 2 — LL و RR",
      question: ["أدخل: 10, 20, 30, 40, 50", "حدد نوع الدوران بعد كل إدراج"],
      solution: [
        { text: "10 → جذر", highlight: false },
        { text: "20 → يسار→يمين مسار — عند 30: RR → دوران يسار على 10", highlight: true },
        { text: "40 → قد يحدث RR عند 20", highlight: false },
        { text: "50 → RR → دوران يسار", highlight: true },
        { text: "الشكل النهائي: شجرة متوازنة مع 30 أو 40 في الوسط", highlight: false },
      ],
    },
    {
      id: "l10-ex3",
      lectureNum: "10",
      title: "التمرين 3 — LR و RL",
      question: ["أدخل: 30, 10, 20, 40, 35", "حدد LR أو RL"],
      solution: [
        { text: "20 عند 10→30: LR — دوران يسار على 10 ثم يمين على 30", highlight: true },
        { text: "35 عند 40→30: RL — دوران يمين على 40 ثم يسار على 30", highlight: true },
      ],
    },
    {
      id: "l10-ex4",
      lectureNum: "10",
      title: "تمرين شامل + fixInsert C++",
      question: [
        "أدخل: 20, 10, 30, 5, 15, 25, 35, 12, 18, 14",
        "1. رسم بعد كل إدراج",
        "2. متى Recoloring؟",
        "3. متى دوران؟",
        "4. الشكل النهائي",
      ],
      solution: [
        { text: "fixInsert: while (k->parent->color == RED)", highlight: true },
        { text: "عم أحمر → Recoloring (أب+عم أسود، جد أحمر)", highlight: true },
        { text: "عم أسود/NULL → LL/RR/LR/RL + leftRotate/rightRotate", highlight: true },
        { text: "root->color = BLACK في النهاية", highlight: true },
      ],
      code: {
        title: "RedBlackTree — fixInsert",
        language: "cpp",
        content: `void fixInsert(Node* k) {
    while (k != root && k->parent->color == RED) {
        Node* parent = k->parent;
        Node* grandparent = parent->parent;
        if (parent == grandparent->left) {
            Node* uncle = grandparent->right;
            if (uncle != nullptr && uncle->color == RED) {
                // Recoloring
                parent->color = BLACK;
                uncle->color = BLACK;
                grandparent->color = RED;
                k = grandparent;
            } else {
                if (k == parent->right) { k = parent; leftRotate(k); }
                parent->color = BLACK;
                grandparent->color = RED;
                rightRotate(grandparent);
            }
        } else { /* symmetric */ }
    }
    root->color = BLACK;
}`,
      },
    },
  ],
};
