"use client"
import React from 'react'
import 'flag-icons/css/flag-icons.min.css'

// Using flag-icons (npm install flag-icons). 'fis' gives squared flag.
// Render as perfect circle and scale to match the thumb size.
const FlagUK = ({ size = 40 }) => (
  <span
    className="fi fis fi-gb rounded-full overflow-hidden"
    style={{ fontSize: size }}
    aria-hidden="true"
  />
)
const FlagBD = ({ size = 40 }) => (
  <span
    className="fi fis fi-bd rounded-full overflow-hidden"
    style={{ fontSize: size }}
    aria-hidden="true"
  />
)

const LanguageSwitch = ({ lang = 'en', setLang }) => {
  const isBD = lang === 'bn'
  const toggle = () => setLang && setLang(isBD ? 'en' : 'bn')
  const onKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      toggle()
    }
  }

  return (
    <div className="ml-4">
      <button
        role="switch"
        aria-checked={isBD}
        tabIndex={0}
        onClick={toggle}
        onKeyDown={onKeyDown}
        title="Toggle language"
        type="button"
        className="relative inline-flex h-10 w-24 items-center justify-center rounded-full border border-green-500 bg-gradient-to-br from-white to-gray-50 shadow-inner ring-1 ring-green-100 hover:ring-green-200 cursor-pointer select-none transition-[box-shadow,ring,background] duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-400/40 z-50"
      >
        <div className={`absolute inset-1 rounded-full transition-colors pointer-events-none ${isBD ? 'bg-green-50' : 'bg-gray-50'}`} />
        <span className={`absolute left-3 text-[13px] font-semibold tracking-wide transition-colors pointer-events-none select-none ${!isBD ? 'text-gray-900' : 'text-gray-400'}`}>EN</span>
        <span className={`absolute right-3 text-[13px] font-semibold tracking-wide transition-colors pointer-events-none select-none ${isBD ? 'text-gray-900' : 'text-gray-400'}`}>BD</span>
        <span
          className={`absolute top-1/2 -translate-y-1/2 h-9 w-9 ${isBD ? 'left-[calc(100%-2.25rem)]' : 'left-1'} rounded-full bg-white shadow-lg border border-gray-100 flex items-center justify-center transition-all duration-300 active:scale-95 pointer-events-none`}
          aria-hidden="true"
        >
          {isBD ? <FlagBD size={30} /> : <FlagUK size={30} />}
        </span>
      </button>
    </div>
  )
}

export default LanguageSwitch


