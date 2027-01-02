// Tiny, deterministic text retrieval model. Each row corresponds to a service.
// No API keys, network calls, uploads or stored user prompts.
const examples = [
  'electric electrician wiring fan light switch plug bulb बिजली पंखा बत्ती स्विच तार',
  'plumbing water tap dripping leak leaking pipe drain sink plumber पानी नल रिसाव पाइप',
  'cleaning clean dirty dust floor washroom सफाई सफ़ाई गंदगी झाड़ू पोछा',
  'ac cooler cooling filter conditioner air एसी कूलिंग ठंडक',
  'carpenter wood wooden door chair table furniture shelf लकड़ी दरवाजा मेज कुर्सी',
  'painting paint colour walls wall repaint रंग पेंट दीवार पुताई',
  'garden gardening grass lawn plants pruning park पेड़ पौधे बगीचा घास',
  'washing machine fridge refrigerator oven washer appliances फ्रिज मशीन ओवन',
]
const tokens = (s) => new Set(s.toLowerCase().match(/[\p{L}\p{M}]+/gu) || [])
// Small locally fitted classifier. Each row supplies synthetic labelled
// phrases. Unseen words are ignored so unknown problems can abstain.
const phrases = [
  'fan stopped spinning|switch stopped working|बत्ती जल नहीं रही|पंखा खराब',
  'kitchen tap dripping|blocked drain pipe|नल टपक रहा है|पानी बह रहा है',
  'dusty room|dirty floor|घर गंदा है|फर्श साफ करना',
  'air conditioner not cooling|ac blows warm air|एसी ठंडा नहीं करता|एसी सर्विस',
  'broken door hinge|wooden shelf repair|कुर्सी टूट गई|दरवाज़ा अटका',
  'wall paint peeling|repaint bedroom|रंग उतर गया|दीवार पेंट',
  'trim plants|lawn maintenance|पेड़ काटना|बगीचे की देखभाल',
  'washing machine stopped|fridge not cooling|फ्रिज खराब|मशीन की मरम्मत',
]
const training = examples.map((sample, i) => {
  const counts = new Map()
  for (const doc of [sample, ...phrases[i].split('|')])
    for (const word of tokens(doc))
      counts.set(word, (counts.get(word) || 0) + 1)
  return { counts, size: [...counts.values()].reduce((a, b) => a + b, 0) }
})
const vocabulary = new Set(training.flatMap((r) => [...r.counts.keys()]))
const ignore = tokens(
  'not stopped working है के की का नहीं रहा गया गई रही करना repair maintenance खराब',
)
export function suggest(input) {
  const words = [...tokens(input)].filter(
    (w) => vocabulary.has(w) && !ignore.has(w),
  )
  return training
    .map(({ counts, size }, i) => ({
      i,
      overlap: words.filter((w) => counts.has(w)),
      score: words.reduce(
        (n, w) =>
          n + Math.log(((counts.get(w) || 0) + 1) / (size + vocabulary.size)),
        0,
      ),
    }))
    .filter((row) => row.overlap.length)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
}
