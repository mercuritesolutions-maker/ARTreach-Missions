import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Award, 
  Users, 
  ThumbsUp, 
  HeartHandshake, 
  Eye, 
  Sparkles, 
  ChevronLeft, 
  ChevronRight, 
  ArrowRight,
  Heart,
  Palette,
  CheckCircle,
  HelpCircle
} from 'lucide-react';
import { ActivePage } from '../types';
import { PROGRAMS, ARTWORKS, TESTIMONIALS } from '../data';

interface HomeViewProps {
  setActivePage: (page: ActivePage) => void;
}

export default function HomeView({ setActivePage }: HomeViewProps) {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  // Auto-cycles testimonials every 6 seconds unless manual click
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const prevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  return (
    <div id="home_view_container" className="space-y-16 sm:space-y-24 pb-16">
      
      {/* 1. Hero Section: Rich Deluxe Art Fine-Foundation Frame */}
      <section id="hero_section" className="relative min-h-[90vh] flex items-center justify-center pt-8 px-4 overflow-hidden">
        {/* Dynamic Editorial Background Visuals */}
        <div className="absolute inset-x-0 bottom-0 top-0 bg-gradient-to-b from-cream-light via-cream-base to-cream-dark/35 z-0" />
        
        {/* Abstract decorative floating watercolor clouds */}
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-gold-cream/10 blur-3xl" />
        <div className="absolute top-1/2 -right-32 w-128 h-128 rounded-full bg-olive-light/5 blur-3xl animate-pulse" />

        <div className="max-w-7xl mx-auto w-full z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Call to Action Text Panel */}
          <div className="lg:col-span-6 space-y-8 text-left">
            <div className="inline-flex items-center gap-2 bg-cream-dark/50 border border-gold-dark/25 py-2 px-4 rounded-full text-xs font-mono tracking-widest text-maroon-dark uppercase">
              <Sparkles className="w-3.5 h-3.5 text-gold-dark animate-spin" />
              <span>Est. 24 Years of Art Service</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-black text-neutral-900 leading-[1.1] tracking-tight">
              Honoring Children's <br />
              <span className="text-maroon-base relative inline-block">
                Creative Voices
                <svg className="absolute left-0 bottom-0 h-2 w-full text-gold-cream fill-current" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0,7 Q50,0 100,7" strokeWidth="2" fill="none" stroke="#DFBA73" />
                </svg>
              </span>
              <br />
              Through Fine Arts
            </h1>

            <p className="font-sans text-base sm:text-lg text-neutral-600 font-light leading-relaxed max-w-lg">
              We are a registered nonprofit fine-arts academy dedicated to under-resourced youth in Silang, Cavite. We believe art opens intellectual, spiritual, and professional horizons.
            </p>

            {/* Micro Dual Action triggers */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                id="hero_support_missions_btn"
                onClick={() => {
                  setActivePage('support');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-8 py-4 bg-maroon-base hover:bg-maroon-light text-cream-base font-sans font-medium tracking-wide rounded shadow-md hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer text-sm"
              >
                <span>Support Our Mission</span>
                <ArrowRight className="w-4 h-4 text-gold-cream" />
              </button>
              
              <button
                id="hero_view_workshops_btn"
                onClick={() => {
                  setActivePage('programs');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-8 py-4 bg-[#607954]/10 hover:bg-[#607954]/20 text-[#4E5D45] border border-[#607954]/30 font-sans font-medium tracking-wide rounded transition-all duration-300 text-sm"
              >
                Explore Classes
              </button>
            </div>

            {/* Tiny Trust Badges */}
            <div className="pt-4 border-t border-cream-dark flex items-center gap-6">
              <div>
                <p className="text-xs font-mono text-neutral-400 uppercase tracking-widest">Base Studio</p>
                <p className="text-sm font-sans font-semibold text-neutral-800">Silang, Cavite, PH</p>
              </div>
              <div className="w-px h-8 bg-cream-dark" />
              <div>
                <p className="text-xs font-mono text-neutral-400 uppercase tracking-widest">Active Influence</p>
                <p className="text-sm font-sans font-semibold text-neutral-800">7,000+ Students Served</p>
              </div>
            </div>
          </div>

          {/* Majestic Photo Frame Column */}
          <div className="lg:col-span-6 relative flex justify-center">
            <div className="relative w-full max-w-md aspect-[4/5] p-3 bg-cream-light rounded-2xl shadow-xl border border-cream-dark/50">
              <div className="absolute -top-3 -right-3 w-16 h-16 bg-gold-cream/40 rounded-full blur-xl z-0" />
              <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-olive-light/20 rounded-full blur-2xl z-0" />
              
              <div className="w-full h-full rounded-xl overflow-hidden relative group">
                <img
                  src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=80&w=900"
                  alt="Students creating canvas artwork in Silang Cavite workspace"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                
                {/* Micro overlay with gold borders */}
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-neutral-900/10 to-transparent flex flex-col justify-end p-6 text-cream-base" />
                
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="inline-block px-3 py-1 bg-gold-dark text-cream-base text-[10px] font-mono tracking-widest uppercase rounded mb-2">
                    Studio Photo
                  </div>
                  <h3 className="font-serif text-lg font-bold text-[#FDFBF7] tracking-wider leading-tight">
                    "Art activates self-efficacy"
                  </h3>
                  <p className="text-xs text-neutral-300 font-sans font-light">
                    Every afternoon we provide quiet sanctuary context to build skills safely.
                  </p>
                </div>
              </div>

              {/* Float badge detailing the legacy */}
              <div className="absolute -bottom-4 -right-4 bg-maroon-base text-cream-base py-3 px-5 rounded-lg shadow-xl border border-[#DFBA73]/30 flex flex-col items-center">
                <span className="font-serif text-2xl font-bold text-gold-cream">24</span>
                <span className="text-[9px] font-mono uppercase tracking-widest">Years Legacy</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 2. Legacy Stat Band Tier */}
      <section id="stats_band" className="bg-[#1C1F1A] border-y-2 border-gold-dark/30 py-10 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 divide-y md:divide-y-0 md:divide-x divide-neutral-800">
            {[
              { label: 'Consecutive Years', value: '24 Years', desc: 'Active continuous local service', icon: Award },
              { label: 'Students Graduated', value: '7,000+', desc: 'Equipped with lifetime tool kits', icon: Users },
              { label: 'Recommended Ratio', value: '100%', desc: 'Approved by Silang municipal LGUs', icon: ThumbsUp },
              { label: 'Community Audience', value: '21,000+', desc: 'Active digital & civic followers', icon: HeartHandshake }
            ].map((stat, idx) => {
              const IconComp = stat.icon;
              return (
                <div key={idx} className="flex flex-col items-center text-center px-4 pt-6 md:pt-0">
                  <div className="w-10 h-10 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center text-gold-cream mb-3">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <p className="text-3xl font-serif font-bold text-[#FDFBF7] tracking-tight">{stat.value}</p>
                  <p className="text-xs font-mono text-gold-dark uppercase tracking-widest mt-1">{stat.label}</p>
                  <p className="text-[11px] text-neutral-400 font-sans font-light mt-0.5">{stat.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Narrative "About" Preview & Mission Framework */}
      <section id="about_preview" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-5 relative order-last lg:order-first">
            <div className="relative aspect-[3/4] bg-cream-light p-2.5 rounded-xl border border-cream-dark shadow-md">
              <img
                src="https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&q=80&w=800"
                alt="Colorful art paints blending as abstract concept"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover rounded-lg"
              />
              <div className="absolute inset-0 bg-neutral-900/10 rounded-lg" />
            </div>
            
            {/* Overlay Stamp */}
            <div className="absolute top-8 left-8 bg-[#FDFBF7]/95 border border-[#DFBA73] p-4 rounded shadow-lg max-w-xs">
              <p className="font-serif italic text-sm text-maroon-dark">
                "We operate on the firm belief that art is not a decorative luxury, but a mental pillar of community expression."
              </p>
              <p className="text-[10px] font-mono text-neutral-500 uppercase tracking-wider mt-2">- Teacher Maria Esmero</p>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="text-xs font-mono text-[#4E5D45] uppercase tracking-widest flex items-center gap-2">
              <Palette className="w-4 h-4 text-maroon-base" />
              <span>Nonprofit Strategic Mission</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl text-neutral-900 font-bold tracking-tight">
              Bridging Grassroots Lives to Academic Visual Arts
            </h2>

            <p className="font-sans text-neutral-600 font-light leading-relaxed">
              Founded in 2002, **ARTreach Missions Inc.** has operated as a completely self-sustaining arts pipeline. In Silang, Cavite, countless children from rural barangays exhibit deep creative aptitude but lack materials or structure.
            </p>

            <blockquote className="border-l-4 border-[#607954] pl-4 italic text-neutral-700 font-serif my-6">
              Our mission is to establish durable art classrooms directly in high-need rural barangays, distributing quality professional materials and standard acrylic curricula completely free to local families.
            </blockquote>

            <p className="font-sans text-neutral-600 font-light leading-relaxed">
              Every student who joins a class receives their very own "ARTreach Toolbox" containing canvases, brushes, dry pastels, and premium acrylic tubes — ours to keep, theirs to paint the future.
            </p>

            <div className="pt-4">
              <button
                id="about_preview_read_story_btn"
                onClick={() => {
                  setActivePage('about');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-6 py-3 bg-neutral-900 hover:bg-neutral-800 text-cream-base font-sans text-xs tracking-wider uppercase rounded transition-all duration-300 flex items-center gap-2 cursor-pointer"
              >
                <span>Read Our Full Story</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* 4. Featured Programs Previews (3-card grid) */}
      <section id="featured_programs_preview" className="bg-[#FAF7F2] py-20 px-4 border-y border-cream-dark/50">
        <div className="max-w-7xl mx-auto space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <div className="inline-block px-3 py-1 bg-[#607954]/10 rounded text-[#4E5D45] text-xs font-mono tracking-widest uppercase">
              Curricular Platforms
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900">
              Structured Outreach Programs
            </h2>
            <p className="font-sans text-neutral-600 font-light text-sm sm:text-base">
              Explore the educational paths we curate for our students in Cavite. We adapt our studios to meet different ages and sensory outputs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PROGRAMS.slice(0, 3).map((prog) => (
              <div 
                key={prog.id}
                className="bg-cream-light rounded-xl overflow-hidden border border-cream-dark/40 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col select-none"
              >
                <div className="aspect-[16/10] overflow-hidden relative">
                  <img
                    src={prog.image}
                    alt={prog.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-[#7A2E2E] text-cream-base text-[9px] font-mono tracking-widest uppercase py-1 px-2.5 rounded">
                    {prog.category}
                  </div>
                </div>

                <div className="p-6 space-y-4 flex-grow flex flex-col justify-between text-left">
                  <div className="space-y-2">
                    <h3 className="font-serif text-lg font-bold text-neutral-900 tracking-wide line-clamp-1">{prog.title}</h3>
                    <p className="text-xs font-mono text-neutral-400 flex items-center gap-4">
                      <span>{prog.duration}</span>
                      <span>•</span>
                      <span>{prog.audience}</span>
                    </p>
                    <p className="text-xs sm:text-sm text-neutral-600 font-sans font-light line-clamp-3 leading-relaxed">
                      {prog.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-cream-dark flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-gold-dark font-semibold">Fine Art Studio</span>
                    <button
                      onClick={() => {
                        setActivePage('programs');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="text-xs font-sans font-semibold text-maroon-base hover:text-maroon-light flex items-center gap-1"
                    >
                      <span>Syllabus</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center pt-4">
            <button
              onClick={() => {
                setActivePage('programs');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-8 py-3.5 bg-maroon-base hover:bg-maroon-light text-cream-base font-sans text-xs tracking-wider uppercase rounded shadow transition-all duration-300 cursor-pointer inline-flex items-center gap-2"
            >
              <span>See Special Class Schedules</span>
              <ArrowRight className="w-4 h-4 text-gold-cream" />
            </button>
          </div>

        </div>
      </section>

      {/* 5. Student Artwork Gallery Teaser (masonry grid teaser) */}
      <section id="gallery_teaser" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6">
          <div className="text-left space-y-4 max-w-xl">
            <div className="inline-block px-3 py-1 bg-gold-dark/10 rounded text-gold-dark text-xs font-mono tracking-widest uppercase">
              Student Exhibitions
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900">
              Crowning Accomplishments
            </h2>
            <p className="font-sans text-neutral-600 font-light">
              A brief glance at selected works from the children of Silang, Cavite. We protect and record their visual thoughts in our historic permanent archive.
            </p>
          </div>
          <button
            onClick={() => {
              setActivePage('gallery');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="px-6 py-3 border border-maroon-base text-maroon-base hover:bg-maroon-base hover:text-cream-base font-sans text-xs tracking-wider uppercase rounded transition-all duration-300 flex items-center gap-2 shrink-0 cursor-pointer"
          >
            <span>Enter Full Virtual Gallery</span>
            <Eye className="w-4 h-4" />
          </button>
        </div>

        {/* 3 Artwork Teaser Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {ARTWORKS.slice(0, 3).map((art, idx) => (
            <div 
              key={art.id}
              className="group cursor-pointer bg-cream-light p-3 rounded-lg border border-cream-dark/65 shadow-sm hover:shadow-lg transition-all duration-300 select-none text-left"
              onClick={() => {
                setActivePage('gallery');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <div className="aspect-[4/5] rounded overflow-hidden relative bg-neutral-100">
                <img
                  src={art.image}
                  alt={art.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-neutral-950/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="bg-[#FAF7F2] text-neutral-900 text-xs font-mono tracking-wider uppercase py-2 px-4 rounded shadow-md">
                    View Medium Details
                  </span>
                </div>
              </div>
              
              <div className="mt-4 space-y-1">
                <p className="text-xs font-mono text-neutral-400">{art.medium}</p>
                <h3 className="font-serif text-base font-bold text-neutral-900 tracking-wide line-clamp-1">{art.title}</h3>
                <p className="text-xs font-sans text-neutral-600 font-light">
                  Painted by <span className="font-medium text-maroon-base">{art.artist}</span> • {art.year}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Testimonials/Reviews Carousel */}
      <section id="testimonials_carousel_section" className="bg-[#1C1F1A] border-y-2 border-gold-dark/40 py-24 px-4 overflow-hidden relative">
        {/* Aesthetic Fine-Art Frame borders */}
        <div className="absolute inset-4 border border-gold-dark/15 pointer-events-none rounded-lg" />
        
        <div className="max-w-4xl mx-auto relative z-10 space-y-8 text-center text-cream-base select-none">
          <div className="inline-block px-3 py-1 bg-gold-dark/20 border border-gold-dark/40 rounded text-gold-cream text-[10px] font-mono tracking-widest uppercase">
            Civic Validation & Alumni Voices
          </div>

          <h2 className="font-serif text-3xl font-bold tracking-tight text-[#FDFBF7]">
            Words from our Creative Community
          </h2>

          <div className="min-h-[220px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonial}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35, ease: 'easeInOut' }}
                className="space-y-6 max-w-2xl"
              >
                <p className="text-lg sm:text-xl font-serif font-light italic leading-relaxed text-neutral-200">
                  "{TESTIMONIALS[activeTestimonial].content}"
                </p>
                <div>
                  <h4 className="text-sm font-sans font-bold text-[#FDFBF7] tracking-wider uppercase">
                    {TESTIMONIALS[activeTestimonial].name}
                  </h4>
                  <p className="text-xs font-mono text-gold-cream tracking-wide mt-0.5">
                    {TESTIMONIALS[activeTestimonial].role} ({TESTIMONIALS[activeTestimonial].year})
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Nav Controls */}
          <div className="flex items-center justify-center gap-6 pt-4">
            <button
              onClick={prevTestimonial}
              id="testimonial_prev_btn"
              className="w-10 h-10 rounded-full border border-neutral-700 hover:border-gold-cream flex items-center justify-center text-neutral-400 hover:text-gold-cream hover:bg-neutral-900 transition-all focus:outline-none"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            
            {/* Dots */}
            <div className="flex gap-2">
              {TESTIMONIALS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveTestimonial(idx)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    idx === activeTestimonial ? 'bg-gold-cream w-6' : 'bg-neutral-700'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            <button
              onClick={nextTestimonial}
              id="testimonial_next_btn"
              className="w-10 h-10 rounded-full border border-neutral-700 hover:border-gold-cream flex items-center justify-center text-neutral-400 hover:text-gold-cream hover:bg-neutral-900 transition-all focus:outline-none"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* 7. Beautiful Action Center CTA Band */}
      <section id="support_action_band" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#FAF7F2] rounded-2xl border-art shadow-xl relative overflow-hidden py-16 px-6 sm:px-12 text-center text-neutral-900 select-none">
          {/* Aesthetic canvas paint spray pattern or absolute overlays */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-gold-cream/10 rounded-full blur-3xl z-0" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-maroon-base/5 rounded-full blur-3xl z-0" />

          <div className="max-w-2xl mx-auto space-y-6 relative z-10">
            <div className="w-12 h-12 rounded-full bg-maroon-base flex items-center justify-center text-cream-base mx-auto mb-4 border border-[#DFBA73]/30">
              <HeartHandshake className="w-6 h-6 text-gold-cream" />
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight">
              Invest in Silang's Creative Future
            </h2>

            <p className="font-sans text-neutral-600 font-light leading-relaxed text-sm sm:text-base">
              ARTreach Missions Inc. operates entirely on the pure support of citizens, corporate sponsorships, and compassionate volunteers. Your support literally buys water cups, paintbrushes, heavy drawing sheets, and traveling petrol.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-6">
              <button
                id="cta_band_donate_btn"
                onClick={() => {
                  setActivePage('support');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-8 py-4 bg-[#7A2E2E] hover:bg-[#8C3B3B] text-[#FDFBF7] font-sans text-xs tracking-widest uppercase font-bold rounded shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer flex items-center gap-2 border border-[#661D1D]/30"
              >
                <Heart className="w-4 h-4 text-gold-cream fill-gold-cream" />
                <span>Pledge or Donate</span>
              </button>

              <button
                id="cta_band_volunteer_btn"
                onClick={() => {
                  setActivePage('support');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-8 py-4 bg-transparent hover:bg-neutral-900/5 text-neutral-800 font-sans text-xs tracking-widest uppercase font-bold rounded border border-neutral-300 transition-all duration-300 cursor-pointer"
              >
                Volunteer With Us
              </button>

              <button
                id="cta_band_contact_btn"
                onClick={() => {
                  setActivePage('contact');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-8 py-4 bg-[#607954]/10 hover:bg-[#607954]/20 text-[#4E5D45] font-sans text-xs tracking-widest uppercase font-semibold rounded transition-all duration-300 cursor-pointer"
              >
                Inquire or Partner
              </button>
            </div>

            <div className="pt-6 text-xs text-neutral-400 font-mono flex items-center justify-center gap-4 flex-wrap">
              <span className="flex items-center gap-1">
                <CheckCircle className="w-3.5 h-3.5 text-olive-light" /> SEC Listed Nonprofit
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <CheckCircle className="w-3.5 h-3.5 text-olive-light" /> Official Tax Receipt Issued
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <CheckCircle className="w-3.5 h-3.5 text-olive-light" /> 100% Resource Direct Delivery
              </span>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
