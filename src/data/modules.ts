export type ModuleId =
  | "bst"
  | "traversals"
  | "avl"
  | "btree"
  | "splay"
  | "red-black"
  | "exam";

export interface CourseModule {
  id: ModuleId;
  slug: string;
  title: string;
  subtitle: string;
  lecture: string;
  description: string;
  topics: string[];
  color: string;
  icon: string;
  available: boolean;
}

export const courseModules: CourseModule[] = [
  {
    id: "bst",
    slug: "bst",
    title: "شجرة البحث الثنائية",
    subtitle: "Binary Search Tree — BST",
    lecture: "المحاضرة 1",
    description:
      "بناء الشجرة، الإدراج، البحث، الحذف، الاجتيازات، Successor — 3 تمارين شاملة + visualizer.",
    topics: ["إدراج", "بحث", "حذف", "Successor", "Inorder"],
    color: "from-cyan-500/20 to-blue-600/20",
    icon: "🌳",
    available: true,
  },
  {
    id: "traversals",
    slug: "traversals",
    title: "اجتيازات الشجرة",
    subtitle: "Tree Traversals & Expression Trees",
    lecture: "المحاضرة 2",
    description:
      "Preorder/Inorder/Postorder، شجرة التعبير، إعادة البناء، m-ary → BT → BST — 12 تمرين + شامل.",
    topics: ["Preorder", "Inorder", "Postorder", "Expression Tree", "m-ary"],
    color: "from-violet-500/20 to-purple-600/20",
    icon: "🔀",
    available: true,
  },
  {
    id: "avl",
    slug: "avl",
    title: "شجرة AVL",
    subtitle: "Self-Balancing BST",
    lecture: "المحاضرات 3–5",
    description:
      "BF، LL/RR/LR/RL، إدراج وحذف، m-ary — 33+ تمرين من المحاضرات 3 و4 و5.",
    topics: ["BF", "LL", "RR", "LR", "RL", "دوران"],
    color: "from-emerald-500/20 to-teal-600/20",
    icon: "⚖️",
    available: true,
  },
  {
    id: "btree",
    slug: "btree",
    title: "شجرة B-Tree",
    subtitle: "B-Tree Insert & Delete",
    lecture: "المحاضرات 6–8",
    description:
      "خصائص m، إدراج Split، حذف Underflow/Borrow/Merge — أكواد C++ كاملة + تمارين نظرية.",
    topics: ["maxKeys", "Split", "Underflow", "Borrow", "Merge"],
    color: "from-amber-500/20 to-orange-600/20",
    icon: "📚",
    available: true,
  },
  {
    id: "splay",
    slug: "splay",
    title: "شجرة Splay",
    subtitle: "Splay Tree",
    lecture: "ملحق المحاضرة 7",
    description:
      "Zig-Zig، Zig-Zag، Zag-Zig، Zag-Zag — كود C++ كامل للإدراج والبحث والحذف.",
    topics: ["Splay", "Zig-Zig", "Zig-Zag", "إدراج", "بحث"],
    color: "from-rose-500/20 to-pink-600/20",
    icon: "🔄",
    available: true,
  },
  {
    id: "red-black",
    slug: "red-black",
    title: "شجرة Red-Black",
    subtitle: "Red-Black Tree",
    lecture: "ملحق المحاضرة 8",
    description:
      "Recoloring، LL/RR/LR/RL، fixInsert — 4 تمارين + كود C++ كامل.",
    topics: ["Recoloring", "LL", "RR", "LR", "RL", "fixInsert"],
    color: "from-red-500/20 to-rose-700/20",
    icon: "🔴",
    available: true,
  },
  {
    id: "exam",
    slug: "exam",
    title: "الامتحان العملي",
    subtitle: "Practical Exam Code",
    lecture: "الامتحان العملي",
    description:
      "الكودات المطلوبة: Traversals، B-Tree، Rotations، AVL — برنامج menu كامل.",
    topics: ["Traversals", "B-Tree", "Rotations", "AVL"],
    color: "from-indigo-500/20 to-blue-800/20",
    icon: "📝",
    available: true,
  },
];

export function getModuleBySlug(slug: string): CourseModule | undefined {
  return courseModules.find((m) => m.slug === slug);
}
