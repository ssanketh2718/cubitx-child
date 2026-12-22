import test from 'node:test'
import assert from 'node:assert/strict'
import {days1to10 as all} from '../src/playground/labs/days1to10.ts'
import {decision,trips} from '../src/playground/labs/stories.ts'

test('Every day has ten different activities. Each question is short and has its own title.',()=>{
 assert.equal(new Set(all.map(m=>m.title.en)).size,100)
 for(let day=1;day<=10;day++){
  const deck=all.filter(m=>m.day===day)
  assert.equal(new Set(deck.map(m=>m.config.kind)).size,10)
  deck.forEach((m,i)=>{
   assert.equal(m.id,'d'+day+'s'+(i+1))
   assert.ok(m.prompt.en.split(/\s+/).length<=21,m.id)
   assert.doesNotMatch(m.prompt.en,/true shadow|tap each|setting|finaliz/i)
  })
 }
})
test('Kavita can refill. Om needs water on the way. All subsets checked.',()=>{
 assert.equal(decision(trips[1].config,[0,1,2,3]),'heavy')
 assert.equal(decision(trips[1].config,[0,2,3,4]),'ok')
 assert.equal(decision(trips[4].config,[0,1]),'missing')
 assert.equal(decision(trips[4].config,[1,3]),'ok')
 const answers={1:[0,2,3,4],4:[1,3],7:[0,2],10:[0,1,2,3]}
 for(const {day,config:c} of all){
  if(!['bagLite','shop','evidence'].includes(c.kind))continue
  const count=(c.items??c.prices??c.choices).length
  let wins=0
  for(let mask=0;mask<2**count;mask++){
   const ids=Array.from({length:count},(_,i)=>i).filter(i=>mask&(1<<i))
   const expected=c.kind==='shop'?ids.length===2&&c.prices[ids[0]]+c.prices[ids[1]]===c.cost:c.kind==='bagLite'?String(ids)===String(answers[day]):ids.length===1&&ids[0]===c.answer
   for(const order of [ids,[...ids].reverse()])assert.equal(decision(c,order)==='ok',expected)
   if(expected)wins++
  }
  assert.ok(wins>0)
  assert.notEqual(decision(c,[0,0]),'ok')
  assert.notEqual(decision(c,[...Array(count).keys()]),'ok')
 }
})
