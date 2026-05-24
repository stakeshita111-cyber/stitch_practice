import Header from './components/Header'
import Hero from './components/Hero'
import RecommendedMenu from './components/RecommendedMenu'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-[#fff5ea] text-slate-900">
      <div className="max-w-xl mx-auto px-4 pb-8 relative">
        <Header />
        <main className="space-y-6">
          <Hero />
          <RecommendedMenu />
        </main>
        <Footer />
        <button className="fixed bottom-6 right-5 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-orange-500 text-white shadow-[0_20px_40px_-20px_rgba(249,115,22,0.8)] transition hover:bg-orange-600">
          <span className="text-2xl">🛒</span>
        </button>
      </div>
    </div>
  )
}

export default App
