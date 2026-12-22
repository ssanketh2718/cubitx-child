import type {OneScreenMission,TriText} from './oneScreenTypes'
type Story = Pick<OneScreenMission,'title'|'prompt'|'config'|'why'|'skill'>
const t=(en:string,mr:string,hi:string):TriText=>({en,mr,hi})
const item=(emoji:string,w:number,name:TriText)=>({emoji,w,name})
const lunch=item('🍱',700,t('Tiffin','डबा','टिफिन'))
const purse=item('👛',200,t('Purse','पर्स','पर्स'))
const camera=item('📷',600,t('Camera','कॅमेरा','कैमरा'))
const water=item('💧',900,t('Full bottle','भरलेली बाटली','भरी बोतल'))
const bottle=item('🫙',100,t('Empty bottle','रिकामी बाटली','खाली बोतल'))
const coat=item('🧥',400,t('Raincoat','रेनकोट','रेनकोट'))
const skill=t('Packing','सामान','सामान')
export const trips:Record<number,Story>={
 1:{skill,title:t('Kavita’s trip to Lonavala','कविताची लोणावळा सहल','कविता की लोनावला यात्रा'),
 prompt:t('Pack her tiffin, purse, camera and one bottle. Keep the bag within 2 kg.','कविताला डबा, पर्स, कॅमेरा आणि बाटली हवी. बॅग भर.','कविता को टिफिन, पर्स, कैमरा और बोतल चाहिए। बैग भरो।'),
 config:{kind:'bagLite',limit:2000,must:[0,2,3],items:[lunch,water,camera,purse,bottle],swapPair:[1,4],
 fact:t('The bag is weighed before the trip. There’s drinking water on the bus.','बसमध्ये बाटली भरता येईल.','बस में बोतल भर सकती है।')},
 why:t('With the empty bottle, the bag weighs 1,600 g. Kavita can fill it on the bus.','रिकाम्या बाटलीसह वजन १,६०० ग्रॅम. बसमध्ये पाणी भरता येईल.','खाली बोतल के साथ वज़न 1,600 ग्राम है। बस में पानी भर सकती है।')},
 4:{skill,title:t('Rain in Mahabaleshwar','महाबळेश्वरचा पाऊस','महाबलेश्वर में बारिश'),
 prompt:t('Om needs drinking water and a raincoat. Pack only what he needs.','ओमला पाणी आणि रेनकोट हवेत. तेवढेच घे.','ओम को पानी और रेनकोट चाहिए। बस इतना ही रखो।'),
 config:{kind:'bagLite',limit:1400,must:[1,3],items:[bottle,coat,lunch,water],
 fact:t('Lunch is ready there. There is no tap on the way.','तिथे जेवण तयार आहे. वाटेत नळ नाही.','वहाँ खाना तैयार है। रास्ते में नल नहीं है।')},
 why:t('Om needs water on the way. An empty bottle won’t help.','वाटेत पाणी लागेल. रिकामी बाटली पुरणार नाही.','रास्ते में पानी चाहिए। खाली बोतल काम नहीं आएगी।')},
 7:{skill,title:t('Photos at the fort','किल्ल्यावरचे फोटो','किले की तस्वीरें'),
 prompt:t('Anu needs lunch, a camera and a raincoat. Pack only what she must carry herself.','अनूला डबा, कॅमेरा आणि रेनकोट हवेत. तिच्या वाटेचेच सामान घे.','अनु को टिफिन, कैमरा और रेनकोट चाहिए। सिर्फ़ उसके हिस्से का सामान रखो।'),
 config:{kind:'bagLite',limit:1200,must:[0,2],items:[coat,camera,lunch,purse],
 fact:t('Her father is bringing the camera.','बाबा कॅमेरा आणणार आहेत.','पापा कैमरा ला रहे हैं।')},
 why:t('Dad has the camera. Anu carries 700 g + 400 g.','बाबांकडे कॅमेरा आहे. अनूकडे ७०० + ४०० ग्रॅम.','कैमरा पापा के पास है। अनु के पास 700 + 400 ग्राम हैं।')},
 10:{skill,title:t('A walk to the waterfall','धबधब्याची वाट','झरने तक पैदल'),
 prompt:t('Ravi needs his tiffin, a bottle and a raincoat. Take his camera too if it fits.','रवीला डबा, बाटली आणि रेनकोट हवेत. वजन जमले तर कॅमेराही घे.','रवि को टिफिन, बोतल और रेनकोट चाहिए। वज़न की सीमा में कैमरा भी आए तो रखो।'),
 config:{kind:'bagLite',limit:1800,must:[0,2,3],items:[camera,bottle,coat,lunch,water],swapPair:[1,4],
 fact:t('Bags are weighed before Ravi reaches the water tap.','सुरुवातीलाच पिण्याच्या पाण्याचा नळ आहे.','शुरुआत में ही पीने के पानी का नल है।')},
 why:t('The empty bottle saves 800 g. All four fit at exactly 1,800 g.','रिकामी बाटली घेतल्याने ८०० ग्रॅम वाचले. एकूण १,८०० ग्रॅम.','खाली बोतल से 800 ग्राम बचे। कुल 1,800 ग्राम।')}
}
const stalls=[
 ['🍌','🥭','🍎','🍊'],['✏️','📏','📓','🖊️'],['🥛','🥪','🍪','🍌'],['🌻','🌹','🌷','🌼'],['🏸','🏏','⚽','🥏'],
 ['🍐','🍎','🍊','🍉'],['🧢','🧦','🩴','🧤'],['🥥','🍍','🍋','🍇'],['📘','📙','📕','📗'],['🧸','🪁','🥁','🪀']]
export function shop(day:number,person:TriText):Story{
 const [cost,...prices]=[[10,3,5,7,8],[15,5,8,7,12],[20,12,16,5,8],[25,15,12,10,13],[90,40,65,30,50],
 [35,15,25,20,10],[75,35,20,55,45],[60,15,35,25,45],[100,55,65,35,40],[125,75,65,60,50]][day-1]
 const noun=['fruit','stationery','snacks','flowers','sports goods','fruit','clothes','fruit','books','toys'][day-1]
 return {skill:t('Money','पैसे','पैसे'),title:t(person.en+' buys '+noun,person.mr+'ची खरेदी',person.hi+' की खरीदारी'),
 prompt:t('Pick two things that cost exactly ₹'+cost+' together.','दोन वस्तू निवड. एकूण ₹'+cost+' हवे.','दो चीज़ें चुनो। कुल ₹'+cost+' होने चाहिए।'),
 config:{kind:'shop',prices,cost,icons:stalls[day-1]},
 why:t('Take the price of one item away from ₹'+cost+'. That gives the other price.','एका वस्तूची किंमत ₹'+cost+' मधून वजा केली की दुसरी किंमत मिळते.','₹'+cost+' में से एक चीज़ का दाम घटाओ। बाकी दूसरी चीज़ का दाम है।')}
}

// Every card shows the evidence before the child chooses.
export function evidence(day:number):Story{
 const cases:[TriText,TriText,string[],number,TriText][]=[
 [t('Rain in May','मे महिन्यात पाऊस','मई की बारिश'),t('Riya says it was dry every day in May. Which date shows rain?','रियाच्या मते मेमध्ये रोज कोरडे होते. कोणत्या दिवशी पाऊस दिसतो?','रिया कहती है मई में रोज़ सूखा था। बारिश किस दिन हुई?'),['3 ☀️','9 🌧️','16 ☀️','27 ☀️'],1,t('It rained on 9 May. One rainy day is enough to show Riya was mistaken.','९ मे रोजी पाऊस पडला. एक दिवसही पुरावा आहे.','9 मई को बारिश हुई। एक दिन ही काफ़ी है।')],
 [t('At the bakery','बेकरीत','बेकरी में'),t('Neha checks her bill. Which line costs too much?','नेहा बिल पाहते. कोणत्या ओळीत जास्त पैसे लावले?','नेहा बिल देखती है। किस लाइन में ज़्यादा पैसे लगाए?'),['2 × ₹20 = ₹40','2 × ₹10 = ₹20','3 × ₹15 = ₹60'],2,t('Three puffs cost ₹45. Neha was charged ₹15 extra.','तीन पफ ₹४५ चे. ₹१५ जास्त लावले.','तीन पफ ₹45 के हैं। ₹15 ज़्यादा लगाए।')],
 [t('The school picnic','शाळेची सहल','स्कूल की पिकनिक'),t('The bus leaves at 8. Pick the child who came late.','बस ८ वाजता सुटते. उशिरा कोण आले?','बस 8 बजे निकलती है। कौन देर से आया?'),['👧🏽 8:05','👦🏽 7:55','👧🏻 7:50'],0,t('8:05 is five minutes after the bus left.','८:०५ म्हणजे बस सुटल्यावर पाच मिनिटांनी.','8:05 यानी बस जाने के पाँच मिनट बाद।')],
 [t('The first bell','पहिली घंटा','पहली घंटी'),t('Om says all buses came before 9. Which time did he miss?','ओम म्हणतो सगळ्या बस ९ च्या आधी आल्या. कोणती वेळ सुटली?','ओम कहता है सभी बसें 9 से पहले आईं। कौन सा समय छूट गया?'),['8:52','8:55','9:00','8:58'],2,t('At 9 means just as the bell rang. The bus had to come earlier.','९ वाजता म्हणजे घंटेसोबत. बस त्याआधी हवी होती.','9 बजे यानी घंटी के साथ। बस उससे पहले आनी थी।')],
 [t('The cricket team','क्रिकेटचा संघ','क्रिकेट टीम'),t('Every player needs at least 10 runs. Who fell short?','प्रत्येकाला किमान १० धावा हव्यात. कोण कमी पडले?','हर खिलाड़ी को कम से कम 10 रन चाहिए। किसके कम हैं?'),['🏏 10','🏏 12','🏏 14','🏏 9'],3,t('10 is enough. The last player needed one more run.','१० पुरेसे आहेत. शेवटच्या खेळाडूला एक धाव कमी पडली.','10 काफ़ी हैं। आखिरी खिलाड़ी को एक और रन चाहिए था।')],
 [t('Change for ₹50','₹५० चे सुट्टे','₹50 के छुट्टे'),t('Asha paid ₹50 for a ₹32 notebook. Which change should she get?','आशाने ₹३२ च्या वहीसाठी ₹५० दिले. किती परत मिळतील?','आशा ने ₹32 की कॉपी के लिए ₹50 दिए। कितने वापस मिलेंगे?'),['₹10 + ₹5','₹10 + ₹5 + ₹3','₹10 + ₹10'],1,t('₹32 and ₹18 make ₹50.','₹३२ आणि ₹१८ मिळून ₹५० होतात.','₹32 और ₹18 मिलकर ₹50 होते हैं।')],
 [t('School bags','दप्तरे','बस्ते'),t('The limit is 2 kg. Which bag is too heavy?','मर्यादा २ किलो आहे. कोणते दप्तर जड आहे?','सीमा 2 किलो है। कौन सा बस्ता ज़्यादा भारी है?'),['1 kg + 1,050 g','1 kg + 950 g','1 kg + 1,000 g'],0,t('2 kg is 2,000 g. The first bag is 50 g over.','२ किलो म्हणजे २,००० ग्रॅम. पहिल्यात ५० जास्त आहेत.','2 किलो यानी 2,000 ग्राम। पहले में 50 ग्राम ज़्यादा हैं।')],
 [t('The relay race','रिले शर्यत','रिले दौड़'),t('Each pair ran two laps in all. Which pair took the least time?','प्रत्येक जोडीने दोन फेऱ्या मारल्या. सर्वात कमी वेळ कोणाचा?','हर जोड़ी ने दो चक्कर लगाए। सबसे कम समय किसका है?'),['20 s + 18 s','15 s + 24 s','17 s + 19 s'],2,t('36 seconds beats 38 and 39. The fastest first lap can fool you.','३६ सेकंद सर्वात कमी. दोन्ही फेऱ्या मोजाव्या लागतात.','36 सेकंड सबसे कम हैं। दोनों चक्कर गिनने होंगे।')],
 [t('The last bus','शेवटची बस','आखिरी बस'),t('The bus leaves at 6 pm. Which walk ends before 6?','बस संध्याकाळी ६ ला सुटते. कोणते चालणे ६ आधी संपेल?','बस शाम 6 बजे है। कौन 6 से पहले पहुँचेगा?'),['5:40 + 20 min','5:45 + 12 min','5:50 + 11 min'],1,t('5:57 leaves three minutes. The other times are 6:00 and 6:01.','५:५७ ला तीन मिनिटे उरतात. इतर वेळा ६ आणि ६:०१.','5:57 पर तीन मिनट बचते हैं। बाकी समय 6 और 6:01 हैं।')],
 [t('A litre of nimbu pani','एक लिटर लिंबूपाणी','एक लीटर नींबू पानी'),t('Meena needs exactly 1 litre. Which two bottles add up to that much?','मीनाला नेमके १ लिटर हवे. कोणती जोडी चालेल?','मीना को ठीक 1 लीटर चाहिए। कौन सी जोड़ी सही है?'),['650 ml + 350 ml','750 ml + 350 ml','500 ml + 450 ml'],0,t('650 and 350 make 1,000 ml. That is 1 litre.','६५० आणि ३५० मिळून १,००० मिली म्हणजे १ लिटर.','650 और 350 मिलकर 1,000 मिली यानी 1 लीटर हैं।')]
 ]
 const [title,prompt,choices,answer,why]=cases[day-1]
 return {title,prompt,why,skill:t('Check the facts','तथ्ये तपास','तथ्य जाँचो'),config:{kind:'evidence',choices,answer}}
}

type Shopping = Extract<OneScreenMission['config'],{kind:'shop'|'bagLite'|'evidence'}>
export function decision(c:Shopping,ids:number[]){
 const n=c.kind==='shop'?c.prices.length:c.kind==='bagLite'?c.items.length:c.choices.length
 if(!ids.length||new Set(ids).size!==ids.length||ids.some(i=>!Number.isInteger(i)||i<0||i>=n))return 'invalid'
 if(c.kind==='evidence')return ids.length===1&&ids[0]===c.answer?'ok':'look'
 if(c.kind==='shop'){
  const sum=ids.reduce((s,i)=>s+c.prices[i],0)
  return ids.length!==2?'pair':sum===c.cost?'ok':sum>c.cost?'over':'under'
 }
 if(c.swapPair&&ids.filter(i=>c.swapPair?.includes(i)).length!==1)return 'bottle'
 if(ids.reduce((s,i)=>s+c.items[i].w,0)>c.limit)return 'heavy'
 if(c.must.some(i=>!ids.includes(i)))return 'missing'
 if(ids.length!==c.must.length+Number(!!c.swapPair))return 'extra'
 return 'ok'
}
