import type { TreeNode } from "@/lib/algorithms/bst";
import { cloneTree, createNode, resetNodeCounter } from "@/lib/algorithms/bst";

export type SplayCase = "Zig-Zig" | "Zig-Zag" | "Zag-Zag" | "Zag-Zig" | "none";

export interface SplayStep {
  message: string;
  tree: TreeNode | null;
  splayCase: SplayCase;
  targetValue: number;
  newRoot?: number;
}

function rightRotate(root: TreeNode): TreeNode {
  const x = root.left!;
  root.left = x.right;
  x.right = root;
  return x;
}

function leftRotate(root: TreeNode): TreeNode {
  const x = root.right!;
  root.right = x.left;
  x.left = root;
  return x;
}

function splay(root: TreeNode | null, value: number): TreeNode | null {
  if (!root || root.value === value) return root;

  if (value < root.value) {
    if (!root.left) return root;
    if (value < root.left.value) {
      root.left.left = splay(root.left.left, value);
      return rightRotate(root);
    }
    if (value > root.left.value) {
      root.left.right = splay(root.left.right, value);
      if (root.left.right) root.left = leftRotate(root.left);
    }
    return root.left ? rightRotate(root) : root;
  }

  if (!root.right) return root;
  if (value > root.right.value) {
    root.right.right = splay(root.right.right, value);
    return leftRotate(root);
  }
  if (value < root.right.value) {
    root.right.left = splay(root.right.left, value);
    if (root.right.left) root.right = rightRotate(root.right);
  }
  return root.right ? leftRotate(root) : root;
}

function insertPlain(root: TreeNode | null, v: number): TreeNode | null {
  if (!root) return createNode(v);
  if (v < root.value) root.left = insertPlain(root.left, v);
  else if (v > root.value) root.right = insertPlain(root.right, v);
  return root;
}

function detectCase(root: TreeNode | null, value: number): SplayCase {
  if (!root) return "none";
  let node: TreeNode | null = root;
  const path: ("L" | "R")[] = [];
  while (node && node.value !== value) {
    if (value < node.value) {
      path.push("L");
      node = node.left;
    } else {
      path.push("R");
      node = node.right;
    }
  }
  if (path.length < 2) return "none";
  const [a, b] = path.slice(-2);
  if (a === "L" && b === "L") return "Zig-Zig";
  if (a === "L" && b === "R") return "Zig-Zag";
  if (a === "R" && b === "R") return "Zag-Zag";
  if (a === "R" && b === "L") return "Zag-Zig";
  return "none";
}

export function generateSplayInsertSteps(values: number[]): SplayStep[] {
  resetNodeCounter();
  const steps: SplayStep[] = [];
  let root: TreeNode | null = null;

  for (const v of values) {
    steps.push({
      message: `إدراج ${v} في BST عادي...`,
      tree: cloneTree(root),
      splayCase: "none",
      targetValue: v,
    });

    root = insertPlain(root, v);
    const sc = detectCase(root, v);
    steps.push({
      message:
        sc === "none"
          ? `Splay(${v}) — العقدة في الجذر أو مسار قصير`
          : `Splay(${v}) — حالة ${sc}`,
      tree: cloneTree(root),
      splayCase: sc,
      targetValue: v,
    });

    root = splay(root, v);
    steps.push({
      message: `بعد Splay — الجذر الحالي = ${root?.value}`,
      tree: cloneTree(root),
      splayCase: sc,
      targetValue: v,
      newRoot: root?.value,
    });
  }

  return steps;
}

export const SPLAY_PRESET = [40, 20, 60, 10, 30, 50, 70];
