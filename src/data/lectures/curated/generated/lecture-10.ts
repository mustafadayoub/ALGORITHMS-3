import type { CuratedLecture } from "../types";

export const lecture10: CuratedLecture = {
  id: "curated-10",
  num: "10",
  slug: "red-black",
  title: "Red-Black Tree",
  exercises: [
    {
      id: "التمرين-الأول-إعادة-التلوين-recolor",
      lectureNum: "10",
      title: "التمرين الأول إعادة التلوين Recoloring))",
      question: ["ابدأ بشجرة Red-Black فارغة، ثم أدخل القيم بالترتيب:", "7, 3, 18, 10, 22, 8", "المطلوب: رسم الشجرة بعد كل عملية إدراج.", "الشكل النهائي"],
      solution: [
        { text: "—", highlight: false },
      ],
    },
    {
      id: "التمرين-الثاني--الحالتان-ll-و-rr",
      lectureNum: "10",
      title: "التمرين الثاني (الحالتان LL و RR)",
      question: ["ابدأ بشجرة Red-Black فارغة، ثم أدخل القيم بالترتيب:", "10, 20, 30, 40, 50", "المطلوب: رسم الشجرة بعد كل عملية إدراج وتحديد نوع الدوران.", "الشكل النهائي"],
      solution: [
        { text: "—", highlight: false },
      ],
    },
    {
      id: "التمرين-الثالث--الحالتان-lr-و-rl",
      lectureNum: "10",
      title: "التمرين الثالث (الحالتان LR و RL)",
      question: ["ابدأ بشجرة Red-Black فارغة، ثم أدخل القيم بالترتيب:", "30, 10, 20, 40, 35", "المطلوب: رسم الشجرة بعد كل عملية إدراج وتحديد نوع الدوران.", "الشكل النهائي"],
      solution: [
        { text: "—", highlight: false },
      ],
    },
    {
      id: "تمرين-شامل-التمرين",
      lectureNum: "10",
      title: "تمرين شامل التمرين",
      question: ["ابدأ بشجرة Red-Black Tree فارغة، ثم أدخل القيم التالية بالترتيب:", "20, 10, 30, 5, 15, 25, 35, 12, 18, 14", "المطلوب:", "1. رسم الشجرة بعد كل عملية إدراج .", "2. تحديد متى حدثت إعادة التلوين (Recoloring).", "3. تحديد نوع الدوران المستخدم إن وجد .", "4. رسم الشكل النهائي للشجرة .", "الشكل النهائي", "y->parent = x->parent;", "y->left = x;", "x->parent = y;", "y->parent = x->parent;", "y->right = x;", "x->parent = y;", "parent->color = BLACK;", "grandparent->color = RED;", "rightRotate(grandparent);", "parent->color = BLACK;", "grandparent->color = RED;", "leftRotate(grandparent);", "root->color = BLACK;", "string color = (node->color == RED) ? \"RED\" : \"BLACK;\"", "printTree(node->left, space + \" \", false);", "printTree(node->right, space + \" \", true);", "public:", "RedBlackTree{ )("],
      solution: [
        { text: "root = nullptr;", highlight: true },
        { text: "newNode->parent = parent;", highlight: false },
        { text: "fixInsert(newNode);", highlight: false },
        { text: "tree.print;)(", highlight: false },
      ],
      code: { title: "تمرين شامل التمرين", language: "cpp", content: "#include <iostream>\nusing namespace std;\nenum Color { RED, BLACK };\nstruct Node  {\n    int data;\n    Color color;\n    Node *left, *right, *parent;\n    Node(int value)  {\n        data = value;\n        color = RED;\n        left = right = parent = nullptr;\n    }\n;}\nclass RedBlackTree  {\nprivate:\n    Node* root;\n    void leftRotate(Node* x)  {\n        Node* y = x->right;\n        x->right = y->left;\n        if (y->left != nullptr)\n            y->left->parent = x;\n        if (x->parent == nullptr)\n            root = y;\n        else if (x == x->parent->left)\n            x->parent->left = y;\n        else\n            x->parent->right = y;\n    }\n    void rightRotate(Node* x)  {\n        Node* y = x->left;\n        x->left = y->right;\n        if (y->right != nullptr)\n            y->right->parent = x;\n        if (x->parent == nullptr)\n            root = y;\n        else if (x == x->parent->right)\n            x->parent->right = y;\n        else\n            x->parent->left = y;\n    }\n    void fixInsert(Node* k)  {\n        while (k != root && k->parent->color == RED)  {\n            Node* parent = k->parent;\n            Node* grandparent = parent->parent;\n            if (parent == grandparent->left)  {\n                Node* uncle = grandparent->right;\n                if (uncle != nullptr && uncle->color == RED)  {\n                    parent->color = BLACK;\n                    uncle->color = BLACK;\n                    grandparent->color = RED;\n                    k = grandparent;\n                 } else  {\n                    if (k == parent->right)  {\n                        k = parent;\n                        leftRotate(k);\n                    }\n                }\n             } else  {\n                Node* uncle = grandparent->left;\n                if (uncle != nullptr && uncle->color == RED)  {\n                    parent->color = BLACK;\n                    uncle->color = BLACK;\n                    grandparent->color = RED;\n                    k = grandparent;\n                 } else  {\n                    if (k == parent->left)  {\n                        k = parent;\n                        rightRotate(k);\n                    }\n                }\n            }\n        }\n    }\n    void printTree(Node* node, string space = \"\", bool right = true)  {\n        if (node == nullptr)\n            return;\n        cout << space;\n        if (right)\n            cout << \"R ----;\"\n        else\n            cout << \"L ----;\"\n        cout << node->data << \"(\" << color << \")\" << endl;\n    }\n    }\n    void insert(int value)  {\n        Node* newNode = new Node(value);\n        Node* parent = nullptr;\n        Node* current = root;\n        while (current != nullptr)  {\n            parent = current;\n            if (newNode->data < current->data)\n                current = current->left;\n            else\n                current = current->right;\n        }\n        if (parent == nullptr)\n            root = newNode;\n        else if (newNode->data < parent->data)\n            parent->left = newNode;\n        else\n            parent->right = newNode;\n    }\n    void print{ )(\n        printTree(root);\n    }\n;}\nint main{ )(\n    RedBlackTree tree;\n    int values { = ][10 ,18 ,7 ,15 ,16 ,30 ,25 ,40;}\n    for (int x : values)  {\n        tree.insert(x);\n        cout << \"\\nAfter inserting \" << x << \":\\n;\"\n    }\n    return 0;\n}" },
    },
  ],
};