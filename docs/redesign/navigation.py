"""Playwright checks for the GitHub Pages project mount."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import os
base=os.getenv('BASE','http://localhost:3000/Upcrest/')
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'))
 p=b.new_page(viewport=dict(width=375,height=812),reduced_motion='reduce')
 errors=[]
 p.set_default_timeout(4000)
 p.on('pageerror',lambda e: errors.append(str(e)))
 p.on('request',lambda r:errors.append(r.url) if r.method!='GET' or not r.url.startswith(base) else None)
 p.on('response',lambda r:errors.append(r.url) if r.status>=400 else None)
 def check():
  assert not errors,errors
  assert p.evaluate('document.documentElement.scrollWidth <= innerWidth'),p.url
 def click(s):
  p.locator(s).first.click()
  check()
 def step(i):
  p.wait_for_function(f'document.querySelector("progress").value=={i}')
  check()
 p.goto(base+"concepts.html#barber");p.wait_for_url("**/barber.html#barber");check()
 p.goto(base+"#sales");p.wait_for_url("**/demo-sales.html");check()
 p.goto(base)
 check()
 click('#menu');p.screenshot(path='/tmp/drawer.png')
 p.keyboard.press('Escape');assert not p.is_visible('#drawer')
 click('#menu');click('#drawer nav a[href="services.html"]')
 assert p.url.endswith('services.html')
 p.go_back();check();assert not p.is_visible('#drawer')
 click('.hero .outline');assert p.url.endswith('demos.html')
 click('[href="demo-sales.html"]');click('#sale');click('#repeat')
 assert 'Duplicate' in p.inner_text('#result')
 click('#recover');assert '€219' in p.inner_text('#result')
 click('#sales .textLink');step(1)
 assert p.input_value('select')=='Business automation'
 click('#example');click('form .actions .primary');step(2)
 p.go_back();step(1);p.go_forward();step(2)
 click('form .actions .primary');step(3)
 click('form div.wide:not(.actions) button.primary')
 assert 'Nothing sent' in p.inner_text('output')
 click('#editBrief button');step(1)
 p.goto(base);click('.hero .primary');step(1)
 p.screenshot(path='/tmp/brief.png')
 click('form .actions .primary');assert p.locator('select[aria-invalid=true]').count()
 for w in [375,1440]:
  p.set_viewport_size(dict(width=w,height=900))
  for page in sorted(Path('.').glob('*.html')):
   if page.name=='concepts.html':continue
   p.goto(base+page.name);p.evaluate('document.fonts.ready');check()
   if page.name.startswith('service-'):
    assert p.locator('main a[href^="brief.html?"]').count(),page
   if page.stem in ['barber','garden','electric']:
    p.locator('select').first.select_option(index=1);click('form button');assert p.inner_text('output')
   if page.stem=='demo-sheet':
    click('#clean');assert '€105' in p.inner_text('#report')
   if page.stem=='demo-compare':
    click('#before');click('#after')
   if page.stem=='enquiries':click('#customer');click('#sample');click('#dash')
  print('PASS',w,flush=True)
