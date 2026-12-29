from reportlab.pdfgen import canvas
from brand_pdf import INK, HOT, PAPER, logo, spaced
from reportlab.lib.colors import HexColor, white

W, H = 640, 150


def full(c, bg, text):
    c.setFillColor(bg)
    c.rect(0, 0, W, H, stroke=0, fill=1)
    logo(c, 30, 30, 90)
    c.setFont("BCX", 54)
    c.setFillColor(text)
    c.drawString(142, 78, "NATIONAL INDUSTRIAL")
    spaced(c, "BS", 18, 145, 44, "WORKS", 9, HOT)


c = canvas.Canvas("/app/frontend/public/logo/NIW-Logo.pdf", pagesize=(W, H))
c.setTitle("National Industrial Works - Logo")
full(c, white, INK)
c.showPage()
full(c, INK, PAPER)
c.showPage()
c.setPageSize((300, 300))
c.setFillColor(white)
c.rect(0, 0, 300, 300, stroke=0, fill=1)
logo(c, 30, 30, 240)
c.showPage()
c.save()
print("logo pdf ok")
