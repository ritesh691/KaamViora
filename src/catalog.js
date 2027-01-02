export const services = [
  ['Electrical', 'बिजली', 299, 'Fan, switch, wiring', 'पंखा, स्विच, तार'],
  ['Plumbing', 'प्लंबिंग', 249, 'Tap, pipe, leak', 'नल, पाइप, रिसाव'],
  ['Cleaning', 'सफ़ाई', 449, 'Home, office, society', 'घर, ऑफिस, सोसाइटी'],
  [
    'AC repair',
    'एसी मरम्मत',
    399,
    'Cooling, filter, installation',
    'कूलिंग, फ़िल्टर, इंस्टॉलेशन',
  ],
  [
    'Carpentry',
    'बढ़ई',
    349,
    'Furniture, shelf, door',
    'फर्नीचर, अलमारी, दरवाज़ा',
  ],
  ['Painting', 'पेंटिंग', 599, 'Wall, room, exterior', 'दीवार, कमरा, बाहर'],
  ['Gardening', 'बागवानी', 299, 'Plants, lawn, park', 'पौधे, लॉन, पार्क'],
  ['Appliances', 'उपकरण', 349, 'Fridge, washer, oven', 'फ्रिज, मशीन, ओवन'],
]
export const visitFee = 50
export function charges(job) {
  const labour = job.inspection ? 0 : services[job.service][2]
  const materials = !job.inspection && job.quote?.status === 'approved' ? job.quote.amount : 0
  const base = labour + visitFee
  return {labour, visit:visitFee, base, materials, total:base+materials}
}
