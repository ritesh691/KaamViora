import React,{useState,useEffect} from 'react'
import {Sun,Moon} from 'lucide-react'
import './extended.css'
export function Theme({t}){
  const [dark,choose]=useState(()=>localStorage.kvColour==='night')
  useEffect(()=>{
    document.documentElement.classList.toggle('kvNight',dark)
    localStorage.kvColour=dark?'night':'day'
  },[dark])
  return <button type="button" className="kvTheme" aria-label={t('Dark mode','डार्क मोड')} aria-pressed={dark} onClick={()=>choose(!dark)}>
    {dark?<Sun size={18}/>:<Moon size={18}/>}</button>
}
