"""Follow every distinct static link, including legacy concept routes."""
import os
from playwright.sync_api import sync_playwright
base=os.getenv('BASE','http://localhost:3000/Upcrest/')
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'))
 p=b.new_page(viewport=dict(width=375,height=844))
 pending=[base]
 seen=set()
 while pending:
  url=pending.pop()
  if url in seen:continue
  assert url.startswith(base)
  seen.add(url)
  response=p.goto(url)
  if response: assert response.ok
  p.wait_for_function('!location.hash || document.getElementById(location.hash.slice(1))?.getClientRects().length',timeout=3000)
  pending.extend(p.locator('a').evaluate_all('links=>links.map(a=>a.href)'))
 print('Checked destinations',len(seen))
