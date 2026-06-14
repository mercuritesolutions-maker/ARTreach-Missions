import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ARTWORKS } from '../data';
import { Artwork } from '../types';
import { Focus, Eye, Sparkles, X, Palette, Calendar, Layers, Download } from 'lucide-react';

export default function GalleryView() {
  const [selectedArtwork, setSelectedArtwork] = useState<Artwork | null>(null);
  const [activeFilter, setActiveFilter] = useState<'all' | 'student' | 'outreach' | 'workshop'>('all');

  const filters: { key: 'all' | 'student' | 'outreach' | 'workshop'; label: string }[] = [
    { key: 'all', label: 'All Artifacts' },
    { key: 'student', label: 'Student Showpieces' },
    { key: 'outreach', label: 'Outreach & Missions' },
    { key: 'workshop', label: 'Workshop Narratives' }
  ];

  const filteredArtworks = activeFilter === 'all'
    ? ARTWORKS
    : ARTWORKS.filter(art => art.category === activeFilter);

  return (
    <div id="gallery_view_wrapper" className="space-y-16 pb-16">
      
      {/* Editorial Header Block */}
      <section id="gallery_header" className="relative bg-cream-dark/30 py-20 border-b border-cream-dark/50 overflow-hidden text-left">
        <div className="absolute inset-0 bg-gradient-to-r from-cream-base/90 to-cream-light/40 z-0" />
        <div className="absolute -top-16 -right-16 w-80 h-80 rounded-full bg-maroon-base/5 blur-3xl z-0" />
        
        <div className="max-w-4xl mx-auto px-4 relative z-10 space-y-4">
          <p className="text-xs font-mono uppercase tracking-widest text-[#4E5D45]">
            Virtual Gallery Exhibitions
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight text-neutral-900 leading-tight">
            The Permanent Archive
          </h1>
          <p className="font-sans text-neutral-600 font-light text-base sm:text-lg max-w-2xl leading-relaxed">
            Every canvas, brushstroke, and collage represents physical hope, grit, and the delicate creative voices of Cavite’s young visual pioneers.
          </p>
        </div>
      </section>

      {/* Filter Navigation */}
      <section id="gallery_filters_selector" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-2 border-b border-cream-dark pb-6">
          {filters.map((fil) => (
            <button
              key={fil.key}
              id={`gallery_filter_btn_${fil.key}`}
              onClick={() => setActiveFilter(fil.key)}
              className={`px-4 py-2 text-xs font-sans font-medium tracking-wide rounded-full transition-all border ${
                activeFilter === fil.key
                  ? 'bg-maroon-base border-maroon-dark text-cream-base shadow-sm font-semibold'
                  : 'bg-cream-light border-cream-dark text-neutral-600 hover:border-[#DFBA73] hover:text-neutral-950'
              }`}
            >
              {fil.label}
            </button>
          ))}
        </div>
      </section>

      {/* Grid Masonry Layout of Student Artwork */}
      <section id="gallery_grid_display" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
          <AnimatePresence mode="popLayout">
            {filteredArtworks.map((art) => (
              <motion.div
                key={art.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group cursor-pointer bg-cream-light p-3 rounded-xl border border-cream-dark shadow-sm hover:shadow-lg transition-all duration-300"
                onClick={() => setSelectedArtwork(art)}
              >
                <div className="aspect-[4/5] rounded-lg overflow-hidden relative bg-neutral-100 border border-cream-dark/50">
                  <img
                    src={art.image}
                    alt={art.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  
                  {/* Category Stamp */}
                  <div className="absolute top-3 left-3 bg-neutral-900/80 text-gold-cream text-[9px] font-mono tracking-widest uppercase py-1 px-2.5 rounded border border-gold-dark/30 z-10">
                    {art.category}
                  </div>

                  <div className="absolute inset-0 bg-neutral-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="w-10 h-10 rounded-full bg-[#FAF7F2] text-neutral-800 flex items-center justify-center shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                      <Eye className="w-5 h-5 text-maroon-base" />
                    </div>
                  </div>
                </div>

                <div className="mt-4 space-y-1">
                  <p className="text-xs font-mono text-neutral-400 uppercase tracking-widest">{art.medium}</p>
                  <h3 className="font-serif text-lg font-bold text-neutral-900 tracking-wide line-clamp-1">{art.title}</h3>
                  <p className="text-xs font-sans text-neutral-600 font-light">
                    Artist: <span className="font-semibold text-maroon-base">{art.artist}</span> • {art.year}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* Interactive Lightbox Overlay Modal */}
      <AnimatePresence>
        {selectedArtwork && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
            
            {/* Modal Container */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 15 }}
              transition={{ duration: 0.25 }}
              className="bg-[#1C1F1A] text-cream-base w-full max-w-4xl rounded-2xl overflow-hidden border border-gold-dark/40 shadow-2xl text-left relative grid grid-cols-1 md:grid-cols-12"
            >
              
              {/* Close Button shortcut label */}
              <button
                id="lightbox_close_btn"
                onClick={() => setSelectedArtwork(null)}
                className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-black/50 hover:bg-black/80 flex items-center justify-center text-[#FDFBF7] transition-all cursor-pointer focus:outline-none"
                aria-label="Close exhibition modal"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Left Column: Visual framing */}
              <div className="md:col-span-7 bg-neutral-950 flex items-center justify-center relative min-h-[320px] max-h-[80vh]">
                <img
                  src={selectedArtwork.image}
                  alt={selectedArtwork.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain max-h-[75vh]"
                />
              </div>

              {/* Right Column: Institutional curating card */}
              <div className="md:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-6 relative">
                {/* Background decorative signature logo */}
                <div className="absolute bottom-4 right-4 opacity-[0.03] text-gold-cream pointer-events-none">
                  <Palette className="w-48 h-48" />
                </div>

                <div className="space-y-4">
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono text-gold-cream border border-[#DFBA73]/30 py-1 px-2 rounded uppercase tracking-widest bg-maroon-base/10 inline-block">
                      {selectedArtwork.category} EXHIBIT
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-[#FAF7F2] pt-1">
                      {selectedArtwork.title}
                    </h3>
                  </div>

                  {/* Curator Meta Stats */}
                  <div className="divide-y divide-neutral-800 text-xs font-mono py-2">
                    <p className="py-2.5 flex items-center justify-between text-neutral-300">
                      <span className="text-neutral-500">CREATIVE PAINTER</span>
                      <span className="font-sans font-semibold text-gold-cream">{selectedArtwork.artist}</span>
                    </p>
                    <p className="py-2.5 flex items-center justify-between text-neutral-300">
                      <span className="text-neutral-500">EXHIBIT YEAR</span>
                      <span>{selectedArtwork.year}</span>
                    </p>
                    <p className="py-2.5 flex items-center justify-between text-neutral-300">
                      <span className="text-neutral-500">TECHNICAL MEDIUM</span>
                      <span>{selectedArtwork.medium}</span>
                    </p>
                  </div>

                  <p className="text-xs sm:text-sm text-neutral-400 font-sans font-light leading-relaxed">
                    {selectedArtwork.description}
                  </p>
                </div>

                {/* Direct Action triggers inside curating sheet */}
                <div className="pt-6 border-t border-neutral-800 space-y-3">
                  <button
                    onClick={() => {
                      alert('Download mock pipeline secured. In real terms, this saves a high-res preservation copy to files.');
                    }}
                    className="w-full py-2.5 bg-neutral-900 hover:bg-neutral-800 text-gold-cream border border-gold-dark/30 rounded text-xs font-mono uppercase tracking-wider font-semibold transition-all flex items-center justify-center gap-1.5"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download Reference copy</span>
                  </button>
                  
                  <div className="text-center">
                    <p className="text-[9px] font-mono text-neutral-500 uppercase tracking-widest">
                      Silang, Cavite Permanent Visual Archive
                    </p>
                  </div>
                </div>

              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
