# -*- coding: utf-8 -*-
"""Generate curated lecture TypeScript with proper Q/A separation."""
import json
import re
from pathlib import Path

TEXT_DIR = Path(r"d:\Algorithms 4\course-materials\text")
OUT = Path(r"d:\Algorithms 4\src\data\lectures\curated\generated")

MAP = {
    "03": ("avl", "المحاضرة 3 — AVL"),
    "04": ("avl", "المحاضرة 4 — AVL تطبيقات"),
    "05": ("avl", "المحاضرة 5 — AVL + m-ary"),
    "06": ("btree", "المحاضرة 6 — برمجة B-Tree"),
    "07": ("btree", "المحاضرة 7 — B-Tree"),
    "08": ("btree", "المحاضرة 8 — حذف B-Tree"),
    "09": ("splay", "Splay Tree — كود C++"),
    "10": ("red-black", "Red-Black Tree"),
    "11": ("exam", "الامتحان العملي — الكودات"),
}


def clean(s: str) -> str:
    s = re.sub(r"\s+", " ", s).strip()
    if not s or s.startswith("--- Page"):
        return ""
    for skip in [
        "جامعة الشمال",
        "كلية الهندسة",
        "عملي خوارز",
        "====",
        "الثالثة السنة",
        "م3:",
        "م4:",
        "م6:",
        "م7:",
        "م8:",
    ]:
        if skip in s:
            return ""
    if re.match(r"^\d+$", s):
        return ""
    return s


def is_code_line(line: str) -> bool:
    return bool(
        re.match(
            r"^(#include|struct |class |void |int |Node|SplitResult|using |const |enum |return |if\s*\(|else|for\s*\(|while\s*\(|cout|#|BTree|AVL|SplitResult|\}|\{)",
            line,
        )
        or line.startswith("    ")
    )


def split_question_solution(lines: list[str]) -> tuple[list[str], list[str]]:
    """Split after المطلوب / required items into question tail + solution."""
    question: list[str] = []
    solution: list[str] = []
    phase = "question"
    required_found = False

    for line in lines:
        if line in ("الحل:", "الحل", "النتيجة", "الخلاصة") or line.startswith("الحل "):
            phase = "solution"
            continue

        if line == "المطلوب:" or line.startswith("المطلوب"):
            question.append(line)
            required_found = True
            continue

        # Numbered required items stay in question
        if phase == "question" and re.match(r"^\d+[\.\)]\s", line):
            question.append(line)
            if required_found:
                continue

        # After المطلوب, if line looks like answer data → solution
        if required_found and phase == "question":
            if (
                re.search(r"متوازنة|BF|→|Preorder|Inorder|Postorder|عدد|الجذر|n =|maxKeys|Found|null|LL|RR|LR|RL", line, re.I)
                or re.match(r"^[\d\s\-\+]+$", line)
                or re.match(r"^[A-Z0-9][\w\s→\-\+=\(\)\*\/\.،,]+$", line)
                and any(c.isdigit() for c in line)
            ):
                phase = "solution"
                solution.append(line)
                continue

        if phase == "solution":
            solution.append(line)
        else:
            question.append(line)

    # If no solution but question has answer-like tail, split last half
    if not solution and len(question) > 4:
        split_at = 0
        for i, q in enumerate(question):
            if re.search(r"متوازنة|BF\(|-1 -1|→", q):
                split_at = i
                break
        if split_at > 0:
            solution = question[split_at:]
            question = question[:split_at]

    return question, solution


def parse_exercises(text: str) -> list[dict]:
    body = "\n".join(text.split("\n")[1:])
    parts = re.split(
        r"(?=(?:التمرين\s*\d|تمرين\s*شامل|الكود\s*\d|تمارين\s+(?:من|مع)|التمرين\s*ال|الطلب\s*))",
        body,
    )
    exercises = []
    code_buf: list[str] = []

    for part in parts:
        part = part.strip()
        if not part or len(part) < 10:
            continue

        raw_lines = part.split("\n")
        lines: list[str] = []
        in_code = False
        local_code: list[str] = []

        for raw in raw_lines:
            c = clean(raw)
            if is_code_line(raw.strip()) or in_code:
                if is_code_line(raw.strip()) or raw.startswith("    ") or raw.strip() in ("{", "}"):
                    in_code = True
                    local_code.append(raw.rstrip())
                    continue
                elif in_code and not c:
                    in_code = False
                elif in_code:
                    local_code.append(raw.rstrip())
                    continue

            if c:
                lines.append(c)

        if not lines and not local_code:
            continue

        title = lines[0] if lines else "كود"
        rest = lines[1:] if len(lines) > 1 else []
        question, solution = split_question_solution(rest)

        ex_id = re.sub(r"[^\w\-]", "-", title[:35]).strip("-").lower() or f"ex-{len(exercises)}"

        ex: dict = {
            "id": ex_id,
            "title": title,
            "question": question if question else ["—"],
            "solution": [{"text": s, "highlight": i == 0} for i, s in enumerate(solution)]
            if solution
            else [{"text": "—", "highlight": False}],
        }

        if local_code:
            ex["code"] = {
                "title": title,
                "language": "cpp",
                "content": "\n".join(local_code),
            }

        exercises.append(ex)

    return exercises


def to_ts(num: str, slug: str, title: str, exercises: list[dict]) -> str:
    lines = [
        'import type { CuratedLecture } from "../types";',
        "",
        f"export const lecture{num}: CuratedLecture = {{",
        f'  id: "curated-{num}",',
        f'  num: "{num}",',
        f'  slug: "{slug}",',
        f'  title: {json.dumps(title, ensure_ascii=False)},',
        "  exercises: [",
    ]
    for ex in exercises:
        lines.append("    {")
        lines.append(f'      id: {json.dumps(ex["id"], ensure_ascii=False)},')
        lines.append(f'      lectureNum: "{num}",')
        lines.append(f'      title: {json.dumps(ex["title"], ensure_ascii=False)},')
        lines.append(f'      question: {json.dumps(ex["question"], ensure_ascii=False)},')
        lines.append("      solution: [")
        for sol in ex["solution"]:
            hl = "true" if sol.get("highlight") else "false"
            txt = json.dumps(sol["text"], ensure_ascii=False)
            lines.append(f'        {{ text: {txt}, highlight: {hl} }},')
        lines.append("      ],")
        if "code" in ex:
            c = ex["code"]
            lines.append(
                f'      code: {{ title: {json.dumps(c["title"], ensure_ascii=False)}, language: "cpp", content: {json.dumps(c["content"], ensure_ascii=False)} }},'
            )
        lines.append("    },")
    lines.append("  ],")
    lines.append("};")
    return "\n".join(lines)


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    for num, (slug, title) in MAP.items():
        src = TEXT_DIR / f"lecture_{num}.txt"
        if not src.exists():
            continue
        text = src.read_text(encoding="utf-8")
        exercises = parse_exercises(text)
        ts = to_ts(num, slug, title, exercises)
        (OUT / f"lecture-{num}.ts").write_text(ts, encoding="utf-8")
        print(f"lecture-{num}: {len(exercises)} exercises, solutions OK: {sum(1 for e in exercises if e['solution'][0]['text'] != '—')}")


if __name__ == "__main__":
    main()
