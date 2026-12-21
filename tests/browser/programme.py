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
 p.goto('http://127.0.0.1:5190/dev/missions?archive&day=2')
 p.wait_for_selector('.missionGrid')
 p.locator('.caseLink').first.dispatch_event('click')
 def check(v):
  p.locator('.cxReason input').fill('999');p.locator('.cxReason button').dispatch_event('click')
  assert not p.locator('.onward').count()
  p.locator('.cxReason input').fill(str(v));p.locator('.cxReason button').dispatch_event('click')
 seen=set()
 for day in range(2,31):
  for idx,r in enumerate(packs[day]):
   k=r[9]
   p.wait_for_selector('.caseboard')
   p.get_by_role('heading',name=r[0],exact=True).first.wait_for()
   if k not in seen:
    seen.add(k)
   assert not p.evaluate('document.body.scrollWidth>innerWidth'),(day,k)
   missing={8:6,9:10,10:5,13:13,14:4,16:13,17:6,18:10,20:6,22:8,23:4,24:5,25:8,26:6,27:10,28:13,29:6,30:5}.get(day)
   if k=='case':
    p.locator('.fieldAnswers button').first.dispatch_event('click');p.locator('.revealSteps button').first.dispatch_event('click');p.locator('.revealSteps button').last.dispatch_event('click')
    if day in [4,10,11,13,14,21,22,24,30]:
     for j,count in enumerate([8,6] if day==13 else [1,1]):
      for _ in range(count):p.locator('.cxCompare button').nth(j).dispatch_event('click')
     assert p.evaluate('document.body.scrollWidth<=innerWidth')
    p.locator('.fieldAnswers button').nth((int(r[6])+1)%3).dispatch_event('click')
    p.get_by_role('button',name=r[14],exact=True).dispatch_event('click')
    p.locator('.finishLine > button').dispatch_event('click')
    p.locator('.proofCards p[role=alert]').wait_for()
    assert not p.locator('a.onward').count()
    p.locator('.fieldAnswers button').nth(int(r[6])).dispatch_event('click');p.get_by_role('button',name=r[14],exact=True).dispatch_event('click');p.locator('.finishLine > button').dispatch_event('click')
   elif k=='spin':
    p.get_by_role('button',name='Green on Wood').dispatch_event('click');p.get_by_role('button',name='Spin both').dispatch_event('click');p.get_by_role('button',name='Green',exact=True).dispatch_event('click');check(2)
   else:
    if k=='runs':
     shots=next(c for c in itertools.combinations_with_replacement([x for x in [0,1,2,3,4,6] if x!=missing],int(r[11])) if sum(c)==int(r[10]) and len(set(c))>=3)
     for v in shots:p.get_by_role('button',name=str(v),exact=True).dispatch_event('click')
    elif k=='coins' or k=='scale':
     target=int(r[10])
     nums=[v for v in ([10,5,2,1] if k=='coins' else [13,8,5,3,2,1]) if v!=missing]
     combos=itertools.combinations_with_replacement if k=='coins' else itertools.combinations
     for v in next(c for n in range(1,15) for c in combos(nums,n) if sum(c)==target and len(set(c))>=2):
      p.get_by_role('button',name=('₹'+str(v) if k=='coins' else str(v)+' kg'),exact=True).dispatch_event('click')
    elif k=='listen':p.locator('.tokens button').first.dispatch_event('click')
    elif k=='invent':
     skip=[1,2,2,0,0,1,2,0,1,2,1,1,0,0][(day-3)//2]
     for n in [skip,(skip+1)%3]:p.locator('.makers button').nth(n).dispatch_event('click')
     assert not p.locator('.proofCards button').count()
     for n in [skip,(skip+2)%3]:p.locator('.makers button').nth(n).dispatch_event('click')
    elif k=='route':
     s=5 if day>=13 else 4
     for j in ([1,s] if day%2 else [s,1]):
      for _ in range(s-1):
       p.locator('.pathGrid button').nth(p.locator('.here').evaluate('el=>Array.from(el.parentNode.children).indexOf(el)')+j).dispatch_event('click')
    elif k=='mirror':
     for loc in p.locator('.rangoli>div:first-child button').all():
      n=loc.evaluate('el=>Array.from(el.parentNode.children).indexOf(el)')
      s=4 if day>=13 else 3
      for _ in range(int(loc.get_attribute('aria-label')[-1])):p.locator('.rangoli>div:last-child button').nth((n//s+1)*s-1-n%s).dispatch_event('click')
    elif k=='lights':
     for j in range(2+(day-1)//6):p.locator('.lampGrid button').nth((j*5+day)%(16 if day>=19 else 9)).dispatch_event('click')
    elif k=='ramp':
     h=2+day%5
     for j in [h,h-2 if h>3 else h+2]:p.locator('.tokens button').nth(j-1).dispatch_event('click')
    else:
     for j,x in enumerate(p.locator('.pots>div').all()):
      for _ in range(1+((day*7+j*2+day//3)%(3+min(2,(day-1)//6)))):x.locator('button').first.dispatch_event('click')
    if k in ('listen','invent'):
     for branch in range(2 if k=='listen' else 1):
      if branch:p.locator('.tokens button').last.dispatch_event('click')
      first_text=p.locator('.proofCards button').first.inner_text()
      p.locator('.proofCards button').first.dispatch_event('click')
      p.locator('button.onward').dispatch_event('click')
      if p.locator('.proofCards [role=alert]').count():
       other=[b for b in p.locator('.proofCards button').all() if b.inner_text()!=first_text][0]
       other.dispatch_event('click')
       p.locator('button.onward').dispatch_event('click')
    else:
     if k=='coins':check(10-int(r[10])%10)
     if k=='scale':check(2*int(r[10])-3)
     if k=='runs':check(int(r[10])-2)
     if k=='mirror':check(4 if day>=13 else 3)
     if k=='lights':check(3)
     if k=='ramp':check((h+(h-2 if h>3 else h+2))//2)
     if k in ['water','mix']:check((2 if k=='water' else 3)*(1+((day*7+4+day//3)%(3+min(2,(day-1)//6)))))
     p.locator('button.onward').dispatch_event('click')
   p.locator('a.onward').dispatch_event('click')
  print('passed day',day)
 assert not calls,calls
 print('all passed',seen)

 assert not errors,errors
