/** تحديات C++ مستخرجة حرفياً من محاضرات 6، 7، 8 */

export interface CppChallenge {
  id: string;
  lectureNum: string;
  title: string;
  description: string;
  template: string;
  checks: { id: number; hint: string; patterns: RegExp[] }[];
  success: string;
}

export const lecture6Challenges: CppChallenge[] = [
  {
    id: "l6-traversal",
    lectureNum: "6",
    title: "التمرين 1 — preorder / inorder / postorder",
    description:
      "أكمل الدوال الناقصة لطباعة اجتيازات الشجرة الثنائية. الشجرة: 10(7(1(,5),8),14(,20))",
    template: `void preorder(Node* root) {
    // TODO
}

void inorder(Node* root) {
    // TODO
}

void postorder(Node* root) {
    // TODO
}`,
    checks: [
      {
        id: 1,
        hint: "if (!root) return; cout << root->data << \" \";",
        patterns: [/if\s*\(\s*!?\s*root\s*\)\s*return/i, /cout\s*<<\s*root\s*->\s*data/i],
      },
      {
        id: 2,
        hint: "preorder(root->left); preorder(root->right);",
        patterns: [/preorder\s*\(\s*root\s*->\s*left\s*\)/i, /preorder\s*\(\s*root\s*->\s*right\s*\)/i],
      },
      {
        id: 3,
        hint: "inorder: left → root → right",
        patterns: [/inorder\s*\(\s*root\s*->\s*left\s*\)/i, /inorder\s*\(\s*root\s*->\s*right\s*\)/i],
      },
      {
        id: 4,
        hint: "postorder: left → right → root",
        patterns: [/postorder\s*\(\s*root\s*->\s*left\s*\)/i, /postorder\s*\(\s*root\s*->\s*right\s*\)/i],
      },
    ],
    success: "Preorder: 10 7 1 5 8 14 20 | Inorder: 1 5 7 8 10 14 20 | Postorder: 5 1 8 7 20 14 10",
  },
  {
    id: "l6-build-pre-in",
    lectureNum: "6",
    title: "التمرين 2 — buildFromPreIn",
    description:
      "preorder = {10,7,1,5,8,14,20} | inorder = {1,5,7,8,10,14,20} — ثم Postorder",
    template: `Node* buildFromPreIn(vector<int>& pre, vector<int>& in,
                     int inL, int inR, int& preIndex,
                     unordered_map<int,int>& pos) {
    // TODO
}`,
    checks: [
      {
        id: 1,
        hint: "if (inL > inR) return nullptr;",
        patterns: [/if\s*\(\s*inL\s*>\s*inR\s*\)\s*return\s+(nullptr|null)/i],
      },
      {
        id: 2,
        hint: "int rootVal = pre[preIndex++];",
        patterns: [/pre\s*\[\s*preIndex\+\+\s*\]/i, /preIndex\s*\+\+/i],
      },
      {
        id: 3,
        hint: "int k = pos[rootVal];",
        patterns: [/pos\s*\[\s*rootVal\s*\]/i],
      },
      {
        id: 4,
        hint: "root->left = buildFromPreIn(..., inL, k-1, ...);",
        patterns: [/buildFromPreIn[\s\S]*inL[\s\S]*k\s*-\s*1/i],
      },
    ],
    success: "Postorder = 5 1 8 7 20 14 10",
  },
  {
    id: "l6-build-post-in",
    lectureNum: "6",
    title: "التمرين 3 — buildFromPostIn",
    description: "أكمل الفراغات — ابنِ اليمين أولاً لأن postorder يُقرأ من النهاية",
    template: `int rootValue = ____________________;
____________________;
int k = ____________________;
root->right = buildFromPostIn(post, in, ____________, ____________, postIndex, pos);
root->left = buildFromPostIn(post, in, ____________, ____________, postIndex, pos);`,
    checks: [
      {
        id: 1,
        hint: "rootValue = post[postIndex]; postIndex--;",
        patterns: [/post\s*\[\s*postIndex\s*\]/i],
      },
      {
        id: 2,
        hint: "k = pos[rootValue];",
        patterns: [/pos\s*\[\s*rootValue\s*\]/i],
      },
      {
        id: 3,
        hint: "right: k+1, inR | left: inL, k-1",
        patterns: [/k\s*\+\s*1/i, /k\s*-\s*1/i],
      },
    ],
    success: "Preorder = 10 7 1 5 8 14 20",
  },
];

export const lecture7Challenges: CppChallenge[] = [
  {
    id: "l7-insert-in-node",
    lectureNum: "7",
    title: "insertInNode — إدراج مرتب في ورقة",
    description: "من كود محاضرة 7 — حرّك المفاتيح الأكبر ثم ضع key",
    template: `void insertInNode(Node* node, int key) {
    int i = node->n - 1;
    // TODO: while (i >= 0 && node->keys[i] > key) { ... }
    // TODO: node->keys[i + 1] = key; node->n++;
}`,
    checks: [
      {
        id: 1,
        hint: "while (i >= 0 && node->keys[i] > key) { node->keys[i+1] = node->keys[i]; i--; }",
        patterns: [/node->keys\[i\s*\+\s*1\]\s*=\s*node->keys\[i\]/i, /i--/i],
      },
      {
        id: 2,
        hint: "node->keys[i + 1] = key; node->n++;",
        patterns: [/node->keys\[i\s*\+\s*1\]\s*=\s*key/i, /node->n\+\+/i],
      },
    ],
    success: "المفاتيح تبقى مرتبة تصاعدياً داخل العقدة",
  },
  {
    id: "l7-split-child",
    lectureNum: "7",
    title: "splitChild — انقسام الابن الممتلئ (m=3)",
    description: "middleKey يصعد للأب، key0 يسار، key2 يمين",
    template: `void splitChild(Node* parent, int index) {
    Node* fullChild = parent->child[index];
    Node* newChild = new Node(fullChild->leaf);
    int middleKey = fullChild->keys[1];
    // TODO: newChild->keys[0] = fullChild->keys[2]; fullChild->n = 1;
    // TODO: parent->keys[index] = middleKey; parent->n++;
}`,
    checks: [
      {
        id: 1,
        hint: "middleKey = fullChild->keys[1]",
        patterns: [/fullChild->keys\[1\]/i],
      },
      {
        id: 2,
        hint: "newChild->keys[0] = fullChild->keys[2]",
        patterns: [/newChild->keys\[0\]\s*=\s*fullChild->keys\[2\]/i],
      },
      {
        id: 3,
        hint: "parent->keys[index] = middleKey",
        patterns: [/parent->keys\[index\]\s*=\s*middleKey/i],
      },
    ],
    success: "Split: [k0|k1|k2] → يسار[k0] + أب[k1] + يمين[k2]",
  },
  {
    id: "l7-insert-internal",
    lectureNum: "7",
    title: "insertInternal — معالجة split من الابن",
    description: "BTree class — إذا childResult.didSplit ارفع promotedKey",
    template: `SplitResult insertInternal(BTreeNode* node, int key) {
    if (node->leaf) {
        insertKeySorted(node, key);
    } else {
        int i = 0;
        while (i < (int)node->keys.size() && key > node->keys[i]) i++;
        SplitResult childResult = insertInternal(node->children[i], key);
        // TODO: if (childResult.didSplit) { ... }
    }
    if ((int)node->keys.size() > maxKeys()) return splitNode(node);
    // ...
}`,
    checks: [
      {
        id: 1,
        hint: "SplitResult childResult = insertInternal(node->children[i], key)",
        patterns: [/insertInternal\s*\(\s*node->children\[i\]/i],
      },
      {
        id: 2,
        hint: "if (childResult.didSplit)",
        patterns: [/childResult\.didSplit/i],
      },
      {
        id: 3,
        hint: "node->keys.insert(..., childResult.promotedKey)",
        patterns: [/promotedKey/i, /keys\.insert/i],
      },
    ],
    success: "رفع المفتاح الأوسط عند split الابن",
  },
  {
    id: "l7-print-level",
    lectureNum: "7",
    title: "printLevelOrder — BFS بالـ queue",
    description: "طباعة كل مستوى: Level 0 : [ keys ]",
    template: `void printLevelOrder() {
    if (root == NULL) return;
    queue<BTreeNode*> q;
    q.push(root);
    int level = 0;
    while (!q.empty()) {
        int levelSize = q.size();
        cout << "Level " << level << " : ";
        // TODO: لكل عقدة في المستوى — printNode ثم ادفع الأبناء
        level++;
    }
}`,
    checks: [
      {
        id: 1,
        hint: "int levelSize = q.size()",
        patterns: [/levelSize\s*=\s*q\.size\s*\(\s*\)/i],
      },
      {
        id: 2,
        hint: "BTreeNode* current = q.front(); q.pop()",
        patterns: [/q\.front\s*\(\s*\)/i, /q\.pop\s*\(\s*\)/i],
      },
      {
        id: 3,
        hint: "if (!current->leaf) q.push(children[j])",
        patterns: [/q\.push/i, /children/i],
      },
    ],
    success: "Level Order بعد كل إدراج — كما في main محاضرة 7",
  },
];

export const lecture8Challenges: CppChallenge[] = [
  {
    id: "l8-delete-leaf",
    lectureNum: "8",
    title: "الكود 2 — حذف من ورقة + Underflow",
    description: "deleteFromLeaf — تحقق من MIN_KEYS بعد الحذف",
    template: `void deleteFromLeaf(Node* node, int key) {
    int index = -1;
    // TODO: ابحث عن key
    // TODO: انقل المفاتيح لليسار
    node->n--;
    if (node->n < MIN_KEYS) {
        cout << "Underflow happened.\\n";
    } else {
        cout << "No underflow.\\n";
    }
}`,
    checks: [
      {
        id: 1,
        hint: "for (int i = 0; i < node->n; i++) if (node->keys[i] == key)",
        patterns: [/node->keys\[i\]\s*==\s*key/i],
      },
      {
        id: 2,
        hint: "node->keys[i-1] = node->keys[i];",
        patterns: [/node->keys\[i\s*-\s*1\]\s*=\s*node->keys\[i\]/i],
      },
      {
        id: 3,
        hint: "if (node->n < MIN_KEYS)",
        patterns: [/node->n\s*<\s*MIN_KEYS/i],
      },
    ],
    success: "حذف 20 من [10|20|30] → [10|30] — No underflow",
  },
  {
    id: "l8-borrow-prev",
    lectureNum: "8",
    title: "الكود 3 — استلاف من الأخ السابق",
    description: "borrowFromPrevious — ينزل مفتاح من الأب، يصعد أكبر مفتاح من الأخ السابق",
    template: `void borrowFromPrevious(Node* parent, Node* leftSibling, Node* current) {
    // TODO: انقل مفاتيح current لليمين
    // TODO: current->keys[0] = parent->keys[...]
    // TODO: parent->keys[0] = leftSibling->keys[leftSibling->n - 1]
    // TODO: leftSibling->n--
}`,
    checks: [
      {
        id: 1,
        hint: "current->keys[i+1] = current->keys[i]",
        patterns: [/current->keys\[i\s*\+\s*1\]\s*=\s*current->keys\[i\]/i],
      },
      {
        id: 2,
        hint: "current->keys[0] = parent->keys[0]",
        patterns: [/current->keys\[0\]\s*=\s*parent->keys/i],
      },
      {
        id: 3,
        hint: "parent->keys[0] = leftSibling->keys[leftSibling->n - 1]",
        patterns: [/leftSibling->keys\[leftSibling->n\s*-\s*1\]/i],
      },
    ],
    success: "بعد حذف 25: Parent=20, Left=[10|15], Current=[20|25|30]",
  },
];

export const examChallenges: CppChallenge[] = [
  {
    id: "exam-1-traversal",
    lectureNum: "11",
    title: "القسم 1 — preorder",
    description: "من كود الامتحان العملي — اجتياز Preorder",
    template: `void preorder(Node* root) {
    // TODO
}`,
    checks: [
      {
        id: 1,
        hint: "if (!root) return; cout << root->data << \" \";",
        patterns: [/if\s*\(\s*!root\s*\)\s*return/i, /cout\s*<<\s*root->data/i],
      },
      {
        id: 2,
        hint: "preorder(root->left); preorder(root->right);",
        patterns: [/preorder\s*\(\s*root->left\s*\)/i, /preorder\s*\(\s*root->right\s*\)/i],
      },
    ],
    success: "Root → Left → Right",
  },
  {
    id: "exam-2-btree-props",
    lectureNum: "11",
    title: "القسم 2 — خصائص B-Tree",
    description: "احسب maxKeys, minKeys, maxChildren, minChildren",
    template: `int m; // اقرأ من المستخدم
int maxKeys = __________;
int minKeys = __________;
int maxChildren = __________;
int minChildren = __________;`,
    checks: [
      { id: 1, hint: "maxKeys = m - 1", patterns: [/m\s*-\s*1/i] },
      { id: 2, hint: "ceil(m/2.0) - 1", patterns: [/ceil/i, /minKeys/i] },
      { id: 3, hint: "maxChildren = m", patterns: [/maxChildren\s*=\s*m/i] },
    ],
    success: "m=3: maxKeys=2, minKeys=0, maxChildren=3, minChildren=2",
  },
  {
    id: "exam-3-rotate",
    lectureNum: "11",
    title: "القسم 3 — rightRotate",
    description: "دوران يمين — من كود الامتحان",
    template: `RNode* rightRotate(RNode* root) {
    RNode* x = root->left;
    // TODO
    return x;
}`,
    checks: [
      { id: 1, hint: "root->left = x->right", patterns: [/root->left\s*=\s*x->right/i] },
      { id: 2, hint: "x->right = root", patterns: [/x->right\s*=\s*root/i] },
    ],
    success: "return x — الجذر الجديد",
  },
  {
    id: "exam-4-avl-ll",
    lectureNum: "11",
    title: "القسم 4 — AVL حالة LL",
    description: "if (bf > 1 && key < root->left->data)",
    template: `AVLNode* insertAVL(AVLNode* root, int key) {
    // ... insert ...
    int bf = getBF(root);
    if (bf > 1 && key < root->left->data)
        return __________;  // LL
    // RR, LR, RL ...
    return root;
}`,
    checks: [
      { id: 1, hint: "return rightRotateAVL(root)", patterns: [/rightRotate/i] },
      { id: 2, hint: "bf > 1 && key < root->left->data", patterns: [/bf\s*>\s*1/i, /root->left->data/i] },
    ],
    success: "LL → دوران يمين على root",
  },
];

export function getCppChallengesForSlug(slug: string): CppChallenge[] {
  if (slug === "btree") return [...lecture6Challenges, ...lecture7Challenges, ...lecture8Challenges];
  if (slug === "exam") return [...examChallenges];
  return [];
}
