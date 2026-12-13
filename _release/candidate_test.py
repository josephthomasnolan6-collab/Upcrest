"""Only loopback requests allowed, even if a transport is accidentally connected."""
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from tempfile import TemporaryDirectory
from threading import Thread
from functools import partial
from pathlib import Path
from playwright.sync_api import sync_playwright
from candidate import build
import os

class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*args): pass

with TemporaryDirectory() as tmp,sync_playwright() as pw:
    path=Path(tmp)/'candidate'
    build(path)
    server=ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=str(path)))
    Thread(target=server.serve_forever,daemon=True).start()
    base='http://127.0.0.1:'+str(server.server_port)+'/'
    browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'))
    p=browser.new_page(viewport=dict(width=375,height=812),reduced_motion="reduce")
    p.set_default_timeout(4000)
    errors=[]
    def intercept(route):
        if route.request.url.startswith(base) and route.request.method=='GET':return route.continue_()
        errors.append(route.request.url)
        return route.abort()
    p.route('**/*',intercept)
    p.on('pageerror',lambda e: errors.append(str(e)))
    def ready():
        p.goto(base+'brief.html')
        p.click('#example')
        for _ in range(2): p.click('form .actions .primary')
        p.click('form .btn.primary')
        assert p.is_enabled('#send') and p.evaluate('document.documentElement.scrollWidth<=innerWidth')
    ready()
    p.eval_on_selector('#fax','el=>el.value="bot"')
    p.click('#send')
    assert "Check" in p.inner_text('#receipt')
    p.eval_on_selector('#fax','el=>el.value=""')
    p.click('#send')
    p.get_by_text("Simulation complete.",exact=False).wait_for()
    assert p.is_hidden('form') and not p.input_value('input[type=email]')
    (path/'review.mjs').write_text('''import {bindEnquiry} from "./enquiry.mjs"
    window.calls=[]
    bindEnquiry(async (url,options)=>{
      window.calls.push(JSON.parse(options.body))
      return new Response("{}",{status:window.statusCode})
    },true)''')
    for status,expected in [(429,"temporarily"),(400,"declined"),(503,"uncertain")]:
        ready()
        p.evaluate('(code)=>window.statusCode=code',status)
        p.eval_on_selector('#send','b=>{b.click();b.click()}')
        p.get_by_text(expected,exact=False).first.wait_for()
        if status==503:p.click('#send')
        calls=p.evaluate('window.calls')
        assert len(calls)==1 and set(calls[0])=={'name','business','email','message'}
        assert 'Business automation' in calls[0]['message'] and 'example.com' in calls[0]['message']
        assert p.input_value('input[type=email]')=='alex@example.com'
    assert not errors,errors
    server.shutdown()
    print('PASS local candidate, trap, payload, single attempt, clearing, 400/429/503 and no outbound traffic')

# Packaging checks only. Reserved .invalid origin, no browser or network.
from stage import stage
with TemporaryDirectory() as tmp:
    path=Path(tmp)/'staged'
    try: stage(path,{})
    except ValueError: pass
    assert not path.exists()
    stage(path,dict(notice_approved=True,controller='Example',privacy_contact='test@example.invalid',
        host='Test host',transfer_safeguards='Sample only',origin='https://example.invalid/'))
    html=(path/'brief.html').read_text()
    assert "connect-src https://formspree.io/f/xkjbjlbz;" in html and "form-action 'none'" in html
    assert 'Review mode' not in html and 'Simulate sending' not in html and 'Send enquiry' in html
    assert 'test@example.invalid' in (path/'faq.html').read_text()
    assert not (path/'review.mjs').exists()
    assert not any('github.io' in f.read_text() for f in path.glob('*.html'))
    print('PASS missing settings blocked, restricted staged CSP, privacy notice and origin')
