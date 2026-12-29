import asyncio
import base64
from pathlib import Path
from playwright.async_api import async_playwright

OUT = Path("/app/frontend/public/logo")
FONTS = Path("/app/scripts/fonts")
MARK = """<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" style="width:{s}px;height:{s}px;display:block">
<rect width="48" height="48" rx="10" fill="#08090B" stroke="{stroke}" stroke-width="0.6"/><path d="M8 8h22L8 30z" fill="#FF5C00"/>
<path d="M40 40H18l22-22z" fill="#00D2FF"/><path d="M15 34V14h3.5l11 14V14H33v20h-3.5l-11-14v14z" fill="#F4F5F7"/></svg>"""

B64 = lambda f: base64.b64encode((FONTS / f).read_bytes()).decode()
CSS = f"""@font-face{{font-family:BCX;src:url(data:font/ttf;base64,{B64('BarlowCondensed-ExtraBold.ttf')})}}
@font-face{{font-family:BS;src:url(data:font/ttf;base64,{B64('Barlow-SemiBold.ttf')})}}
html,body{{margin:0;background:transparent}} #c{{display:inline-flex;align-items:center;gap:56px;padding:60px}}
.n{{font-family:BCX;font-size:150px;line-height:.9;letter-spacing:-1px}} .w{{font-family:BS;font-size:52px;letter-spacing:26px;color:#FF5C00;margin-top:14px}}"""


def full(text_color, bg, stroke="none"):
    return f"""<html><head><style>{CSS} #c{{background:{bg}}}</style></head><body><div id="c">{MARK.format(s=260, stroke=stroke)}
<div><div class="n" style="color:{text_color}">NATIONAL INDUSTRIAL</div><div class="w">WORKS</div></div></div></body></html>"""


JOBS = [
    ("NIW-Logo-Mark.png", f"<html><head><style>{CSS} #c{{padding:0}}</style></head><body><div id='c'>{MARK.format(s=1024, stroke='none')}</div></body></html>", True),
    ("NIW-Logo-Full-Transparent.png", full("#08090B", "transparent"), True),
    ("NIW-Logo-Full-White-Background.png", full("#08090B", "#FFFFFF"), False),
    ("NIW-Logo-Full-Dark-Background.png", full("#F4F5F7", "#08090B", "rgba(255,255,255,0.22)"), False),
]


async def main():
    OUT.mkdir(parents=True, exist_ok=True)
    async with async_playwright() as p:
        b = await p.chromium.launch()
        page = await b.new_page(viewport={"width": 2400, "height": 1200}, device_scale_factor=2)
        for name, html, transparent in JOBS:
            await page.set_content(html)
            await page.evaluate("document.fonts.ready")
            await page.wait_for_timeout(600)
            await page.locator("#c").screenshot(path=str(OUT / name), omit_background=transparent)
            print(name)
        await b.close()

asyncio.run(main())
