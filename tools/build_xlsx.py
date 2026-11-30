# -*- coding: utf-8 -*-
"""生成 CDA Level I 题库 Excel 工作簿。"""
import json
from pathlib import Path
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter
from openpyxl.chart import BarChart, Reference

ROOT = Path(__file__).resolve().parent.parent
DATA = json.loads((ROOT / "question-bank.json").read_text(encoding="utf-8"))
OUT = ROOT / "CDA一级模拟题库.xlsx"

NAVY = "0B1220"
BLUE = "1D4ED8"
LIGHT_BLUE = "EEF2FF"
LIGHT_GREEN = "ECFDF3"
LIGHT_AMBER = "FFFAEB"
GREY = "F8FAFC"
LINE = "E4E8F1"
FONT = "Microsoft YaHei"

thin = Side(style="thin", color=LINE)
border = Border(left=thin, right=thin, top=thin, bottom=thin)
header_fill = PatternFill("solid", fgColor=NAVY)
header_font = Font(name=FONT, size=10, bold=True, color="FFFFFF")
body_font = Font(name=FONT, size=10, color="101828")
muted_font = Font(name=FONT, size=9, color="667085")
title_font = Font(name=FONT, size=22, bold=True, color="101828")
sub_font = Font(name=FONT, size=11, color="475467")

wb = Workbook()

# ---------------- 题库总表 ----------------
ws = wb.active
ws.title = "题库总表"
headers = ["序号", "题号", "模块编号", "所属模块", "题型", "知识点", "难度", "题干",
           "选项 A", "选项 B", "选项 C", "选项 D", "选项 E", "正确答案", "解析", "来源"]
widths = [6, 10, 8, 24, 10, 20, 7, 58, 30, 30, 30, 30, 30, 10, 62, 22]
for i, (h, w) in enumerate(zip(headers, widths), 1):
    c = ws.cell(row=1, column=i, value=h)
    c.fill = header_fill
    c.font = header_font
    c.alignment = Alignment(horizontal="center", vertical="center", wrap_text=True)
    c.border = border
    ws.column_dimensions[get_column_letter(i)].width = w
ws.row_dimensions[1].height = 30

part_by_id = {p["id"]: p for p in DATA["parts"]}
all_rows = []
for q in DATA["questions"]:
    all_rows.append((q, "客观题"))
for case in DATA["cases"]:
    for q in case["questions"]:
        all_rows.append((q, f"{case['id']}｜{case['title']}"))

for idx, (q, source) in enumerate(all_rows, 1):
    r = idx + 1
    letters = "ABCDE"
    answer = "、".join(letters[i] for i in sorted(q["answer"]))
    opts = list(q["options"]) + [""] * (5 - len(q["options"]))
    part = part_by_id.get(q["part"], {})
    qtype = "多选" if q["type"] == "multiple" else "单选"
    if source != "客观题":
        qtype = "案例" + qtype
    values = [idx, q["id"], q["part"], part.get("name", ""), qtype, q.get("topic", ""),
              {1: "基础", 2: "进阶", 3: "挑战"}.get(q.get("difficulty"), "基础"),
              q["stem"], *opts[:5], answer, q.get("explanation", ""), source]
    for col, val in enumerate(values, 1):
        c = ws.cell(row=r, column=col, value=val)
        c.font = body_font
        c.border = border
        c.alignment = Alignment(vertical="top", wrap_text=col in (8, 9, 10, 11, 12, 13, 15, 16),
                                horizontal="center" if col in (1, 2, 3, 5, 7, 14) else "left")
    ws.row_dimensions[r].height = 58
    if idx % 2 == 0:
        for col in range(1, len(headers) + 1):
            if ws.cell(row=r, column=col).fill.fgColor.rgb in (None, "00000000"):
                ws.cell(row=r, column=col).fill = PatternFill("solid", fgColor=GREY)
    ws.cell(row=r, column=14).font = Font(name=FONT, size=10, bold=True, color="059669")
    if source != "客观题":
        ws.cell(row=r, column=16).fill = PatternFill("solid", fgColor=LIGHT_AMBER)

ws.freeze_panes = "C2"
ws.auto_filter.ref = f"A1:P{len(all_rows) + 1}"
ws.sheet_view.showGridLines = False
ws.page_setup.orientation = "landscape"
ws.page_setup.fitToWidth = 1
ws.page_setup.fitToHeight = 0
ws.sheet_properties.pageSetUpPr.fitToPage = True

# ---------------- 案例材料 ----------------
cs = wb.create_sheet("案例材料")
c_headers = ["案例编号", "所属模块", "案例标题", "题数", "材料全文"]
c_widths = [10, 26, 34, 8, 110]
for i, (h, w) in enumerate(zip(c_headers, c_widths), 1):
    c = cs.cell(row=1, column=i, value=h)
    c.fill = header_fill
    c.font = header_font
    c.alignment = Alignment(horizontal="center", vertical="center")
    c.border = border
    cs.column_dimensions[get_column_letter(i)].width = w
cs.row_dimensions[1].height = 28
for idx, case in enumerate(DATA["cases"], 2):
    values = [case["id"], part_by_id.get(case["part"], {}).get("name", ""), case["title"],
              len(case["questions"]), case["material"]]
    for col, val in enumerate(values, 1):
        c = cs.cell(row=idx, column=col, value=val)
        c.font = body_font
        c.border = border
        c.alignment = Alignment(vertical="top", wrap_text=col in (2, 3, 5),
                                horizontal="center" if col in (1, 4) else "left")
    cs.row_dimensions[idx].height = 150
if not DATA["cases"]:
    cs.merge_cells("A2:E2")
    cs["A2"] = "本套题库由 3 套模拟题导入，未单独设置案例材料组；题目中的图表、表格与 E-R 图见平台内题目附件。"
    cs["A2"].font = muted_font
    cs["A2"].alignment = Alignment(wrap_text=True, vertical="center")
    cs.row_dimensions[2].height = 46
cs.freeze_panes = "A2"
cs.sheet_view.showGridLines = False
cs.page_setup.orientation = "landscape"
cs.page_setup.fitToWidth = 1
cs.sheet_properties.pageSetUpPr.fitToPage = True

# ---------------- 考纲映射 ----------------
ms = wb.create_sheet("考纲映射")
m_headers = ["编号", "知识模块", "大纲权重", "题库单选", "题库多选", "题库案例", "题库合计", "大纲核心内容"]
m_widths = [7, 32, 10, 10, 10, 10, 10, 80]
for i, (h, w) in enumerate(zip(m_headers, m_widths), 1):
    c = ms.cell(row=1, column=i, value=h)
    c.fill = header_fill
    c.font = header_font
    c.alignment = Alignment(horizontal="center", vertical="center", wrap_text=True)
    c.border = border
    ms.column_dimensions[get_column_letter(i)].width = w
ms.row_dimensions[1].height = 30

for idx, part in enumerate(DATA["parts"], 2):
    st = DATA["stats"]["byPart"].get(str(part["id"]), {"single": 0, "multiple": 0, "case": 0, "total": 0})
    values = [part["id"], part["name"], f"{part['weight']}%", st["single"], st["multiple"],
              st.get("case", 0), st["total"],
              part.get("summary", "")]
    for col, val in enumerate(values, 1):
        c = ms.cell(row=idx, column=col, value=val)
        c.font = body_font
        c.border = border
        c.alignment = Alignment(vertical="center", wrap_text=col == 8,
                                horizontal="center" if col in (1, 3, 4, 5, 6, 7) else "left")
    ms.row_dimensions[idx].height = 46

total_row = len(DATA["parts"]) + 2
ms.cell(row=total_row, column=1, value="合计").font = Font(name=FONT, size=10, bold=True)
ms.cell(row=total_row, column=2, value="13 个知识模块").font = Font(name=FONT, size=10, bold=True)
ms.cell(row=total_row, column=3, value="100%").font = Font(name=FONT, size=10, bold=True)
ms.cell(row=total_row, column=4, value=DATA["stats"]["single"]).font = Font(name=FONT, size=10, bold=True)
ms.cell(row=total_row, column=5, value=DATA["stats"]["multiple"]).font = Font(name=FONT, size=10, bold=True)
ms.cell(row=total_row, column=6, value=DATA["stats"]["caseQuestions"]).font = Font(name=FONT, size=10, bold=True)
ms.cell(row=total_row, column=7, value=DATA["stats"]["total"]).font = Font(name=FONT, size=10, bold=True)
for col in range(1, 9):
    c = ms.cell(row=total_row, column=col)
    c.fill = PatternFill("solid", fgColor=LIGHT_BLUE)
    c.border = border
    c.alignment = Alignment(horizontal="center" if col in (1, 3, 4, 5, 6, 7) else "left", vertical="center")
ms.freeze_panes = "A2"
ms.sheet_view.showGridLines = False

chart = BarChart()
chart.type = "col"
chart.style = 10
chart.title = "各模块题库题量"
chart.y_axis.title = "题量"
chart.x_axis.title = "知识模块"
data = Reference(ms, min_col=7, min_row=1, max_row=len(DATA["parts"]) + 1)
cats = Reference(ms, min_col=2, min_row=2, max_row=len(DATA["parts"]) + 1)
chart.add_data(data, titles_from_data=True)
chart.set_categories(cats)
chart.height = 7.5
chart.width = 22
chart.legend = None
ms.add_chart(chart, "B18")

# ---------------- 说明 ----------------
info = wb.create_sheet("说明")
info.sheet_view.showGridLines = False
info.column_dimensions["A"].width = 4
info.column_dimensions["B"].width = 26
info.column_dimensions["C"].width = 90
info.merge_cells("B2:C2")
title = info["B2"]
title.value = "CDA Level I 模拟题库"
title.font = title_font
title.alignment = Alignment(vertical="center")
info.row_dimensions[2].height = 38

std = next((p for p in DATA["meta"]["presets"] if p["id"] == "standard"), {"single": 60, "multiple": 20, "duration": 90})
lines = [
    ("题库依据", "3 套 CDA LEVEL I 模拟题（原 PDF 导入）"),
    ("题库总量", f"{DATA['stats']['total']} 题"),
    ("客观题", f"{DATA['stats']['objective']} 题（单选 {DATA['stats']['single']} / 多选 {DATA['stats']['multiple']}）"),
    ("案例题", f"{DATA['stats']['caseGroups']} 组材料，共 {DATA['stats']['caseQuestions']} 题"),
    ("知识模块", "13 个，其中 10 个模块有题"),
    ("标准模拟卷", f"{std['single']} 单选 + {std['multiple']} 多选，共 {std['single'] + std['multiple']} 题 / {std['duration']} 分钟 / 满分 100 分"),
    ("计分规则", "单选 1 分；多选 2 分（少选、错选不得分）。成绩按百分制折算，60 分及格。"),
    ("使用方式", "打开 cda-exam/index.html 即可进入模拟考试平台；本 Excel 可用于打印、检索和二次编辑。"),
    ("文件说明", "题库总表：全部题目；案例材料：本套题未设置独立案例组；考纲映射：模块权重与题量对照。"),
    ("免责声明", "本题库为学习练习材料，题目来自用户提供的模拟题 PDF，不代表官方考试题目。"),
]
r = 4
for label, value in lines:
    info.cell(row=r, column=2, value=label).font = Font(name=FONT, size=10, bold=True, color="344054")
    info.cell(row=r, column=3, value=value).font = Font(name=FONT, size=10, color="475467")
    info.cell(row=r, column=3).alignment = Alignment(wrap_text=True, vertical="top")
    for col in (2, 3):
        info.cell(row=r, column=col).border = Border(bottom=thin)
        info.cell(row=r, column=col).fill = PatternFill("solid", fgColor="FFFFFF" if r % 2 == 0 else GREY)
    info.row_dimensions[r].height = 34 if label not in ("计分规则", "文件说明") else 44
    r += 1

info.merge_cells(start_row=r + 1, start_column=2, end_row=r + 1, end_column=3)
note = info.cell(row=r + 1, column=2)
note.value = "提示：题库总表已启用筛选和冻结窗格；案例题的“来源”列标注了所属案例组，完整材料见“案例材料”工作表。"
note.font = muted_font
note.alignment = Alignment(wrap_text=True, vertical="center")
info.row_dimensions[r + 1].height = 34

wb.save(OUT)
print(f"已生成 {OUT}")
print(f"题库总表 {len(all_rows)} 行；案例 {len(DATA['cases'])} 组；模块 {len(DATA['parts'])} 个")
