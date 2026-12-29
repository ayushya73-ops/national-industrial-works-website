from reportlab.lib.pagesizes import A4
from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor
from brand_pdf import INK, HOT, GREY, LIGHT, ADDRESS, PHONE, EMAIL, HOURS, SERVICES, WEBSITE, logo, heat_bar, spaced

W, H = A4
M = 42

c = canvas.Canvas("/app/frontend/public/NIW-Letterhead.pdf", pagesize=A4)
c.setTitle("National Industrial Works - Letterhead")
c.setAuthor("National Industrial Works")

c.setFillColor(HOT)
c.rect(0, 0, 6, H, stroke=0, fill=1)

top = H - 40
logo(c, M, top - 46, 46)
c.setFont("BCX", 26)
c.setFillColor(INK)
c.drawString(M + 58, top - 22, "NATIONAL INDUSTRIAL")
spaced(c, "BS", 9.5, M + 59, top - 40, "WORKS", 4.2, HOT)
spaced(c, "BS", 6.5, M + 118, top - 39.5, "·  EST. 1996  ·  INSULATION & INDUSTRIAL FINISHING CONTRACTORS", 1.1, GREY)

rx = W - M
c.setFont("BM", 9.5)
c.setFillColor(INK)
c.drawRightString(rx, top - 21, PHONE)
c.drawRightString(rx, top - 33, EMAIL)
c.setFillColor(HOT)
c.drawRightString(rx, top - 45, WEBSITE)

heat_bar(c, M, top - 60, W - 2 * M, 2.4)
sy = top - 76
spaced(c, "BCS", 8.2, M, sy, "   /   ".join(SERVICES), 0.6, GREY)

ry = sy - 40
c.setFont("BM", 9.5)
c.setFillColor(GREY)
c.drawString(W / 2 + 60, ry, "Date:")
c.setStrokeColor(LIGHT)
c.setLineWidth(0.6)
c.line(W / 2 + 88, ry - 2, W - M, ry - 2)

c.saveState()
c.setFillColor(HexColor("#F2F3F5"))
c.setFont("BCK", 230)
c.drawRightString(W - M + 10, 110, "NIW")
c.restoreState()

fy = 64
heat_bar(c, M, fy + 26, W - 2 * M, 1.6)
spaced(c, "BS", 6.8, M, fy + 12, "OFFICE", 1.6, HOT)
c.setFont("BR", 8.6)
c.setFillColor(INK)
c.drawString(M, fy, ADDRESS)
spaced(c, "BS", 6.8, M, fy - 18, "MOBILE", 1.6, HOT)
c.setFont("BR", 8.6)
c.setFillColor(INK)
c.drawString(M + 38, fy - 18, PHONE)
spaced(c, "BS", 6.8, M + 215, fy - 18, "EMAIL", 1.6, HOT)
c.setFont("BR", 8.6)
c.setFillColor(INK)
c.drawString(M + 247, fy - 18, EMAIL)
spaced(c, "BS", 6.8, M + 366, fy - 18, "OFFICE HOURS", 1.6, HOT)
c.setFont("BR", 8.6)
c.setFillColor(INK)
c.drawRightString(W - M, fy - 18, HOURS)

c.showPage()
c.save()
print("letterhead ok")
