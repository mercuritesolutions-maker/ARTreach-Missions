import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, ArrowUp } from 'lucide-react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomeView from './components/HomeView';
import AboutView from './components/AboutView';
import ProgramsView from './components/ProgramsView';
import GalleryView from './components/GalleryView';
import SupportView from './components/SupportView';
import ContactView from './components/ContactView';
import { ActivePage } from './types';

export default function App() {
  const [activePage, setActivePage] = useState<ActivePage>('home');
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Monitor scrolling to handle Back-To-Top button visibility
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Dedicated View Switcher
  const renderView = () => {
    switch (activePage) {
      case 'home':
        return <HomeView setActivePage={setActivePage} />;
      case 'about':
        return <AboutView />;
      case 'programs':
        return <ProgramsView setActivePage={setActivePage} />;
      case 'gallery':
        return <GalleryView />;
      case 'support':
        return <SupportView />;
      case 'contact':
        return <ContactView />;
      default:
        return <HomeView setActivePage={setActivePage} />;
    }
  };

  return (
    <div id="app_root" className="min-h-screen bg-cream-base text-neutral-800 flex flex-col justify-between overflow-x-hidden font-sans">
      
      {/* 1. Global Navigation Navbar Header */}
      <Header activePage={activePage} setActivePage={setActivePage} />

      {/* 2. Main Content Viewport with Framer Motion transitions */}
      <main id="app_main_content" className="flex-grow w-full relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePage}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
            className="w-full"
          >
            {renderView()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* 3. Global Navigation Footer */}
      <Footer setActivePage={setActivePage} />

      {/* 4. FLOATING ACTION CONTROLS */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-center gap-3">
        
        {/* Scroll To Top Trigger */}
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              id="back_to_top_floating_btn"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              onClick={handleScrollToTop}
              className="w-12 h-12 rounded-full bg-cream-light hover:bg-[#7A2E2E] text-neutral-600 hover:text-white border border-cream-dark shadow-xl flex items-center justify-center transition-all duration-300 focus:outline-none cursor-pointer"
              title="Return to top of page"
            >
              <ArrowUp className="w-5 h-5" />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Persistent Floating Facebook Messenger trigger */}
        <a
          href="https://m.me/ARTreachMissionsInc"
          target="_blank"
          rel="noreferrer"
          id="messenger_floating_shortcut_anchor"
          className="w-14 h-14 rounded-full bg-gradient-to-r from-[#006AFF] to-[#00B2FF] text-white shadow-2xl flex items-center justify-center transition-transform hover:scale-110 active:scale-95 duration-300 focus:outline-none relative group border border-white/20"
          title="Chat with ARTreach on Facebook Messenger"
        >
          {/* Active wave indicator */}
          <span className="absolute inset-0 rounded-full bg-[#00B2FF]/40 animate-ping opacity-75 group-hover:hidden"></span>
          
          <MessageSquare className="w-6.5 h-6.5 relative z-10 fill-white stroke-none" />
          
          {/* Tooltip Label */}
          <span className="absolute right-16 top-1/2 -translate-y-1/2 bg-[#1C1F1A] text-cream-base text-[11px] font-mono uppercase tracking-widest py-1.5 px-3 rounded shadow-xl whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
            Chat on Messenger
          </span>
        </a>
      </div>

    </div>
  );
}
