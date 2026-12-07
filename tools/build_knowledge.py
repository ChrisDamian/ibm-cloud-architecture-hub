"""Convert DOCX cheat sheets to Markdown and bundle sessions + cheat sheets into src/data/knowledgeBase.json."""

import glob
import json
import os
import re
import xml.etree.ElementTree as ET
import zipfile

NS = {"w": "http://schemas.openxmlformats.org/wordprocessingml/2006/main"}


def get_text(elem: ET.Element) -> str:
    return "".join(t.text for t in elem.findall(".//w:t", NS) if t.text).strip()


def docx_to_md(docx_path: str, title: str) -> str:
    lines = [f"# {title}", ""]
    with zipfile.ZipFile(docx_path) as z:
        root = ET.fromstring(z.read("word/document.xml"))
        body = root.find("w:body", NS)
        if body is None:
            return "\n".join(lines)
        for child in body:
            tag = child.tag.split("}")[-1]
            if tag == "p":
                txt = get_text(child)
                if not txt:
                    continue
                p_style = child.find(".//w:pStyle", NS)
                style = (
                    p_style.attrib.get(
                        "{http://schemas.openxmlformats.org/wordprocessingml/2006/main}val",
                        "",
                    )
                    if p_style is not None
                    else ""
                )
                if "Title" in style:
                    lines.append(f"# {txt}\n")
                elif "Heading1" in style:
                    lines.append(f"\n## {txt}\n")
                elif "Heading2" in style:
                    lines.append(f"\n### {txt}\n")
                elif "Heading3" in style:
                    lines.append(f"\n#### {txt}\n")
                elif "List" in style or child.find(".//w:numPr", NS) is not None:
                    lines.append(f"- {txt}")
                else:
                    lines.append(f"{txt}\n")
            elif tag == "tbl":
                rows = []
                for tr in child.findall("w:tr", NS):
                    cells = []
                    for tc in tr.findall("w:tc", NS):
                        cell_txt = " ".join(
                            get_text(p) for p in tc.findall(".//w:p", NS) if get_text(p)
                        )
                        cell_txt = cell_txt.replace("|", "\\|").replace("\n", " ")
                        cells.append(cell_txt)
                    if any(cells):
                        rows.append(cells)
                if rows:
                    cols = max(len(r) for r in rows)
                    lines.append("")
                    for i, r in enumerate(rows):
                        padded = r + [""] * (cols - len(r))
                        lines.append("| " + " | ".join(padded) + " |")
                        if i == 0:
                            lines.append("| " + " | ".join(["---"] * cols) + " |")
                    lines.append("")
    return "\n".join(lines)


def main() -> None:
    root_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    sources = [
        (
            r"D:\Downloads\IBM\IBM_Master_Cram_Sheet_Phase_One.docx",
            "phase-1-master-cram-sheet.md",
            "IBM Master Cram Sheet — Phase One",
        ),
        (
            r"D:\Downloads\IBM\IBM_Level_2_Complete_Master_Handbook.docx",
            "level-2-master-handbook.md",
            "IBM Level 2 — Complete Master Handbook",
        ),
        (
            r"D:\Downloads\IBM\IBM_watsonx_Data_Intelligence_Level2_Master_Cheat_Sheet.docx",
            "watsonx-data-intelligence-cheat-sheet.md",
            "IBM watsonx.data intelligence — Level 2 Master Cheat Sheet",
        ),
        (
            r"D:\Downloads\IBM_Master_Study_Handbook_Expanded_Question_Bank.docx",
            "expanded-question-bank.md",
            "IBM Master Study Handbook — Expanded Question Bank",
        ),
    ]

    cheat_sheets_dir = os.path.join(root_dir, "cheat-sheets")
    os.makedirs(cheat_sheets_dir, exist_ok=True)
    cheat_sheets_data = []

    for src, out_name, title in sources:
        if os.path.exists(src):
            md = docx_to_md(src, title)
            out_path = os.path.join(cheat_sheets_dir, out_name)
            with open(out_path, "w", encoding="utf-8") as f:
                f.write(md)
            cheat_sheets_data.append(
                {
                    "id": out_name.replace(".md", ""),
                    "title": title,
                    "file": f"cheat-sheets/{out_name}",
                    "content": md,
                }
            )
            print(f"Converted {out_name}: {len(md)} chars")

    sessions_data = []
    for md_file in sorted(glob.glob(os.path.join(root_dir, "conversation", "*.md"))):
        with open(md_file, "r", encoding="utf-8") as f:
            raw = f.read()
        title_m = re.search(r'^title:\s*"(.*?)"', raw, re.M)
        speaker_m = re.search(r'^speaker:\s*"(.*?)"', raw, re.M)
        idx_m = re.search(r'^index:\s*"(.*?)"', raw, re.M)
        tags_m = re.search(r"^tags:\s*\[(.*?)\]", raw, re.M)
        tags = (
            [t.strip().strip("\"'") for t in tags_m.group(1).split(",")]
            if tags_m
            else []
        )
        body = re.sub(r"^---.*?---\s*", "", raw, flags=re.S).strip()
        sessions_data.append(
            {
                "id": os.path.basename(md_file).replace(".md", ""),
                "index": idx_m.group(1) if idx_m else "",
                "speaker": speaker_m.group(1) if speaker_m else "",
                "title": title_m.group(1) if title_m else os.path.basename(md_file),
                "tags": tags,
                "file": f"conversation/{os.path.basename(md_file)}",
                "content": body,
            }
        )

    kb_path = os.path.join(root_dir, "src", "data", "knowledgeBase.json")
    os.makedirs(os.path.dirname(kb_path), exist_ok=True)
    with open(kb_path, "w", encoding="utf-8") as f:
        json.dump(
            {"sessions": sessions_data, "cheatSheets": cheat_sheets_data},
            f,
            indent=2,
            ensure_ascii=False,
        )
    print(
        f"Wrote {kb_path}: {len(sessions_data)} sessions, {len(cheat_sheets_data)} cheat sheets"
    )


if __name__ == "__main__":
    main()
