from reportlab.lib.units import inch, mm
from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor
from brand_pdf import INK, HOT, COLD, PAPER, GREY, LIGHT, ADDRESS, PHONE, EMAIL, WEBSITE, logo, heat_bar, spaced

# 3.5 x 2 in card + 3 mm bleed on every side
B = 3 * mm
CW, CH = 3.5 * inch, 2 * inch
W, H = CW + 2 * B, CH + 2 * B
S = 4 * mm  # safe margin inside trim

NAME = "[YOUR NAME]"
ROLE = "[Designation]"


def crop_marks(c):
    c.setStrokeColor(HexColor("#999999"))
    c.setLineWidth(0.3)
    for x in (B, W - B):
        c.line(x, 0, x, B * 0.6)
        c.line(x, H, x, H - B * 0.6)
    for y in (B, H - B):
        c.line(0, y, B * 0.6, y)
        c.line(W, y, W - B * 0.6, y)


def front(c):
    c.setFillColor(INK)
    c.rect(0, 0, W, H, stroke=0, fill=1)
    c.setStrokeColor(HexColor("#16191F"))
    c.setLineWidth(0.4)
    for gx in range(0, int(W), 18):
        c.line(gx, 0, gx, H)
    for gy in range(0, int(H), 18):
        c.line(0, gy, W, gy)
    c.saveState()
    c.setFillColor(HexColor("#121419"))
    c.setFont("BCK", 78)
    c.drawRightString(W - B - 4, B + S + 6, "NIW")
    c.restoreState()
    x0, y0 = B + S + 2, B + CH / 2 - 4
    logo(c, x0, y0 - 2, 40, bg=HexColor("#14171E"))
    c.setFont("BCX", 21)
    c.setFillColor(PAPER)
    c.drawString(x0 + 50, y0 + 18, "NATIONAL INDUSTRIAL")
    spaced(c, "BS", 8, x0 + 51, y0 + 3, "WORKS", 3.6, HOT)
    spaced(c, "BS", 5.6, B + S + 2, B + S + 12, "INSULATION  ·  DUCTING  ·  CEILING  ·  FLOORING  ·  COATING", 1.1, HexColor("#A3A9B5"))
    heat_bar(c, 0, B + S, W, 1.6)
    c.setFillColor(HOT)
    c.rect(0, 0, B + 3, H, stroke=0, fill=1)


def back(c):
    c.setFillColor(HexColor("#FFFFFF"))
    c.rect(0, 0, W, H, stroke=0, fill=1)
    c.setFillColor(HOT)
    c.rect(W - B - 3, 0, B + 3, H, stroke=0, fill=1)
    x = B + S + 2
    top = H - B - S - 14
    c.setFont("BCX", 17)
    c.setFillColor(INK)
    c.drawString(x, top, NAME)
    spaced(c, "BS", 6.4, x, top - 12, ROLE.upper(), 1.6, HOT)
    heat_bar(c, x, top - 22, 40, 1.4)
    rows = [("M", PHONE), ("E", EMAIL), ("W", WEBSITE), ("A", "B-401, Sky City Arcade, Near Jain Derasar,"), ("", "Club O7 Road, Shela, Ahmedabad, Gujarat, India - 380058")]
    y = top - 36
    for k, v in rows:
        if k:
            c.setFillColor(HOT)
            c.circle(x + 3.2, y + 2.4, 3.6, stroke=0, fill=1)
            c.setFont("BS", 5)
            c.setFillColor(INK)
            c.drawCentredString(x + 3.2, y + 0.7, k)
        c.setFont("BR", 7.2)
        c.setFillColor(INK)
        c.drawString(x + 12, y, v)
        y -= 10.5
    logo(c, W - B - S - 30, B + S + 2, 22)
    spaced(c, "BS", 5.2, x, B + S + 4, "NATIONAL INDUSTRIAL WORKS", 1.4, GREY)


c = canvas.Canvas("/app/frontend/public/NIW-Visiting-Card.pdf", pagesize=(W, H))
c.setTitle("National Industrial Works - Visiting Card (3.5 x 2 in, 3 mm bleed)")
for draw in (front, back):
    draw(c)
    crop_marks(c)
    c.showPage()
c.save()
print("card ok")
