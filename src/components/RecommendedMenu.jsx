import React from 'react'

const RecommendedMenu = () => {
  const menus = [
    {
      name: 'スパイシービーフフィエスタ',
      description: 'ピリ辛ビーフとアボカドが溶け合う人気メニュー',
      badge: 'SPICY',
      price: '550円',
      img: 'https://images.unsplash.com/photo-1599974579688-8dbdd335c77f?auto=format&fit=crop&w=300&q=80',
    },
    {
      name: 'アボカドチキン',
      description: 'まろやかなアボカドソースとジューシーチキン',
      badge: 'BEST SELLER',
      price: '500円',
      img: 'https://images.unsplash.com/photo-1604467707321-70d5ac41dda0?auto=format&fit=crop&w=300&q=80',
    },
    {
      name: 'ベジー・レインボー',
      description: '彩り野菜たっぷりのヘルシータコス',
      badge: 'VEGAN',
      price: '480円',
      img: 'https://images.unsplash.com/photo-1624300664928-cda4934407e8?auto=format&fit=crop&w=300&q=80',
    },
  ]

  return (
    <section id="menu" className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-orange-600">Recommended</p>
          <h2 className="text-2xl font-bold text-slate-900">RECOMMENDED</h2>
        </div>
        <a href="#menu" className="text-sm font-semibold text-orange-600 transition hover:text-orange-700">
          VIEW ALL
        </a>
      </div>
      <div className="space-y-4">
        {menus.map((item, index) => (
          <article
            key={index}
            className="flex flex-col gap-4 rounded-[28px] bg-white p-4 shadow-[0_18px_45px_-28px_rgba(249,115,22,0.35)]"
          >
            <div className="flex h-40 w-full items-center justify-center overflow-hidden rounded-[24px] bg-orange-50">
              <img src={item.img} alt={item.name} className="h-full w-full object-cover" />
            </div>
            <div className="flex flex-1 flex-col justify-between">
              <div>
                <div className="mb-2 flex items-center gap-2">
                  <h3 className="text-lg font-semibold text-slate-900">{item.name}</h3>
                  <span className="rounded-full bg-orange-100 px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-orange-700">
                    {item.badge}
                  </span>
                </div>
                <p className="text-sm leading-5 text-slate-600">{item.description}</p>
              </div>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-lg font-bold text-slate-900">{item.price}</span>
                <button className="rounded-full bg-orange-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-orange-600">
                  Add
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
      <section className="rounded-[32px] bg-orange-500 p-6 text-white shadow-[0_20px_60px_-45px_rgba(249,115,22,0.75)]">
        <div className="mb-4">
          <p className="text-xs uppercase tracking-[0.35em] text-orange-100/90">Stay connected</p>
          <h3 className="mt-3 text-2xl font-bold">NEVER MISS A BITE!</h3>
          <p className="mt-3 text-sm leading-6 text-orange-100/90">
            新着メニューや特別オファーをメールで受け取ろう。タコスが好きなあなたにピッタリの最新情報をお届けします。
          </p>
        </div>
        <form className="mt-4 flex flex-col gap-3 sm:flex-row">
          <input
            type="email"
            placeholder="Email address"
            className="min-w-0 flex-1 rounded-[24px] border border-white/30 bg-white px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:border-white focus:outline-none"
          />
          <button className="rounded-[24px] bg-white px-6 py-3 text-sm font-semibold text-orange-600 transition hover:bg-orange-50">
            JOIN
          </button>
        </form>
      </section>
    </section>
  )
}

export default RecommendedMenu
