import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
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

  const subtitle = t(
    'Synthetic demo • No real dispatch, payment or GPS',
    'केवल अभ्यास के लिए • वास्तविक सेवा, भुगतान या GPS उपलब्ध नहीं हैं।',
  )
  const titles = {
    verifyInfo: t('Worker verification', 'सेवाकर्मी सत्यापन'),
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
        <footer>
          <Logo />
          <small>{subtitle}</small>
        </footer>
      </main>
      {modal && (
        <Dialog title={titles[modal]} close={() => open('')}>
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
          {modal === 'pricing' && (
            <p>
              {t(
                'The estimate includes one hour of service and the ₹50 visit fee. Inspection alone costs ₹50.',
                'अनुमान में एक घंटे की सेवा और ₹50 का विज़िट शुल्क शामिल है। केवल जाँच का शुल्क ₹50 है।',
              )}
            </p>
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
          {modal === 'guide' && (
            <p>
              {t(
                'If you know the repair you need, choose service and a visit. If you need a diagnosis first, choose inspection only.',
                'अगर आपको पता है कि क्या ठीक कराना है, तो सेवा और विज़िट चुनें। अगर पहले जाँच की ज़रूरत है, तो केवल निरीक्षण चुनें।',
              )}
            </p>
          )}
        </Dialog>
      )}
    </>
  )
}

createRoot(document.getElementById('root')).render(<App />)
