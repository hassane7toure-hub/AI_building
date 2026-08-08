#!/usr/bin/env python3
"""Génère docs/GGMM-Guide-Utilisateur-Admin.pdf depuis guide-utilisateur-admin.md"""
from __future__ import annotations

import re
import sys
from pathlib import Path

try:
    from fpdf import FPDF
except ImportError:
    print("Installez fpdf2 : pip install fpdf2")
    sys.exit(1)

ROOT = Path(__file__).resolve().parents[1]
MD_PATH = ROOT / "docs" / "guide-utilisateur-admin.md"
PDF_PATH = ROOT / "docs" / "GGMM-Guide-Utilisateur-Admin.pdf"

FONT_REG = Path(r"C:\Windows\Fonts\arial.ttf")
FONT_BOLD = Path(r"C:\Windows\Fonts\arialbd.ttf")
FONT_ITALIC = Path(r"C:\Windows\Fonts\ariali.ttf")


class GuidePDF(FPDF):
    def __init__(self) -> None:
        super().__init__()
        self.set_auto_page_break(auto=True, margin=18)
        if FONT_REG.exists():
            self.add_font("Arial", "", str(FONT_REG))
            self.add_font("Arial", "B", str(FONT_BOLD if FONT_BOLD.exists() else FONT_REG))
            self.add_font("Arial", "I", str(FONT_ITALIC if FONT_ITALIC.exists() else FONT_REG))
            self._family = "Arial"
        else:
            self._family = "Helvetica"

    def _font(self, style: str = "", size: int = 11) -> None:
        self.set_font(self._family, style, size)

    def header(self) -> None:
        if self.page_no() == 1:
            return
        self._font("I", 8)
        self.set_text_color(100, 100, 100)
        self.cell(0, 8, "GGMM — Guide utilisateur Admin", align="R", new_x="LMARGIN", new_y="NEXT")
        self.set_text_color(0, 0, 0)
        self.ln(2)

    def footer(self) -> None:
        self.set_y(-12)
        self._font("I", 8)
        self.set_text_color(100, 100, 100)
        self.cell(0, 10, f"Page {self.page_no()}", align="C")

    def write_title(self, text: str, level: int) -> None:
        sizes = {1: 18, 2: 14, 3: 12}
        self.ln(4 if level > 1 else 0)
        self._font("B", sizes.get(level, 11))
        self.set_text_color(15, 23, 41)
        self.multi_cell(0, 8, text)
        self.set_text_color(0, 0, 0)
        self.ln(2)

    def write_paragraph(self, text: str) -> None:
        text = re.sub(r"`([^`]+)`", r"\1", text)
        text = re.sub(r"\*\*([^*]+)\*\*", r"\1", text)
        self._font("", 10)
        self.multi_cell(0, 5.5, text)
        self.ln(2)

    def write_table(self, rows: list[list[str]]) -> None:
        if not rows:
            return
        col_count = max(len(r) for r in rows)
        width = (self.w - self.l_margin - self.r_margin) / col_count
        self._font("B" if rows else "", 9)
        for i, row in enumerate(rows):
            if i == 1 and all(re.match(r"^[-:\s]+$", c) for c in row):
                continue
            style = "B" if i == 0 else ""
            self._font(style, 9)
            for j in range(col_count):
                cell = row[j] if j < len(row) else ""
                cell = re.sub(r"`([^`]+)`", r"\1", cell)
                self.cell(width, 7, cell[:80], border=1)
            self.ln()
        self.ln(3)

    def write_hr(self) -> None:
        self.ln(3)
        self.set_draw_color(200, 200, 200)
        y = self.get_y()
        self.line(self.l_margin, y, self.w - self.r_margin, y)
        self.ln(5)


def parse_markdown(content: str) -> list[tuple[str, object]]:
    lines = content.splitlines()
    blocks: list[tuple[str, object]] = []
    i = 0
    while i < len(lines):
        line = lines[i]
        if line.strip() == "---":
            blocks.append(("hr", None))
            i += 1
            continue
        if line.startswith("# "):
            blocks.append(("h1", line[2:].strip()))
            i += 1
            continue
        if line.startswith("## "):
            blocks.append(("h2", line[3:].strip()))
            i += 1
            continue
        if line.startswith("### "):
            blocks.append(("h3", line[4:].strip()))
            i += 1
            continue
        if line.startswith("|"):
            table_rows: list[list[str]] = []
            while i < len(lines) and lines[i].startswith("|"):
                cells = [c.strip() for c in lines[i].strip("|").split("|")]
                table_rows.append(cells)
                i += 1
            blocks.append(("table", table_rows))
            continue
        if line.startswith(">"):
            blocks.append(("p", line.lstrip("> ").strip()))
            i += 1
            continue
        if line.strip() == "":
            i += 1
            continue
        if line.startswith("---"):
            i += 1
            continue
        para = line.strip()
        i += 1
        while i < len(lines) and lines[i].strip() and not lines[i].startswith(("#", "|", ">", "---")):
            para += " " + lines[i].strip()
            i += 1
        blocks.append(("p", para))
    return blocks


def main() -> None:
    if not MD_PATH.exists():
        print("Manquant:", MD_PATH)
        sys.exit(1)

    content = MD_PATH.read_text(encoding="utf-8")
    if content.startswith("---"):
        end = content.find("---", 3)
        if end != -1:
            content = content[end + 3 :].lstrip()

    pdf = GuidePDF()
    pdf.add_page()
    blocks = parse_markdown(content)

    for kind, data in blocks:
        if kind == "hr":
            pdf.write_hr()
        elif kind == "h1":
            pdf.write_title(str(data), 1)
        elif kind == "h2":
            pdf.write_title(str(data), 2)
        elif kind == "h3":
            pdf.write_title(str(data), 3)
        elif kind == "p":
            pdf.write_paragraph(str(data))
        elif kind == "table":
            pdf.write_table(data)  # type: ignore[arg-type]

    PDF_PATH.parent.mkdir(parents=True, exist_ok=True)
    pdf.output(str(PDF_PATH))
    print("PDF créé :", PDF_PATH)


if __name__ == "__main__":
    main()
