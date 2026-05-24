import React from 'react'

const Header = () => (
  <header className="relative flex items-center justify-between gap-4 px-4 py-4 mt-4 bg-white/95 backdrop-blur-xl shadow-[0_18px_45px_-30px_rgba(15,23,42,0.15)] rounded-[32px] border border-white/80">
    <button
      type="button"
      aria-label="メニュー"
      className="flex h-12 w-12 items-center justify-center rounded-[22px] bg-orange-100 text-orange-700 text-xl font-bold shadow-sm"
    >
      ≡
    </button>
    <div className="absolute inset-x-0 text-center pointer-events-none">
      <span className="text-lg font-bold tracking-[0.12em] text-slate-900">TACO TRUCK</span>
    </div>
    <div className="h-12 w-12" />
  </header>
)

export default Header
