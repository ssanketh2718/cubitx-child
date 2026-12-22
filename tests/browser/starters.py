"""With Vite on port 5151, run every starter via its visible controls."""
import os, json, subprocess
from playwright.sync_api import sync_playwright
decks=json.loads(subprocess.check_output(['node','--input-type=module','-e',"""
import {days1to10} from './src/playground/labs/days1to10.ts'
console.log(JSON.stringify(days1to10))
"""]))
def path(c):
 n=c['size']
 paths=[[c['start']]]
 for seq in paths:
  if seq[-1]==c['end']:
   if c.get('stop',c['start']) in seq:return seq[1:]
   continue
  if len(seq)>c['maxSteps']:continue
  for i in range(n*n):
   if i not in seq+c['blocked'] and abs(seq[-1]%n-i%n)+abs(seq[-1]//n-i//n)==1:paths.append(seq+[i])
 raise AssertionError(c)
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=os.getenv('CHROMIUM_BIN'),args=['--no-sandbox'])
 p=b.new_page(viewport={'width':360,'height':740})
 p.set_default_timeout(5000)
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.goto('http://127.0.0.1:5151/labs?m=d1s1')
 def tap(i,selector='.osStage button'):
  p.locator(selector).nth(i).dispatch_event('click')
 sizes=[]
 for m in decks:
  c=m['config'];k=c['kind']
  print(m['id'],k,flush=True)
  p.get_by_role('heading',name=m['title']['en'],exact=True).first.wait_for()
  assert not p.locator('.cxLabFoot .go').count()
  assert not p.evaluate('document.body.scrollWidth>innerWidth'),m
  if m['id']=='d1s1':
   for i in [0,1,2,3]:tap(i)
   tap(0,'.cxCheck button')
   assert not p.locator('.cxLabFoot .go').count()
   tap(0,'.cxLabFoot button')
  if k=='bagLite':
   for i in c['must']+([c['swapPair'][1] if m['day']==1 else c['swapPair'][0]] if 'swapPair' in c else []):tap(i)
   tap(0,'.cxCheck button')
  if k=='shop':
   a=c['prices']
   i,j=next((i,j) for i in range(4) for j in range(i) if a[i]+a[j]==c['cost'])
   tap(i);tap(j);tap(0,'.cxCheck button')
  if k=='evidence':tap(c['answer']);tap(0,'.cxCheck button')
  if k=='roadTile':
   for i in path(c):tap(i)
  if k=='shadowMatch':tap(c['correctIdx'])
  if k=='shareEqual':
   for i,n in enumerate(c['options']):
    if c['total']%n==0:tap(i);break
    if c['allowNone']:tap(i)
   else:tap(len(c['options']))
  if k=='spotDiff':
   if c['mode']=='tap':tap(c['targetIdx'])
   else:tap((c['targetIdx']+1)%3+3);tap(6)
  if k=='miniBalance':
   wi,dist=next((i,d) for d in ([2,3,4,1] if c['allowMoveDist'] else [2]) for i,wgt in enumerate(c['optionsW']) if wgt*d==c['leftW']*c['leftD'])
   tap(wi)
   if c['allowMoveDist']:tap(len(c['optionsW'])+dist-1)
  if k=='order':
   for i in c['answer']:tap(i)
  if k=='bridge':
   tap(2)
   for i in range(c['targetCoins']):tap(3)
  if k=='gear':tap(0);tap(1 if c['askDir']=='CW' else 2)
  if k=='condense':tap(c['question'])
  if k=='circuit':
   if not c['removedStart']:tap(2)
   tap(1)
  if k=='jugs':
   for i in ([1,3,1,3] if c['target']==1 else [0,2]):tap(i)
  if k=='route':tap(1);tap(2)
  if k=='mirror':
   for i in range(len(c['mirrors'])):tap(i,'.osStage svg g[style]')
  if k=='shadowSlide':
   p.locator('input[type=range]').focus()
   p.keyboard.press('Home')
   for i in range(92):
    if p.locator('.cxLabFoot .go').count():break
    p.keyboard.press('ArrowRight')
  p.wait_for_selector('.cxLabFoot .go')
  sizes.append((p.locator('.cxLabFoot .go').evaluate('e=>Math.ceil(e.getBoundingClientRect().bottom+scrollY)'),m['id'],k))
  if m['step']==10:print('size',sorted(sizes)[-3:],flush=True)
  tap(0,'.cxLabFoot .go')
 print(sorted(sizes)[-10:])
 assert not errors,errors
 assert max(sizes)[0]<=740
