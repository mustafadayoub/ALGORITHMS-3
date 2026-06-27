import type { ContentBlock } from "@/data/lectures/types";

export const moduleIntroBlocks: Record<string, ContentBlock[]> = {
  traversals: [
    {
      type: "heading",
      level: 2,
      text: "اجتيازات الشجرة الثنائية",
    },
    {
      type: "table",
      headers: ["النوع", "الترتيب", "الصيغة (شجرة التعبير)"],
      rows: [
        ["Preorder", "Root → Left → Right", "Prefix"],
        ["Inorder", "Left → Root → Right", "Infix"],
        ["Postorder", "Left → Right → Root", "Postfix"],
      ],
    },
    {
      type: "heading",
      level: 3,
      text: "تحويل m-ary → Binary Tree",
    },
    {
      type: "paragraph",
      text: "قاعدة Left Child / Right Sibling: الابن الأول = ابن أيسر، الأخ التالي = ابن أيمن.",
    },
    {
      type: "heading",
      level: 3,
      text: "تحويل BT → BST دون تغيير الشكل",
    },
    {
      type: "list",
      items: [
        "استخراج القيم بترتيب Inorder",
        "ترتيب القيم تصاعدياً",
        "إعادة تعبئة العقد بنفس ترتيب Inorder",
        "التحقق: Inorder مرتب ⇒ BST",
      ],
    },
  ],
  avl: [
    {
      type: "formula",
      text: "BF = ارتفاع(اليسار) − ارتفاع(اليمين)",
    },
    {
      type: "paragraph",
      text: "القيم المسموحة في AVL: BF ∈ {−1, 0, +1}. ارتفاع الورقة = 0، الفرع الفارغ = −1.",
    },
    {
      type: "table",
      headers: ["الحالة", "المسار", "العلاج"],
      rows: [
        ["LL", "يسار ثم يسار", "دوران يمين"],
        ["RR", "يمين ثم يمين", "دوران يسار"],
        ["LR", "يسار ثم يمين", "دوران يسار على الابن + يمين على الأب"],
        ["RL", "يمين ثم يسار", "دوران يمين على الابن + يسار على الأب"],
      ],
    },
    {
      type: "formula",
      text: "أقل عدد عقد AVL: N₀=1, N₁=2, Nₕ = Nₕ₋₁ + Nₕ₋₂ + 1",
    },
    {
      type: "formula",
      text: "m-ary: n = m×i + 1 ، L = (m−1)×i + 1",
    },
    {
      type: "formula",
      text: "شجرة ثنائية ممتلئة: N = 2^(h+1) − 1",
    },
  ],
  btree: [
    {
      type: "formula",
      text: "maxKeys = m − 1",
    },
    {
      type: "formula",
      text: "minKeys = ⌈m/2⌉ − 1",
    },
    {
      type: "formula",
      text: "maxChildren = m ، minChildren = ⌈m/2⌉",
    },
    {
      type: "paragraph",
      text: "عند Split: المفتاح الأوسط يصعد إلى الأب. عند الحذف وUnderflow: استلاف من الأخ أو دمج Merge مع مفتاح الأب.",
    },
    {
      type: "list",
      items: [
        "حذف من ورقة: مباشر إذا ≥ minKeys",
        "Underflow: استلاف من الأخ السابق أو اللاحق",
        "إذا لا يمكن الاستلاف: Merge",
        "حذف من عقدة داخلية: Predecessor أو Successor",
      ],
    },
  ],
  splay: [
    {
      type: "paragraph",
      text: "شجرة Splay: بعد كل بحث/إدراج/حذف، تُنقل العقدة إلى الجذر عبر عملية Splay.",
    },
    {
      type: "table",
      headers: ["الحالة", "الوصف", "الدوران"],
      rows: [
        ["Zig-Zig", "يسار ثم يسار (أو يمين ثم يمين)", "rightRotate / leftRotate"],
        ["Zig-Zag", "يسار ثم يمين", "leftRotate على الابن"],
        ["Zag-Zig", "يمين ثم يسار", "rightRotate على الابن"],
        ["Zag-Zag", "يمين ثم يمين", "leftRotate"],
      ],
    },
  ],
  "red-black": [
    {
      type: "paragraph",
      text: "كل عقدة جديدة تُدرج باللون RED. الجذر دائماً BLACK بعد fixInsert.",
    },
    {
      type: "list",
      items: [
        "Recoloring: الأب RED + العم RED → تلوين الأب والعم BLACK، الجد RED",
        "إذا العم BLACK: دوران + إعادة تلوين",
        "حالات LL, RR, LR, RL كـ AVL",
      ],
    },
  ],
  exam: [
    {
      type: "paragraph",
      text: "الامتحان العملي يجمع 4 أقسام: اجتيازات BT، خصائص B-Tree، دورانات، إدراج AVL.",
    },
    {
      type: "list",
      items: [
        "1 — Binary Tree Traversals (pre/in/postorder)",
        "2 — B-Tree Properties + printTree",
        "3 — Tree Rotations (rightRotate, leftRotate)",
        "4 — AVL insertAVL مع LL/RR/LR/RL",
      ],
    },
  ],
};
