"""Public review gates. No form transport. Set AXE_JS for local axe-core scans."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright

base=os.getenv('BASE','http://localhost:3000/Upcrest/')
pages=[p.name for p in Path('.').glob('*.html') if p.name!='concepts.html']
with sync_playwright() as pw:
    p=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium')).new_page(
        viewport=dict(width=390,height=844),reduced_motion='reduce')
    p.set_default_timeout(5000)
    errors=[]
    p.on('pageerror',lambda e: errors.append(str(e)))
    p.on('request',lambda r: errors.append(r.url) if not r.url.startswith(base) or r.method!='GET' else None)
    titles=set()
    for name in pages:
        assert p.goto(base+name).ok
        assert p.title() not in titles
        titles.add(p.title())
        assert p.locator('[name=description]').first.get_attribute('content')
        assert p.locator('[property="og:image"]').count()==1
        assert p.locator('link[rel=canonical]').count()==1
        assert p.evaluate("document.documentElement.scrollWidth <= innerWidth"),name
        if os.getenv('AXE_JS'):
            p.evaluate(Path(os.environ['AXE_JS']).read_text())
            violations=p.evaluate("async()=> (await axe.run()).violations.map(v=>v.id)")
            if violations: errors.append((name,violations))
    p.goto(base)
    key=p.keyboard.press
    key('Tab')
    assert p.locator('.skip:focus').count()
    key('Enter')
    assert p.url.endswith('#main')
    p.locator('#menu').focus()
    key('Enter')
    assert p.locator('#drawer button:focus').count()
    key('Escape')
    assert p.locator('#menu:focus').count()
    assert p.eval_on_selector('header .btn','b=>getComputedStyle(b).transitionDuration')=='0s'
    p.goto(base+'brief.html')
    policy=p.locator('meta[http-equiv="Content-Security-Policy"]').get_attribute('content')
    assert "connect-src 'none'" in policy and "form-action 'none'" in policy
    assert not p.locator('#sendTest').count()
    p.locator('#example').focus()
    key('Enter')
    for step in (2,3):
        p.locator('form .actions .primary').focus()
        key('Enter')
        p.locator('.skip').focus()
        key('Enter')
        assert p.locator('progress').evaluate('el=>el.value')==step
    p.locator('form .btn.primary').focus()
    key('Enter')
    assert 'Nothing sent' in p.inner_text('output')
    assert not errors,errors
    print(len(titles),'pages PASS, keyboard, reduced motion and review isolation')
