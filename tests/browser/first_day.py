import os,subprocess
from playwright.sync_api import sync_playwright
import json,itertools
packs=json.loads(subprocess.check_output(["node","--input-type=module","-e","import {daily} from './content/mix.mjs';console.log(JSON.stringify(Array.from({length:31},(_,d)=>daily(d,true))))"]))
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=os.getenv('CHROMIUM_BIN'))
 p=b.new_page(viewport={'width':360,'height':810},reduced_motion='reduce')
 p.set_default_timeout(7000)
 calls=[]
 p.on('request',lambda r:calls.append(r.url) if 'cx_record_work' in r.url or '/api/programme' in r.url else None)
 errors=[];p.on('pageerror',lambda x:errors.append(x))
 p.goto('http://127.0.0.1:5190/dev/missions?archive&day=1&step=1')
 def click(x):p.get_by_role("button",name=x,exact=False).click()
 def exact(s):p.get_by_role("button",name=s,exact=True).click()
 def check(v):
  assert p.locator('.cxReason input').count()
  p.locator('.cxReason input').fill('9999');p.locator('.cxReason button').click()
  assert not p.locator('a.onward').count()
  p.locator('.cxReason input').fill(str(v));p.locator('.cxReason button').click()
 exact('Flat')
 for _ in range(2):exact('Add a coin')
 exact('Fold')
 for _ in range(4):exact('Add a coin')
 check(1);click('See what I found');p.locator('.onward').click()
 click('Wait an hour');exact('B · Cover');click('Wait an hour');check(3);click('See what I found');p.locator('.onward').click()
 click('Book ·');click('Lunch ·');click('Big bottle ·');click('Plans changed');click('Toy ·');assert not p.locator('.cxReason').count();click('Small bottle ·');check(50);click('See what I found');p.locator('.onward').click()
 exact('Yes')
 for _ in range(4):click('Turn the box')
 check(4);click('See what I found');p.locator('.onward').click()
 p.wait_for_selector('.grove button')
 for x in p.locator('.grove button').all():x.click()
 p.get_by_role('button',name='Which tree is the prettiest?').click()
 assert not p.locator('.cxReason').count()
 p.locator('.proofCards button').first.click();check(2);click('See what I found');p.locator('.onward').click()
 p.wait_for_selector('.revealSteps');assert 'day=2' in p.url
 print('day 1 passed')
 assert not calls,calls

 assert not errors,errors
