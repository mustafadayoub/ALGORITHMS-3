import type { TreeNode } from "@/lib/algorithms/bst";
import { cloneTree, createNode, resetNodeCounter } from "@/lib/algorithms/bst";

export type RBColor = "RED" | "BLACK";
export type RBFix = "recolor" | "left-rotate" | "right-rotate" | "none";

export interface RBNode extends TreeNode {
  color: RBColor;
}

export interface RBStep {
  message: string;
  tree: RBNode | null;
  fix: RBFix;
  inserted?: number;
}

function insertBST(root: RBNode | null, value: number): RBNode | null {
  if (!root) {
    const n = createNode(value) as RBNode;
    n.color = "RED";
    return n;
  }
  if (value < root.value) root.left = insertBST(root.left as RBNode, value);
  else if (value > root.value) root.right = insertBST(root.right as RBNode, value);
  return root;
}

/** إدراج مبسّط + fixInsert — للعرض التعليمي */
function fixInsert(root: RBNode, node: RBNode): { root: RBNode; fix: RBFix; msg: string } {
  let fix: RBFix = "none";
  let msg = "العقدة الجديدة حمراء — لا انتهاك";

  if (node === root) {
    root.color = "BLACK";
    return { root, fix: "none", msg: "الجذر يُلوّن أسود" };
  }

  const parent = findParent(root, node);
  if (!parent || parent.color === "BLACK") {
    return { root, fix: "none", msg: "الأب أسود — لا fixInsert مطلوب" };
  }

  const grand = findParent(root, parent);
  if (!grand) return { root, fix: "none", msg: "—" };

  const uncle = parent === grand.left ? grand.right : grand.left;
  if (uncle && (uncle as RBNode).color === "RED") {
    parent.color = "BLACK";
    (uncle as RBNode).color = "BLACK";
    grand.color = "RED";
    fix = "recolor";
    msg = "Recoloring: الأب والعم أسود، الجد أحمر";
    grand.color = "BLACK";
    return { root, fix, msg };
  }

  if (parent === grand.left && node === parent.right) {
    fix = "left-rotate";
    msg = "LR — دوران يسار على الأب";
    return { root, fix, msg };
  }
  if (parent === grand.right && node === parent.left) {
    fix = "right-rotate";
    msg = "RL — دوران يمين على الأب";
    return { root, fix, msg };
  }
  if (parent === grand.left) {
    fix = "right-rotate";
    msg = "LL — دوران يمين على الجد";
  } else {
    fix = "left-rotate";
    msg = "RR — دوران يسار على الجد";
  }
  parent.color = "BLACK";
  grand.color = "RED";
  return { root, fix, msg };
}

function findParent(root: RBNode, child: RBNode): RBNode | null {
  if (!root || root === child) return null;
  if (root.left === child || root.right === child) return root;
  const l = findParent(root.left as RBNode, child);
  if (l) return l;
  return findParent(root.right as RBNode, child);
}

export function generateRBInsertSteps(values: number[]): RBStep[] {
  resetNodeCounter();
  const steps: RBStep[] = [];
  let root: RBNode | null = null;

  for (const v of values) {
    steps.push({
      message: `إدراج ${v} (أحمر)...`,
      tree: cloneTree(root) as RBNode,
      fix: "none",
      inserted: v,
    });

    root = insertBST(root, v);
    const newNode = findNode(root, v)!;
    const { fix, msg } = fixInsert(root, newNode);
    root.color = "BLACK";
    steps.push({
      message: msg,
      tree: cloneTree(root) as RBNode,
      fix,
      inserted: v,
    });
  }

  return steps;
}

function findNode(root: RBNode | null, v: number): RBNode | null {
  if (!root) return null;
  if (root.value === v) return root;
  if (v < root.value) return findNode(root.left as RBNode, v);
  return findNode(root.right as RBNode, v);
}

export const RB_PRESETS = [
  { label: "Recoloring — تمرين 1", values: [7, 3, 18, 10, 22, 8] },
  { label: "LL/RR — تمرين 2", values: [10, 20, 30, 40, 50] },
  { label: "LR/RL — تمرين 3", values: [30, 10, 20, 40, 35] },
  { label: "شامل — تمرين 4", values: [20, 10, 30, 5, 15, 25, 35, 12, 18, 14] },
];
