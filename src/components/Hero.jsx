import React from 'react'

const Hero = () => (
  <section className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-orange-100 via-[#fef3e6] to-white shadow-[0_30px_80px_-50px_rgba(249,115,22,0.4)]">
    <div className="absolute -left-10 -top-10 w-36 h-36 rounded-full bg-orange-200/80 blur-2xl" />
    <div className="absolute right-0 top-10 w-28 h-28 rounded-full bg-white/70 blur-2xl" />
    <div className="overflow-hidden rounded-[32px]">
      <div className="relative">
        <img
          className="h-[320px] w-full object-cover"
          src="https://images.unsplash.com/photo-1514516870922-4bcfeb7ca12f?auto=format&fit=crop&w=1000&q=80"
          alt="Taco truck"
        />
        <span className="absolute right-4 top-4 inline-flex items-center rounded-full bg-sky-600 px-3 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white shadow-lg shadow-sky-300/40">
          OPEN NOW
        </span>
      </div>
      <div className="p-6">
        <div className="mb-4">
          <p className="text-xs uppercase tracking-[0.35em] text-orange-600">Fresh & fast</p>
          <h1 className="mt-3 text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl">
            STREET FRESH TACOS<br />ON THE MOVE
          </h1>
        </div>
        <p className="max-w-xl text-sm leading-6 text-slate-600">
          移動式タコス屋台の熱々でフレッシュな一皿を、街角でそのまま楽しもう。香り高いスパイスとジューシーな具材で満たされる時間を。
        </p>
        <button className="mt-6 inline-flex items-center gap-2 rounded-[24px] bg-orange-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-300/40 transition hover:bg-orange-600">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-lg">📍</span>
          TODAY'S LOCATION
        </button>
      </div>
    </div>
  </section>
)

export default Hero
