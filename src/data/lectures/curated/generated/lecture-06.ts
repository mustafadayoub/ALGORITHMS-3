import type { CuratedLecture } from "../types";

export const lecture06: CuratedLecture = {
  id: "curated-06",
  num: "06",
  slug: "btree",
  title: "المحاضرة 6 — برمجة B-Tree",
  exercises: [
    {
      id: "التمرين-الأول",
      lectureNum: "06",
      title: "التمرين الأول:",
      question: ["أكمل الدوال الناقصة فقط لطباعة اجتيازات الشجرة الثنائية Binary Tree الآتية:", "preorder، inorder، postorder", "ثم اكتب ناتج التنفيذ المتوقع.", "include <iostream>", "TODO"],
      solution: [
        { text: "—", highlight: false },
      ],
      code: { title: "التمرين الأول:", language: "cpp", content: "using namespace std;\nstruct Node {\n    int data;\n    Node* left;\n    Node* right;\n    Node(int x) : data(x), left(nullptr), right(nullptr) {}\n};\nvoid preorder(Node* root) {\n    // TODO\n}\nvoid inorder(Node* root) {\n    // TODO\n}\nvoid postorder(Node* root) {\n}\nint main() {\n    Node* root = new Node(10);\n    root->left = new Node(7);\n    root->right = new Node(14);\n    root->left->left = new Node(1);\n    root->left->right = new Node(8);\n    root->left->left->right = new Node(5);\n    root->right->right = new Node(20);\n    cout << \"Preorder: \"; preorder(root); cout << endl;\n    cout << \"Inorder: \"; inorder(root); cout << endl;\n    cout << \"Postorder: \"; postorder(root); cout << endl;\n}" },
    },
    {
      id: "التمرين-الثاني",
      lectureNum: "06",
      title: "التمرين الثاني :",
      question: ["اكتب الدالة فقط اعتماد ا على كود"],
      solution: [
        { text: "—", highlight: false },
      ],
    },
    {
      id: "التمرين-السابق---buildfromprein-تبن",
      lectureNum: "06",
      title: "التمرين السابق ، buildFromPreIn تبني الشجرة الثنائية",
      question: ["Binary Tree من الترتيبين الآتيين :", "preorder و inorder", "ثم اطبع ناتج الاجتياز postorder.", "preorder = {10, 7, 1, 5, 8, 14, 20}", "inorder = {1, 5, 7, 8, 10, 14, 20}", "إكماله المطلوب الكود :"],
      solution: [
        { text: "—", highlight: false },
      ],
      code: { title: "التمرين السابق ، buildFromPreIn تبني الشجرة الثنائية", language: "cpp", content: "Node* buildFromPreIn(vector<int>& pre, vector<int>& in,\n                     int inL, int inR, int& preIndex,\n                     unordered_map<int,int>& pos) {\n    // TODO\n}" },
    },
    {
      id: "التمرين-الثالث",
      lectureNum: "06",
      title: "التمرين الثالث:",
      question: ["اعتماد ا على فكرة بناء الشجرة الثنائية Binary Tree من"],
      solution: [
        { text: "—", highlight: false },
      ],
    },
    {
      id: "التمرين-السابق--أكمل-الدالة",
      lectureNum: "06",
      title: "التمرين السابق، أكمل الدالة",
      question: ["buildFromPostIn لبناء الشجرة من الترتيبين :", "postorder و inorder", "postorder = {5, 1, 8, 7, 20, 14, 10}", "inorder = {1, 5, 7, 8, 10, 14, 20}", "ثم اطبع ناتج الاجتياز preorder.", "// أكمل هذه الدالة", "// 1. خذ قيمة الجذر من نهاية postorder", "// 2. أنقص postIndex", "____________________;", "// 3. حدد موقع الجذر داخل inorder", "// 4. ابن الفرع الأيمن أو", "root->right = buildFromPostIn(post, in, ____________, ____________,", "postIndex, pos);", "// 5. ابن الفرع الأيسر", "root->left = buildFromPostIn(post, in, ____________, ____________,", "postIndex, pos);", "unordered_map<int,int> pos;"],
      solution: [
        { text: "—", highlight: false },
      ],
      code: { title: "التمرين السابق، أكمل الدالة", language: "cpp", content: "#include <iostream>\n#include <vector>\n#include <unordered_map>\nusing namespace std;\nstruct Node {\n    int data;\n    Node* left;\n    Node* right;\n    Node(int x) : data(x), left(nullptr), right(nullptr) {}\n};\nNode* buildFromPostIn(vector<int>& post, vector<int>& in,\n                      int inL, int inR, int& postIndex,\n                      unordered_map<int,int>& pos) {\n    if (inL > inR)\n        return nullptr;\n    int rootValue = ____________________;\n    Node* root = new Node(rootValue);\n    int k = ____________________;\n    return root;\n}\nvoid preorder(Node* root) {\n    if (!root) return;\n    cout << root->data << \" \";\n    preorder(root->left);\n    preorder(root->right);\n}\nint main() {\n    vector<int> post = {5, 1, 8, 7, 20, 14, 10};\n    vector<int> in   = {1, 5, 7, 8, 10, 14, 20};\n    for (int i = 0; i < (int)in.size(); i++) {\n        pos[in[i]] = i;\n    }\n    int postIndex = post.size() - 1;\n    Node* root = buildFromPostIn(post, in, 0, in.size() - 1, postIndex, pos);\n    cout << \"Preorder: \";\n    preorder(root);\n    return 0;\n}" },
    },
    {
      id: "التمرين-الرابع",
      lectureNum: "06",
      title: "التمرين الرابع",
      question: ["اكتب برنامج ا بلغة C++ يقرأ رتبة شجرة B-Tree وهي m، اعتمد القوانين الخاصة بشجرة B-", "Tree من الرتبة m. ثم يحسب ويطبع القيم الآتية:", "maxKeys", "minKeys", "maxChildren", "minChildren", "ثم اختبر البرنامج عند القيم :", "m = 3", "m = 4", "m = 5"],
      solution: [
        { text: "—", highlight: false },
      ],
    },
    {
      id: "التمرين-الخامس",
      lectureNum: "06",
      title: "التمرين الخامس",
      question: ["نف ذ برنامج ا مبس ط ا بلغة C++ لإدراج القيم الآتية في شجرة B-Tree من الرتبة :", "m = 3", "ثم اطبع مستويات الشجرة Level Order بعد انتهاء عملية الإدراج .", "القيم المراد إدراجها :", "20, 10, 30, 5, 15, 25, 35, 12"],
      solution: [
        { text: "—", highlight: false },
      ],
    },
    {
      id: "التمرينالسادس",
      lectureNum: "06",
      title: "التمرينالسادس:",
      question: ["يحتوي الكود الآتي على أخطاء منطقية تؤدي إلى إدراج غير صحيح في شجرة B-Tree.", "حد د الأخطاء الموجودة في الكود، ثم اكتب التصحيح المناسب لها .", "insertRec(node->children[i], key);", "// Error: يتجاهل نتيجة split القادمة من الابن"],
      solution: [
        { text: "—", highlight: false },
      ],
      code: { title: "التمرينالسادس:", language: "cpp", content: "SplitResult insertRec(BTreeNode* node, int key) {\n    if (node->leaf) {\n        node->keys.push_back(key); // Error: المفاتيح قد لا تبقى مرتبة\n    } else {\n        int i = 0;\n        while (i < node->keys.size() && key > node->keys[i]) i++;\n    }\n    if (node->keys.size() > maxKeys)\n        return splitNode(node);\n    return {false, 0, nullptr};\n}" },
    },
    {
      id: "التمرينالسابع",
      lectureNum: "06",
      title: "التمرينالسابع:",
      question: ["—"],
      solution: [
        { text: "—", highlight: false },
      ],
    },
    {
      id: "تمرين-شامل--بناء-برنامج-كامل-لإدراج",
      lectureNum: "06",
      title: "تمرين شامل: بناء برنامج كامل لإدراج القيم في B-Tree",
      question: ["اكتب برنامج ا بلغة C++ يقرأ رتبة شجرة B-Tree وهي m، ثم يقرأ عدد القيم المراد إدراجها n، وبعد", "ذلك يقرأ القيم ويدر جها في الشجرة بالترتيب المعطى .", "يجب أن ينف ذ البرنامج المتطلبات الآتية :"],
      solution: [
        { text: "—", highlight: false },
      ],
    },
    {
      id: "الطلب-الأول",
      lectureNum: "06",
      title: "الطلب الأول:",
      question: ["استدعاء المكتبات اللازمة، وتعريف بنية العقدة BTreeNode بحيث تحتوي على:", "keys: لتخزين مفاتيح العقدة .", "children: لتخزين أبناء العقدة .", "leaf: لتحديد هل العقدة ورقة أم عقدة داخلية ."],
      solution: [
        { text: "—", highlight: false },
      ],
    },
    {
      id: "الطلب-الثاني",
      lectureNum: "06",
      title: "الطلب الثاني:",
      question: ["تعريف الصنف BTree، بحيث يحتوي على:", "root: جذر الشجرة .", "m: رتبة شجرة B-Tree.", "مع كتابة دوال لحساب وطباعة خصائص الشجرة :", "maxKeys", "minKeys", "maxChildren", "minChildren"],
      solution: [
        { text: "—", highlight: false },
      ],
    },
    {
      id: "الطلب-الثالث",
      lectureNum: "06",
      title: "الطلب الثالث:",
      question: ["كتابة دالة الإدراج insert لإدراج القيم في شجرة B-Tree."],
      solution: [
        { text: "—", highlight: false },
      ],
    },
    {
      id: "الطلب-الرابع",
      lectureNum: "06",
      title: "الطلب الرابع :",
      question: ["كتابة الدالة insertInternal لمعالجة الإدراج داخل العقد، سواء كانت العقدة ورقة أو عقدة داخلية ."],
      solution: [
        { text: "—", highlight: false },
      ],
    },
    {
      id: "الطلب-الخامس",
      lectureNum: "06",
      title: "الطلب الخامس:",
      question: ["كتابة الدالة splitNode لمعالجة حالة الامتلاء overflow، وتنفيذ عملية الانقسام split، مع رفع", "المفتاح الأوسط إلى العقدة الأب ."],
      solution: [
        { text: "—", highlight: false },
      ],
    },
    {
      id: "الطلب-السادس",
      lectureNum: "06",
      title: "الطلب السادس:",
      question: ["كتابة الدالة printLevelOrder لطباعة مستويات الشجرة Level Order بعد كل عملية إدراج ."],
      solution: [
        { text: "—", highlight: false },
      ],
    },
    {
      id: "الطلب-السابع",
      lectureNum: "06",
      title: "الطلب السابع:",
      question: ["كتابة الدالة main بحيث تقوم بما يأتي:", "•قراءة رتبة الشجرة m.", "• قراءة عدد القيم n.", "•إنشاء شجرة B-Tree.", "• طباعة خصائص الشجرة .", "•قراءة القيم وإدراجها بالترتيب .", "•طباعة مستويات الشجرة Level Order بعد كل إدراج .", "مدخلات مقترحة للاختبار :", "m = 4", "values = 5 3 21 9 1 7 10 12 4 8"],
      solution: [
        { text: "—", highlight: false },
      ],
    },
  ],
};