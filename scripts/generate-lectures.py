# -*- coding: utf-8 -*-
"""Generate structured lecture TypeScript from extracted PDF text files."""
import json
import re
from pathlib import Path

TEXT_DIR = Path(r"d:\Algorithms 4\course-materials\text")
OUT_DIR = Path(r"d:\Algorithms 4\src\data\lectures\generated")

LECTURE_MAP = {
    "01": {"slug": "bst", "title": "المحاضرة 1 — شجرة BST"},
    "02": {"slug": "traversals", "title": "المحاضرة 2 — اجتيازات الشجرة"},
    "03": {"slug": "avl", "title": "المحاضرة 3 — AVL (مقدمة)"},
    "04": {"slug": "avl", "title": "المحاضرة 4 — AVL (تطبيقات)"},
    "05": {"slug": "avl", "title": "المحاضرة 5 — AVL + m-ary"},
    "06": {"slug": "btree", "title": "المحاضرة 6 — برمجة BT/B-Tree"},
    "07": {"slug": "btree", "title": "المحاضرة 7 — برمجة B-Tree"},
    "08": {"slug": "btree", "title": "المحاضرة 8 — حذف B-Tree"},
    "09": {"slug": "splay", "title": "ملحق — Splay Tree"},
    "10": {"slug": "red-black", "title": "ملحق — Red-Black Tree"},
    "11": {"slug": "exam", "title": "الامتحان العملي"},
}


def clean_line(line: str) -> str:
    line = line.strip()
    if not line:
        return ""
    # Skip repeated headers
    if "جامعة الشمال" in line or "كلية الهندسة" in line:
        return ""
    if re.match(r"^=+\s*$", line):
        return ""
    if re.match(r"^م\d+:", line) or "عملي خوارزميات" in line:
        return ""
    if "الثالثة السنة" in line and "معلوماتية" in line:
        return ""
    if line.startswith("--- Page"):
        return ""
    if re.match(r"^\d+\s*$", line):
        return ""
    return line


def parse_lecture(text: str) -> list[dict]:
    lines = text.split("\n")
    # Skip first line (# filename)
    blocks: list[dict] = []
    current_exercise: dict | None = None
    current_paragraph: list[str] = []
    in_code = False
    code_lines: list[str] = []
    code_title = ""

    def flush_paragraph():
        nonlocal current_paragraph
        if current_paragraph:
            text = " ".join(current_paragraph).strip()
            if text and len(text) > 2:
                if current_exercise:
                    if "solution" not in current_exercise:
                        current_exercise.setdefault("body", []).append(text)
                    else:
                        current_exercise["solution"].append(text)
                else:
                    blocks.append({"type": "paragraph", "text": text})
            current_paragraph = []

    def flush_code():
        nonlocal code_lines, in_code, code_title
        if code_lines:
            blocks.append(
                {
                    "type": "code",
                    "title": code_title or "كود",
                    "language": "cpp",
                    "code": "\n".join(code_lines),
                }
            )
            code_lines = []
            code_title = ""
        in_code = False

    for raw in lines[1:]:  # skip title line
        line = clean_line(raw)
        if not line and not in_code:
            flush_paragraph()
            continue

        # Code detection
        if re.match(
            r"^(#include|struct |class |void |int |Node|SplitResult|using namespace|const int|enum Color)",
            line,
        ):
            flush_paragraph()
            if not in_code:
                in_code = True
            code_lines.append(raw.rstrip())
            continue
        elif in_code:
            if re.match(r"^[{};\s]|^\s*(if|else|return|for|while|cout|root|node)", line, re.I) or raw.startswith("    ") or raw.startswith("\t"):
                code_lines.append(raw.rstrip())
                continue
            else:
                flush_code()

        # Exercise headers (Arabic keywords)
        is_exercise = (
            line.startswith("التمرين")
            or line.startswith("تمرين")
            or line.startswith("الكود")
            or line.startswith("تمارين")
            or line.startswith("الطلب")
            or re.match(r"^={5,}", line)
        )
        if is_exercise:
            flush_paragraph()
            if re.match(r"^={5,}", line):
                continue
            if current_exercise:
                blocks.append({"type": "exercise", **current_exercise})
            current_exercise = {"title": line, "body": [], "solution": []}
            continue

        # Solution marker
        if line in ("الحل:", "الحل", "النتيجة", "الخلاصة") or line.startswith("الحل "):
            flush_paragraph()
            if current_exercise:
                current_exercise["solution"] = current_exercise.get("solution", [])
            continue

        # Section headings (short bold-like lines)
        if len(line) < 80 and (
            line.startswith("خصائص")
            or line.startswith("رابع")
            or "BF" in line
            or line.endswith(":")
            and not line.startswith("o ")
        ):
            if len(line) < 50 and not line.endswith(".") and "→" not in line:
                flush_paragraph()
                if current_exercise:
                    current_exercise["body"].append(line)
                else:
                    blocks.append({"type": "heading", "level": 3, "text": line.rstrip(":")})
                continue

        # List items
        if line.startswith("•") or line.startswith("o ") or line.startswith("- "):
            flush_paragraph()
            item = re.sub(r"^[•o\-]\s*", "", line)
            if current_exercise:
                current_exercise["body"].append(f"• {item}")
            else:
                blocks.append({"type": "list_item", "text": item})
            continue

        current_paragraph.append(line)

    flush_paragraph()
    flush_code()
    if current_exercise:
        blocks.append({"type": "exercise", **current_exercise})

    # Merge consecutive list_items
    merged: list[dict] = []
    list_buf: list[str] = []
    for b in blocks:
        if b.get("type") == "list_item":
            list_buf.append(b["text"])
        else:
            if list_buf:
                merged.append({"type": "list", "items": list_buf})
                list_buf = []
            merged.append(b)
    if list_buf:
        merged.append({"type": "list", "items": list_buf})

    return merged


def escape_ts(s: str) -> str:
    return s.replace("\\", "\\\\").replace("`", "\\`").replace("${", "\\${")


def main():
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    all_lectures = []

    for num, meta in LECTURE_MAP.items():
        src = TEXT_DIR / f"lecture_{num}.txt"
        if not src.exists():
            continue
        text = src.read_text(encoding="utf-8")
        blocks = parse_lecture(text)
        all_lectures.append(
            {
                "id": f"lecture-{num}",
                "num": num,
                "slug": meta["slug"],
                "title": meta["title"],
                "blocks": blocks,
            }
        )

    # Write individual files
    for lec in all_lectures:
        out = OUT_DIR / f"lecture-{lec['num']}.json"
        out.write_text(json.dumps(lec, ensure_ascii=False, indent=2), encoding="utf-8")

    # Write index TS
    index_lines = [
        'import type { LectureDocument } from "../types";',
        "",
    ]
    for lec in all_lectures:
        index_lines.append(
            f'import lec{lec["num"]} from "./lecture-{lec["num"]}.json";'
        )
    index_lines.append("")
    index_lines.append("export const allLectures: LectureDocument[] = [")
    for lec in all_lectures:
        index_lines.append(f'  lec{lec["num"]} as unknown as LectureDocument,')
    index_lines.append("];")
    index_lines.append("")
    index_lines.append("export function getLecturesBySlug(slug: string): LectureDocument[] {")
    index_lines.append("  return allLectures.filter((l) => l.slug === slug);")
    index_lines.append("}")
    index_lines.append("")
    index_lines.append("export function getAllLectureBlocks(slug: string) {")
    index_lines.append("  return getLecturesBySlug(slug).flatMap((l) => l.blocks);")
    index_lines.append("}")

    (OUT_DIR / "index.ts").write_text("\n".join(index_lines), encoding="utf-8")
    print(f"Generated {len(all_lectures)} lectures to {OUT_DIR}")


if __name__ == "__main__":
    main()
