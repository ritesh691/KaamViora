import React from 'react'
import {ReceiptIndianRupee} from 'lucide-react'
import {charges,visitFee} from './catalog.js'
import './pricing.css'

export function PriceOptions({service,inspection=false,change,t,disabled=false}) {
  const {labour, base} = charges({service})
  return <section className="feeOptions">
    <b><ReceiptIndianRupee size={17}/>{t('Estimate per visit','प्रति विज़िट अनुमान')}</b>
    <div role="group" aria-label={t('Work requested','सेवा का प्रकार')}>
      <button type="button" disabled={disabled} aria-pressed={!inspection} onClick={()=>change(false)}>
        {t('Service + visit','सेवा और विज़िट')}<strong>₹{base}</strong>
      </button>
      <button type="button" disabled={disabled} aria-pressed={inspection} onClick={()=>change(true)}>
        {t('Inspection only','केवल जाँच')}<strong>₹{visitFee}</strong>
      </button>
    </div>
    {inspection ? <p>{t('The worker visits and assesses the job. No work or materials included. Book a separate service if needed.',
      'सेवाकर्मी आकर केवल जाँच करेंगे। काम और सामग्री शामिल नहीं हैं। ज़रूरत पड़ने पर सेवा अलग से बुक करें।')}</p> :
      <p>{t('₹'+labour+' for one hour of work + ₹'+visitFee+' for the visit and inspection. If only an inspection takes place, you pay ₹'+visitFee+'.',
        'एक घंटे की सेवा ₹'+labour+' और आने व जाँच करने का शुल्क ₹'+visitFee+' है। केवल जाँच होने पर कुल शुल्क ₹'+visitFee+' है।')}</p>}
    {!inspection && <ExtraNote t={t}/>}
  </section>
}

export function ExtraNote({t}) {
  return <p className="extraNote">{t('Parts and materials cost extra. After inspection, the worker shares an estimate. Only items you approve are added to the bill.',
    'पुर्ज़ों और सामग्री का खर्च अलग है। जाँच के बाद सेवाकर्मी अनुमान बताएँगे। केवल आपकी मंज़ूरी से यह खर्च बिल में जुड़ेगा।')}</p>
}
