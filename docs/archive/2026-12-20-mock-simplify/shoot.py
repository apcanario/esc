import asyncio,os
from playwright.async_api import async_playwright
d=os.path.dirname(os.path.abspath(__file__))
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(channel='chrome',args=['--allow-file-access-from-files'])
        for n in '1234':
            pg=await b.new_page(viewport={'width':802,'height':900},device_scale_factor=2 if n!='4' else 1.5)
            pg.on('pageerror',lambda e:print('ERR',e))
            await pg.goto(f'file://{d}/mock.html?s={n}'); await pg.evaluate('document.fonts.ready'); await pg.wait_for_timeout(400)
            await pg.screenshot(path=f'{d}/esc-mock-0{n}.jpg',full_page=True,type='jpeg',quality=88)
        await b.close()
asyncio.run(main())
