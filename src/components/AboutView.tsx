import { motion } from 'motion/react';
import { 
  Award, 
  Users, 
  Sparkles, 
  Heart, 
  Palette, 
  Fingerprint, 
  Eye, 
  Compass, 
  ShieldCheck 
} from 'lucide-react';
import { TEAM_MEMBERS, MILESTONES } from '../data';

export default function AboutView() {
  return (
    <div id="about_view_container" className="space-y-20 pb-16">
      
      {/* 1. Header Banner */}
      <section id="about_header" className="relative bg-cream-dark/30 py-20 border-b border-cream-dark/50 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-cream-base/90 to-cream-light/40 z-0" />
        <div className="absolute -bottom-16 -right-16 w-80 h-80 rounded-full bg-[#7A2E2E]/5 blur-3xl z-0" />
        
        <div className="max-w-4xl mx-auto text-center px-4 relative z-10 space-y-4">
          <p className="text-xs font-mono uppercase tracking-widest text-[#4E5D45]">
            Who We Are & What We Believe
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight text-neutral-900 leading-tight">
            24 Years of Planting Creative Seeds <br />
            in Silang, Cavite
          </h1>
          <p className="font-sans text-neutral-600 font-light text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            ARTreach Missions Inc. is an SEC-registered nonprofit fine-arts foundation. Since 2002, we have traveled down dirt roads and scaled the highlands of Cavite to build classrooms where children can unlock their natural creative genius.
          </p>
        </div>
      </section>

      {/* 2. Core Legacy History & Philosophy */}
      <section id="about_philosophy" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div className="space-y-6 text-left">
            <div className="text-xs font-mono text-[#4E5D45] uppercase tracking-widest flex items-center gap-2">
              <Compass className="w-4 h-4 text-[#7A2E2E]" />
              <span>Institutional Genesis</span>
            </div>

            <h2 className="font-serif text-3xl font-bold text-neutral-900 tracking-tight">
              A Vision Born in a Simple Silang Garage
            </h2>

            <p className="font-sans text-neutral-600 font-light leading-relaxed">
              In 2002, Teacher Maria Teresa Esmero looked around local Cavite neighborhoods and noticed a tragic disparity. While high-end academic arts were readily accessible to children in commercial centers, the grassroots youth of upland Silang had virtually zero outlets for creative stimulation.
            </p>

            <p className="font-sans text-neutral-600 font-light leading-relaxed font-semibold">
              "We knew that art is not a superficial hobby," she recollects. "It is a vital cognitive exercise. Sketching teaches precision, painting teaches focus, and exhibiting teaches structural confidence."
            </p>

            <p className="font-sans text-neutral-600 font-light leading-relaxed">
              With 10 small plastic chairs and a modest donation of charcoal and paper, ARTreach Missions opened its first weekend teaching session. Almost immediately, the garage filled to capacity. Word quickly spread to neighboring barangay councils that local children were producing remarkable, expressive, canvas-quality sketches.
            </p>

            {/* Core Values Bullets */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-cream-dark">
              {[
                { title: 'Dignified Pedagogy', desc: 'We teach professional theories, perspectives, and techniques — not simple crafts.', icon: Fingerprint },
                { title: 'Zero Financial Friction', desc: 'Every kit, brush, tube, and caravan seat is 100% free to under-resourced families.', icon: ShieldCheck }
              ].map((val, idx) => {
                const IconComp = val.icon;
                return (
                  <div key={idx} className="space-y-1">
                    <div className="flex items-center gap-2 text-[#4E5D45] font-semibold text-sm">
                      <IconComp className="w-4 h-4 text-[#7A2E2E]" />
                      <span>{val.title}</span>
                    </div>
                    <p className="text-xs text-neutral-500 font-sans leading-relaxed">{val.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Majestic double photo visual container */}
          <div className="relative">
            <div className="aspect-[5/4] bg-cream-light p-2 rounded-xl border border-cream-dark/60 shadow-lg overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&q=80&w=800"
                alt="Colorful art pigments palette close-up"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
            {/* Hanging miniature float illustration */}
            <div className="absolute -bottom-10 -right-4 w-1/2 aspect-square bg-[#FAF7F2] p-2 rounded-xl border border-gold-dark/40 shadow-xl hidden sm:block">
              <img
                src="https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&q=80&w=400"
                alt="Art studio canvas easel detail"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
          </div>

        </div>
      </section>

      {/* 3. Milestones Timeline (24 Years) */}
      <section id="milestones_timeline" className="bg-[#FAF7F2] py-20 border-y border-cream-dark/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-[#7A2E2E] bg-[#7A2E2E]/5 py-1 px-3 rounded-full font-semibold">
              The Historical Caravan
            </span>
            <h2 className="font-serif text-3xl font-bold text-neutral-900 tracking-tight">Our 24-Year Milestone Path</h2>
            <p className="font-sans text-neutral-500 font-light max-w-lg mx-auto text-sm sm:text-base">
              A historical chronicle of sustainable persistence and localized direct intervention inside of Cavite, Philippines.
            </p>
          </div>

          <div className="relative border-l-2 border-[#DFBA73]/40 pl-6 sm:pl-10 ml-4 sm:ml-8 space-y-12 text-left">
            {MILESTONES.map((stone, idx) => (
              <div key={idx} className="relative group">
                {/* Node dot with core glow */}
                <span className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-4 h-4 rounded-full bg-maroon-base border-4 border-cream-base group-hover:scale-125 transition-transform duration-300 shadow-md"></span>
                
                <div className="space-y-2">
                  <div className="inline-block px-2.5 py-0.5 bg-neutral-900 text-gold-cream text-xs font-mono tracking-widest font-bold uppercase rounded">
                    {stone.year}
                  </div>
                  <h3 className="font-serif text-lg font-bold text-neutral-900 group-hover:text-maroon-dark transition-colors">
                    {stone.title}
                  </h3>
                  <p className="font-sans text-sm text-neutral-600 font-light leading-relaxed max-w-2xl">
                    {stone.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 4. Founder / Team Section */}
      <section id="founder_team_section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-3">
          <span className="text-xs font-mono uppercase tracking-widest text-gold-dark font-semibold">
            The Hearts Driving the Vision
          </span>
          <h2 className="font-serif text-3xl font-bold text-neutral-900 tracking-tight">
            Our Dedicated Faculty & Staff
          </h2>
          <p className="font-sans text-neutral-500 font-light max-w-lg mx-auto text-sm sm:text-base">
            Driven by local visual artists, custom frame craftsmen, and pedagogical specialists living right in Cavite.
          </p>
        </div>

        {/* 3 cards of faculty */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TEAM_MEMBERS.map((member, idx) => (
            <div 
              key={idx}
              className="bg-cream-light p-4 rounded-2xl border border-cream-dark/60 shadow-sm flex flex-col justify-between text-left group hover:shadow-lg hover:border-gold-cream/40 transition-all duration-300 select-none"
            >
              <div className="space-y-4">
                {/* Portrait frame */}
                <div className="aspect-[4/5] rounded-xl overflow-hidden relative border border-cream-dark">
                  <img
                    src={member.image}
                    alt={member.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  
                  {/* Fine linear gold cover overlay */}
                  <div className="absolute inset-0 bg-neutral-900/10 mix-blend-multiply" />
                  
                  <div className="absolute bottom-4 left-4 right-4 bg-[#FAF7F2]/95 border border-gold-dark/30 py-2 px-3 rounded shadow-md text-center">
                    <p className="text-[10px] font-mono text-neutral-400 tracking-widest uppercase">FACULTY PROFILE</p>
                  </div>
                </div>

                <div className="space-y-1">
                  <h3 className="font-serif text-lg font-bold text-neutral-900 tracking-wide">{member.name}</h3>
                  <p className="text-xs font-mono text-[#4E5D45] uppercase tracking-wider font-semibold">{member.role}</p>
                  <p className="text-xs sm:text-sm text-neutral-600 font-sans font-light leading-relaxed pt-2">
                    {member.bio}
                  </p>
                </div>
              </div>

              {/* Decorative signature footer block or values footer */}
              <div className="pt-4 mt-4 border-t border-cream-dark flex items-center justify-between text-[10px] font-mono text-neutral-400">
                <span>ARTreach Missions</span>
                <span className="text-gold-dark font-bold font-serif uppercase italic font-light">Certified Mentor</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Supplemental Impact Statistics */}
      <section id="impact_metrics" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#1C1F1A] text-cream-base rounded-2xl border border-[#DFBA73]/30 p-8 sm:p-12 relative overflow-hidden select-none">
          <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#7A2E2E]/10 rounded-full blur-3xl" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-4 space-y-4 text-left">
              <span className="text-xs font-mono uppercase tracking-widest text-gold-cream border border-[#DFBA73]/30 py-1 px-3 rounded-full font-semibold">
                Measurable Dividends
              </span>
              <h3 className="font-serif text-3xl font-bold tracking-tight text-[#FDFBF7]">Our Direct Regional Impact</h3>
              <p className="font-sans text-neutral-300 font-light text-sm leading-relaxed">
                We monitor output statistics directly aligned with school retention ratios and general student wellness benchmarks.
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
              {[
                { title: '100% Free Materials', desc: 'No student ever pays for single tubes or canvas rolls in our classrooms.' },
                { title: '7,000+ Journeys', desc: 'Direct, persistent weekend mentoring and workshops compiled over 24 years.' },
                { title: '12 Regional LGUs', desc: 'Active municipal networks supporting our barangay traveling caravans.' }
              ].map((item, idx) => (
                <div key={idx} className="bg-neutral-900/60 p-6 rounded-xl border border-neutral-800 space-y-2">
                  <div className="w-8 h-8 rounded-full bg-maroon-base flex items-center justify-center text-gold-cream mx-auto mb-2">
                    <span className="font-serif text-sm font-bold">{idx + 1}</span>
                  </div>
                  <h4 className="text-sm font-serif font-bold text-gold-cream uppercase tracking-wider">{item.title}</h4>
                  <p className="text-xs text-neutral-400 font-sans font-light leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
