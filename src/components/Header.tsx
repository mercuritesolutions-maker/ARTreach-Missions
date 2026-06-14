import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Paintbrush, Heart, Calendar } from 'lucide-react';
import { ActivePage } from '../types';

interface HeaderProps {
  activePage: ActivePage;
  setActivePage: (page: ActivePage) => void;
}

export default function Header({ activePage, setActivePage }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems: { label: string; value: ActivePage }[] = [
    { label: 'Home', value: 'home' },
    { label: 'Our Story', value: 'about' },
    { label: 'Workshops & Programs', value: 'programs' },
    { label: 'Exhibition Gallery', value: 'gallery' },
    { label: 'Get Involved', value: 'support' },
    { label: 'Contact', value: 'contact' },
  ];

  const handleNavClick = (value: ActivePage) => {
    setActivePage(value);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header id="site_header" className="sticky top-0 z-50 w-full border-b border-cream-dark/50 bg-cream-base/95 backdrop-blur-md">
      {/* Editorial Announcement Banner */}
      <div className="bg-maroon-dark text-[#DFBA73] text-[11px] font-mono tracking-widest uppercase py-1 px-4 text-center flex items-center justify-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-gold-cream animate-pulse"></span>
        Celebrating 24 Years of Empowering Communities through Art & Expression
        <span className="w-1.5 h-1.5 rounded-full bg-gold-cream animate-pulse hidden sm:inline"></span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Brand Brand Area */}
          <button 
            id="brand_logo_btn"
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 text-left focus:outline-none group"
          >
            <div className="w-12 h-12 rounded-full bg-maroon-base flex items-center justify-center text-cream-base shadow-sm group-hover:scale-105 transition-transform duration-300">
              <Paintbrush className="w-6 h-6 text-gold-cream" />
            </div>
            <div>
              <div className="font-serif text-lg sm:text-xl font-bold text-maroon-dark tracking-wide leading-tight flex items-center gap-1.5">
                ARTreach <span className="text-[#607954] font-light">Missions</span>
              </div>
              <div className="text-[10px] sm:text-xs font-mono text-[#4E5D45] tracking-widest uppercase flex items-center gap-1">
                <span>Silang, Cavite</span>
                <span className="text-gold-dark">•</span>
                <span className="text-maroon-base font-semibold">Est. 2002</span>
              </div>
            </div>
          </button>

          {/* Desktop Elegant Navigation */}
          <nav id="desktop_navigation" className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.value}
                id={`nav_btn_${item.value}`}
                onClick={() => handleNavClick(item.value)}
                className={`relative py-2 text-sm font-sans font-medium tracking-wide transition-colors duration-300 focus:outline-none ${
                  activePage === item.value 
                    ? 'text-maroon-base font-semibold' 
                    : 'text-neutral-600 hover:text-maroon-light'
                }`}
              >
                {item.label}
                
                {/* Active Underline Transition */}
                {activePage === item.value && (
                  <motion.div 
                    layoutId="activeNavUnderline"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-olive-light"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                
                {/* Hover Indicator */}
                {activePage !== item.value && (
                  <span className="absolute bottom-0 left-1/2 w-0 h-[1.5px] bg-olive-light transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
                )}
              </button>
            ))}

            {/* Direct Contribution Action */}
            <button
              id="nav_btn_direct_support"
              onClick={() => handleNavClick('support')}
              className="ml-4 px-5 py-2.5 bg-maroon-base hover:bg-maroon-light text-cream-base text-xs font-sans font-semibold tracking-wider uppercase rounded shadow-sm hover:shadow transition-all duration-300 flex items-center gap-2 border border-maroon-dark/20 cursor-pointer"
            >
              <Heart className="w-3.5 h-3.5 text-gold-cream fill-gold-cream" />
              <span>Donate</span>
            </button>
          </nav>

          {/* Mobile Navigation Trigger */}
          <div className="flex lg:hidden items-center gap-4">
            <button
              id="mobile_donate_shortcut"
              onClick={() => handleNavClick('support')}
              className="p-2 bg-maroon-base hover:bg-maroon-light text-cream-base rounded-full shadow transition-all block focus:outline-none"
              aria-label="Direct Support Link"
            >
              <Heart className="w-5 h-5 text-gold-cream fill-gold-cream" />
            </button>
            <button
              id="mobile_menu_toggle"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded text-maroon-dark hover:bg-cream-dark/30 transition-colors focus:outline-none focus:ring-1 focus:ring-maroon-base/20"
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile_drawer_overlay"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="absolute top-full left-0 right-0 bg-cream-light border-b border-cream-dark shadow-xl lg:hidden max-h-[85vh] overflow-y-auto"
          >
            <div className="px-4 py-6 space-y-3">
              {navItems.map((item, idx) => (
                <button
                  key={item.value}
                  id={`mobile_nav_btn_${item.value}`}
                  onClick={() => handleNavClick(item.value)}
                  className={`block w-full text-left px-4 py-3 rounded-lg text-base font-sans font-medium transition-all ${
                    activePage === item.value
                      ? 'bg-cream-dark/50 text-maroon-base font-semibold border-l-4 border-maroon-base pl-3'
                      : 'text-neutral-700 hover:bg-cream-dark/20 hover:text-neutral-950 pl-4'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span>{item.label}</span>
                    {activePage === item.value && (
                      <span className="w-1.5 h-1.5 rounded-full bg-maroon-base"></span>
                    )}
                  </div>
                </button>
              ))}

              <div className="pt-4 border-t border-cream-dark/60 flex flex-col gap-3">
                <button
                  id="mobile_nav_support_full_btn"
                  onClick={() => handleNavClick('support')}
                  className="w-full py-3 bg-maroon-base hover:bg-maroon-light text-cream-base text-sm font-sans font-semibold tracking-wider uppercase rounded-xl flex items-center justify-center gap-2 transition-all shadow-sm"
                >
                  <Heart className="w-4 h-4 text-gold-cream fill-gold-cream" />
                  <span>Support Our Mission</span>
                </button>
                <div className="text-center py-2">
                  <p className="text-[11px] font-mono text-neutral-400 uppercase tracking-widest">
                    Based in Silang, Cavite, Ph
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
