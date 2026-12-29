import sys
sys.path.insert(0, "/tmp/rl")
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.colors import HexColor, Color

F = "/app/scripts/fonts/"
for n, f in [("BCX", "BarlowCondensed-ExtraBold"), ("BCK", "BarlowCondensed-Black"), ("BCS", "BarlowCondensed-SemiBold"),
             ("BR", "Barlow-Regular"), ("BM", "Barlow-Medium"), ("BS", "Barlow-SemiBold")]:
    pdfmetrics.registerFont(TTFont(n, F + f + ".ttf"))

INK, HOT, COLD, BRASS = HexColor("#08090B"), HexColor("#FF5C00"), HexColor("#00D2FF"), HexColor("#E5A93C")
PAPER, GREY, LIGHT = HexColor("#F4F5F7"), HexColor("#5B616E"), HexColor("#D9DCE1")

ADDRESS = "B-401, Sky City Arcade, Near Jain Derasar, Club O7 Road, Shela, Ahmedabad, Gujarat, India - 380058"
PHONE = "+91-9825170291  /  +91-9898239345"
EMAIL = "niw.enquiry@gmail.com"
WEBSITE = "www.niw-insulation.com"
HOURS = "9:00 AM - 8:00 PM"
SERVICES = ["HOT & COLD INSULATION", "SOUND INSULATION", "DUCTING & DUCT INSULATION", "FALSE CEILING", "FALSE FLOORING", "EPOXY COATING"]


def logo(c, x, y, s, bg=INK):
    k = s / 48.0
    P = lambda px, py: (x + px * k, y + (48 - py) * k)
    c.setFillColor(bg)
    c.roundRect(x, y, s, s, 10 * k, stroke=0, fill=1)
    for pts, col in [([(8, 8), (30, 8), (8, 30)], HOT), ([(40, 40), (18, 40), (40, 18)], COLD),
                     ([(15, 34), (15, 14), (18.5, 14), (29.5, 28), (29.5, 14), (33, 14), (33, 34), (29.5, 34), (18.5, 20), (18.5, 34)], PAPER)]:
        p = c.beginPath()
        p.moveTo(*P(*pts[0]))
        for q in pts[1:]:
            p.lineTo(*P(*q))
        p.close()
        c.setFillColor(col)
        c.drawPath(p, stroke=0, fill=1)


def heat_bar(c, x, y, w, h):
    stops = [(0, (0x00, 0xD2, 0xFF)), (0.5, (0xFF, 0xFF, 0xFF)), (1, (0xFF, 0x5C, 0x00))]
    n = 240
    for i in range(n):
        t = i / (n - 1)
        a, b = (stops[0], stops[1]) if t <= 0.5 else (stops[1], stops[2])
        u = (t - a[0]) / (b[0] - a[0])
        rgb = [(a[1][j] + (b[1][j] - a[1][j]) * u) / 255 for j in range(3)]
        c.setFillColor(Color(*rgb))
        c.rect(x + w * i / n, y, w / n + 0.4, h, stroke=0, fill=1)


def spaced(c, font, size, x, y, text, cs, color, right=False):
    t = c.beginText()
    t.setCharSpace(cs)
    t.setFont(font, size)
    t.setFillColor(color)
    if right:
        x -= pdfmetrics.stringWidth(text, font, size) + cs * (len(text) - 1)
    t.setTextOrigin(x, y)
    t.textOut(text)
    t.setCharSpace(0)
    c.drawText(t)
