import asyncio
import sys
from playwright.async_api import async_playwright

BASE = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:3000"


async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        page = await b.new_page(viewport={"width": 1200, "height": 1600})
        await page.goto(f"{BASE}/brochure", wait_until="networkidle")
        await page.evaluate("localStorage.setItem('niw_brochure_unlocked', '1')")
        await page.goto(f"{BASE}/brochure", wait_until="networkidle")
        await page.wait_for_timeout(2500)
        await page.emulate_media(media="print")
        await page.pdf(path="/app/backend/files/NIW-Company-Brochure.pdf", format="A4", print_background=True,
                       margin={"top": "0", "bottom": "0", "left": "0", "right": "0"}, prefer_css_page_size=True, page_ranges="1-4")
        await b.close()
    print("brochure pdf ok")

asyncio.run(main())
