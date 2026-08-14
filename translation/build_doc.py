import re
from docx import Document
from docx.shared import Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml.ns import qn

SRC = "/workspace/translation/chapter1_hi.txt"
OUT = "/workspace/translation/A_True_Friend_Hindi_Ch1.docx"

PAGE_MARKER = re.compile(r"^-- \d+ of 41 --$")


def set_fonts(run, size=12, bold=False, color=None):
    run.font.size = Pt(size)
    run.font.bold = bold
    if color:
        run.font.color.rgb = color
    rPr = run._element.get_or_add_rPr()
    rFonts = rPr.get_or_add_rFonts()
    for attr in ("w:ascii", "w:hAnsi", "w:eastAsia", "w:cs"):
        rFonts.set(qn(attr), "Nirmala UI")
    # complex-script size/bold so Devanagari matches
    szCs = rPr.find(qn("w:szCs"))
    if szCs is None:
        szCs = rPr.makeelement(qn("w:szCs"), {})
        rPr.append(szCs)
    szCs.set(qn("w:val"), str(size * 2))
    if bold:
        bCs = rPr.makeelement(qn("w:bCs"), {})
        rPr.append(bCs)


doc = Document()
style = doc.styles["Normal"]
style.font.name = "Nirmala UI"
style.element.rPr.rFonts.set(qn("w:cs"), "Nirmala UI")

blocks = [b.strip() for b in open(SRC, encoding="utf-8").read().split("\n\n") if b.strip()]

title_done = False
for block in blocks:
    if not title_done:
        # first block = title page
        for i, line in enumerate(block.split("\n")):
            p = doc.add_paragraph()
            p.alignment = WD_ALIGN_PARAGRAPH.CENTER
            r = p.add_run(line)
            if i == 0:
                set_fonts(r, size=26, bold=True)
            elif i == 1:
                set_fonts(r, size=14)
            else:
                set_fonts(r, size=12, bold=(i == 3))
        title_done = True
        continue

    if PAGE_MARKER.match(block):
        p = doc.add_paragraph()
        p.alignment = WD_ALIGN_PARAGRAPH.CENTER
        r = p.add_run(block)
        set_fonts(r, size=8, color=RGBColor(0x99, 0x99, 0x99))
        continue

    if block.startswith("अध्याय"):
        for i, line in enumerate(block.split("\n")):
            p = doc.add_paragraph()
            p.alignment = WD_ALIGN_PARAGRAPH.CENTER
            p.paragraph_format.space_before = Pt(18 if i == 0 else 0)
            p.paragraph_format.space_after = Pt(0 if i == 0 else 12)
            r = p.add_run(line)
            set_fonts(r, size=16 if i == 0 else 14, bold=True)
        continue

    p = doc.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
    p.paragraph_format.space_after = Pt(8)
    p.paragraph_format.line_spacing = 1.3
    r = p.add_run(block.replace("\n", " "))
    set_fonts(r, size=12)

doc.save(OUT)
print("saved", OUT)
