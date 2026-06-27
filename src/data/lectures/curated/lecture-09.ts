import type { CuratedLecture } from "./types";

export const lecture09: CuratedLecture = {
  id: "curated-09",
  num: "09",
  slug: "splay",
  title: "Splay Tree — كود C++ كامل",
  exercises: [
    {
      id: "l9-splay-code",
      lectureNum: "9",
      title: "كود Splay Tree — إدراج، بحث، حذف",
      question: [
        "كود C++ كامل لشجرة Splay يتضمن:",
        "• rightRotate / leftRotate",
        "• splay(root, value) — Zig-Zig, Zig-Zag, Zag-Zig, Zag-Zag",
        "• insert — إدراج ثم splay",
        "• search — splay للعقدة المطلوبة",
        "• deleteNode — حذف مع splay",
        "• اختبار: {40, 20, 60, 10, 30, 50, 70}",
      ],
      code: {
        title: "Splay Tree — C++",
        language: "cpp",
        content: `#include <iostream>
using namespace std;

struct Node {
    int value;
    Node* left, *right;
    Node(int v) : value(v), left(NULL), right(NULL) {}
};

Node* rightRotate(Node* root) {
    Node* x = root->left;
    root->left = x->right;
    x->right = root;
    return x;
}

Node* leftRotate(Node* root) {
    Node* x = root->right;
    root->right = x->left;
    x->left = root;
    return x;
}

Node* splay(Node* root, int value) {
    if (root == NULL || root->value == value) return root;
    if (value < root->value) {
        if (root->left == NULL) return root;
        // Zig-Zig
        if (value < root->left->value) {
            root->left->left = splay(root->left->left, value);
            root = rightRotate(root);
        }
        // Zig-Zag
        else if (value > root->left->value) {
            root->left->right = splay(root->left->right, value);
            if (root->left->right != NULL)
                root->left = leftRotate(root->left);
        }
        return root->left ? rightRotate(root) : root;
    } else {
        if (root->right == NULL) return root;
        // Zag-Zig
        if (value < root->right->value) {
            root->right->left = splay(root->right->left, value);
            if (root->right->left != NULL)
                root->right = rightRotate(root->right);
        }
        // Zag-Zag
        else if (value > root->right->value) {
            root->right->right = splay(root->right->right, value);
            root = leftRotate(root);
        }
        return root->right ? leftRotate(root) : root;
    }
}

Node* insert(Node* root, int value) {
    if (root == NULL) return new Node(value);
    root = splay(root, value);
    if (root->value == value) return root;
    Node* newNode = new Node(value);
    if (value < root->value) {
        newNode->right = root;
        newNode->left = root->left;
        root->left = NULL;
    } else {
        newNode->left = root;
        newNode->right = root->right;
        root->right = NULL;
    }
    return newNode;
}`,
      },
      solution: [
        { label: "Zig-Zig", text: "قيمة في يسار-يسار → splay على حفيد ثم rightRotate", highlight: true },
        { label: "Zig-Zag", text: "قيمة في يسار-يمين → splay على حفيد ثم leftRotate على ابن", highlight: true },
        { label: "Zag-Zag", text: "قيمة في يمين-يمين → splay على حفيد ثم leftRotate", highlight: true },
        { label: "Zag-Zig", text: "قيمة في يمين-يسار → splay على حفيد ثم rightRotate على ابن", highlight: true },
        { text: "بعد كل insert/search/delete: العقدة المطلوبة تصبح في الجذر", highlight: false },
        { text: "insert: splay ثم فصل الشجرة وربط newNode كجذر", highlight: false },
      ],
    },
  ],
};
