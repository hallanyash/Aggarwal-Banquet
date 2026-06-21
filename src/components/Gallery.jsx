import { useState } from 'react'
import useInView from '../hooks/useInView'

const allImages = Array.from({ length: 14 }, (_, i) => {
  const src = i === 0 ? '/unnamed.webp' : `/unnamed%20(${i}).webp`
  const categories = [
    [0, 1, 3, 5, 10].includes(i) && 'Wedding',
    [2, 4, 6, 9, 11].includes(i) && 'Decor',
    [0, 3, 5, 7, 9, 13].includes(i) && 'Events',
    [7, 8, 12].includes(i) && 'Outdoor',
  ].filter(Boolean)
  return { src, categories }
})

const tabs = ['All', 'Wedding', 'Decor', 'Events', 'Outdoor']

export default function Gallery() {
  const [activeTab, setActiveTab] = useState('All')
  const [selected, setSelected] = useState(null)
  const [ref, inView] = useInView()

  const filtered = activeTab === 'All'
    ? allImages
    : allImages.filter((img) => img.categories.includes(activeTab))

  const getIndex = (src) => allImages.findIndex((img) => img.src === src)

  return (
    <section id="gallery" className="relative py-20 md:py-28 bg-gradient-to-b from-white to-warm overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(201,149,60,0.03)_0%,transparent_60%)]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`text-center mb-12 transition-all duration-700 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="text-gold text-xs tracking-[0.25em] uppercase mb-4 block">Memories</span>
          <h2 className="text-4xl md:text-5xl font-serif text-charcoal mb-4">Photo Gallery</h2>
          <div className="w-16 h-px bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mb-6" />
          <p className="text-charcoal/50 max-w-2xl mx-auto text-lg leading-relaxed">
            A glimpse into the celebrations and spaces at Aggarwal Banquet.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2 text-xs tracking-wider uppercase rounded-sm transition-all duration-300 ${
                activeTab === tab
                  ? 'bg-gold text-charcoal font-semibold shadow-[0_2px_12px_rgba(201,149,60,0.25)]'
                  : 'bg-white/80 border border-warm-dark/30 text-charcoal/50 hover:text-gold hover:border-gold/50 backdrop-blur-sm'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <p className="text-center text-charcoal/30 py-16 italic">No photos in this category yet.</p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
            {filtered.map((img, i) => (
              <button
                key={i}
                onClick={() => setSelected(getIndex(img.src))}
                className="group relative overflow-hidden rounded-sm cursor-pointer"
              >
                <div className="aspect-[4/3]">
                  <img
                    src={img.src}
                    alt={`Banquet ${activeTab.toLowerCase()} image`}
                    className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-400">
                  <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                    </svg>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {selected !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 animate-scale-in"
          onClick={() => setSelected(null)}
        >
          <button
            onClick={() => setSelected(null)}
            className="absolute top-6 right-6 z-10 w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white/70 hover:text-white hover:bg-white/20 transition-all"
            aria-label="Close"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation()
              setSelected(selected === 0 ? allImages.length - 1 : selected - 1)
            }}
            className="absolute left-4 z-10 w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white/70 hover:text-white hover:bg-white/20 transition-all"
            aria-label="Previous"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <img
            src={allImages[selected].src}
            alt="Gallery image"
            className="max-h-[88vh] max-w-[88vw] object-contain rounded-sm"
            onClick={(e) => e.stopPropagation()}
          />

          <button
            onClick={(e) => {
              e.stopPropagation()
              setSelected(selected === allImages.length - 1 ? 0 : selected + 1)
            }}
            className="absolute right-4 z-10 w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white/70 hover:text-white hover:bg-white/20 transition-all"
            aria-label="Next"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-white/10 backdrop-blur-sm text-white/70 text-xs px-4 py-1.5 rounded-full">
            {selected + 1} &mdash; {allImages.length}
          </div>
        </div>
      )}
    </section>
  )
}
