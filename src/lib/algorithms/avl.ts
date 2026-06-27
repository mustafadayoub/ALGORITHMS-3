import type { TreeNode } from "@/lib/algorithms/bst";
import { cloneTree, createNode, resetNodeCounter } from "@/lib/algorithms/bst";

export type AvlAction =
  | "insert"
  | "bf-check"
  | "rotate"
  | "balanced"
  | "done";

export interface AvlStep {
  action: AvlAction;
  message: string;
  tree: TreeNode | null;
  rotation?: "LL" | "RR" | "LR" | "RL";
}

function height(node: TreeNode | null): number {
  if (!node) return -1;
  return 1 + Math.max(height(node.left), height(node.right));
}

export function getBF(node: TreeNode | null): number {
  if (!node) return 0;
  return height(node.left) - height(node.right);
}

function rotateRight(y: TreeNode): TreeNode {
  const x = y.left!;
  y.left = x.right;
  x.right = y;
  return x;
}

function rotateLeft(x: TreeNode): TreeNode {
  const y = x.right!;
  x.right = y.left;
  y.left = x;
  return y;
}

function insertPlain(root: TreeNode | null, key: number): TreeNode | null {
  if (!root) return createNode(key);
  if (key < root.value) root.left = insertPlain(root.left, key);
  else if (key > root.value) root.right = insertPlain(root.right, key);
  return root;
}

function insertAvl(root: TreeNode | null, key: number): TreeNode | null {
  if (!root) return createNode(key);
  if (key < root.value) root.left = insertAvl(root.left, key);
  else if (key > root.value) root.right = insertAvl(root.right, key);

  const bf = getBF(root);
  if (bf > 1 && key < root.left!.value) return rotateRight(root);
  if (bf < -1 && key > root.right!.value) return rotateLeft(root);
  if (bf > 1 && key > root.left!.value) {
    root.left = rotateLeft(root.left!);
    return rotateRight(root);
  }
  if (bf < -1 && key < root.right!.value) {
    root.right = rotateRight(root.right!);
    return rotateLeft(root);
  }
  return root;
}

function findUnbalanced(root: TreeNode | null): TreeNode | null {
  if (!root) return null;
  const bf = getBF(root);
  if (Math.abs(bf) > 1) return root;
  return findUnbalanced(root.left) ?? findUnbalanced(root.right);
}

function detectRotation(node: TreeNode, key: number): "LL" | "RR" | "LR" | "RL" {
  const bf = getBF(node);
  if (bf > 1) return key < node.left!.value ? "LL" : "LR";
  return key > node.right!.value ? "RR" : "RL";
}

export function generateAvlInsertSteps(values: number[]): AvlStep[] {
  resetNodeCounter();
  const steps: AvlStep[] = [];
  let avlRoot: TreeNode | null = null;

  for (const v of values) {
    steps.push({
      action: "insert",
      message: `إدراج ${v} في شجرة AVL...`,
      tree: cloneTree(avlRoot),
    });

    const plain = insertPlain(cloneTree(avlRoot), v);
    const bad = findUnbalanced(plain);
    if (bad) {
      const rot = detectRotation(bad, v);
      const rotMsg =
        rot === "LL"
          ? "دوران يمين"
          : rot === "RR"
            ? "دوران يسار"
            : rot === "LR"
              ? "دوران مزدوج LR"
              : "دوران مزدوج RL";

      steps.push({
        action: "rotate",
        message: `BF(${bad.value}) = ${getBF(bad)} — ${rot} → ${rotMsg}`,
        tree: cloneTree(plain),
        rotation: rot,
      });

      if (rot === "LR" && plain) {
        const mid = cloneTree(plain);
        mid.left = leftRotate(mid.left!);
        steps.push({
          action: "rotate",
          message: "LR الخطوة 1: دوران يسار على الابن الأيسر",
          tree: cloneTree(mid),
          rotation: "LR",
        });
      }
      if (rot === "RL" && plain) {
        const mid = cloneTree(plain);
        mid.right = rightRotate(mid.right!);
        steps.push({
          action: "rotate",
          message: "RL الخطوة 1: دوران يمين على الابن الأيمن",
          tree: cloneTree(mid),
          rotation: "RL",
        });
      }
    } else {
      steps.push({
        action: "balanced",
        message: "جميع BF ∈ {−1, 0, +1}",
        tree: cloneTree(plain),
      });
    }

    avlRoot = insertAvl(avlRoot, v);
    steps.push({
      action: "done",
      message: `الشجرة بعد التوازن — الجذر ${avlRoot?.value ?? "—"}`,
      tree: cloneTree(avlRoot),
    });
  }

  return steps;
}

export const AVL_PRESETS = [
  { label: "LL — محاضرة 3", values: [70, 50, 90, 40, 60, 30] },
  { label: "RR — محاضرة 3", values: [20, 10, 40, 30, 50, 60] },
  { label: "LR — محاضرة 3", values: [50, 30, 70, 20, 40, 35] },
  { label: "RL — محاضرة 3", values: [40, 20, 60, 50, 70, 55] },
  { label: "شامل — محاضرة 4", values: [80, 60, 100, 50, 70, 40, 30] },
];
