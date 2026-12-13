"""Run with Playwright, Chromium and a local /Upcrest/ static mount."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright
base=os.getenv('BASE','http://localhost:3000/Upcrest/')
out=Path(os.getenv('CAPTURES','/tmp'))
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'))
 for w in [390,1440,375,430,768,1024,1920]:
  p=b.new_page(viewport=dict(width=w,height=844 if w<700 else 970),reduced_motion='reduce')
  p.set_default_timeout(3000)
  errors=[]
  p.on('pageerror',lambda e: errors.append(str(e)))
  p.on('console',lambda msg:errors.append(msg.text) if msg.type=='error' else None)
  p.on('response',lambda r:errors.append(r.url) if r.status>=400 else None)
  p.on('request',lambda r:errors.append(r.url) if r.method!='GET' or not r.url.startswith(base) else None)
  def fits():
   assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),(w,p.url)
   assert not errors,errors
  def click(x):
   p.locator(x).first.click()
   fits()
  def capture(name):
   p.evaluate('document.fonts.ready')
   fits()
   if w in [390,1440]:p.screenshot(path=out/f'{name}{w}.png')
  p.goto(base)
  capture('home')
  p.keyboard.press('Tab')
  assert p.locator('.skip').evaluate('el=>el===document.activeElement')
  p.keyboard.press('Enter')
  if w<=820:
   click('#menu');assert p.locator('nav a').first.evaluate('el=>el===document.activeElement');p.keyboard.press('Escape');assert not p.is_visible('nav')
  for link in p.locator('nav a').all():
   if w<=820:click('#menu')
   link.click()
   assert p.url.endswith(link.get_attribute('href'))
   fits()
  for a in ['header .btn','.hero .primary','.hero .outline','footer .brand','header .brand','footer a:last-child']:click(a)
  for i,s in enumerate(p.locator('summary').all()):
   s.click();fits()
   if i<8:
    click(f'[data-service="{i+1}"]')
    assert p.eval_on_selector('select','el=>el.selectedIndex')==i+1
   s.click()
  click('#privacy');assert p.is_visible('#faq details:last-child p')
  click('form button[type=reset]')
  click('form .primary');assert p.locator('[aria-invalid=true]').count()==4
  fields=p.locator('form input,form select,textarea').all()
  for f,val in zip(fields,['Alex','Sample','invalid','Website repairs','too short','ftp://test','€400','2000-01-01']):
   if f==fields[3]:f.select_option(label=val)
   else:f.fill(val)
  click('form .primary');assert p.locator('[aria-invalid=true]').count()==4
  for i,val in [(2,'alex@example.com'),(4,'Test a broken form'),(5,'https://example.com'),(7,'2099-01-01')]:fields[i].fill(val)
  click('form .primary');assert 'Nothing sent' in p.inner_text('output')
  click('form button[type=reset]');assert not p.inner_text('output')
  click('.choices a[href="#sales"]');capture('sales')
  click('#repeat');assert 'Duplicate' in p.inner_text('#result')
  click('#sale');click('#recover');assert '0 missing' in p.inner_text('#result')
  click('#sales .reset')
  click('.choices a[href="#sheet"]');click('#clean');assert '€105' in p.inner_text('#report')
  click('#sheet .reset')
  click('.choices a[href="#compare"]');click('#before');click('#after')
  for a in p.locator('a[href^="#"]').all():
   assert p.evaluate('id=>!!document.getElementById(id)',a.get_attribute('href')[1:])
  for name in ['electric','barber','garden']:
   p.goto(base+'concepts.html#'+name)
   capture(name)
   for s in p.locator('article:visible summary').all():s.click();fits()
   click('article:visible .actions a')
   for j in range(3):
    p.locator('article:visible select').first.select_option(index=j)
    p.locator('article:visible select').last.select_option(index=1)
    click('article:visible button')
    assert p.inner_text('article:visible output')
   click('article:visible .banner a');assert p.url.endswith('#work')
  click('.choices a[href="enquiries.html"]');capture('dashboard')
  click('#customer');click('#sample');click('#dash');click('#queue button');click('#close')
  click('main a');assert p.url.endswith('#work')
  print('PASS',w,flush=True)
  p.close()
