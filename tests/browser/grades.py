import os,subprocess
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=os.getenv('CHROMIUM_BIN'))
 p=b.new_page()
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
  p.goto('http://127.0.0.1:4450/'+url);p.wait_for_selector('h1,h2',timeout=3500)

 p.set_default_timeout(2200)
 def click(x):p.get_by_role("button",name=x,exact=False).click()
 import json,datetime
 uid='11111111-1111-1111-1111-111111111111'
 kid='22222222-2222-2222-2222-222222222222'
 p.add_init_script("""sessionStorage.setItem('parent_gate_unlocked','true');localStorage.setItem('sb-placeholder-auth-token',JSON.stringify({user:{id:'11111111-1111-1111-1111-111111111111',email:'test@example.com'},access_token:'abc',refresh_token:'abc',expires_at:4000000000}))""")
 records={str(j):dict(id=str(j),task='d'+str(1+j//5)+'m'+str(j%5+1),detail='Case → Example '+str(j+1)+'\nFirst → Yes\nAfter → No\nEvidence supports → No\nReason → I saw two things change at once.',finished=True,created_at=(datetime.datetime.now(datetime.timezone.utc)-datetime.timedelta(days=j%6)).isoformat()) for j in range(12)}
 for j,r in enumerate(records.values()):
  if j<9:r['detail']+='\nClues → The ramp and the wheels changed.'
  if j<4:r['detail']+='\nQuestion → What if only the wheels change?'
  if j>4:r['detail']=r['detail'].replace('First → Yes','First → No')
 fail=[False]
 def db(route):
  url=route.request.url
  if 'parents?' in url:o=[dict(id=uid,consent_given=True)]
  elif 'children?' in url:o=[dict(id=kid,name='Sample',class_level=6,board='CBSE'),dict(id='other',name="Riya",class_level=10,board='Maharashtra State Board')]
  elif 'cx_orders?' in url:o=[dict(valid_until='2030-01-01')]
  elif 'cx_record_work' in url:
   if fail[0]:return route.fulfill(status=503,json={})
   x=route.request.post_data_json
   records[x['attempt']]=dict(id=x['attempt'],task=x['activity'],detail=x['body'],finished=x['finished'],created_at=datetime.datetime.now(datetime.timezone.utc).isoformat())
   o=None
  elif 'cx_work?' in url and fail[0]:return route.fulfill(status=503,json={})
  elif 'cx_work?' in url:o=list(records.values()) if kid in url else []
  else:o=[]
  route.fulfill(status=200,body=json.dumps(o),headers={'content-type':'application/json','access-control-allow-origin':'*'})
 p.route('https://placeholder.supabase.co/**',db)
 p.set_default_timeout(5000)
 from urllib.parse import urlparse,parse_qs
 rows=json.loads(subprocess.check_output(["node","--input-type=module","-e","import {trail as daily} from './content/trail.mjs';console.log(JSON.stringify(Array.from({length:31},(_,d)=>daily(d,true))))"]))
 limit=[5]
 p.route('**/api/programme?**',lambda route:route.fulfill(json={'rows':rows[int(parse_qs(urlparse(route.request.url).query)['day'][0])][:limit[0]]}))
 go('switch');p.wait_for_selector('.profiles');click('Sample')
 p.wait_for_selector('.cxClub')
 p.locator('.cxStamps [data-earned=true]').first.wait_for()
 for u in ['discover/crossing','discover/lights','challenge','home?level=2']:
  go(u);p.wait_for_selector('.cxClub');assert 'LEVEL 1' in p.locator('.cxClub').inner_text()
 print('junior isolation OK')
 limit[0]=2
 go('home?day=3&step=4')
 p.wait_for_selector('.trMap')
 assert p.locator('.trMap a').count()==2
 limit[0]=5
 go('home?day=3&step=4')
 p.wait_for_selector('.trBoard')
 go('home?day=1&step=1')
 p.wait_for_selector('.trPair')
 fail[0]=True
 p.locator('.trPair button').nth(1).click()
 p.get_by_text('Waiting to sync · Retry').first.wait_for()
 fail[0]=False
 p.get_by_text('Waiting to sync · Retry').first.click()
 p.get_by_text('Draft saved',exact=True).wait_for()
 for k in range(3):
  if k:p.locator('.trPair button').nth([1,1,0][k]).click()
  p.locator('.trBoard footer .fly').click()
  p.locator('.trResult b').wait_for()
  assert not p.locator('.trResult [role=alert]').count(),(k,p.locator('.trResult').inner_text())
  p.locator('.trBoard footer .fly').click()
 p.locator('.trEnd textarea').fill('Only the water changed.')
 p.get_by_text('Saved',exact=True).wait_for()
 saved=[r for r in records.values() if r['detail'].startswith('Edition → Trail 1')]
 assert len(saved)==1 and saved[0]['finished'] and 'Only the water changed.' in saved[0]['detail']
 print('Mocked two/five access, retry, final record and note OK')
 go('switch');click('Riya')
 p.wait_for_selector('.cxClub')
 for u in ['discover/mango','home?tier=1&day=1&step=1','home?day=2','play/1/1/0','baseline','mission/m1','/home'.strip('/'),'home?level=1&step=1']:
  go(u);p.wait_for_selector('.cxClub');assert 'LEVEL 2' in p.locator('.cxClub').inner_text()
 print('senior isolation OK')
 p.locator('.cxFly').click();p.wait_for_selector('[href="/discover/crossing"]');assert not p.locator('.caseLink').count()
 print('senior launch passed')

 for u in ['chapters','paper','discover/earth','discover/orbit','sheets?level=1']:
  go(u);p.wait_for_selector('.cxMath')
  assert 'CLASS 10' in p.locator('.cxMath').inner_text().upper()
  assert not p.locator('[href="/discover/earth"]').count()
  assert not p.locator('.missionGrid').count()
  print('class 10',u)
 assert p.locator('.cxWork').count()==5
 for j,answers in enumerate([[24,3],[39,11],[5,26],[24,6],[75,90]]):
  box=p.locator('.cxWork').nth(j)
  for value in [999]+answers:
   box.locator('input').fill(str(value));box.get_by_role('button',name='Check',exact=True).click()
  box.get_by_text('Both checks passed').wait_for()
 go('family');p.wait_for_selector('.growth,.insTabs')
 assert '150 missions' not in p.locator('main').inner_text()
 print('reports passed')

 assert not errors,errors
