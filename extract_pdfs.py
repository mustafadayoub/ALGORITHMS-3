# -*- coding: utf-8 -*-
import os
import sys
from pathlib import Path

from pypdf import PdfReader

BASE = Path(
    r"c:\Users\My Computer\AppData\Local\Packages\38833FF26BA1D.UnigramPreview_g9c9v27vpyspw\LocalState\0\documents"
)
OUT = Path(r"d:\Algorithms 4\course-materials\text")

OUT.mkdir(parents=True, exist_ok=True)

# User-provided filenames (exact paths from query)
PDF_NAMES = [
    "عملي المحاضرة 1 خوارزميات 4.pdf",
    "عملي المحاضرة 2 خوارزميات 4.pdf",
    "عملي المحاضرة 3 خوارزميات  4.pdf",
    "عملي المحاضرة 4 خوارزميات 4.pdf",
    "عملي المحاضرة 5 خوارزميات 4.pdf",
    "عملي المحاضرة 6_برمجة خوارزميات 4.pdf",
    "عملي المحاضرة 7 خوارزmيات 4.pdf",
    "عملي المحاضرة 8 _خوارزميات 4.pdf",
    "عملي_المحاضرة_7_خوارزميات_4_splay_tree_1.pdf",
    "عملي  المحاضرة 8 red black (1).pdf",
    "الامتحان العملي كود.pdf",
]

# Fix typo in lecture 7 name
PDF_NAMES[6] = "عملي المحاضرة 7 خوارزميات 4.pdf"

manifest = []

for i, name in enumerate(PDF_NAMES, 1):
    path = BASE / name
    out_name = f"lecture_{i:02d}.txt"
    out_path = OUT / out_name

    entry = {"index": i, "name": name, "exists": path.exists(), "pages": 0, "chars": 0}

    if not path.exists():
        # Try fuzzy match by lecture number
        for f in BASE.glob("*.pdf"):
            if f.name not in [p for p in PDF_NAMES if (BASE / p).exists()]:
                pass
        manifest.append(entry)
        out_path.write_text(f"FILE NOT FOUND: {name}\n", encoding="utf-8")
        continue

    try:
        reader = PdfReader(str(path))
        texts = []
        for page_num, page in enumerate(reader.pages, 1):
            text = page.extract_text() or ""
            texts.append(f"\n--- Page {page_num} ---\n{text}")
        full = f"# {name}\n" + "\n".join(texts)
        out_path.write_text(full, encoding="utf-8")
        entry["pages"] = len(reader.pages)
        entry["chars"] = len(full)
    except Exception as e:
        out_path.write_text(f"ERROR: {e}\n", encoding="utf-8")
        entry["error"] = str(e)

    manifest.append(entry)

# Also extract ALL pdfs in folder for anything we missed
all_pdfs = sorted(BASE.glob("*.pdf"), key=lambda p: p.name)
extra_out = OUT / "_all_files_list.txt"
extra_out.write_text("\n".join(p.name for p in all_pdfs), encoding="utf-8")

summary_path = OUT / "_manifest.txt"
with summary_path.open("w", encoding="utf-8") as f:
    for e in manifest:
        f.write(f"{e}\n")

print(f"Done. Extracted to {OUT}")
