import React, { useState } from 'react'
import {serviceMatches} from './intent.js'
import {dangerPattern,sensitivePattern} from './ai-guide.js'
import {charges,visitFee} from './catalog.js'
import { services } from './catalog.js'
import { Mic } from 'lucide-react'
export function Finder({ t, svc, start, hi }) {
  const [input, update] = useState('')
  const danger=dangerPattern.test(input)
  const privateText=sensitivePattern.test(input)
  const result=danger||privateText ? [] : serviceMatches(input)
  const rows=result.length?result:services.map((_,i)=>i)
  return (
    <div className="stack finderPick">
      <label>
        {t('Describe a household problem', 'घर की समस्या लिखें')}
        <input
          value={input} autoComplete="off" autoFocus
          onKeyDown={e=>{
            if(e.key==='Enter' && !e.nativeEvent.isComposing && result.length===1) {
              e.preventDefault()
              start(result[0])
            }
          }}
          maxLength={120}
          onChange={(e) => update(e.target.value)}
          placeholder={t('My kitchen tap is dripping', 'नल से पानी टपक रहा है')}
        />
      </label>
      <div className="finderSamples">
        {[t('AC not cooling','एसी ठंडा नहीं कर रहा'),t('Leaking tap','नल टपक रहा है'),t('Fan stopped','पंखा बंद है')].map(q=>
          <button key={q} type="button" onClick={()=>update(q)}>{q}</button>)}
        {input && <button type="button" onClick={()=>update('')}>{t('Clear','हटाएँ')}</button>}
      </div>
      <details className="sampleSpeech">
        <summary>
          <Mic size={16} /> {t('Voice search • demo', 'वॉइस सर्च • डेमो')}
        </summary>
        <small>
          {t(
            'Speech recognition unavailable. Try a sample transcript. The microphone stays off.',
            'आवाज़ पहचान उपलब्ध नहीं। नमूना वाक्य चुनें। माइक्रोफ़ोन बंद रहेगा।',
          )}
        </small>
        {[
          'My kitchen tap is dripping',
          'My AC is not cooling',
          'पंखा खराब है',
          'नल टपक रहा है',
        ].map((s) => (
          <button key={s} onClick={() => update(s)}>
            {s}
          </button>
        ))}
      </details>
      <div role="status" aria-live="polite">
        {danger ? t('For immediate danger in India, call 112. This demo cannot dispatch help.','भारत में तत्काल खतरा हो तो 112 पर कॉल करें। यह डेमो सहायता नहीं भेज सकता।') :
          privateText ? t('Remove personal details and codes.','निजी जानकारी और कोड हटा दें।') :
          !input.trim() ? t('Describe the problem or choose a service below.','समस्या लिखें या नीचे से सेवा चुनें।') :
          result.length===1?t('Suggested service · review before booking','सुझाई गई सेवा · बुकिंग से पहले जाँचें') :
          result.length?t('Which service do you need first?','पहले कौन-सी सेवा चाहिए?'):
          t('No clear match. Choose below.','स्पष्ट सुझाव नहीं मिला। नीचे से सेवा चुनें।')}
      </div>
      {!danger && !privateText && <>
        <p className="finderHint">{t('Each estimate includes a ₹'+visitFee+' visit. Inspection alone costs ₹'+visitFee+'. Parts and materials are extra only with your approval after inspection.',
          'हर अनुमान में ₹'+visitFee+' विज़िट शुल्क शामिल है। केवल जाँच का खर्च ₹'+visitFee+' है। पुर्ज़ों और सामग्री का अतिरिक्त खर्च जाँच के बाद आपकी मंज़ूरी से ही जुड़ेगा।')}</p>
        {rows.map(i=>{
          const {labour,visit,base}=charges({service:i})
          return <button type="button" key={i} className="choice" onClick={()=>start(i)}>
            <span>{svc(i)}<small>{services[i][hi?4:3]}</small>
              <small>{t('1 hour','1 घंटा')} ₹{labour} + {t('visit','विज़िट')} ₹{visit}</small></span>
            <b>{t('Est.','अनुमान')} ₹{base} →</b>
          </button>
        })}
      </>}
    </div>
  )
}
