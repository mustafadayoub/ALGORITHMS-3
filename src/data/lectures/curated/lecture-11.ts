import type { CuratedLecture } from "./types";

export const lecture11: CuratedLecture = {
  id: "curated-11",
  num: "11",
  slug: "exam",
  title: "الامتحان العملي — الكودات المطلوبة",
  exercises: [
    {
      id: "l11-exam-menu",
      lectureNum: "11",
      title: "برنامج menu — 4 أقسام للامتحان",
      question: [
        "الكودات المطلوبة في الامتحان العملي:",
        "1. Binary Tree Traversals (preorder, inorder, postorder)",
        "2. B-Tree Properties + printTree",
        "3. Tree Rotations (rightRotate, leftRotate)",
        "4. AVL Tree Insertion + Balancing (LL/RR/LR/RL)",
        "البرنامج يعرض menu وينفّذ القسم المختار.",
      ],
      solution: [
        { label: "القسم 1", text: "preorder/inorder/postorder — if(!root) return; ثم Root-L-R", highlight: true },
        { label: "القسم 2", text: "maxKeys=m-1, minKeys=⌈m/2⌉-1, maxChildren=m, minChildren=⌈m/2⌉", highlight: true },
        { label: "القسم 3", text: "rightRotate: x=root->left; root->left=x->right; x->right=root; return x", highlight: true },
        { label: "القسم 4", text: "insertAVL + getBF + LL/RR/LR/RL cases", highlight: true },
        { text: "LL: bf>1 && key<root->left->data → rightRotateAVL", highlight: false },
        { text: "RR: bf<-1 && key>root->right->data → leftRotateAVL", highlight: false },
        { text: "LR: bf>1 && key>root->left->data → leftRotate(left) + rightRotate", highlight: false },
        { text: "RL: bf<-1 && key<root->right->data → rightRotate(right) + leftRotate", highlight: false },
      ],
      code: {
        title: "Exam Menu Program — Structure",
        language: "cpp",
        content: `// SECTION 1: Binary Tree Traversals
void preorder(Node* root) { if(!root) return; cout<<root->data<<" "; preorder(root->left); preorder(root->right); }

// SECTION 2: B-Tree Properties
int maxKeys = m - 1;
int minKeys = ceil(m/2.0) - 1;
int maxChildren = m;
int minChildren = ceil(m/2.0);

// SECTION 3: Rotations
RNode* rightRotate(RNode* root) { RNode* x=root->left; root->left=x->right; x->right=root; return x; }
RNode* leftRotate(RNode* root)  { RNode* x=root->right; root->right=x->left; x->left=root; return x; }

// SECTION 4: AVL Insert
AVLNode* insertAVL(AVLNode* root, int key) {
    // insert BST style, then balance:
    int bf = getBF(root);
    if (bf > 1 && key < root->left->data)  return rightRotateAVL(root);  // LL
    if (bf < -1 && key > root->right->data) return leftRotateAVL(root);   // RR
    if (bf > 1 && key > root->left->data)  { root->left=leftRotateAVL(root->left); return rightRotateAVL(root); } // LR
    if (bf < -1 && key < root->right->data) { root->right=rightRotateAVL(root->right); return leftRotateAVL(root); } // RL
    return root;
}`,
      },
    },
  ],
};
