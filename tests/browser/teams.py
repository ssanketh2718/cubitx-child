import os,subprocess
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=os.getenv('CHROMIUM_BIN'))
 p=b.new_page(has_touch=True)
 from pathlib import Path
 def serve(route):
  path=Path("dist")/route.request.url.split("4450/")[1].split("?")[0]
  slug=str(path.relative_to("dist")).replace('/','-')
  if not path.is_file():
   path=Path("dist/index.html") if slug=='.' else Path('dist/pages/'+slug+'.html')
  route.fulfill(path=str(path) if path.is_file() else 'dist/account.html')
 p.route("http://127.0.0.1:4450/**",serve)
 errors=[];p.on('pageerror',lambda x:errors.append(x))
 def go(url):
  p.goto('http://127.0.0.1:4450/'+url);p.wait_for_selector('h1,h2',timeout=7000)
 p.set_default_timeout(6500)
 def btn(label):p.get_by_role('button',name=label,exact=True).click()
 def shot(label):
  for size in [1280,320]:
   p.set_viewport_size({'width':size,'height':950})
   p.wait_for_timeout(180)
   print(label,size,p.evaluate('document.body.scrollWidth'))

   assert p.evaluate('document.body.scrollWidth')<=size

 for n in [2,3,4]:
  go('class-play');btn(str(n)+' teams');btn('Number rally');btn('Start round 1 →')
  p.wait_for_selector('.cxPad')
  assert p.locator('.cxPad').count()==n
  shot('team'+str(n))
  p.set_viewport_size({'width':1200,'height':864})
  c=p.context.new_cdp_session(p)
  def touch(keys):
   points=[]
   for j,key in enumerate(keys):
    rect=p.get_by_role('button',name=key,exact=True).bounding_box()
    points.append(dict(x=rect['x']+rect['width']/2,y=rect['y']+rect['height']/2,id=j+1))
   c.send("Input.dispatchTouchEvent",dict(type="touchStart",touchPoints=points))
   c.send("Input.dispatchTouchEvent",dict(type="touchEnd",touchPoints=[]))
   p.wait_for_timeout(100)
  chosen=['Tigers','Falcons','Cobras','Dolphins'][:n]
  touch([t+' '+str(j+1) for j,t in enumerate(chosen)])
  assert p.locator('.cxSides output').all_inner_texts()==['•']*n,p.locator('.cxSides output').all_inner_texts()
  btn('Digits hidden')
  assert p.locator('.cxSides output').all_inner_texts()==[str(j+1) for j in range(n)],p.locator('.cxSides output').all_inner_texts()
  touch([t+' erase' for t in chosen])
  assert p.locator('.cxSides output').all_inner_texts()==['—']*n
  p.get_by_role('button',name='Tigers 6').tap()
  assert p.locator('.cxSides output').first.inner_text()=='6'
  btn('Tigers erase')
  btn('Pause');assert p.locator('.cxPad button:enabled').count()==0
  btn('Resume')
  for turn in range(2):
   a,op,c=p.locator('.cxSum').inner_text().split()
   ans=int(a)+int(c) if op=='+' else int(a)-int(c)
   for i,t in enumerate(['Tigers','Falcons','Cobras','Dolphins'][:n]):
    for x in str(ans+(i%2)):btn(t+' '+x)
    btn(t+' lock')
    if i<n-1:assert not p.locator('.cxPitch h2').count()
   p.wait_for_selector('.cxPitch h2')
   assert p.locator('.cxSides p').first.inner_text()==str(ans)+' · +1 point'
   if turn==0:btn('Next question →')
  btn('Review scores');assert 'Tigers · 2' in p.locator('.cxSides').inner_text()
  print(n,'team scores passed')
 go('class-play');btn('Classes 8-10');btn('2 teams');btn('Number rally');btn('Start round 1 →')
 p.wait_for_selector('.cxSum')
 assert '×' in p.locator('.cxSum').inner_text(),p.locator('.cxSum').inner_text()
 print('classes 8-10 team game passed')
 for u in ['','home','family','schools','challenge','dinner','sheets','paper','discover/earth','discover/orbit','discover/crossing','discover/balance','discover/lights','discover/mango','discover/puddle','discover/shade','discover/buddy','discover/bill','signin','terms']:
  go(u);p.wait_for_timeout(100)
  print('public',u,p.evaluate('document.body.scrollWidth'))

 assert not errors,errors
