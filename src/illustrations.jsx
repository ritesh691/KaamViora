import React, { useId } from 'react'

// Each drawing has its own gradient IDs so that clones in a dialog or a
// filtered list still render when the original card is removed.
const palettes = [
  ['#ffe488', '#ffb322', '#da7304'],
  ['#9ae7ff', '#2797e6', '#18569d'],
  ['#8ef2d5', '#23bca3', '#087669'],
  ['#92dcff', '#4485e4', '#3555ba'],
  ['#f6bb7e', '#c77243', '#833e28'],
  ['#e0a6ff', '#9a65dd', '#6534aa'],
  ['#a7dd6a', '#58a652', '#16714d'],
  ['#ffb8ae', '#fd7b77', '#cf4653'],
]
export function Sketch({ i }) {
  const id = useId().replace(/:/g, '')
  const paint = (key) => 'url(#' + id + key + ')'
  const steel = paint('steel'),
    edge = paint('edge'),
    surface = paint('surface'),
    body = paint('body'),
    glass = paint('glass'),
    shade = paint('shade')
  const [light, mid, dark] = palettes[i]
  const ink = '#23374b'
  const line = (name, stops, vertical = false) => (
    <linearGradient
      id={id + name}
      x2={vertical ? '0%' : '100%'}
      y2={vertical ? '100%' : '0%'}
    >
      {stops.map((color, j) => (
        <stop key={j} offset={j / (stops.length - 1)} stopColor={color} />
      ))}
    </linearGradient>
  )
  const drawings = [
    <g transform="rotate(23 60 60)">
      <path d="M50 94q9 18 20 0" fill={ink} />
      <rect x="45" y="73" width="30" height="24" rx="8" fill={edge} />
      <path
        d="M44 75C44 63 28 58 28 39a32 32 0 1 1 64 0C92 58 76 63 76 75Z"
        fill={glass}
      />
      <path
        d="M53 74l-5-31q6 6 12-1 7 7 12 1l-6 31"
        fill="none"
        stroke="#b0600f"
        strokeWidth="2.4"
      />
      <path
        d="M38 36q1-13 14-19"
        stroke="white"
        strokeWidth="6"
        opacity=".86"
        fill="none"
      />
      {[76, 83, 90].map((y) => (
        <rect
          key={y}
          x="43"
          y={y}
          width="34"
          height="6.3"
          rx="3"
          fill={steel}
          transform={`rotate(-6 60 ${y})`}
        />
      ))}
    </g>,
    <g transform="rotate(33 60 57)">
      <rect x="51" y="34" width="18" height="74" rx="9" fill={edge} />
      <path
        d="M48 8a23 23 0 1 0 24 0v21l-12 7-12-7z"
        fill={steel}
        stroke="#788da3"
        strokeWidth=".8"
      />
      <path d="M40 24q0 15 15 19" fill="none" stroke="white" strokeWidth="2" />
      <rect x="48" y="51" width="24" height="58" rx="11" fill={body} />
      <rect x="47" y="51" width="26" height="7" rx="3" fill={dark} />
      {[64, 70, 76, 82].map((y) => (
        <path
          key={y}
          d={`M52 ${y}h16`}
          stroke={dark}
          opacity=".48"
          strokeWidth="2"
        />
      ))}
      <circle cx="60" cy="98" r="5" fill={ink} />
      <circle cx="60" cy="99" r="3.6" fill="#c3e9fb" />
    </g>,
    <g>
      <g transform="rotate(-9 57 60)">
        <path d="M57 21q-7 13-20 16l7 2q13-3 20-14" fill={dark} />
        <path d="M29 13h38q16 0 18 20H66l-9-10H29Z" fill={surface} />
        <rect x="26" y="12" width="10" height="13" rx="2" fill={ink} />
        <path
          d="M65 36v11Q42 56 42 70v25q0 8 9 8h34q9 0 9-8V66L81 47V36Z"
          fill={body}
        />
        <path d="M43 70q22-9 51-1v22q-24 5-51-2Z" fill="#fbfffa" />
        <path d="M67 70q1 9 10 10-9 2-10 10-2-8-10-10 8-1 10-10" fill={mid} />
        <rect x="62" y="32" width="22" height="9" rx="2" fill={edge} />
        <path
          d="M69 48Q52 58 51 63"
          fill="none"
          stroke="#fff"
          opacity=".55"
          strokeWidth="4"
        />
      </g>
      <path
        d="M22 48q0 13 13 14-13 2-13 14Q20 64 9 62q12-1 13-14M93 12q1 8 8 9-8 2-8 10-1-8-9-10 8-2 9-9"
        fill={mid}
      />
    </g>,
    <g>
      <g transform="rotate(-8 60 48)">
        <rect x="4" y="24" width="112" height="53" rx="10" fill={edge} />
        <rect x="4" y="22" width="106" height="52" rx="9" fill={steel} />
        <rect
          x="4"
          y="22"
          width="106"
          height="38"
          rx="8"
          fill={paint('white')}
        />
        <rect x="12" y="62" width="91" height="10" rx="2" fill={ink} />
        <path d="M14 65h87m-87 4h87" stroke="#94adc4" strokeWidth="1.6" />
        <path d="M48 48h16" stroke="#859bac" strokeWidth="2" />
        <circle cx="96" cy="46" r="2.5" fill="#40cbaa" />
      </g>
      {[0, 17, 34].map((x) => (
        <path
          key={x}
          d={`M${42 + x} 82q-7 6-2 11t-3 10`}
          stroke={mid}
          strokeWidth="3.4"
          opacity=".74"
          fill="none"
        />
      ))}
    </g>,
    <g transform="rotate(32 60 55)">
      <rect x="51" y="29" width="18" height="80" rx="7" fill={body} />
      <path d="M55 56v45" stroke="#ffe5a7" opacity=".52" strokeWidth="2.8" />
      <path
        d="M18 17h15l5 5h9l4-7h24q20 0 30 26L77 31l-3 10H46l-4-8h-6l-4 6H18Z"
        fill={edge}
      />
      <rect x="15" y="15" width="12" height="26" rx="2" fill={steel} />
      <path
        d="M46 23q20-14 44-1"
        stroke="white"
        strokeWidth="3"
        opacity=".55"
        fill="none"
      />
      <rect x="49" y="41" width="22" height="10" rx="2" fill={ink} />
    </g>,
    <g transform="rotate(19 60 60)">
      <path d="M80 31h19v22H60v24" stroke={ink} strokeWidth="6" fill="none" />
      <path
        d="M80 30h18v22H59v24"
        stroke="#adc3cd"
        strokeWidth="2"
        fill="none"
      />
      <rect x="19" y="15" width="72" height="32" rx="8" fill={surface} />
      <path
        d="M23 32q10-5 13 5t14-1q6-10 12-3t25-4v11q-1 6-9 6H29q-7 0-7-6"
        fill={dark}
        opacity=".47"
      />
      <rect x="49" y="67" width="22" height="39" rx="8" fill={body} />
      <rect x="46" y="65" width="28" height="7" rx="3" fill={ink} />
      <circle cx="60" cy="97" r="3.5" fill={ink} />
      <path d="M28 21h49" stroke="white" strokeWidth="3" opacity=".38" />
    </g>,
    <g>
      <path
        d="M59 76C67 42 20 58 15 23q38-2 44 36C48 34 57 11 79 3c6 32-16 36-17 60q10-32 45-35-5 35-45 35v14"
        fill={body}
      />
      <path
        d="M61 73 59 50 73 16M60 66Q46 44 28 33M60 67Q76 48 95 38"
        fill="none"
        stroke={dark}
        strokeWidth="2.1"
      />
      <path d="M29 66h62l-8 33q-24 10-46 0Z" fill={paint('clay')} />
      <rect x="25" y="62" width="70" height="12" rx="4" fill={paint('clay')} />
      <path d="M32 74h56" stroke="#853b1b" strokeWidth="2.4" opacity=".45" />
    </g>,
    <g transform="rotate(9 60 60)">
      <rect x="26" y="10" width="75" height="94" rx="7" fill={edge} />
      <rect x="21" y="10" width="73" height="94" rx="7" fill={paint('white')} />
      <rect x="25" y="16" width="22" height="13" rx="3" fill="#afbecb" />
      <rect x="68" y="16" width="21" height="13" rx="2" fill={ink} />
      <circle cx="57" cy="22" r="7" fill={edge} />
      <path d="M74 22h8" stroke={mid} strokeWidth="2.5" />
      <path d="M21 34h73" stroke="#aabac8" />
      <circle cx="57" cy="66" r="27" fill={edge} />
      <circle cx="57" cy="66" r="23" fill={body} />
      <circle cx="57" cy="66" r="19" fill={ink} />
      <path
        d="M43 63q3-9 13-11"
        fill="none"
        stroke="#d1ecff"
        strokeWidth="4"
        opacity=".68"
      />
    </g>,
  ]
  return (
    <svg
      viewBox="0 0 120 120"
      className="sketch"
      aria-hidden="true"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <defs>
        {line('body', [dark, mid, light, mid, dark])}
        {line('surface', [light, mid, dark], true)}
        {line('edge', ['#c4d7e4', '#758aa0', '#364c61', '#526a80'], true)}
        {line('white', ['#fff', '#f4f9ff', '#c6d6e6'], true)}
        {line('steel', ['#70879e', '#d3e1ea', '#fff', '#9eb5c7', '#526980'])}
        {line('clay', ['#bf6138', '#ffb388', '#eb8056', '#a74323'])}
        <radialGradient id={id + 'glass'} cx=".38" cy=".32" r=".73">
          <stop stopColor="#fffbd3" />
          <stop stopColor={light} offset=".39" />
          <stop stopColor={mid} offset=".78" />
          <stop stopColor={dark} offset="1" />
        </radialGradient>
        <radialGradient id={id + 'shade'}>
          <stop stopColor={ink} stopOpacity=".22" />
          <stop stopColor={ink} stopOpacity="0" offset="1" />
        </radialGradient>
      </defs>
      <ellipse cx="61" cy="108" rx="48" ry="8" fill={shade} />
      {drawings[i]}
    </svg>
  )
}
