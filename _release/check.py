"""Loopback-only wizard test. Default transport is mocked. --provider sends one fixed sample."""
from pathlib import Path
from tempfile import TemporaryDirectory
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
from threading import Thread
from playwright.sync_api import sync_playwright
import argparse, shutil, os, secrets, datetime

root=Path(__file__).resolve().parents[1]
endpoint="https://formspree.io/f/xkjbjlbz"
parser=argparse.ArgumentParser()
parser.add_argument("--provider",action="store_true")
live=parser.parse_args().provider
reference = "UPCREST-QA-" + secrets.token_hex(6).upper()
print("PROVIDER" if live else "MOCK",reference,flush=True)

class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*args): pass

with TemporaryDirectory() as folder, sync_playwright() as pw:
    dest=Path(folder)
    for name in ['site.js','site.css','mark.svg','type.woff2','_release/test-ui.mjs','_release/delivery.mjs']:
        shutil.copy(root/name,dest)
    script=dest/'test-ui.mjs'
    script.write_text(script.read_text().replace("UPCREST-QA-REFERENCE",reference))
    html=(root/'brief.html').read_text()
    assert "connect-src 'none'" in html and "form-action 'none'" in html
    html=html.replace("connect-src 'none'","connect-src "+endpoint)
    html=html.replace('</head>','<script type="module" src="test-ui.mjs"></script></head>')
    html=html.replace('Review mode · No submission','Local test · Only the fixed fictional example can be sent')
    html=html.replace('Your draft stays','Until you select Send fictional test, your draft stays')
    html=html.replace('This preview ends here.', 'The test sends only the preset example to Formspree.')
    html=html.replace('<form ', '<input hidden id="trap" name="_gotcha" autocomplete="off"><form ')
    html=html.replace('<button type="button">Edit brief</button>', '''<button type="button">Edit brief</button>
    <button type="button" class="btn primary" id="sendTest">Send fictional test</button>''')
    html=html.replace('</form>','</form><p id="deliveryStatus" tabindex="-1" role="status"></p>')
    (dest/'brief.html').write_text(html)
    server=ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=folder))
    Thread(target=server.serve_forever,daemon=True).start()
    origin='http://127.0.0.1:'+str(server.server_port)
    browser=pw.webkit.launch() if os.getenv("ENGINE")=="webkit" else pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'))
    p=browser.new_page(viewport=dict(width=390,height=844),reduced_motion="reduce")
    errors=[]
    p.on('pageerror',lambda e: errors.append(str(e)))
    calls=[]
    def intercept(route):
        req=route.request
        if req.url.startswith(origin+'/'): return route.continue_()
        assert req.url==endpoint and req.method=='POST'
        assert set(req.post_data_json)=={'name','business','email','message'}
        assert req.post_data_json['email']=='alex@example.com' and reference in req.post_data_json['message']
        calls.append(req.url)
        assert len(calls)==1
        if scenario=='network': return route.abort()
        return route.fulfill(status=scenario,json={'ok':scenario==200},headers={'Access-Control-Allow-Origin':origin})
    if not live: p.route('**/*',intercept)
    else:
        p.on("request",lambda req:calls.append(req.url) if req.method=='POST' else None)
        p.on("requestfailed",lambda req: print("Network failure",req.failure))
        p.on("response",lambda r: print("Provider status",r.status) if r.url==endpoint else None)
    if live:
        print(datetime.datetime.now(datetime.timezone.utc).isoformat(),endpoint,flush=True)
    for scenario,expected in ([(200,'acknowledgement')] if live else [(400,'rejected'),(429,'limit'),(503,'unconfirmed'),('network','unconfirmed'),(200,'acknowledgement')]):
        calls.clear()
        p.goto(origin+'/brief.html')
        p.click('#example')
        for _ in range(2): p.click('form .actions .primary')
        p.click('form .btn.primary')
        assert not calls and not errors,errors
        if not live:
            p.eval_on_selector('#trap','f=>f.value="bot"')
            p.click('#sendTest')
            assert not calls and 'Only' in p.inner_text('#deliveryStatus')
            p.eval_on_selector('#trap','f=>f.value=""')
        if live:
            with p.expect_response(lambda r:r.url==endpoint and r.request.method=='POST',timeout=16000) as captured:
                p.click('#sendTest')
            response=captured.value
            print("POST",response.request.post_data_json,flush=True)
            print("Transport",response.from_service_worker,{k:v for k,v in response.headers.items()
                if k in ('date','content-type','cf-ray','x-request-id','server','via','x-cache')},flush=True)
            try:
                body=response.json()
                print("Body keys",list(body),"ok",body.get("ok"),"errors",len(body.get("errors",[])),flush=True)
            except ValueError:
                print("Non-JSON response",flush=True)
        else:
            p.eval_on_selector('#sendTest','b=>{b.click(); b.click()}')
        p.wait_for_selector("form:not([inert])",timeout=16000)
        status=p.inner_text('#deliveryStatus')
        print("Provider" if live else scenario,status,flush=True)
        assert calls==[endpoint] and expected in status and not errors,(calls,errors)
    server.shutdown()
