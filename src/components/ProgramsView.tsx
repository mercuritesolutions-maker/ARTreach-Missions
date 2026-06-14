import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PROGRAMS } from '../data';
import { ActivePage, Program } from '../types';
import { BookOpen, Calendar, Users, ArrowRight, ShieldCheck, CheckCircle } from 'lucide-react';

interface ProgramsViewProps {
  setActivePage: (page: ActivePage) => void;
}

export default function ProgramsView({ setActivePage }: ProgramsViewProps) {
  const [selectedProgram, setSelectedProgram] = useState<Program | null>(null);

  // Categorize
  const categories = [
    { key: 'all', label: 'All Curriculums' },
    { key: 'painting', label: 'Academia Painting' },
    { key: 'youth', label: 'Grassroots Youth' },
    { key: 'mixed-media', label: 'Eco & Upcycling' },
    { key: 'community', label: 'Traveling Outreaches' }
  ];

  const [activeCategory, setActiveCategory] = useState('all');

  const filteredPrograms = activeCategory === 'all'
    ? PROGRAMS
    : PROGRAMS.filter(p => p.category === activeCategory);

  return (
    <div id="programs_view_wrapper" className="space-y-16 pb-16">
      
      {/* Editorial Header Block */}
      <section id="programs_header" className="relative bg-cream-dark/30 py-20 border-b border-cream-dark/50 overflow-hidden text-left">
        <div className="absolute inset-0 bg-gradient-to-r from-cream-base/90 to-cream-light/40 z-0" />
        <div className="absolute -top-16 -right-16 w-80 h-80 rounded-full bg-olive-light/5 blur-3xl z-0" />
        
        <div className="max-w-4xl mx-auto px-4 relative z-10 space-y-4">
          <p className="text-xs font-mono uppercase tracking-widest text-maroon-base">
            Academic Silabus & Teaching Platforms
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight text-neutral-900 leading-tight">
            Curriculums Built to Empower
          </h1>
          <p className="font-sans text-neutral-600 font-light text-base sm:text-lg max-w-2xl leading-relaxed">
            Every course offered by ARTreach Missions Inc. is carefully structured around traditional art theories, technical skills, and local Cavite cultural identities.
          </p>
        </div>
      </section>

      {/* Filter Menu Bar */}
      <section id="programs_filter_menu" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-2 border-b border-cream-dark pb-6">
          {categories.map((cat) => (
            <button
              key={cat.key}
              id={`filter_btn_${cat.key}`}
              onClick={() => setActiveCategory(cat.key)}
              className={`px-4 py-2 text-xs font-sans font-medium tracking-wide rounded-full transition-all border ${
                activeCategory === cat.key
                  ? 'bg-maroon-base border-maroon-dark text-cream-base shadow-sm'
                  : 'bg-cream-light border-cream-dark text-neutral-600 hover:border-[#DFBA73] hover:text-neutral-950'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* Main Grid display detailing programs */}
      <section id="programs_grid" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-left">
          {filteredPrograms.map((prog) => (
            <div 
              key={prog.id}
              className="bg-cream-light rounded-2xl border border-cream-dark/65 overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Visual Header portion */}
                <div className="aspect-[16/9] relative overflow-hidden bg-neutral-200">
                  <img
                    src={prog.image}
                    alt={prog.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/70 to-transparent flex flex-col justify-end p-6" />
                  
                  <div className="absolute top-4 left-4 bg-maroon-base text-cream-base px-3 py-1 rounded text-[9px] font-mono tracking-widest uppercase border border-gold-cream/20">
                    {prog.category}
                  </div>
                  
                  <div className="absolute bottom-4 left-6 text-cream-base">
                    <h3 className="font-serif text-xl sm:text-2xl font-bold tracking-wide text-[#FDFBF7] drop-shadow-sm">
                      {prog.title}
                    </h3>
                  </div>
                </div>

                {/* Substantive program description lists */}
                <div className="p-6 sm:p-8 space-y-6">
                  {/* Basic Specifications Indicators */}
                  <div className="grid grid-cols-2 gap-4 bg-[#FAF7F2] p-4 rounded-xl border border-cream-dark text-xs font-mono text-neutral-500">
                    <div className="space-y-1">
                      <span className="text-[10px] uppercase tracking-wider block text-neutral-400">DURATION</span>
                      <p className="font-semibold text-neutral-800 flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-maroon-base" /> {prog.duration}
                      </p>
                    </div>
                    <div className="space-y-1">
                      <span className="text-[10px] uppercase tracking-wider block text-neutral-400">BENEFICIARIES</span>
                      <p className="font-semibold text-neutral-800 flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5 text-[#607954]" /> {prog.audience}
                      </p>
                    </div>
                  </div>

                  <p className="text-sm font-sans text-neutral-600 font-light leading-relaxed">
                    {prog.longDescription}
                  </p>

                  {/* Core Syllabus Snippet */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-mono text-neutral-400 uppercase tracking-widest flex items-center gap-1.5">
                      <BookOpen className="w-4 h-4 text-gold-dark" />
                      <span>COURSE MILESTONES & SKILLS</span>
                    </h4>
                    <ul className="space-y-2 text-xs sm:text-sm text-neutral-700">
                      {prog.syllabus.map((point, index) => (
                        <li key={index} className="flex items-start gap-2.5">
                          <CheckCircle className="w-4.5 h-4.5 text-[#607954] mt-0.5 shrink-0" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Bottom interaction action details */}
              <div className="p-6 sm:p-8 bg-cream-dark/20 border-t border-cream-dark flex items-center justify-between text-xs font-mono">
                <span className="text-olive-base font-semibold uppercase tracking-wider">100% Free Materials Included</span>
                <button
                  id={`program_inquire_btn_${prog.id}`}
                  onClick={() => setSelectedProgram(prog)}
                  className="px-4 py-2 bg-[#7A2E2E] hover:bg-[#8C3B3B] text-[#FDFBF7] font-semibold tracking-wider uppercase rounded shadow transition-all cursor-pointer"
                >
                  Inquire Schedule
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Extra Structural Assurance Banner */}
      <section id="programs_reassurance" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#1C1F1A] text-cream-base p-8 rounded-2xl border border-gold-dark/30 text-center space-y-4 select-none">
          <p className="text-[10px] font-mono text-gold-cream uppercase tracking-widest">
            Institutional Policy
          </p>
          <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#FDFBF7]">
            Equal Access Arts Promise
          </h3>
          <p className="font-sans text-neutral-300 font-light text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed">
            All children admitted to our studio courses in Silang receive a completely packed modular portfolio case of professional watercolor papers, heavy drawing boards, organic charcoal, dynamic oil chalk pastels, and premium water cups. We accept direct corporate donations to purchase additional storage crates.
          </p>
          <div className="pt-2">
            <button
              onClick={() => {
                setActivePage('support');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-6 py-2.5 bg-maroon-base hover:bg-maroon-light text-cream-base text-xs font-sans font-semibold tracking-widest uppercase rounded shadow transition-all duration-300 pointer inline-flex items-center gap-1.5"
            >
              <span>Sponsor a Student’s Art Box</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* Syllabus / Schedule Inquiry Modal */}
      <AnimatePresence>
        {selectedProgram && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="bg-cream-light text-neutral-900 w-full max-w-md rounded-2xl p-6 sm:p-8 relative border border-[#DFBA73] shadow-2xl text-left"
            >
              <h3 className="font-serif text-xl font-bold text-maroon-dark">
                Inquire About: {selectedProgram.title}
              </h3>
              <p className="text-xs font-mono text-[#4E5D45] uppercase tracking-wider mt-1">
                Silang, Cavite Campus • Class Admissions
              </p>

              <div className="mt-6 space-y-4">
                <p className="text-sm text-neutral-600 font-sans leading-relaxed">
                  Admissions to our courses are ongoing but prioritizes grassroots families inside the public schooling corridors of Silang. Fill in your context and we will coordinate schedule placement.
                </p>

                <form id="syllabus_inquiry_form" onSubmit={(e) => { e.preventDefault(); alert('Thank you for your interest! We will email you with schedules for this workshop soon.'); setSelectedProgram(null); }} className="space-y-3 font-sans">
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 uppercase tracking-wider mb-1">Your Name</label>
                    <input 
                      type="text" 
                      required 
                      className="w-full bg-[#FAF7F2] border border-cream-dark p-2 text-sm rounded outline-none focus:border-[#7A2E2E]"
                      placeholder="Juan Dela Cruz"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 uppercase tracking-wider mb-1">Student Age</label>
                    <input 
                      type="text" 
                      required 
                      className="w-full bg-[#FAF7F2] border border-cream-dark p-2 text-sm rounded outline-none focus:border-[#7A2E2E]"
                      placeholder="e.g. 10 years old"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 uppercase tracking-wider mb-1">Your Contact Number / Email</label>
                    <input 
                      type="text" 
                      required 
                      className="w-full bg-[#FAF7F2] border border-cream-dark p-2 text-sm rounded outline-none focus:border-[#7A2E2E]"
                      placeholder="e.g. 0917xxxxxxx / email@domain.com"
                    />
                  </div>
                  <div className="pt-4 flex gap-3">
                    <button
                      type="submit"
                      className="flex-grow py-2.5 bg-maroon-base hover:bg-maroon-light text-cream-base text-xs font-semibold tracking-wider uppercase rounded shadow cursor-pointer text-center"
                    >
                      Submit Booking request
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedProgram(null)}
                      className="px-4 py-2.5 bg-cream-dark hover:bg-cream-dark/70 text-neutral-700 text-xs font-semibold tracking-wider uppercase rounded transition-all cursor-pointer"
                    >
                      Dismiss
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
