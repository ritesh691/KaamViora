import {services} from './catalog.js'
import {suggest} from './planning.js'

// Synthetic labelled examples. The index is fitted once, locally.
// Each example votes for a service.
const examples = [
  'electrician|electrical|fan|fuse tripping|power cut|power socket|switchboard|lights flicker|tube light|ceiling fan|plug point|bijli ka kaam|pankha|batti nahi jalti|बिजली|पंखा|बत्ती|फ्यूज|स्विच',
  'plumber|plumbr|plummber|plumbing|tap dripping|dripping faucet|tap|sink clogged|blocked toilet|drain blockage|pipe burst|water leak|washbasin|pipe jam|nal tapak raha|paani beh raha|नल|पानी टपक रहा|पाइप|नाली जाम|प्लंबर',
  'cleaner|cleaning|deep clean|dusty apartment|dirty kitchen|messy room|dirty bathroom|housekeeping|mopping|ghar ki safai|jhadu pocha|घर की सफाई|धूल मिट्टी|पोछा|सफ़ाई',
  'ac|ac kharab hai|एसी खराब है|ac theek karna|air conditioner|aircon|ac not cooling|ac leaking water|ac filter|ac installation|cooling problem|ac thanda nahi|एसी|एसी पानी टपक रहा|ठंडी हवा नहीं',
  'carpenter|carpentry|broken cupboard|broken furniture|wooden cabinet|wardrobe|door hinge|door jammed|sofa frame|almari|darwaja atak gaya|लकड़ी|दरवाजा|अलमारी|बढ़ई',
  'painter|painting|peeling paint|wall colour|room repaint|whitewash|wall paint|putai|deewar ka rang|दीवार|पुताई|पेंटिंग',
  'gardener|gardening|grass cutting|trim hedge|plant care|overgrown lawn|prune plants|mali|paudhe|bagiche ki dekhbhal|माली|बागवानी|पौधे|घास काटनी',
  'appliance|appliances|fridge|fridge not cooling|refrigerator|washer|washing machine|washing machine leaking|microwave|oven|fridge thanda nahi|फ्रिज ठंडा नहीं|वाशिंग मशीन|ओवन',
]
const stop = new Set(('is does this how do am are what when the if who why can a i to for my of in me with where '+
  'hi hello it you an please need want service repair fix help not no today tomorrow price cost ka ki ko kya hai hain ho mera mujhe nahi kar raha kab kaise kal aaj '+
  'का की के मुझे है हैं नहीं कब कैसे क्या और').split(' '))

function features(text) {
  const f = new Map()
  for(const word of text.normalize('NFC').toLowerCase().match(/[\p{L}\p{M}]+/gu)||[]) {
    if (stop.has(word) || word.length<2) continue
    f.set('w:'+word,1.6)
    if(word.length<3) continue
    const padded='^'+word+'$'
    for(let i=0;i<=padded.length-3;i++) f.set('g:'+padded.slice(i,i+3),1)
  }
  return f
}
function train() {
  const samples=[]
  const df=new Map()
  const add=(id,text)=>{
    const f=features(text)
    if(!f.size) return
    for(const k of f.keys()) df.set(k,(df.get(k)||0)+1)
    samples.push({id,f})
  }
  examples.forEach((line,i)=>[...services[i].slice(0,2),...line.split('|')].forEach(s=>add(i,s)))
  function vector(f) {
    let total=0
    for(const [k,tf] of f) {
      const w=tf*(1+Math.log((samples.length+1)/(1+(df.get(k)||0))))
      f.set(k,w)
      total+=w*w
    }
    if(total) for(const [k,v] of f) f.set(k,v/Math.sqrt(total))
    return f
  }
  for(const s of samples) vector(s.f)
  return input=>{
    const q=vector(features(input)), best=new Map()
    for(const {id,f} of samples) {
      let score=0
      for(const [term,v] of f) score+=v*(q.get(term)||0)
      if(score>0 && score>(best.get(id)||0)) best.set(id,score)
    }
    return [...best].map(([id,score])=>({id,score})).sort((a,b)=>b.score-a.score)
  }
}
const rank=train()
export function classify(input) {
  const candidates = rank(input)
  const first = candidates[0]
  if(!first || first.score<0.39) return {}
  const ids=candidates.filter(x=>x.score>=0.36 && x.score>=first.score-0.085).map(x=>x.id)
  return {services:ids.slice(0,3)}
}

const aliases = [
  [/\b(electrical|bijli|pankha|pankh[aey]|bijlee|electrician)\b|इलेक्ट्रीशियन|इलेक्ट्रिशियन|बिजलीवाला/u, ' fan'],
  [/\b(nal|pani|paani|nalka|plumber)\b|प्लंबिंग|प्लम्बर|प्लंबर|प्लम्बिंग/u, ' tap'],
  [/\b(safai|safaai|jhaadu|pocha)\b|क्लीनिंग/u, ' cleaning'],
  [/\b(a\.?c|aircon)\b|ए[.]सी/u, ' conditioner'],
  [/\b(carpentry|darwaza|carpenter|badhai)\b|बढ़ई/u, ' carpenter'],
  [/\b(painter|rang|putai|paint)\b|पेंटिंग|पेंटर/u, ' painting'],
  [/\b(mali|bagicha|gardener)\b|बागवानी|माली/u, ' gardening'],
  [/\b(appliance|refrigerator)\b|उपकरण/u, ' appliances'],
]
// Share the same shortlist across the finder and free-text search.
export function serviceMatches(text) {
  const input=text.trim().toLowerCase().normalize('NFC')
  if(!input) return []
  const prediction=classify(input)
  const direct=[
    /\b(fan|pankha|bijli|electrician|electrical|switchboard|bulb)\b|पंखा|पंखे|बिजली|स्विच/u,
    /\b(plumber|plumbing|nal|nalka|tap|toilet|drain|sink)\b|नल|प्लंब|प्लम्ब|नाली/u,
    /\b(safai|safaai|jhaadu|pocha|cleaner|housekeeping)\b|सफ़?ाई|पोछा/u,
    /\b(a\.?\s?c|aircon|air conditioner)\b|ए[. ]?सी/u,
    /\b(carpenter|carpentry|darwaza|badhai)\b|बढ़ई|बढ़ई|दरवाज़?ा/u,
    /\b(painting|painter|paint|putai)\b|पेंटिंग|पुताई/u,
    /\b(mali|bagicha|gardener|gardening)\b|बागवानी|माली/u,
    /\b(fridge|washing machine|oven|microwave|appliances?|refrigerator)\b|फ्रिज|फ़्रिज|मशीन|ओवन|उपकरण/u,
  ].flatMap((pattern,i)=>pattern.test(input)?[i]:[])
  if(direct.length) return direct
  const label=services.findIndex(([en,hi])=>input===en.toLowerCase() || input===hi.normalize('NFC'))
  if(label!==-1) return [label]
  if (/\b(water|paani|pani|pipes?|faucet|basin)\b|पानी|पाइप/u.test(input)) return [1]
  if(prediction.services) return prediction.services
  const expanded = aliases.reduce((s,[pattern,word])=>pattern.test(input)?s+word:s,input)
  return suggest(expanded).map(r=>r.i)
}
