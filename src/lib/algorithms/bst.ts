export interface TreeNode {
  id: string;
  value: number;
  left: TreeNode | null;
  right: TreeNode | null;
}

export type BstAction =
  | "start"
  | "compare"
  | "go-left"
  | "go-right"
  | "insert"
  | "found"
  | "not-found"
  | "delete-leaf"
  | "delete-one-child"
  | "delete-two-children"
  | "replace-successor"
  | "done";

export interface BstStep {
  action: BstAction;
  message: string;
  highlightId: string | null;
  path: string[];
  tree: TreeNode | null;
}

export interface TreeStats {
  nodeCount: number;
  leafCount: number;
  height: number;
  leaves: number[];
}

let nodeCounter = 0;

export function resetNodeCounter() {
  nodeCounter = 0;
}

export function createNode(value: number): TreeNode {
  nodeCounter += 1;
  return {
    id: `n${nodeCounter}`,
    value,
    left: null,
    right: null,
  };
}

export function cloneTree(node: TreeNode | null): TreeNode | null {
  if (!node) return null;
  return {
    id: node.id,
    value: node.value,
    left: cloneTree(node.left),
    right: cloneTree(node.right),
  };
}

export function buildBstFromValues(values: number[]): TreeNode | null {
  resetNodeCounter();
  let root: TreeNode | null = null;
  for (const v of values) {
    root = insertBstSilent(root, v);
  }
  return root;
}

function insertBstSilent(root: TreeNode | null, value: number): TreeNode | null {
  if (!root) return createNode(value);
  if (value < root.value) {
    root.left = insertBstSilent(root.left, value);
  } else if (value > root.value) {
    root.right = insertBstSilent(root.right, value);
  }
  return root;
}

function findNodeByValue(root: TreeNode | null, value: number): TreeNode | null {
  if (!root) return null;
  if (value === root.value) return root;
  if (value < root.value) return findNodeByValue(root.left, value);
  return findNodeByValue(root.right, value);
}

function formatPathValues(root: TreeNode | null, path: string[]): string {
  if (!root) return "";
  return path
    .map((id) => {
      const stack: TreeNode[] = [root];
      while (stack.length) {
        const n = stack.pop()!;
        if (n.id === id) return String(n.value);
        if (n.left) stack.push(n.left);
        if (n.right) stack.push(n.right);
      }
      return "?";
    })
    .join(" → ");
}

export function generateInsertSteps(
  root: TreeNode | null,
  value: number
): BstStep[] {
  const steps: BstStep[] = [];
  const working = cloneTree(root);

  steps.push({
    action: "start",
    message: `بدء إدراج القيمة ${value} في شجرة BST`,
    highlightId: null,
    path: [],
    tree: cloneTree(working),
  });

  if (!working) {
    const node = createNode(value);
    steps.push({
      action: "insert",
      message: `الشجرة فارغة — تُنشأ عقدة جذر بالقيمة ${value}`,
      highlightId: node.id,
      path: [node.id],
      tree: node,
    });
    steps.push({
      action: "done",
      message: "اكتمل الإدراج بنجاح",
      highlightId: node.id,
      path: [node.id],
      tree: node,
    });
    return steps;
  }

  let current: TreeNode = working;
  const path: string[] = [current.id];

  while (true) {
    steps.push({
      action: "compare",
      message: `مقارنة ${value} مع العقدة ${current.value}`,
      highlightId: current.id,
      path: [...path],
      tree: cloneTree(working),
    });

    if (value === current.value) {
      steps.push({
        action: "found",
        message: `القيمة ${value} موجودة مسبقاً — لا يُكرر في BST`,
        highlightId: current.id,
        path: [...path],
        tree: cloneTree(working),
      });
      return steps;
    }

    if (value < current.value) {
      steps.push({
        action: "go-left",
        message: `${value} < ${current.value} → نذهب يساراً`,
        highlightId: current.id,
        path: [...path],
        tree: cloneTree(working),
      });
      if (!current.left) {
        current.left = createNode(value);
        path.push(current.left.id);
        steps.push({
          action: "insert",
          message: `الفرع الأيسر فارغ — إدراج ${value} كابن أيسر`,
          highlightId: current.left.id,
          path: [...path],
          tree: cloneTree(working),
        });
        break;
      }
      current = current.left;
      path.push(current.id);
    } else {
      steps.push({
        action: "go-right",
        message: `${value} > ${current.value} → نذهب يميناً`,
        highlightId: current.id,
        path: [...path],
        tree: cloneTree(working),
      });
      if (!current.right) {
        current.right = createNode(value);
        path.push(current.right.id);
        steps.push({
          action: "insert",
          message: `الفرع الأيمن فارغ — إدراج ${value} كابن أيمن`,
          highlightId: current.right.id,
          path: [...path],
          tree: cloneTree(working),
        });
        break;
      }
      current = current.right;
      path.push(current.id);
    }
  }

  steps.push({
    action: "done",
    message: "اكتمل الإدراج — الشجرة محدّثة",
    highlightId: path[path.length - 1],
    path: [...path],
    tree: cloneTree(working),
  });

  return steps;
}

export function generateSearchSteps(
  root: TreeNode | null,
  value: number
): BstStep[] {
  const steps: BstStep[] = [];

  steps.push({
    action: "start",
    message: `بدء البحث عن القيمة ${value}`,
    highlightId: null,
    path: [],
    tree: cloneTree(root),
  });

  if (!root) {
    steps.push({
      action: "not-found",
      message: "الشجرة فارغة — القيمة غير موجودة",
      highlightId: null,
      path: [],
      tree: null,
    });
    return steps;
  }

  let current: TreeNode | null = root;
  const path: string[] = [];

  while (current) {
    path.push(current.id);
    steps.push({
      action: "compare",
      message: `مقارنة ${value} مع ${current.value}`,
      highlightId: current.id,
      path: [...path],
      tree: cloneTree(root),
    });

    if (value === current.value) {
      steps.push({
        action: "found",
        message: `تم العثور على ${value}! مسار البحث: ${formatPathValues(root, path)}`,
        highlightId: current.id,
        path: [...path],
        tree: cloneTree(root),
      });
      return steps;
    }

    if (value < current.value) {
      steps.push({
        action: "go-left",
        message: `${value} < ${current.value} → يسار`,
        highlightId: current.id,
        path: [...path],
        tree: cloneTree(root),
      });
      current = current.left;
    } else {
      steps.push({
        action: "go-right",
        message: `${value} > ${current.value} → يمين`,
        highlightId: current.id,
        path: [...path],
        tree: cloneTree(root),
      });
      current = current.right;
    }
  }

  steps.push({
    action: "not-found",
    message: `غير موجودة. مسار البحث: ${formatPathValues(root, path)} → null`,
    highlightId: path[path.length - 1] ?? null,
    path: [...path],
    tree: cloneTree(root),
  });

  return steps;
}

function findMinNode(node: TreeNode): TreeNode {
  while (node.left) node = node.left;
  return node;
}

function deleteCase(root: TreeNode | null, value: number): TreeNode | null {
  if (!root) return null;
  if (value < root.value) {
    root.left = deleteCase(root.left, value);
  } else if (value > root.value) {
    root.right = deleteCase(root.right, value);
  } else {
    if (!root.left && !root.right) return null;
    if (!root.left) return root.right;
    if (!root.right) return root.left;
    const successor = findMinNode(root.right);
    root.value = successor.value;
    root.right = deleteCase(root.right, successor.value);
  }
  return root;
}

export function generateDeleteSteps(
  root: TreeNode | null,
  value: number
): BstStep[] {
  const steps: BstStep[] = [];
  const working = cloneTree(root);

  steps.push({
    action: "start",
    message: `بدء حذف العقدة ${value}`,
    highlightId: null,
    path: [],
    tree: cloneTree(working),
  });

  if (!working) {
    steps.push({
      action: "not-found",
      message: "الشجرة فارغة",
      highlightId: null,
      path: [],
      tree: null,
    });
    return steps;
  }

  const target = findNodeByValue(working, value);
  if (!target) {
    steps.push({
      action: "not-found",
      message: `القيمة ${value} غير موجودة في الشجرة`,
      highlightId: null,
      path: [],
      tree: cloneTree(working),
    });
    return steps;
  }

  const hasLeft = !!target.left;
  const hasRight = !!target.right;

  if (!hasLeft && !hasRight) {
    steps.push({
      action: "delete-leaf",
      message: `الحالة 1 — ورقة: العقدة ${value} بدون أبناء → حذف مباشر`,
      highlightId: target.id,
      path: [target.id],
      tree: cloneTree(working),
    });
  } else if (!hasLeft || !hasRight) {
    const child = hasLeft ? target.left! : target.right!;
    steps.push({
      action: "delete-one-child",
      message: `الحالة 2 — ابن واحد: نربط الأب مباشرة بالابن ${child.value} (مثال المحاضرة: حذف 35 → ربط 40 مع 32)`,
      highlightId: target.id,
      path: [target.id],
      tree: cloneTree(working),
    });
  } else {
    const successor = findMinNode(target.right);
    steps.push({
      action: "delete-two-children",
      message: `الحالة 3 — ابنان: العقدة ${value} لها طفلان. نستخدم Inorder Successor`,
      highlightId: target.id,
      path: [target.id],
      tree: cloneTree(working),
    });
    steps.push({
      action: "replace-successor",
      message: `Inorder Successor = أصغر عنصر في الشجرة اليمنى = ${successor.value}. نستبدل ${value} بـ ${successor.value} ثم نحذف ${successor.value} من موضعه`,
      highlightId: target.id,
      path: [target.id, successor.id],
      tree: cloneTree(working),
    });
  }

  const result = deleteCase(working, value);
  steps.push({
    action: "done",
    message: `اكتمل حذف ${value} — الشجرة محدّثة`,
    highlightId: null,
    path: [],
    tree: result,
  });

  return steps;
}

export function deleteBst(root: TreeNode | null, value: number): TreeNode | null {
  return deleteCase(cloneTree(root), value);
}

export function inorderValues(root: TreeNode | null): number[] {
  if (!root) return [];
  return [...inorderValues(root.left), root.value, ...inorderValues(root.right)];
}

export function preorderValues(root: TreeNode | null): number[] {
  if (!root) return [];
  return [root.value, ...preorderValues(root.left), ...preorderValues(root.right)];
}

export function postorderValues(root: TreeNode | null): number[] {
  if (!root) return [];
  return [...postorderValues(root.left), ...postorderValues(root.right), root.value];
}

export function countNodes(root: TreeNode | null): number {
  if (!root) return 0;
  return 1 + countNodes(root.left) + countNodes(root.right);
}

export function getLeaves(root: TreeNode | null): number[] {
  if (!root) return [];
  if (!root.left && !root.right) return [root.value];
  return [...getLeaves(root.left), ...getLeaves(root.right)];
}

export function treeHeight(root: TreeNode | null): number {
  if (!root) return -1;
  return 1 + Math.max(treeHeight(root.left), treeHeight(root.right));
}

export function getTreeStats(root: TreeNode | null): TreeStats {
  const leaves = getLeaves(root);
  return {
    nodeCount: countNodes(root),
    leafCount: leaves.length,
    height: treeHeight(root),
    leaves,
  };
}

export function inorderSuccessor(root: TreeNode | null, value: number): number | null {
  const sorted = inorderValues(root);
  const idx = sorted.indexOf(value);
  if (idx === -1 || idx === sorted.length - 1) return null;
  return sorted[idx + 1];
}

export function inorderPredecessor(root: TreeNode | null, value: number): number | null {
  const sorted = inorderValues(root);
  const idx = sorted.indexOf(value);
  if (idx <= 0) return null;
  return sorted[idx - 1];
}

export interface TreeLayoutNode {
  id: string;
  value: number;
  x: number;
  y: number;
  left: TreeLayoutNode | null;
  right: TreeLayoutNode | null;
}

export function layoutTree(
  root: TreeNode | null,
  nodeRadius = 28,
  levelHeight = 80
): TreeLayoutNode | null {
  if (!root) return null;

  function build(
    node: TreeNode,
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

  const width = Math.max(400, countLeaves(root) * 80);
  return build(root, 0, nodeRadius, width - nodeRadius);
}

function countLeaves(node: TreeNode | null): number {
  if (!node) return 0;
  if (!node.left && !node.right) return 1;
  return countLeaves(node.left) + countLeaves(node.right);
}

export function getTreeBounds(layout: TreeLayoutNode | null): {
  width: number;
  height: number;
} {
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

export function valuesFromTree(root: TreeNode | null): number[] {
  return inorderValues(root);
}
