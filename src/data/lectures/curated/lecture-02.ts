import type { CuratedLecture } from "./types";
import {
  LECTURE2_EX1_TREE,
  LECTURE2_COMPREHENSIVE_TREE,
  LECTURE2_EX3_TREE,
  LECTURE2_COMPREHENSIVE_REBUILD,
  EXPR_TREE_AB_CD,
  EXPR_TREE_234835,
  EXPR_TREE_351046,
} from "@/lib/trees/generic-tree";

export const lecture02: CuratedLecture = {
  id: "curated-02",
  num: "02",
  slug: "traversals",
  title: "المحاضرة 2 — اجتيازات الشجرة وشجرة التعبير",
  exercises: [
    {
      id: "l2-ex1",
      lectureNum: "2",
      title: "التمرين 1 — Preorder, Inorder, Postorder",
      question: [
        "أوجد Preorder و Inorder و Postorder للشجرة الموضّحة أدناه:",
      ],
      treeSpec: LECTURE2_EX1_TREE,
      treeLabel: "الشجرة من PDF — الجذر 7",
      solution: [
        {
          label: "Preorder",
          text: "7 4 2 3 6 5 12 9 8 11 19 15 20",
          highlight: true,
        },
        {
          label: "Inorder",
          text: "2 3 4 5 6 7 8 9 11 12 15 19 20",
          highlight: true,
        },
        {
          label: "Postorder",
          text: "3 2 5 6 4 8 11 9 15 20 19 12 7",
          highlight: true,
        },
        {
          text: "Preorder = Root → Left → Right",
        },
        {
          text: "Inorder = Left → Root → Right",
        },
        {
          text: "Postorder = Left → Right → Root",
        },
      ],
    },
    {
      id: "l2-ex2",
      lectureNum: "2",
      title: "التمرين 2 — عدد العقد والأوراق والعقد الداخلية",
      question: [
        "أوجد عدد العقد، وعدد الأوراق، وعدد العقد الداخلية للشجرة السابقة (تمرين 1).",
      ],
      treeSpec: LECTURE2_EX1_TREE,
      solution: [
        { label: "عدد العقد", text: "13", highlight: true },
        { label: "عدد الأوراق", text: "6 (الورقات: 3، 5، 8، 11، 15، 20)", highlight: true },
        { label: "عدد العقد الداخلية", text: "7 (7، 4، 12، 2، 6، 9، 19)", highlight: true },
        {
          text: "الورقة = عقدة بدون أبناء | العقدة الداخلية = لها ابن واحد على الأقل",
        },
      ],
    },
    {
      id: "l2-ex3",
      lectureNum: "2",
      title: "التمرين 3 — إعادة بناء الشجرة",
      question: [
        "لدينا: Preorder = A B D E C F",
        "Inorder  = D B E A C F",
        "أعيد بناء الشجرة ثم أوجد Postorder.",
      ],
      treeSpec: LECTURE2_EX3_TREE!,
      treeLabel: "الشجرة المُعاد بناؤها",
      solution: [
        { text: "الجذر = A (أول عنصر في Preorder)" },
        { text: "في Inorder: D B E | A | C F → يسار A = BDE، يمين A = CF" },
        { label: "Postorder", text: "D E B F C A", highlight: true },
      ],
    },
    {
      id: "l2-ex4",
      lectureNum: "2",
      title: "التمرين 4 — شجرة التعبير (a+b)*(c-d)",
      question: [
        "ارسمي شجرة التعبير للتعبير: (a+b)*(c-d)",
        "ثم أوجدي Inorder و Prefix و Postfix.",
      ],
      treeSpec: EXPR_TREE_AB_CD,
      treeLabel: "شجرة التعبير",
      solution: [
        { label: "Inorder (Infix)", text: "(a+b)*(c-d)", highlight: true },
        { label: "Prefix", text: "* + a b - c d", highlight: true },
        { label: "Postfix", text: "a b + c d - *", highlight: true },
        { text: "Inorder → Infix | Preorder → Prefix | Postorder → Postfix" },
      ],
    },
    {
      id: "l2-ex5",
      lectureNum: "2",
      title: "التمرين 5 — (2+4)*(8-3)/5",
      question: ["أوجدي Prefix و Postfix وقيمة التعبير: (2+4)*(8-3)/5"],
      treeSpec: EXPR_TREE_234835,
      solution: [
        { label: "Prefix", text: "/ * + 2 4 - 8 3 5", highlight: true },
        { label: "Postfix", text: "2 4 + 8 3 - * 5 /", highlight: true },
        { label: "القيمة", text: "6", highlight: true },
        { text: "(2+4)=6، (8-3)=5، 6×5=30، 30/5=6" },
      ],
    },
    {
      id: "l2-ex6",
      lectureNum: "2",
      title: "التمرين 6 — من Postfix ab+cd-*",
      question: [
        "لدينا التعبير Postfix: ab+cd-*",
        "أوجدي شجرة التعبير و Infix و Prefix.",
      ],
      treeSpec: EXPR_TREE_AB_CD,
      solution: [
        { label: "Infix", text: "(a+b)*(c-d)", highlight: true },
        { label: "Prefix", text: "* + a b - c d", highlight: true },
        { text: "التعبير المكافئ: (a+b)*(c-d)" },
      ],
    },
    {
      id: "l2-ex7",
      lectureNum: "2",
      title: "التمرين 7 — تحويل إلى BST دون تغيير الشكل",
      question: [
        "لدينا شجرة ثنائية — حوّليها إلى BST دون تغيير الشكل.",
        "Inorder الأصلي: 3, 6, 8, 1, 4, 0, 2, 5, 7",
      ],
      solution: [
        { text: "1. استخراج Inorder: 3 6 8 1 4 0 2 5 7" },
        { text: "2. ترتيب تصاعدي: 0 1 2 3 4 5 6 7 8" },
        { text: "3. إعادة التعبئة بنفس ترتيب Inorder الأصلي" },
        { label: "النتيجة", text: "Inorder النهائي = 0 1 2 3 4 5 6 7 8 ⇒ BST", highlight: true },
      ],
    },
    {
      id: "l2-ex8",
      lectureNum: "2",
      title: "التمرين 8 — التحقق من BST",
      question: ["كيف نتحقق أن الشجرة الناتجة في التمرين السابق هي BST؟"],
      solution: [
        {
          label: "القاعدة",
          text: "إذا Inorder مرتب تصاعدياً ⇒ الشجرة BST",
          highlight: true,
        },
        { text: "Inorder = 0 1 2 3 4 5 6 7 8 (مرتب) ⇒ الشجرة BST ✓" },
      ],
    },
    {
      id: "l2-ex9",
      lectureNum: "2",
      title: "التمرين 9 — m-ary → Binary Tree",
      question: [
        "لدينا شجرة m-ary:",
        "• أبناء 1 هم: 2، 3، 4، 5",
        "• أبناء 2 هم: 6، 7",
        "• ابن 3 هو: 8",
        "• أبناء 5 هم: 9، 10، 11",
        "حوّليها إلى شجرة ثنائية بقاعدة Left Child / Right Sibling.",
      ],
      solution: [
        { text: "2 = ابن أيسر لـ 1" },
        { text: "3 = أخ أيمن لـ 2 | 4 = أخ أيمن لـ 3 | 5 = أخ أيمن لـ 4" },
        { text: "6 = ابن أيسر لـ 2 | 7 = أخ أيمن لـ 6" },
        { text: "8 = ابن أيسر لـ 3" },
        { text: "9 = ابن أيسر لـ 5 | 10 = أخ أيمن لـ 9 | 11 = أخ أيمن لـ 10" },
      ],
    },
    {
      id: "l2-ex10",
      lectureNum: "2",
      title: "التمرين 10 — m-ary → BT → BST",
      question: [
        "حوّلي الشجرة السابقة من m-ary إلى BT ثم إلى BST.",
        "1. m-ary → BT: الابن الأول = ابن أيسر، الأخ التالي = ابن أيمن",
        "2. BT → BST: Inorder → ترتيب → إعادة تعبئة",
      ],
      solution: [
        { text: "الناتجة: شجرة BST دون تغيير الشكل" },
      ],
    },
    {
      id: "l2-ex11",
      lectureNum: "2",
      title: "التمرين 11 — صيغة كل عبور",
      question: ["ما الصيغة الناتجة عن كل عبور في شجرة التعبير؟"],
      solution: [
        { text: "Inorder → Infix" },
        { text: "Preorder → Prefix" },
        { text: "Postorder → Postfix" },
      ],
    },
    {
      id: "l2-ex12",
      lectureNum: "2",
      title: "التمرين 12 — ترتيب المرور",
      question: ["اذكري ترتيب المرور في كل نوع من أنواع العبور."],
      solution: [
        { label: "Preorder", text: "Root → Left → Right", highlight: true },
        { label: "Inorder", text: "Left → Root → Right", highlight: true },
        { label: "Postorder", text: "Left → Right → Root", highlight: true },
      ],
    },
    {
      id: "l2-comp-1",
      lectureNum: "2",
      title: "التمرين الشامل — (1) العبور",
      question: ["أوجدي Preorder, Inorder, Postorder للشجرة الأولى:"],
      treeSpec: LECTURE2_COMPREHENSIVE_TREE,
      solution: [
        { label: "Preorder", text: "10 5 3 7 6 8 15 12 18 20", highlight: true },
        { label: "Inorder", text: "3 5 6 7 8 10 12 15 18 20", highlight: true },
        { label: "Postorder", text: "3 6 8 7 5 12 20 18 15 10", highlight: true },
      ],
    },
    {
      id: "l2-comp-2",
      lectureNum: "2",
      title: "التمرين الشامل — (2) عدد العقد",
      question: ["عدد العقد، الأوراق، العقد الداخلية للشجرة الأولى"],
      treeSpec: LECTURE2_COMPREHENSIVE_TREE,
      solution: [
        { label: "عدد العقد", text: "10", highlight: true },
        { label: "عدد الأوراق", text: "5", highlight: true },
        { label: "عدد العقد الداخلية", text: "5", highlight: true },
      ],
    },
    {
      id: "l2-comp-3",
      lectureNum: "2",
      title: "التمرين الشامل — (3) إعادة البناء",
      question: [
        "Preorder = M N P Q O R",
        "Inorder  = P N Q M O R",
        "أعيدي بناء الشجرة ثم Postorder",
      ],
      treeSpec: LECTURE2_COMPREHENSIVE_REBUILD!,
      solution: [
        { label: "Postorder", text: "P Q N R O M", highlight: true },
      ],
    },
    {
      id: "l2-comp-4",
      lectureNum: "2",
      title: "التمرين الشامل — (4) شجرة التعبير",
      question: ["ابني شجرة التعبير: (3+5)*(10-4)+6"],
      treeSpec: EXPR_TREE_351046,
      solution: [
        { label: "Prefix", text: "+ * + 3 5 - 10 4 6", highlight: true },
        { label: "Postfix", text: "3 5 + 10 4 - * 6 +", highlight: true },
        { label: "القيمة", text: "54", highlight: true },
        { text: "3+5=8، 10-4=6، 8×6=48، 48+6=54" },
      ],
    },
    {
      id: "l2-comp-5",
      lectureNum: "2",
      title: "التمرين الشامل — (5-6) BST",
      question: [
        "حوّلي الشجرة الأولى إلى BST دون تغيير الشكل",
        "تحققي أنها BST",
      ],
      treeSpec: LECTURE2_COMPREHENSIVE_TREE,
      solution: [
        { text: "Inorder = 3 5 6 7 8 10 12 15 18 20 — مرتب أصلاً ⇒ BST مسبقاً" },
        { text: "التحقق: Inorder مرتب ⇒ BST ✓" },
      ],
    },
    {
      id: "l2-comp-7",
      lectureNum: "2",
      title: "التمرين الشامل — (7-8) m-ary → BT → BST",
      question: [
        "m-ary: أبناء1={2,3,4}، أبناء2={5,6}، أبناء3={7}، أبناء4={8,9,10}",
        "حوّلي إلى BT ثم BST",
      ],
      solution: [
        { text: "Inorder الأصلي: 5, 6, 2, 7, 3, 8, 9, 10, 4, 1" },
        { text: "بعد الترتيب: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10" },
        { label: "Inorder النهائي", text: "1 2 3 4 5 6 7 8 9 10 ⇒ BST", highlight: true },
      ],
    },
  ],
};
