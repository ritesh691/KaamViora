import React, { useEffect, useRef, useState } from 'react'
import { MapPin, Info } from 'lucide-react'
import film from './varanasi.webm'
import poster from './varanasi.jpg'

export function useFilmMotion() {
  const [requested, setRequested] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const preference = () => setRequested(!motion.matches)
    motion.addEventListener('change', preference)
    return () => motion.removeEventListener('change', preference)
  }, [])
  return [requested, setRequested]
}

export function RiverFilm({ t, onCredits, motion }) {
  const [requested, setRequested] = motion
  const video = useRef(null)
  useEffect(() => {
    const player = video.current
    let visible = false
    function sync() {
      if (!requested || document.hidden || !visible) player.pause()
      else {
        player.muted = true
        player.play().catch((e) => {
          if (e.name === 'NotAllowedError') setRequested(false)
        })
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
    observer.observe(player)
    document.addEventListener('visibilitychange', sync)
    return () => {
      document.removeEventListener('visibilitychange', sync)
      observer.disconnect()
      player.pause()
    }
  }, [requested, setRequested])

  return (
    <>
      <video
        ref={video}
        className="riverFilm"
        src={film}
        poster={poster}
        preload="none"
        muted
        loop
        playsInline
        aria-hidden="true"
        disablePictureInPicture
      />
      <div className="filmControls">
        <button
          type="button"
          onClick={onCredits}
          aria-haspopup="dialog"
          title={t('Video settings and credits', 'वीडियो की सेटिंग और श्रेय')}
        >
          <MapPin size={15} aria-hidden="true" />
          {t('Varanasi, Uttar Pradesh', 'वाराणसी, उत्तर प्रदेश')}
          <Info size={14} aria-hidden="true" />
        </button>
      </div>
    </>
  )
}

export function FilmCredits({ t, motion }) {
  const [requested, setRequested] = motion
  return (
    <div className="stack filmCredits">
      <label className="row">
        <input
          type="checkbox"
          checked={requested}
          onChange={(e) => setRequested(e.target.checked)}
        />
        {t('Background motion', 'बैकग्राउंड वीडियो चलाएँ')}
      </label>
      <img
        src={poster}
        alt={t(
          'Boats beside the steps of the Ganga in Varanasi',
          'वाराणसी में गंगा किनारे घाट की सीढ़ियों के पास नावें',
        )}
      />
      <p>
        <a
          href="https://commons.wikimedia.org/wiki/File:Ganges_River_in_Varanasi_by_boat.webm"
          rel="noopener noreferrer"
          target="_blank"
        >
          Ganges River in Varanasi by boat
        </a>
        <br />© Davide Mauro, 2023 · Wikimedia Commons
      </p>
      <p>
        {t(
          'This silent excerpt plays at 80% speed and fades back to the start. The framing adjusts to your screen. The clip and still image are shared under',
          'वीडियो का यह अंश बिना आवाज़ के 80% गति पर चलता है और धीरे से शुरुआत पर लौटता है। फ़्रेम स्क्रीन के हिसाब से बदलता है। वीडियो और तस्वीर का लाइसेंस है',
        )}{' '}
        <a
          href="https://creativecommons.org/licenses/by-sa/4.0/"
          rel="noopener noreferrer"
          target="_blank"
        >
          CC BY-SA 4.0
        </a>
        .
      </p>
      <small>
        {t(
          'Recorded footage. The location shown does not change your service area.',
          'यह पहले से रिकॉर्ड किया गया दृश्य है। इससे आपके चुने हुए सेवा क्षेत्र में बदलाव नहीं होता।',
        )}
      </small>
    </div>
  )
}
