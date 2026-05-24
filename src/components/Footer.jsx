import React from 'react'

const Footer = () => (
  <footer id="contact" className="mt-8 rounded-[32px] bg-[#333] px-5 py-6 text-white shadow-[0_20px_50px_-35px_rgba(0,0,0,0.5)]">
    <div className="mx-auto max-w-xl space-y-5">
      <div className="flex flex-col gap-3 text-center md:flex-row md:items-center md:justify-between md:text-left">
        <p className="text-sm uppercase tracking-[0.3em] text-orange-300">Follow</p>
        <div className="flex flex-wrap justify-center gap-3 text-sm font-medium">
          <a href="#instagram" className="rounded-full bg-white/10 px-4 py-2 transition hover:bg-white/15">INSTAGRAM</a>
          <a href="#facebook" className="rounded-full bg-white/10 px-4 py-2 transition hover:bg-white/15">FACEBOOK</a>
          <a href="#contact" className="rounded-full bg-white/10 px-4 py-2 transition hover:bg-white/15">CONTACT</a>
        </div>
      </div>
      <div className="border-t border-white/10 pt-4 text-center text-sm text-slate-300">
        <p>© 2024 TACO TRUCK</p>
      </div>
    </div>
  </footer>
)

export default Footer
