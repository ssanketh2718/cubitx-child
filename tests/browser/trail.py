"""Run with Vite on 5151. All decks are local and skip persistence."""
import os, json, subprocess
from playwright.sync_api import sync_playwright
packs=json.loads(subprocess.check_output(['node','--input-type=module','-e',"""
import {trail} from './content/trail.mjs'
import {rounds,initial,target,different,picked,evaluate,factors,puzzle,lineUp,mapFor} from './src/playground/trailLogic.ts'
console.log(JSON.stringify(Array.from({length:30},(_,i)=>trail(i+1,true).map(c=>{
 const day=i+1
 return [c[1],Array.from({length:rounds(c[0])},(_,p)=>{
 const list=[]
 const add=(selector,n)=>list.push([selector,n])
 if(c[0]==='test')for(const x of picked(different(initial(day,p))^(1<<target(day,p)),3))add('.trPair button',x)
 if(c[0]==='pack'){
 const valid=r=>Array.from({length:64},(_,v)=>v).find(v=>!evaluate(c,day,r,v,[]).error)
 for(const x of picked(valid(p)^(p?valid(0):0),6).filter(x=>![2,5].includes(x)||(valid(p)&(1<<x))))add('[data-item="'+x+'"]',0)
 }
 if(c[0]==='rows'){
 const n=c[3+p],w=factors(n),j=w.findIndex(x=>n%x===0)
 if(j>=0)add('.trWidths button',j)
 else{w.forEach((_,idx)=>add('.trWidths button',idx));add('fieldset>button',0)}
 }
 if(c[0]==='find'){
 const {values,answer,missing}=puzzle(day,p)
 add('.trWidths button',missing);add('.trItems button',values.indexOf(answer))
 }
 if(c[0]==='path'){
 const {start,side,stop,end}=mapFor(day,p)
 let j=start
 for(const dest of [Math.abs(stop-start)%side===0||Math.floor(start/side)===Math.floor(stop/side)?stop:[Math.floor(start/side)*side+stop%side,Math.floor(stop/side)*side+start%side].find(v=>v===Math.floor(start/side)*side+end%side||v===Math.floor(end/side)*side+start%side),stop,end])while(j!==dest){j+=Math.sign(dest-j)*(Math.abs(dest-j)>=side?side:1);add('.trPath button',j)}
 }
 if(c[0]==='order'){
 if(p)for(let j=0;j<4;j++)add('.trSlots button',0)
 const [a,b,x,d]=lineUp(day,p)
 for(const j of [a,d,b,x])add('.trItems button',j)
 }
 return list
 })]
}))))
"""]))
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=os.getenv('CHROMIUM_BIN'))
 p=b.new_page(viewport={'width':360,'height':810},reduced_motion='reduce')
 p.set_default_timeout(4000)
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.on('request',lambda r:errors.append(r.url) if '/api/programme' in r.url or 'cx_record_work' in r.url else None)
 p.goto('http://127.0.0.1:5151/dev/missions?day=1&step=1')
 for day,deck in enumerate(packs,1):
  if day>1:p.locator('.trMap a').first.dispatch_event('click')
  for slot,(title,steps) in enumerate(deck,1):
   p.get_by_role('heading',name=title,exact=True).first.wait_for()
   assert not p.evaluate('document.body.scrollWidth>innerWidth'),(day,slot,title)
   for index,actions in enumerate(steps):
    for css,j in actions:p.locator(css).nth(j).dispatch_event('click')
    assert p.locator('.trBoard footer .fly').first.is_enabled(),(title,index)
    p.locator('.trBoard footer .fly').dispatch_event('click')
    assert not p.locator('.trResult [role=alert]').count(),(title,index,p.locator('.trResult').inner_text())
    p.locator('.trBoard footer .fly').dispatch_event('click')
   p.locator('.trEnd .fly').dispatch_event('click')
  print('passed',day,flush=True)
 assert not errors,errors
