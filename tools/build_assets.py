"""Rebuilds every PNG in /assets from /assets/source. Run: python3 tools/build_assets.py
Needs: pillow, playwright (only for the icons). Sizes below match signature-*.html."""
from PIL import Image
import os, asyncio
A = os.path.join(os.path.dirname(__file__), '..', 'assets'); S = os.path.join(A, 'source')

# ---- logos: trim transparent margin, export at 3x of the 171px display width
for name in ('light', 'dark'):
    im = Image.open(f'{S}/logo-{name}-source.png').convert('RGBA')
    im = im.crop(im.split()[3].getbbox())
    w = 513; h = round(im.height * w / im.width)
    im.resize((w, h), Image.LANCZOS).save(f'{A}/logo-{name}.png', optimize=True)
    print('logo', name, w, h)

# ---- waves: display 358x120 -> 2x master 716x240, cut into 2 slices (table layout cannot overlap)
src = Image.open(f'{S}/wave-light-source.png').convert('RGBA').resize((716, 240), Image.LANCZOS)
dark = src.copy(); px = dark.load()
for y in range(dark.height):
    for x in range(dark.width):
        a = src.getpixel((x, y))[3]
        px[x, y] = (0, 165, 205, int(a * 0.64))
for name, im in (('light', src), ('dark', dark)):
    im.crop((0, 84, 716, 240)).save(f'{A}/wave-{name}.png', optimize=True)      # bottom strip 358x78
    im.crop((500, 0, 716, 84)).save(f'{A}/wave-{name}-top.png', optimize=True)  # right edge  108x42

# ---- icons: 72px (displayed at 14px), one cyan that works on both themes
COL = '#14B0D0'
ICONS = {
 'email': '<path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/><polyline points="22,6 12,13 2,6"/>',
 'phone': '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
 'location': '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
 'website': '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
}
async def icons():
    from playwright.async_api import async_playwright
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page(viewport={'width': 72, 'height': 72})
        for k, v in ICONS.items():
            svg = f'<svg xmlns="http://www.w3.org/2000/svg" width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="{COL}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">{v}</svg>'
            await pg.set_content(f'<body style="margin:0;background:transparent">{svg}</body>')
            await pg.screenshot(path=f'{A}/icon-{k}.png', omit_background=True)
        await b.close()
asyncio.run(icons())
print('done')
