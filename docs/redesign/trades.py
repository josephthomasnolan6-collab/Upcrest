from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as pw:
 import os
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'))
 for width in [1280,390,320,768]:
  p=b.new_page(viewport={'width':width,'height':850})
  p.set_default_timeout(2000)
  errors=[]; requests=[]
  p.on('pageerror',lambda e: errors.append(str(e)))
  p.on('request',lambda r:requests.append(r.url) if not r.url.endswith(('/enquiries.html','/mark.svg')) else None)
  p.goto(os.getenv('BASE','http://localhost:3000/Upcrest/')+'enquiries.html')
  def fits():assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
  def click(x):p.locator(x).first.click()
  def count(n):assert p.locator('#rows button.row').count()==n
  def choose(x,v):p.select_option(x,v)
  print(width,errors)
  if width in (1280,390):p.screenshot(path='/tmp/view%d.png'%width)
  count(7);fits()
  click('[data-filter=New]');count(2);click('[data-filter=New]')
  choose('#trade','Plumbing');count(2)
  p.fill('#query','Renmore');count(0);click('#clear');count(7)
  click('#add');fits();click('#request .primary');assert p.is_visible('#request')
  choose('[name=trade]','Plumbing');click('#sample')
  p.fill('[name=email]','test@real.ie');click('#request .primary');assert p.is_visible('#request')
  click('#sample');p.fill('textarea[name=description]','<img src=x onerror=alert(1)>')
  click('#request .primary');assert 'Bayview Plumbing' in p.inner_text('dialog')
  click('#review');assert not p.locator('dialog img').count()
  assert p.locator('dialog').evaluate('el=>el.scrollWidth<=el.clientWidth')
  for status in ['Contacted','Booked','Completed','New']:
   choose('#status',status)
   if status=='Contacted':click('#later')
   p.fill('#notes','Test job')
   click('#edit .primary');count(8)
   assert p.locator('#queue [data-id="108"]').count()==int(status!='Completed')
   if status=='Contacted':assert 'Tomorrow' in p.inner_text('#queue [data-id="108"]')
   p.reload();count(8);click('#rows button');assert p.input_value('#status')==status and p.input_value('#notes')=='Test job'
  p.keyboard.press('Escape');click('#reset');click('#confirm');count(7)
  assert not errors and not requests,(errors,requests)
  print('PASS',width);p.close()
