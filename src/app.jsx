import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  ArrowRight, ArrowUpRight, Check, Heart, LayoutGrid, SlidersHorizontal,
  CheckCircle2, ChevronRight, HeartHandshake, Languages, Lightbulb,
  Palette, ReceiptIndianRupee, ShieldCheck, SunMedium, X,
} from 'lucide-react'
import { RiverFilm, FilmCredits, useFilmMotion } from './RiverFilm.jsx'
import brandIcon from './kaamviora.svg'
import './style.css'
import './brand.css'
import './premium.css'
import { Theme } from './Theme.jsx'
import poster from './varanasi.jpg'

import { services, charges } from './catalog.js'
import { ServiceSearch } from './ServiceSearch.jsx'
import { serviceMatches } from './intent.js'
import { PriceOptions } from './Pricing.jsx'
import { Sketch } from './illustrations.jsx'
import { Finder } from './helpers.jsx'

const rs = (n) => '₹' + n.toLocaleString('en-IN')

function Logo() {
  return (
    <span className="brand" lang="en">
      <img className="brandMark" src={brandIcon} width="40" height="40" alt=""/>
      Kaam<span>Viora</span>
    </span>
  )
}

function Dialog({ title, close, children }) {
  const ref = useRef()
  useEffect(() => {
    let el = ref.current
    el.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      el.close()
      document.body.style.overflow = ''
    }
  }, [])
  return (
    <dialog
      ref={ref}
      aria-label={title}
      onCancel={(e) => {
        e.preventDefault()
        close()
      }}
      onClick={(e) => {
        if (e.target === ref.current) close()
      }}
    >
      <div className="inside">
        <div className="between mb-4">
          <h2>{title}</h2>
          <button
            className="icon"
            aria-label="Close / बंद करें"
            onClick={close}
          >
            <X />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  )
}

function CostStudio({t,hi,begin}){
 const [service,pick]=useState(3),[only,inspect]=useState(false),[parts,budget]=useState(200)
 const bill=charges({service,inspection:only}),extra=only?0:parts
 return <section className="costStudio">
 <div><span><ReceiptIndianRupee size={17}/>{t('Price planner','शुल्क कैलकुलेटर')}</span>
 <h2>{t('What could it cost?','कितना खर्च आ सकता है?')}</h2>
 <div className="costPick">
 <select aria-label={t('Estimate service','अनुमान की सेवा')} value={service} onChange={e=>pick(+e.target.value)}>{services.map((s,i)=><option key={i} value={i}>{s[+hi]}</option>)}</select>
 <button aria-pressed={only} onClick={()=>inspect(!only)}>{only&&<Check size={16}/>}{t('Just an inspection','सिर्फ़ जाँच')}</button></div>
 <label>{t('Example parts budget','सामग्री का उदाहरण बजट')} · ₹{extra}
 <input type="range" disabled={only} min="0" max="2000" step="50" value={extra} onChange={e=>budget(+e.target.value)}/></label>
 <small>{only?t('A repair would need a separate booking.','मरम्मत के लिए अलग बुकिंग चाहिए।'):t('Your budget is an example. Workers must get approval before adding parts.','बजट केवल उदाहरण है। सामग्री जोड़ने के लिए आपकी स्वीकृति चाहिए।')}</small>
 </div>
 <aside>
 <div><span>{t('Labour','श्रम')}</span><b>₹{bill.labour}</b></div>
 <div><span>{t('Visit and inspection','आने और जाँच का शुल्क')}</span><b>₹{bill.visit}</b></div>
 <div><span>{t('Example materials','उदाहरण सामग्री')}</span><b>₹{extra}</b></div>
 <div aria-live="polite"><span>{t('Example total','उदाहरण कुल')}</span><strong>₹{bill.total+extra}</strong></div>
 <button onClick={()=>begin(service,only)}>{t('Review base estimate','मूल अनुमान देखें')} · ₹{bill.total}<ArrowRight size={16}/></button>
 </aside></section>
}

function App() {
  const [hi, setHi] = useState(() => localStorage.lang === 'hi')
  const [modal, open] = useState('')
  const t = (en, hindi) => hi ? hindi : en
  const filmMotion = useFilmMotion()
  const [look, changeLook] = useState(
    localStorage.sevaLook === 'garden' ? 'garden' : 'evening',
  )
  React.useLayoutEffect(() => {
    document.documentElement.dataset.look = look
    document.querySelector('meta[name="theme-color"]').content =
      look === 'evening' ? '#081f34' : '#082d26'
    localStorage.sevaLook = look
  }, [look])
  useEffect(() => {
    document.documentElement.lang = hi ? 'hi' : 'en'
    localStorage.lang = document.documentElement.lang
  }, [hi])

  const [query, search] = useState('')
  const [example, setExample] = useState(1)
  const [inspection, setInspection] = useState(false)
  const svc = i => services[i][+hi]
  function start(i, only = false) {
    setExample(i)
    setInspection(only)
    open('pricing')
  }
  const [saved, save] = useState(() =>
    JSON.parse(localStorage.getItem('seva-favorites') || '[]'),
  )
  const [prices, compareFees] = useState(false)
  const [scope, setScope] = useState('all'),
    [order, setOrder] = useState('default')
  function favorite(i) {
    const items = saved.includes(i)
      ? saved.filter((v) => v !== i)
      : [...saved, i]
    save(items)
    localStorage.setItem('seva-favorites', JSON.stringify(items))
  }

  const literalMatches = services
    .map((s, i) => i)
    .filter((i) =>
      query
        .toLowerCase()
        .trim()
        .split(/\s+/)
        .every((word) =>
          (
            [
              services[i][0],
              services[i][1],
              services[i][3],
              services[i][4],
              [
                'electrician बिजली मिस्त्री',
                'plumber leaky dripping नलसाज़',
                'cleaner सफाई',
                'air conditioner एसी',
                'carpenter बढ़ई',
                'painter पेंटर',
                'gardener माली',
                'washing machine fridge',
              ][i],
            ].join(' ') + ([0, 1, 3, 4, 7].includes(i) ? ' repair' : '')
          )
            .toLowerCase()
            .includes(word),
        ),
    )
  const serviceList = literalMatches.length ? literalMatches : serviceMatches(query)
  const filtered = serviceList
    .filter(
      (i) =>
        scope === 'all' ||
        (scope === 'saved' && saved.includes(i)) ||
        (scope === 'budget' && charges({ service: i }).total <= 350),
    )
    .sort((a, b) => order === 'price' ? services[a][2] - services[b][2] : a - b)
  function reset() {
    search('')
    setScope('all')
    setOrder('default')
  }

  const subtitle = t(
    'Synthetic demo • No real dispatch, payment or GPS',
    'केवल अभ्यास के लिए • वास्तविक सेवा, भुगतान या GPS उपलब्ध नहीं हैं।',
  )
  const titles = {
    verifyInfo: t('Worker verification', 'सेवाकर्मी सत्यापन'),
    filter: t('Filters', 'फ़िल्टर'),
    pricing: t('See the price breakdown', 'कीमत का विवरण'),
    film: t('Varanasi ghats', 'वाराणसी के घाट'),
    palette: t('Choose a colour palette', 'रंग चुनें'),
    fair: t('Fair worker pay', 'उचित पारिश्रमिक'),
    guide: t('Help me choose', 'सेवा चुनने में मदद'),
  }

  return (
    <>
      <header>
        <div className="shell top">
          <div className="wordmark">
            <Logo />
            <Theme t={t} />
          </div>
          <div className="tools">
            <button
              className="palette"
              aria-label={t('Colour palette', 'रंग चुनें')}
              title={t('Colour palette', 'रंग चुनें')}
              onClick={() => open('palette')}
            >
              <Palette size={19} />
            </button>
            <button
              className="lang"
              aria-label="Language · भाषा"
              lang={hi ? 'en' : 'hi'}
              onClick={() => setHi(!hi)}
            >
              <Languages size={18} />
              {hi ? 'EN' : 'हिंदी'}
            </button>
          </div>
        </div>
      </header>
      <main className="frontPage">
        <div className="hero manor">
          <div className="heroText">
            <span className="kicker">
              <SunMedium size={20} />
              {t(
                'Your neighbourhood cooperative',
                'आपकी स्थानीय सहकारी संस्था',
              )}
            </span>
            <h1>
              {t('Skilled hands,', 'कुशल सेवाकर्मी,')}
              <br />
              <em>{t('close to home.', 'आपके आसपास।')}</em>
            </h1>
            <p>
              {t(
                'Book household and community services from local workers.',
                'घर और समुदाय की ज़रूरतों के लिए स्थानीय सेवाएँ बुक करें।',
              )}
            </p>
            <ServiceSearch
              matches={serviceList}
              {...{ t, hi, svc, query, start }}
              update={value => {
                search(value)
                setScope('all')
              }}
            />
          </div>
          <RiverFilm t={t} motion={filmMotion} onCredits={() => open('film')} />
        </div>
        <div className="benefits">
          {[
            [
              ShieldCheck,
              'verifyInfo',
              t('Verified workers', 'सत्यापित सेवाकर्मी'),
            ],
            [
              ReceiptIndianRupee,
              'pricing',
              t('Upfront pricing', 'शुल्क का विवरण'),
            ],
            [HeartHandshake, 'fair', t('Fair worker pay', 'उचित पारिश्रमिक')],
            [Lightbulb, 'guide', t('Help me choose', 'सेवा चुनने में मदद')],
          ].map(([Icon, key, text]) => (
            <button key={key} onClick={() => open(key)} aria-haspopup="dialog">
              <Icon size={23} strokeWidth={1.75} />
              {text}
              <ChevronRight size={15} />
            </button>
          ))}
        </div>
        <section id="services">
          <div className="between serviceHeading">
            <div className="catalogTitle"><h2>
              {query
                ? t('Search results', 'परिणाम')
                : t('Explore services', 'सेवाएँ खोजें')}
            </h2>
            <button type="button" className="compareFees" aria-pressed={prices} aria-controls="catalogView" onClick={()=>compareFees(!prices)}>
              {prices?<LayoutGrid size={16}/>:<ReceiptIndianRupee size={16}/>}
              {prices?t('Card view','कार्ड देखें'):t('Compare fees','शुल्क की तुलना')}
            </button></div>
            <div className="row">
              <button
                className="library"
                aria-label={t('Saved services', 'पसंदीदा सेवाएँ')}
                aria-pressed={scope === 'saved'}
                onClick={() => setScope(scope === 'saved' ? 'all' : 'saved')}
              >
                <Heart
                  size={17}
                  fill={scope === 'saved' ? 'currentColor' : 'none'}
                />
                <span>{t('Saved', 'पसंदीदा')}</span> {saved.length || ''}
              </button>
              <button
                className="library"
                aria-pressed={
                  order !== 'default' || !['all', 'saved'].includes(scope)
                }
                onClick={() => open('filter')}
              >
                <SlidersHorizontal size={16} />
                {t('Filters', 'फ़िल्टर')}
              </button>
            </div>
          </div>
          {(scope !== 'all' || order !== 'default' || query) && (
            <div className="between">
              <small>
                {filtered.length} {t('services', 'सेवाएँ')} ·{' '}
                {scope === 'saved'
                  ? t('Saved', 'पसंदीदा')
                  : scope === 'budget'
                    ? '≤ ₹350'
                    : t('All', 'सभी')}
              </small>
              <button
                className="link"
                onClick={reset}
              >
                {t('Reset all', 'रीसेट')} <X size={15} />
              </button>
            </div>
          )}
          <div id="catalogView" className={prices?'feeGrid':'services'}>
            {prices && filtered.length>0 && <p>{t('Each estimate includes one visit. Parts cost extra only if you approve the quote.','हर अनुमान में एक विज़िट शामिल है। पुर्ज़ों का अलग शुल्क आपकी मंज़ूरी के बाद ही जुड़ेगा।')}</p>}
            {prices?filtered.map(i=>{
              const bill=charges({service:i})
              return <button className="feeRow" key={i} onClick={()=>start(i)}>
                <Sketch i={i}/><b>{svc(i)}</b>
                <span><small>{t('Labour','सेवा')}</small>{rs(bill.labour)}</span>
                <span><small>{t('Visit','विज़िट')}</small>{rs(bill.visit)}</span>
                <strong><small>{t('Estimate','अनुमान')}</small>{rs(bill.total)}</strong>
                <ArrowUpRight size={18}/>
              </button>
            }):filtered.map((i) => (
              <div className="category" key={i} data-service={i}>
                <button className="card service" onClick={() => start(i)}>
                  <Sketch i={i} />
                  <strong>{svc(i)}</strong>
                  <small>
                    {rs(charges({service:i}).total)} {t('estimate', 'अनुमान')}
                  </small>
                </button>
                <button
                  className="heart"
                  aria-label={t('Save ', 'सहेजें ') + svc(i)}
                  aria-pressed={saved.includes(i)}
                  onClick={() => favorite(i)}
                >
                  <Heart
                    size={16}
                    fill={saved.includes(i) ? 'currentColor' : 'none'}
                  />
                </button>
              </div>
            ))}
          </div>
          {!filtered.length && (
            <div className="card panel center">
              {scope === 'saved'
                ? t(
                    'Use the heart on a service to save it here.',
                    'सेवा को सहेजने के लिए दिल दबाएँ।',
                  )
                : t(
                    'No match. Try “tap”, “fan” or “office”.',
                    'नल या पंखा खोजें।',
                  )}
            </div>
          )}
        </section>
        {!query && scope === 'all' && <CostStudio t={t} hi={hi} begin={start} />}
        <footer>
          <Logo />
          <small>{subtitle}</small>
        </footer>
      </main>
      {modal && (
        <Dialog key={modal} title={titles[modal]} close={() => open('')}>
          {modal === 'film' && <FilmCredits t={t} motion={filmMotion} />}
          {modal === 'palette' && (
            <div className="stack">
              {[
                ['evening', t('Midnight blue', 'गहरा नीला')],
                ['garden', t('Heritage green', 'हरा आँगन')],
              ].map(([key, label]) => (
                <button
                  key={key}
                  className={'swatch ' + key}
                  aria-pressed={look === key}
                  onClick={() => {
                    changeLook(key)
                    open('')
                  }}
                >
                  <span>
                    {label} {look === key && <CheckCircle2 size={17} />}
                  </span>
                  <img alt="" src={poster} />
                </button>
              ))}
              <small>
                {t(
                  'Saved on this browser.',
                  'चुनाव इस ब्राउज़र में सहेजा जाएगा।',
                )}
              </small>
            </div>
          )}
          {modal === 'verifyInfo' && (
            <div className="stack">
              <p>
                {t(
                  'In this demo, each worker lists their skills and a sample training certificate. A cooperative admin reviews the profile before the worker can go online.',
                  'इस डेमो में सेवाकर्मी अपना कौशल और नमूना प्रशिक्षण प्रमाणपत्र दर्ज करते हैं। ऑनलाइन आने से पहले सहकारी प्रबंधक प्रोफ़ाइल की जाँच करते हैं।',
                )}
              </p>
              <p>
                {t(
                  'All profiles are fictional. No real identity or background checks take place.',
                  'सभी प्रोफ़ाइल काल्पनिक हैं। असली पहचान या पृष्ठभूमि की जाँच नहीं होती।',
                )}
              </p>
            </div>
          )}
          {modal === 'filter' && (
            <div className="stack">
              <label>
                {t('Show services', 'सेवाएँ दिखाएँ')}
                <select value={scope} onChange={e => setScope(e.target.value)}>
                  <option value="all">{t('All', 'सभी')}</option>
                  <option value="saved">{t('Saved', 'पसंदीदा')}</option>
                  <option value="budget">≤ ₹350</option>
                </select>
              </label>
              <label>
                {t('Sort by', 'क्रम चुनें')}
                <select value={order} onChange={e => setOrder(e.target.value)}>
                  <option value="default">{t('Default', 'सामान्य क्रम')}</option>
                  <option value="price">{t('Lowest price first', 'सबसे कम कीमत पहले')}</option>
                </select>
              </label>
              <button className="primary" onClick={() => open('')}>
                {t('Show results', 'परिणाम दिखाएँ')} ({filtered.length})
              </button>
            </div>
          )}
          {modal === 'pricing' && (
            <div className="stack">
              <label>
                {t('Service', 'सेवा')}
                <select value={example} onChange={e => setExample(+e.target.value)}>
                  {services.map((_, i) => <option key={i} value={i}>{svc(i)}</option>)}
                </select>
              </label>
              <PriceOptions service={example} inspection={inspection} change={setInspection} t={t} />
            </div>
          )}
          {modal === 'fair' && (
            <div className="stack">
              <p>
                {t(
                  'Auto-match checks availability and skill first. Workers with fewer jobs, a nearer area and better ratings rank higher. This is a transparent rule, not AI.',
                  'पहले सही कौशल और समय। फिर कम कार्य, नज़दीकी और बेहतर समीक्षा को प्राथमिकता। यह AI नहीं है।',
                )}
              </p>
              <p>
                {t(
                  'Demo split: up to 7% for operations and 3% for welfare. Whole-rupee remainder goes to the worker.',
                  'डेमो में अधिकतम 7% संस्था, 3% कल्याण और शेष सेवाकर्मी के लिए।',
                )}
              </p>
            </div>
          )}
          {modal === 'guide' && <Finder {...{ t, svc, start, hi }} />}
        </Dialog>
      )}
    </>
  )
}

createRoot(document.getElementById('root')).render(<App />)
