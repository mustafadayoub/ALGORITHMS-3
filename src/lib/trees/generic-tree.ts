export type TreeValue = number | string;

export interface TreeSpec {
  value: TreeValue;
  left?: TreeSpec | null;
  right?: TreeSpec | null;
}

export interface GenericTreeNode {
  id: string;
  value: TreeValue;
  left: GenericTreeNode | null;
  right: GenericTreeNode | null;
}

let idCounter = 0;

export function resetTreeIds() {
  idCounter = 0;
}

export function buildTreeFromSpec(spec: TreeSpec | null): GenericTreeNode | null {
  if (!spec) return null;
  idCounter += 1;
  const node: GenericTreeNode = {
    id: `t${idCounter}`,
    value: spec.value,
    left: spec.left ? buildTreeFromSpec(spec.left) : null,
    right: spec.right ? buildTreeFromSpec(spec.right) : null,
  };
  return node;
}

export function preorder(root: GenericTreeNode | null): TreeValue[] {
  if (!root) return [];
  return [root.value, ...preorder(root.left), ...preorder(root.right)];
}

export function inorder(root: GenericTreeNode | null): TreeValue[] {
  if (!root) return [];
  return [...inorder(root.left), root.value, ...inorder(root.right)];
}

export function postorder(root: GenericTreeNode | null): TreeValue[] {
  if (!root) return [];
  return [...postorder(root.left), ...postorder(root.right), root.value];
}

export function countNodes(root: GenericTreeNode | null): number {
  if (!root) return 0;
  return 1 + countNodes(root.left) + countNodes(root.right);
}

export function countLeaves(root: GenericTreeNode | null): number {
  if (!root) return 0;
  if (!root.left && !root.right) return 1;
  return countLeaves(root.left) + countLeaves(root.right);
}

export function countInternal(root: GenericTreeNode | null): number {
  if (!root) return 0;
  if (!root.left && !root.right) return 0;
  return 1 + countInternal(root.left) + countInternal(root.right);
}

export interface TreeLayoutNode {
  id: string;
  value: TreeValue;
  x: number;
  y: number;
  left: TreeLayoutNode | null;
  right: TreeLayoutNode | null;
}

function countLeavesSpec(node: GenericTreeNode | null): number {
  if (!node) return 0;
  if (!node.left && !node.right) return 1;
  return countLeavesSpec(node.left) + countLeavesSpec(node.right);
}

export function layoutGenericTree(
  root: GenericTreeNode | null,
  nodeRadius = 28,
  levelHeight = 80
): TreeLayoutNode | null {
  if (!root) return null;

  function build(
    node: GenericTreeNode,
    depth: number,
    xMin: number,
    xMax: number
  ): TreeLayoutNode {
    const x = (xMin + xMax) / 2;
    const y = depth * levelHeight + nodeRadius;
    return {
      id: node.id,
      value: node.value,
      x,
      y,
      left: node.left ? build(node.left, depth + 1, xMin, x) : null,
      right: node.right ? build(node.right, depth + 1, x, xMax) : null,
    };
  }

  const width = Math.max(400, countLeavesSpec(root) * 72);
  return build(root, 0, nodeRadius, width - nodeRadius);
}

export function getLayoutBounds(layout: TreeLayoutNode | null) {
  if (!layout) return { width: 400, height: 200 };
  let maxX = 0;
  let maxY = 0;
  const walk = (n: TreeLayoutNode) => {
    maxX = Math.max(maxX, n.x);
    maxY = Math.max(maxY, n.y);
    if (n.left) walk(n.left);
    if (n.right) walk(n.right);
  };
  walk(layout);
  return { width: maxX + 60, height: maxY + 60 };
}

/** شجرة التمرين 1 — المحاضرة 2 (من PDF) */
export const LECTURE2_EX1_TREE: TreeSpec = {
  value: 7,
  left: {
    value: 4,
    left: {
      value: 2,
      right: { value: 3 },
    },
    right: {
      value: 6,
      left: { value: 5 },
    },
  },
  right: {
    value: 12,
    left: {
      value: 9,
      left: { value: 8 },
      right: { value: 11 },
    },
    right: {
      value: 19,
      left: { value: 15 },
      right: { value: 20 },
    },
  },
};

/** شجرة التمرين الشامل — المحاضرة 2 */
export const LECTURE2_COMPREHENSIVE_TREE: TreeSpec = {
  value: 10,
  left: {
    value: 5,
    left: { value: 3 },
    right: {
      value: 7,
      left: { value: 6 },
      right: { value: 8 },
    },
  },
  right: {
    value: 15,
    left: {
      value: 12,
      right: { value: 18 },
    },
    right: { value: 20 },
  },
};

/** شجرة التمرين 3 — أحرف */
export function buildLetterTreeFromPreIn(
  pre: string[],
  inOrder: string[]
): TreeSpec | null {
  if (!pre.length) return null;
  const rootVal = pre[0];
  const mid = inOrder.indexOf(rootVal);
  const leftIn = inOrder.slice(0, mid);
  const rightIn = inOrder.slice(mid + 1);
  const leftPre = pre.slice(1, 1 + leftIn.length);
  const rightPre = pre.slice(1 + leftIn.length);
  return {
    value: rootVal,
    left: leftIn.length ? buildLetterTreeFromPreIn(leftPre, leftIn) ?? undefined : undefined,
    right: rightIn.length
      ? buildLetterTreeFromPreIn(rightPre, rightIn) ?? undefined
      : undefined,
  };
}

export const LECTURE2_EX3_TREE = buildLetterTreeFromPreIn(
  ["A", "B", "D", "E", "C", "F"],
  ["D", "B", "E", "A", "C", "F"]
)!;

/** شجرة التمرين الشامل — rebuild M N P Q O R */
export const LECTURE2_COMPREHENSIVE_REBUILD = buildLetterTreeFromPreIn(
  ["M", "N", "P", "Q", "O", "R"],
  ["P", "N", "Q", "M", "O", "R"]
)!;

/** شجرة التعبير (a+b)*(c-d) */
export const EXPR_TREE_AB_CD: TreeSpec = {
  value: "*",
  left: {
    value: "+",
    left: { value: "a" },
    right: { value: "b" },
  },
  right: {
    value: "-",
    left: { value: "c" },
    right: { value: "d" },
  },
};

/** (2+4)*(8-3)/5 */
export const EXPR_TREE_234835: TreeSpec = {
  value: "/",
  left: {
    value: "*",
    left: {
      value: "+",
      left: { value: 2 },
      right: { value: 4 },
    },
    right: {
      value: "-",
      left: { value: 8 },
      right: { value: 3 },
    },
  },
  right: { value: 5 },
};

/** (3+5)*(10-4)+6 */
export const EXPR_TREE_351046: TreeSpec = {
  value: "+",
  left: {
    value: "*",
    left: {
      value: "+",
      left: { value: 3 },
      right: { value: 5 },
    },
    right: {
      value: "-",
      left: { value: 10 },
      right: { value: 4 },
    },
  },
  right: { value: 6 },
};

/** شجرة التمرين 1 — المحاضرة 3 AVL (من جدول BF في PDF) */
export const LECTURE3_EX1_AVL_TREE: TreeSpec = {
  value: 40,
  left: {
    value: 25,
    left: {
      value: 20,
      left: {
        value: 10,
        left: { value: 5 },
      },
    },
    right: { value: 30 },
  },
  right: {
    value: 60,
    left: { value: 50 },
    right: { value: 70 },
  },
};

/** شجرة قبل حذف 50 — التمرين 14 محاضرة 3 */
export const LECTURE3_EX14_BEFORE: TreeSpec = {
  value: 30,
  left: {
    value: 20,
    left: {
      value: 10,
      left: { value: 5 },
    },
    right: { value: 25 },
  },
  right: {
    value: 40,
    left: { value: 35 },
    right: { value: 50 },
  },
};
