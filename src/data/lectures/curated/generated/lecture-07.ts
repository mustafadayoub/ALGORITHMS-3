import type { CuratedLecture } from "../types";

export const lecture07: CuratedLecture = {
  id: "curated-07",
  num: "07",
  slug: "btree",
  title: "المحاضرة 7 — B-Tree",
  exercises: [
    {
      id: "التمرين",
      lectureNum: "07",
      title: "التمرين",
      question: ["اكتب برنامج ا بلغة C++ يقرأ رتبة شجرة B-Tree وهي m، اعتمد القوانين الخاصة بشجرة B-", "Tree من الرتبة m. ثم يحسب ويطبع القيم الآتية:", "maxKeys", "minKeys", "maxChildren", "minChildren", "ثم اختبر البرنامج عند القيم :", "m = 3", "m = 4", "m = 5", "نف ذ برنامج ا مبس ط ا بلغة C++ لإدراج القيم الآتية في شجرة B-Tree من الرتبة :", "m = 3", "ثم اطبع مستويات الشجرة Level Order بعد انتهاء عملية الإدراج .", "القيم المراد إدراجها :", "20, 10, 30, 5, 15, 25, 35, 12", ";", "// طباعة عقدة واحدة", "// طباعة الشجرة حسب المستويات", "// ترتيب المفاتيح داخل العقدة بعد الإدراج", "// نحرك المفاتيح الأكبر من المفتاح الجديد خطوة إلى اليمين", "// نضع المفتاح الجديد في مكانه الصحيح", "node->keys[i + 1] = key;", "node->n++;", "// تقسيم الابن الممتلئ", "// إنشاء عقدة جديدة ستأخذ الجزء الأيمن من الابن الممتلئ", "/*", "عند m = 3:", "العقدة الممتلئة مؤقت ا تحتوي على 3 مفاتيح:", "[ key0 | key1 | key2 ]", "المفتاح الأوسط key1 يصعد إلى الأب", "key0 يبقى في العقدة اليسرى", "key2 ينتقل إلى العقدة اليمنى", "/*", "// العقدة الجديدة تأخذ المفتاح الثالث", "newChild->keys[0] = fullChild->keys[2];", "newChild->n = 1;", "// العقدة القديمة تبقى فيها أول قيمة فقط", "fullChild->n = 1;", "//إذا لم يكن الابن ورقة، ننقل الأبناء المناسبين", "// نحرك أبناء الأب لإفساح مكان للابن الجديد", "parent->child[index + 1] = newChild;", "// نحرك مفاتيح الأب لإفساح مكان للمفتاح الصاعد", "// إدخال المفتاح الأوسط في الأب", "parent->keys[index] = middleKey;", "parent->n++;", "// إدراج مفتاح في عقدة غير ممتلئة", "// إذا كانت العقدة ورقة، ندرج المفتاح فيها مباشرة", "i++;", "//إذا كان الابن ممتلئ ا، نقسمه أولا", "// بعد الانقسام قد يتغير الابن المناسب", "insertNonFull(node->child[i], key);", "// دالة الإدراج الأساسية", "root->n = 1;", "return;", "// ندخل المفتاح في الجذر", "insertInNode(root, key);", "// إذا حدث overflow في الجذر", "newRoot->child[0] = root;", "// تقسيم الجذر القديم", "splitChild(newRoot, 0);", "root = newRoot;", "حد د الأخطاء الموجودة في الكود، ثم اكتب التصحيح المناسب لها .", "insertRec(node->children[i], key);", "// Error: يتجاهل نتيجة split القادمة من الابن", "// تحديد الابن المناسب للنزول إليه", "// استقبال نتيجة الإدراج في الابن", "// إذا حدث split في الابن، يجب تحديث الأب", "// إذا تجاوز عدد المفاتيح الحد الأعلى، نقسم العقدة", "// لم يحدث split"],
      solution: [
        { text: "—", highlight: false },
      ],
      code: { title: "التمرين", language: "cpp", content: "#include <iostream>\n#include <cmath>\nusing namespace std;\nint main() {\n    int m;\n    cout << \"Enter the order of B-Tree m: \";\n    cin >> m;\n    int maxKeys = m - 1;\n    int minKeys = ceil(m / 2.0) - 1;\n    int maxChildren = m;\n    int minChildren = ceil(m / 2.0);\n    cout << \"\\nFor B-Tree of order m = \" << m << endl;\n    cout << \"maxKeys     = \" << maxKeys << endl;\n    cout << \"minKeys     = \" << minKeys << endl;\n    cout << \"maxChildren = \" << maxChildren << endl;\n    cout << \"minChildren = \" << minChildren << endl;\n    return 0;\n}\n التمرين\n#include <iostream>\nusing namespace std;\nconst int M = 3;              // رتبة شجرة  B-Tree\nconst int MAX_KEYS = M - 1;   // أكبر عدد مفاتيح2\nstruct Node {\n    int keys[M];              // نستخدم M مؤقت ا للسماح بحدوث                     overflow قبل الانقسام\n    Node* child[M + 1];       // الأبناء\n    int n;                    // عدد المفاتيح الحالية\n    bool leaf;                // هل العقدة ورقة؟\n    Node(bool isLeaf) {\n        leaf = isLeaf;\n        n = 0;\n        for (int i = 0; i < M + 1; i++) {\n            child[i] = NULL;\n        }\n    }\n};\nvoid printNode(Node* node) {\n    cout << \"[ \";\n    for (int i = 0; i < node->n; i++) {\n        cout << node->keys[i] << \" \";\n    }\n    cout << \"]\";\n}\nvoid printTree(Node* root, int level = 0) {\n    if (root == NULL) return;\n    cout << \"Level \" << level << \" : \";\n    printNode(root);\n    cout << endl;\n    if (!root->leaf) {\n        for (int i = 0; i <= root->n; i++) {\n            printTree(root->child[i], level + 1);\n        }\n    }\n}\nvoid insertInNode(Node* node, int key) {\n    int i = node->n - 1;\n    while (i >= 0 && node->keys[i] > key) {\n        node->keys[i + 1] = node->keys[i];\n        i--;\n    }\n}\nvoid splitChild(Node* parent, int index) {\n    Node* fullChild = parent->child[index];\n    Node* newChild = new Node(fullChild->leaf);\n    int middleKey = fullChild->keys[1];\n    if (!fullChild->leaf) {\n        newChild->child[0] = fullChild->child[2];\n        newChild->child[1] = fullChild->child[3];\n    }\n    for (int i = parent->n; i >= index + 1; i--) {\n        parent->child[i + 1] = parent->child[i];\n    }\n    for (int i = parent->n - 1; i >= index; i--) {\n        parent->keys[i + 1] = parent->keys[i];\n    }\n}\nvoid insertNonFull(Node* node, int key) {\n    int i = node->n - 1;\n    if (node->leaf) {\n        insertInNode(node, key);\n    }\n    else {\n        // نحدد الابن المناسب الذي يجب النزول إليه\n        while (i >= 0 && key < node->keys[i]) {\n            i--;\n        }\n        if (node->child[i]->n == M) {\n            splitChild(node, i);\n            if (key > node->keys[i]) {\n                i++;\n            }\n        }\n    }\n}\nvoid insert(Node*& root, int key) {\n    // إذا كانت الشجرة فارغة\n    if (root == NULL) {\n        root = new Node(true);\n        root->keys[0] = key;\n    }\n    if (root->n == M) {\n        Node* newRoot = new Node(false);\n    }\n}\nint main() {\n    Node* root = NULL;\n    int values[] = {20, 10, 30, 5, 15, 25, 35, 12};\n    int size = 8;\n    cout << \"Inserting values into B-Tree of order m = 3\\n\\n\";\n    for (int i = 0; i < size; i++) {\n        cout << \"Insert: \" << values[i] << endl;\n        insert(root, values[i]);\n    }\n    cout << \"\\nFinal B-Tree Level Order:\\n\";\n    printTree(root);\n    return 0;\n}\nالتمرين\nيحتوي الكود الآتي على أخطاء منطقية تؤدي إلى إدراج غير صحيح في شجرة B-Tree.\nSplitResult insertRec(BTreeNode* node, int key) {\n    if (node->leaf) {\n        node->keys.push_back(key); // Error: المفاتيح قد لا تبقى مرتبة\n    } else {\n        int i = 0;\n        while (i < node->keys.size() && key > node->keys[i]) i++;\n    }\n    if (node->keys.size() > maxKeys)\n        return splitNode(node);\n    return {false, 0, nullptr};\n}\nSplitResult insertRec(BTreeNode* node, int key) {\n    if (node->leaf) {\n        // إدراج المفتاح في مكانه الصحيح حتى تبقى المفاتيح مرتبة\n        auto pos = lower_bound(node->keys.begin(), node->keys.end(), key);\n        node->keys.insert(pos, key);\n    }\n    else {\n        int i = 0;\n        while (i < node->keys.size() && key > node->keys[i]) {\n            i++;\n        }\n        SplitResult result = insertRec(node->children[i], key);\n        if (result.didSplit) {\n            node->keys.insert(node->keys.begin() + i, result.promotedKey);\n            node->children.insert(node->children.begin() + i + 1,\nresult.rightNode);\n        }\n    }\n    if (node->keys.size() > maxKeys) {\n        return splitNode(node);\n    }\n    return {false, 0, nullptr};\n}\nالتمرين" },
    },
    {
      id: "تمرين-شامل--بناء-برنامج-كامل-لإدراج",
      lectureNum: "07",
      title: "تمرين شامل: بناء برنامج كامل لإدراج القيم في B-Tree",
      question: ["اكتب برنامج ا بلغة C++ يقرأ رتبة شجرة B-Tree وهي m، ثم يقرأ عدد القيم المراد إدراجها n، وبعد", "ذلك يقرأ القيم ويدر جها في الشجرة بالترتيب المعطى .", "يجب أن ينف ذ البرنامج المتطلبات الآتية :"],
      solution: [
        { text: "—", highlight: false },
      ],
    },
    {
      id: "الطلب-الأول",
      lectureNum: "07",
      title: "الطلب الأول:",
      question: ["استدعاء المكتبات اللازمة، وتعريف بنية العقدة BTreeNode بحيث تحتوي على:", "keys: لتخزين مفاتيح العقدة .", "children: لتخزين أبناء العقدة .", "leaf: لتحديد هل العقدة ورقة أم عقدة داخلية ."],
      solution: [
        { text: "—", highlight: false },
      ],
    },
    {
      id: "الطلب-الثاني",
      lectureNum: "07",
      title: "الطلب الثاني:",
      question: ["تعريف الصنف BTree، بحيث يحتوي على:", "root: جذر الشجرة .", "m: رتبة شجرة B-Tree.", "مع كتابة دوال لحساب وطباعة خصائص الشجرة :", "maxKeys", "minKeys", "maxChildren", "minChildren"],
      solution: [
        { text: "—", highlight: false },
      ],
    },
    {
      id: "الطلب-الثالث",
      lectureNum: "07",
      title: "الطلب الثالث:",
      question: ["كتابة دالة الإدراج insert لإدراج القيم في شجرة B-Tree."],
      solution: [
        { text: "—", highlight: false },
      ],
    },
    {
      id: "الطلب-الرابع",
      lectureNum: "07",
      title: "الطلب الرابع :",
      question: ["كتابة الدالة insertInternal لمعالجة الإدراج داخل العقد، سواء كانت العقدة ورقة أو عقدة داخلية ."],
      solution: [
        { text: "—", highlight: false },
      ],
    },
    {
      id: "الطلب-الخامس",
      lectureNum: "07",
      title: "الطلب الخامس:",
      question: ["كتابة الدالة splitNode لمعالجة حالة الامتلاءoverflow، وتنفيذ عملية الانقسامsplit، مع رفع", "المفتاح الأوسط إلى العقدة الأب ."],
      solution: [
        { text: "—", highlight: false },
      ],
    },
    {
      id: "الطلب-السادس",
      lectureNum: "07",
      title: "الطلب السادس:",
      question: ["كتابة الدالة printLevelOrder لطباعة مستويات الشجرة Level Order بعد كل عملية إدراج ."],
      solution: [
        { text: "—", highlight: false },
      ],
    },
    {
      id: "الطلب-السابع",
      lectureNum: "07",
      title: "الطلب السابع:",
      question: ["كتابة الدالة main بحيث تقوم بما يأتي:", "•قراءة رتبة الشجرة m.", "• قراءة عدد القيم n.", "• إنشاء شجرة B-Tree.", "• طباعة خصائص الشجرة .", "•قراءة القيم وإدراجها بالترتيب .", "•طباعة مستويات الشجرة Level Order بعد كل إدراج .", "مدخلات مقترحة للاختبار :", "m = 4", "values = 5 3 21 9 1 7 10 12 4 8", "include <iostream>", "// بنية العقدة في شجرة B-Tree", "// بنية تمثل نتيجة عملية الانقسام Split", "// صنف شجرة B-Tree", "public:", "// الباني Constructor", "m = order;", "root = NULL;", "// أكبر عدد مفاتيح في العقدة", "// أقل عدد مفاتيح في العقدة، ما عدا الجذر", "// أكبر عدد أبناء في العقدة", "// أقل عدد أبناء في العقدة، ما عدا الجذر", "// طباعة خصائص الشجرة", "// دالة الإدراج الأساسية", "// إدراج المفتاح بدء ا من الجذر", "// إذا انقسم الجذر، يجب إنشاء جذر جديد", "newRoot->keys.push_back(result.promotedKey);", "newRoot->children.push_back(root);", "newRoot->children.push_back(result.rightNode);", "root = newRoot;", "// دالة إدراج مفتاح داخل عقدة مناسبة", "//تحديد الابن المناسب للنزول إليه", "// إدراج المفتاح في الابن المناسب", "// إذا حدث split في الابن، يجب إدخال المفتاح الصاعد في العقدة الحالية", "// إذا تجاوز عدد المفاتيح الحد الأعلى، نطبق split", "// إذا لم يحدث split", "// إدراج مفتاح في العقدة مع الحفاظ على الترتيب التصاعدي", "node->keys.insert(node->keys.begin() + i, key);", "// دالة تقسيم العقدة عند حدوث Overflow", "// إنشاء عقدة جديدة للجزء الأيمن", "// نقل المفاتيح التي بعد المفتاح الأوسط إلى العقدة اليمنى", "// حذف المفتاح الأوسط والمفاتيح التي بعده من العقدة الأصلية", "node->keys.erase(node->keys.begin() + midIndex, node->keys.end());", "// إذا لم تكن العقدة ورقة، ننقل الأبناء المناسبين أيض ا", "node->children.erase(node->children.begin() + midIndex + 1,", "node->children.end());", "result.didSplit = true;", "result.promotedKey = promotedKey;", "result.rightNode = rightNode;", "// طباعة عقدة واحدة", "// طباعة الشجرة حسب المستويات Level Order", "queue<BTreeNode*> q;", "q.push(root);", "printNode(current);", "tree.printProperties();", "tree.insert(value);"],
      solution: [
        { text: "—", highlight: false },
      ],
      code: { title: "الطلب السابع:", language: "cpp", content: "#include <vector>\n#include <queue>\n#include <cmath>\nusing namespace std;\nstruct BTreeNode {\n    vector<int> keys;               // لتخزين مفاتيح العقدة\n    vector<BTreeNode*> children;    // لتخزين أبناء العقدة\n    bool leaf;                      // true إذا كانت العقدة ورقة\n    BTreeNode(bool isLeaf) {\n        leaf = isLeaf;\n    }\n};\nstruct SplitResult {\n    bool didSplit;          // هل حدث انقسام؟\n    int promotedKey;        // المفتاح الذي سيصعد إلى الأب\n    BTreeNode* rightNode;   // العقدة اليمنى الجديدة الناتجة عن الانقسام\n};\nclass BTree {\nprivate:\n    BTreeNode* root;   // جذر الشجرة\n    int m;             // رتبة الشجرة\n    BTree(int order) {\n    }\n    int maxKeys() {\n        return m - 1;\n    }\n    int minKeys() {\n        return (int)ceil(m / 2.0) - 1;\n    }\n    int maxChildren() {\n        return m;\n    }\n    int minChildren() {\n        return (int)ceil(m / 2.0);\n    }\n    void printProperties() {\n        cout << \"\\nB-Tree Properties:\\n\";\n        cout << \"Order m       = \" << m << endl;\n        cout << \"maxKeys       = \" << maxKeys() << endl;\n        cout << \"minKeys       = \" << minKeys() << endl;\n        cout << \"maxChildren   = \" << maxChildren() << endl;\n        cout << \"minChildren   = \" << minChildren() << endl;\n        cout << \"-----------------------------\\n\";\n    }\n    void insert(int key) {\n        // إذا كانت الشجرة فارغة\n        if (root == NULL) {\n            root = new BTreeNode(true);\n            root->keys.push_back(key);\n            return;\n        }\n        SplitResult result = insertInternal(root, key);\n        if (result.didSplit) {\n            BTreeNode* newRoot = new BTreeNode(false);\n        }\n    }\n    SplitResult insertInternal(BTreeNode* node, int key) {\n        // إذا كانت العقدة ورقة، ندرج المفتاح فيها مباشرة بشكل مرتب\n        if (node->leaf) {\n            insertKeySorted(node, key);\n        }\n        else {\n            int i = 0;\n            while (i < (int)node->keys.size() && key > node->keys[i]) {\n                i++;\n            }\n            SplitResult childResult = insertInternal(node->children[i], key);\n            if (childResult.didSplit) {\n                node->keys.insert(node->keys.begin() + i, childResult.promotedKey);\n                node->children.insert(node->children.begin() + i + 1, childResult.rightNode);\n            }\n        }\n        if ((int)node->keys.size() > maxKeys()) {\n            return splitNode(node);\n        }\n        SplitResult result;\n        result.didSplit = false;\n        result.promotedKey = 0;\n        result.rightNode = NULL;\n        return result;\n    }\n    void insertKeySorted(BTreeNode* node, int key) {\n        int i = 0;\n        while (i < (int)node->keys.size() && node->keys[i] < key) {\n            i++;\n        }\n    }\n    SplitResult splitNode(BTreeNode* node) {\n        SplitResult result;\n        int midIndex = node->keys.size() / 2;\n        int promotedKey = node->keys[midIndex];\n        BTreeNode* rightNode = new BTreeNode(node->leaf);\n        for (int i = midIndex + 1; i < (int)node->keys.size(); i++) {\n            rightNode->keys.push_back(node->keys[i]);\n        }\n        if (!node->leaf) {\n            for (int i = midIndex + 1; i < (int)node->children.size(); i++) {\n                rightNode->children.push_back(node->children[i]);\n            }\n        }\n        return result;\n    }\n    void printNode(BTreeNode* node) {\n        cout << \"[ \";\n        for (int i = 0; i < (int)node->keys.size(); i++) {\n            cout << node->keys[i] << \" \";\n        }\n        cout << \"]\";\n    }\n    void printLevelOrder() {\n        if (root == NULL) {\n            cout << \"Tree is empty.\\n\";\n            return;\n        }\n        int level = 0;\n        while (!q.empty()) {\n            int levelSize = q.size();\n            cout << \"Level \" << level << \" : \";\n            for (int i = 0; i < levelSize; i++) {\n                BTreeNode* current = q.front();\n                q.pop();\n                cout << \" \";\n                if (!current->leaf) {\n                    for (int j = 0; j < (int)current->children.size(); j++) {\n                        q.push(current->children[j]);\n                    }\n                }\n            }\n            cout << endl;\n            level++;\n        }\n    }\n};\nint main() {\n    int m, n;\n    cout << \"Enter B-Tree order m: \";\n    cin >> m;\n    cout << \"Enter number of values n: \";\n    cin >> n;\n    BTree tree(m);\n    cout << \"Enter the values:\\n\";\n    for (int i = 0; i < n; i++) {\n        int value;\n        cin >> value;\n        cout << \"\\nInsert: \" << value << endl;\n        cout << \"B-Tree after insertion:\\n\";\n        tree.printLevelOrder();\n        cout << \"-----------------------------\\n\";\n    }\n    return 0;\n}" },
    },
  ],
};