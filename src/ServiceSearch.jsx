import React, { useState, useRef, useEffect, useId } from 'react'
import {
  Search,
  ArrowRight,
  TrendingUp,
  CornerDownLeft,
  X,
} from 'lucide-react'
import { Sketch } from './illustrations.jsx'
import { services, charges } from './catalog.js'

export function ServiceSearch({
  areaSelect,
  query,
  update,
  matches,
  start,
  t,
  svc,
  hi,
}) {
  const [expanded, show] = useState(false)
  const [active, select] = useState(-1)
  const input = useRef(null)
  const form = useRef(null)
  useEffect(() => {
    function focusSearch(event) {
      if (!(event.ctrlKey || event.metaKey) || event.altKey || event.shiftKey ||
          event.key.toLowerCase() !== 'k' || document.querySelector('dialog[open], [aria-modal="true"]') ||
          event.target.closest?.('input,textarea,select,[contenteditable]')) return
      if (!input.current?.getClientRects().length) return
      event.preventDefault()
      input.current.focus()
      input.current.select()
    }
    document.addEventListener('keydown', focusSearch)
    return () => document.removeEventListener('keydown', focusSearch)
  }, [])
  const list = useId()
  const shown = matches
  const hasResults = expanded && query.trim().length > 0
  useEffect(() => {
    if (active >= 0)
      document
        .getElementById(list + '-' + active)
        ?.scrollIntoView({ block: 'nearest' })
  }, [active, list])
  function close() {
    show(false)
    select(-1)
  }
  useEffect(() => {
    if (!expanded) return
    const outside = (e) => {
      if (!form.current?.contains(e.target)) close()
    }
    document.addEventListener('pointerdown', outside)
    return () => document.removeEventListener('pointerdown', outside)
  }, [expanded])
  function choose(i) {
    close()
    start(i)
  }
  function submit(e) {
    e.preventDefault()
    if (hasResults && active >= 0) return choose(shown[active])
    if (matches.length === 1) return choose(matches[0])
    close()
    update(query)
    input.current.blur()
    document.getElementById('services').scrollIntoView({ block: 'start' })
  }
  function keys(e) {
    if (e.key === 'Escape') {
      e.preventDefault()
      if (hasResults) close()
      else update('')
    }
    if (!shown.length || !query.trim()) return
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      show(true)
      select(
        e.key === 'ArrowDown'
          ? (active + 1) % shown.length
          : active <= 0
            ? shown.length - 1
            : active - 1,
      )
    }
  }
  return (
    <>
      <form
        ref={form}
        className="search serviceSearch"
        onSubmit={submit}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) close()
        }}
      >
        {areaSelect}
        <Search className="lens" size={20} />
        <input
          ref={input}
          aria-keyshortcuts="Control+k Meta+k"
          type="search"
          role="combobox"
          aria-expanded={hasResults}
          autoComplete="off"
          aria-label={t('Search services', 'सेवाएँ खोजें')}
          placeholder={t('Find a service', 'सेवा खोजें')}
          value={query}
          onFocus={() => show(true)}
          onClick={() => show(true)}
          onChange={(e) => {
            update(e.target.value)
            select(-1)
            show(true)
          }}
          onKeyDown={keys}
          aria-autocomplete="list"
          aria-controls={hasResults ? list : undefined}
          aria-activedescendant={
            hasResults && active >= 0 ? list + '-' + active : undefined
          }
        />
        {!query && <kbd aria-hidden="true" className="findKey">{navigator.platform.startsWith('Mac')?'⌘ K':'Ctrl K'}</kbd>}
        {query && (
          <button
            className="clearQuery"
            type="button"
            aria-label={t('Clear', 'हटाएँ')}
            onClick={() => {
              update('')
              select(-1)
              input.current.focus()
            }}
          >
            <X size={16} />
          </button>
        )}
        <button className="primary" aria-label={t('Search', 'खोजें')}>
          <span>{t('Search', 'खोजें')}</span> <ArrowRight size={18} />
        </button>
        {hasResults && (
          <div
            className="suggest"
            id={list}
            role="listbox"
            aria-label={t('Matching services', 'संबंधित सेवाएँ')}
          >
            {!shown.length && (
              <div
                className="noService"
                role="option"
                aria-disabled="true"
                aria-selected="false"
              >
                {t(
                  'No matches. Try “tap” or “fan”.',
                  'कोई परिणाम नहीं। नल या पंखा खोजें।',
                )}
              </div>
            )}
            {shown.map((i, k) => (
              <button
                key={i}
                type="button"
                id={list + '-' + k}
                role="option"
                aria-selected={active === k}
                tabIndex={-1}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => choose(i)}
              >
                <Sketch i={i} />
                <span>
                  {svc(i)}
                  <small>{services[i][hi ? 4 : 3]}</small>
                </span>
                <b>
                  ₹{charges({service:i}).total} {t('estimate', 'अनुमान')}
                </b>
                <CornerDownLeft size={15} />
              </button>
            ))}
          </div>
        )}
      </form>
      <div className="try">
        <TrendingUp size={16} />
        <span>{t('Popular', 'लोकप्रिय')}</span>
        {[1, 3, 2].map((i, k) => (
          <button key={i} onClick={() => choose(i)}>
            {
              [
                t('Leaky tap', 'टपकता नल'),
                t('AC repair', 'एसी मरम्मत'),
                t('Cleaning', 'सफ़ाई'),
              ][k]
            }
          </button>
        ))}
      </div>
    </>
  )
}
