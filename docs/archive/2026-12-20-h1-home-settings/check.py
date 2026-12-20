import functools, http.server, threading, os, sys
from playwright.sync_api import sync_playwright
ROOT='/home/claude/esc'
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory=ROOT))
threading.Thread(target=srv.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{srv.server_address[1]}/index.html'
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--autoplay-policy=no-user-gesture-required'])
    pg=b.new_page(viewport={'width':390,'height':844},device_scale_factor=2)
    err=[]; pg.on('pageerror',lambda e: err.append(str(e)))
    pg.add_init_script("window.__vib=[];navigator.vibrate=(p)=>{window.__vib.push(p);return true}")
    pg.goto(url); pg.wait_for_timeout(500)
    pg.click('#go'); pg.wait_for_timeout(800)
    pg.click('#mode [data-mode=play]'); pg.wait_for_timeout(600)
    pg.screenshot(path='/tmp/h1-play.jpg',type='jpeg',quality=85)
    pg.click('#menu'); pg.wait_for_timeout(500)
    print('expanded', pg.get_attribute('#menu','aria-expanded'))
    pg.screenshot(path='/tmp/h1-sheet.jpg',type='jpeg',quality=85)
    pg.click('#amb [data-amb=birds]'); pg.click('#next')
    pg.click('#more'); pg.wait_for_timeout(600)
    pg.screenshot(path='/tmp/h1-more.jpg',type='jpeg',quality=85)
    pg.click('#sPad [data-pad=slide]'); pg.wait_for_timeout(200)
    print('layout', pg.evaluate('document.body.dataset.layout'))
    pg.click('#sHide [data-v=false]'); pg.wait_for_timeout(100)
    print('saved', pg.evaluate('localStorage.esc'))
    pg.click('#more'); pg.wait_for_timeout(400)
    print('moreBox hidden', pg.evaluate("document.querySelector('#moreBox').hidden"))
    pg.click('#done'); pg.wait_for_timeout(500)
    pg.click('#mode [data-mode=breathe]'); pg.wait_for_timeout(1500)
    pg.screenshot(path='/tmp/h1-breathe.jpg',type='jpeg',quality=85)
    print('vib', pg.evaluate('window.__vib'))
    print('errors', err)
    b.close()
