
import { useEffect, useState } from 'react'
import './App.css'

const logoImages = [
  '/ANSI.png',
  '/TUV.png',
  '/qualic.jpg',
  '/RU.png',
  '/gov.png',
  '/rapi.png',
]

function App() {
  const [startIndex, setStartIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setStartIndex((prev) => (prev + 1) % logoImages.length)
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  const visibleLogos = []
  const visibleCount = Math.min(6, logoImages.length)

  for (let i = 0; i < visibleCount; i += 1) {
    visibleLogos.push(logoImages[(startIndex + i) % logoImages.length])
  }

  return (
    <div className="font-sans bg-[#ffffff] text-[#111827] min-h-screen flex flex-col">
      {/* Header with logo (white) and contact info (purple) on one line */}
      <header className="flex items-center ml-40 mr-40 bg-white shadow-sm">
        <div className="flex items-center px-6 py-2 md:px-8 md:py-3">
          <img src="/rapid-logo.jpg" alt="Rapid" className="h-10 w-auto md:h-11" />
        </div>
        <div className="ml-auto bg-[#3E4095] text-white text-[10px] md:text-xs">
          <div className="flex flex-wrap items-center justify-end gap-x-4 gap-y-1 px-4 py-2 md:px-6 md:py-3">
            <div className="flex items-center gap-1">
              <span className="font-semibold">Domestic</span>
              <span>|</span>
              <span>+91 9654292965</span>
              <span className="hidden sm:inline">| mail@rapidcoat.com</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="font-semibold">International</span>
              <span>|</span>
              <span>+91 9654292970</span>
              <span className="hidden sm:inline">| exports@rapidcoat.com</span>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 bg-white">
        {/* Hero banner image */}
        <section>
          <img
            src="/banner.png"
            alt="Rapid team banner"
            className="w-full h-[320px] md:h-[380px] object-cover"
          />
        </section>

        {/* Our Business Units section */}
        <section className="bg-[#FFFAF6] pb-16 pt-14">
          <div className="mx-auto max-w-5xl px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-semibold text-[#111827]">
              Our Business Units
            </h2>
            <div className="mt-3 mb-6 flex items-center justify-center">
              <span className="h-[2px] w-12 bg-[#e63946]" />
              <span className="mx-1 h-2 w-2 rounded-full bg-[#e63946]" />
              <span className="h-[2px] w-12 bg-[#e63946]" />
            </div>
            <p className="text-sm md:text-base text-[#111827]">
              You can learn more about our business units by exploring the section below:
            </p>

            <div className="mt-10 grid gap-8 md:grid-cols-3">
              {/* Card 1 */}
              <article className="flex flex-col overflow-hidden border border-[#f2e2c2] bg-white shadow-sm">
                <img
                  src="/img1 (3).png"
                  alt="Powder coatings"
                  className="h-52 w-full object-cover"
                />
                <div className="flex flex-1 flex-col px-6 py-6">
                  <h3 className="text-xl font-semibold text-[#111827]">Powder Coatings</h3>
                  <p className="mt-2 text-sm text-[#4b5563]">
                    For indoor & outdoor applications
                  </p>
                  <div className="mt-8 flex justify-center">
                    <button className="rounded-full bg-[#ffd500] px-8 py-2 text-xs font-semibold tracking-wide text-[#111827] shadow-sm hover:bg-[#ffcd00]">
                      VIEW MORE
                    </button>
                  </div>
                </div>
              </article>

              {/* Card 2 */}
              <article className="flex flex-col overflow-hidden border border-[#f2e2c2] bg-white shadow-sm">
                <img
                  src="/img1 (2).png"
                  alt="Plastic masterbatches"
                  className="h-52 w-full object-cover"
                />
                <div className="flex flex-1 flex-col px-6 py-6">
                  <h3 className="text-xl font-semibold text-[#111827]">Plastic Masterbatches</h3>
                  <p className="mt-2 text-sm text-[#4b5563]">
                    For plastic manufacturing industries
                  </p>
                  <div className="mt-8 flex justify-center">
                    <button className="rounded-full bg-[#ffd500] px-8 py-2 text-xs font-semibold tracking-wide text-[#111827] shadow-sm hover:bg-[#ffcd00]">
                      VIEW MORE
                    </button>
                  </div>
                </div>
              </article>

              {/* Card 3 */}
              <article className="flex flex-col overflow-hidden border border-[#f2e2c2] bg-white shadow-sm">
                <img
                  src="/img1 (1).png"
                  alt="Adhesive powders"
                  className="h-52 w-full object-cover"
                />
                <div className="flex flex-1 flex-col px-6 py-6">
                  <h3 className="text-xl font-semibold text-[#111827]">Adhesive Powders</h3>
                  <p className="mt-2 text-sm text-[#4b5563]">
                    For industrial applications
                  </p>
                  <div className="mt-8 flex justify-center">
                    <button className="rounded-full bg-[#ffd500] px-8 py-2 text-xs font-semibold tracking-wide text-[#111827] shadow-sm hover:bg-[#ffcd00]">
                      VIEW MORE
                    </button>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Moving circular logo section */}
        <section className="bg-[#f5f5f7] py-10">
          <div className="mx-auto flex max-w-5xl flex-col items-center px-4">
            <div className="overflow-hidden" style={{ width: `${visibleCount * 180}px` }}>
              <div className="flex items-center justify-center gap-6">
                {visibleLogos.map((src, index) => (
                  <div
                    key={`${src}-${index}`}
                    className="flex h-40 w-40 flex-shrink-0 items-center justify-center rounded-full bg-white shadow-md"
                  >
                    <img
                      src={src}
                      alt="Certification logo"
                      className="max-h-[75%] max-w-[75%] object-contain"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Footer section */}
        <footer className="bg-[#111111] py-8 text-white">
          <div className="mx-auto max-w-5xl px-4">
            <div className="grid grid-cols-3 gap-8 border-b border-gray-700 pb-6">
              <div className="flex flex-col gap-2 text-sm text-white">
                <span>Pinturas en polvo</span>
                <span>Revestimientos em Pó</span>
              </div>
              <div className="flex flex-col gap-2 text-sm text-white">
                <span>Recubrimientos en polvo</span>
                <span>Revêtements en poudre</span>
              </div>
              <div className="flex flex-col gap-2 text-sm text-white">
                <span>Порошковые покрытия</span>
                <span>Powder Coatings</span>
              </div>
            </div>
            <div className="pt-4 text-left text-sm text-white">
              Copyright © 2020 Rapid Engineering Co. Pvt. Ltd.
            </div>
          </div>
        </footer>
      </main>
    </div>
  )
}

export default App
