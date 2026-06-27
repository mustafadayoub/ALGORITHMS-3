import type { CuratedLecture } from "./types";

const TRAVERSAL_CODE = `#include <iostream>
using namespace std;

struct Node {
    int data;
    Node* left;
    Node* right;
    Node(int x) : data(x), left(nullptr), right(nullptr) {}
};

void preorder(Node* root) {
    if (!root) return;
    cout << root->data << " ";
    preorder(root->left);
    preorder(root->right);
}

void inorder(Node* root) {
    if (!root) return;
    inorder(root->left);
    cout << root->data << " ";
    inorder(root->right);
}

void postorder(Node* root) {
    if (!root) return;
    postorder(root->left);
    postorder(root->right);
    cout << root->data << " ";
}`;

const BUILD_PRE_IN = `Node* buildFromPreIn(vector<int>& pre, vector<int>& in,
                     int inL, int inR, int& preIndex,
                     unordered_map<int,int>& pos) {
    if (inL > inR) return nullptr;
    int rootVal = pre[preIndex++];
    Node* root = new Node(rootVal);
    int k = pos[rootVal];
    root->left = buildFromPreIn(pre, in, inL, k - 1, preIndex, pos);
    root->right = buildFromPreIn(pre, in, k + 1, inR, preIndex, pos);
    return root;
}`;

export const lecture06: CuratedLecture = {
  id: "curated-06",
  num: "06",
  slug: "btree",
  title: "المحاضرة 6 — برمجة (Traversals + B-Tree C++)",
  exercises: [
    {
      id: "l6-ex1",
      lectureNum: "6",
      title: "التمرين الأول — اجتيازات الشجرة الثنائية",
      question: [
        "أكمل الدوال الناقصة لطباعة اجتيازات الشجرة الثنائية:",
        "preorder، inorder، postorder — ثم اكتب ناتج التنفيذ المتوقع.",
        "الشجرة: 10(7(1(,5),8),14(,20))",
      ],
      code: { title: "Traversal Functions", language: "cpp", content: TRAVERSAL_CODE },
      solution: [
        { label: "Preorder", text: "10 7 1 5 8 14 20", highlight: true },
        { label: "Inorder", text: "1 5 7 8 10 14 20", highlight: true },
        { label: "Postorder", text: "5 1 8 7 20 14 10", highlight: true },
        { text: "Preorder: Root → Left → Right", highlight: false },
        { text: "Inorder: Left → Root → Right", highlight: false },
        { text: "Postorder: Left → Right → Root", highlight: false },
      ],
    },
    {
      id: "l6-ex2",
      lectureNum: "6",
      title: "التمرين الثاني — buildFromPreIn",
      question: [
        "اكتب الدالة buildFromPreIn لبناء الشجرة من:",
        "preorder = {10, 7, 1, 5, 8, 14, 20}",
        "inorder  = {1, 5, 7, 8, 10, 14, 20}",
        "ثم اطبع Postorder.",
      ],
      code: { title: "buildFromPreIn", language: "cpp", content: BUILD_PRE_IN },
      solution: [
        { label: "Postorder", text: "5 1 8 7 20 14 10", highlight: true },
        { text: "1. خذ الجذر من pre[preIndex++]", highlight: false },
        { text: "2. ابحث موقع الجذر في inorder → k", highlight: false },
        { text: "3. ابنِ اليسار: inL..k-1 | اليمين: k+1..inR", highlight: false },
      ],
    },
    {
      id: "l6-ex3",
      lectureNum: "6",
      title: "التمرين الثالث — buildFromPostIn",
      question: [
        "أكمل buildFromPostIn من postorder و inorder:",
        "postorder = {5, 1, 8, 7, 20, 14, 10}",
        "inorder   = {1, 5, 7, 8, 10, 14, 20}",
        "ثم اطبع Preorder.",
      ],
      solution: [
        { text: "rootValue = post[postIndex--]", highlight: true },
        { text: "postIndex-- (أو --postIndex قبل الاستخدام)", highlight: false },
        { text: "k = pos[rootValue]", highlight: false },
        { text: "root->right = buildFromPostIn(..., k+1, inR, ...)", highlight: false },
        { text: "root->left  = buildFromPostIn(..., inL, k-1, ...)", highlight: false },
        { label: "Preorder", text: "10 7 1 5 8 14 20", highlight: true },
        { text: "⚠️ ابنِ اليمين أولاً لأن postorder يُقرأ من النهاية", highlight: false },
      ],
    },
    {
      id: "l6-ex4",
      lectureNum: "6",
      title: "التمرين الرابع — خصائص B-Tree",
      question: [
        "اكتب برنامج C++ يقرأ m ويحسب ويطبع:",
        "maxKeys, minKeys, maxChildren, minChildren",
        "اختبر عند: m = 3, m = 4, m = 5",
      ],
      solution: [
        { text: "maxKeys = m − 1", highlight: true },
        { text: "minKeys = ⌈m/2⌉ − 1", highlight: true },
        { text: "maxChildren = m", highlight: true },
        { text: "minChildren = ⌈m/2⌉", highlight: true },
        { text: "m=3: maxKeys=2, minKeys=0, maxChildren=3, minChildren=2", highlight: false },
        { text: "m=4: maxKeys=3, minKeys=1, maxChildren=4, minChildren=2", highlight: false },
        { text: "m=5: maxKeys=4, minKeys=1, maxChildren=5, minChildren=3", highlight: false },
      ],
    },
    {
      id: "l6-ex5",
      lectureNum: "6",
      title: "التمرين الخامس — إدراج B-Tree (m=3)",
      question: [
        "أدرج في B-Tree من الرتبة m=3:",
        "20, 10, 30, 5, 15, 25, 35, 12",
        "اطبع Level Order بعد الإدراج.",
      ],
      solution: [
        { text: "m=3 → maxKeys=2, minKeys=0", highlight: false },
        { text: "عند امتلاء عقدة (3 مفاتيح) → Split ورفع الوسط للأب", highlight: false },
        { text: "الترتيب النهائي: [10,20,30] في الجذر مع أبناء [5,12,15] | [25] | [35]", highlight: true },
      ],
    },
    {
      id: "l6-ex6",
      lectureNum: "6",
      title: "التمرين السادس — أخطاء في كود B-Tree",
      question: [
        "حدّد الأخطاء في كود insertRec:",
        "1. keys.push_back بدون ترتيب",
        "2. تجاهل نتيجة split من الابن",
      ],
      solution: [
        { text: "❌ push_back: يجب insertSorted(key) للحفاظ على ترتيب المفاتيح", highlight: true },
        { text: "❌ تجاهل split: يجب SplitResult r = insertRec(...); if (r.didSplit) insertPromotedKey(...)", highlight: true },
        { text: "✓ بعد الإدراج: if (keys.size() > maxKeys) return splitNode(node)", highlight: false },
      ],
    },
    {
      id: "l6-ex7",
      lectureNum: "6",
      title: "التمرين السابع — برنامج B-Tree كامل",
      question: [
        "اكتب برنامج C++ كامل لإدراج في B-Tree:",
        "BTreeNode, BTree, insert, insertInternal, splitNode, printLevelOrder, main",
        "مدخلات اختبار: m=4, values = 5 3 21 9 1 7 10 12 4 8",
      ],
      solution: [
        { text: "الطلب 1-2: struct BTreeNode + class BTree مع حساب الخصائص", highlight: false },
        { text: "الطلب 3-5: insert → insertInternal → splitNode عند overflow", highlight: false },
        { text: "الطلب 6: printLevelOrder بعد كل إدراج", highlight: false },
        { text: "الطلب 7: main يقرأ m, n, القيم ويدرجها", highlight: false },
      ],
    },
  ],
};
