"""Guest checks against Vite at 5151. No account or remote writes."""
import os
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=os.getenv("CHROMIUM_BIN"))
 p=b.new_page(viewport={"width":360,"height":800})
 p.set_default_timeout(5000)
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.goto('http://127.0.0.1:5151/home?day=1&step=1')
 p.wait_for_selector('.trPair')
 assert p.locator('.trPair button:enabled').count()==2
 for index in [1,2,1]:
  p.locator('.trPair button').nth(index).click()
  p.locator('.trBoard footer .fly').click()
  assert not p.locator('.trResult [role=alert]').count()
  p.locator('.trBoard footer .fly').click()
 p.wait_for_selector('.trEnd')
 print('First mission completed')
 p.goto('http://127.0.0.1:5151/sheets')
 for board in ['Maharashtra State Board','CBSE']:
  p.get_by_label('Preview board').select_option(board)
  box=p.locator('.cxWork').nth(1)
  box.wait_for()
  dims=box.locator('svg[aria-label] g > rect:first-of-type').evaluate_all('(rs)=>rs.map(r=>[+r.getAttribute("width"),+r.getAttribute("height")])')
  assert dims==[[144,72],[108,108]],dims
  for wrong in ['3','32']:
   form=box.locator('.cxReason')
   form.locator('input').fill(wrong)
   form.locator('button').click()
   form.locator('[role=alert]').wait_for()
   form.locator('input').fill('4')
   form.locator('button').click()
   assert box.locator('svg[aria-label] g > rect').count()==70
  box.get_by_text('Both checks passed').wait_for()
  assert not p.evaluate('document.body.scrollWidth>innerWidth')
  print(board,'passed')
 assert not errors,errors
