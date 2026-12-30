import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { SunMedium } from 'lucide-react'
import { RiverFilm, FilmCredits, useFilmMotion } from './RiverFilm.jsx'
import brandIcon from './kaamviora.svg'
import './style.css'
import './brand.css'

function Logo() {
  return (
    <span className="brand" lang="en">
      <img className="brandMark" src={brandIcon} width="40" height="40" alt=""/>
      Kaam<span>Viora</span>
    </span>
  )
}

function App() {
  const [hi, setHi] = useState(false)
  const t = (en, hindi) => hi ? hindi : en
  const filmMotion = useFilmMotion()
  const credits = useRef(null)
  useEffect(() => {
    document.documentElement.lang = hi ? 'hi' : 'en'
  }, [hi])

  return (
    <>
      <header>
        <Logo />
        <button lang={hi ? 'en' : 'hi'} onClick={() => setHi(!hi)}>
          {t('हिन्दी', 'English')}
        </button>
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
          <RiverFilm t={t} motion={filmMotion} onCredits={() => credits.current.showModal()} />
        </div>
      </main>
      <dialog ref={credits} aria-labelledby="credits-title">
        <h2 id="credits-title">{t('Video settings and credits', 'वीडियो की सेटिंग और श्रेय')}</h2>
        <FilmCredits t={t} motion={filmMotion} />
        <form method="dialog">
          <button>{t('Close', 'बंद करें')}</button>
        </form>
      </dialog>
    </>
  )
}

createRoot(document.getElementById('root')).render(<App />)
