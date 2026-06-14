import { Mail, Phone, MapPin, Facebook, Heart, Sparkles } from 'lucide-react';
import { ActivePage } from '../types';

interface FooterProps {
  setActivePage: (page: ActivePage) => void;
}

export default function Footer({ setActivePage }: FooterProps) {
  const currentYear = new Date().getFullYear();

  // Nonprofit Schema Markup for SEO
  const schemaMarkup = {
    "@context": "https://schema.org",
    "@type": "NonprofitOrganization",
    "name": "ARTreach Missions Inc.",
    "alternateName": "ARTreach Missions",
    "description": "An arts education nonprofit organization based in Silang, Cavite, Philippines, dedicated to serving grassroot youth through creative workshops and outreaches.",
    "foundingDate": "2002",
    "url": "https://artreachmissions.org",
    "logo": "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&q=80&w=300",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Silang Cavite Municipality District",
      "addressLocality": "Silang",
      "addressRegion": "Cavite",
      "postalCode": "4118",
      "addressCountry": "PH"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+63-916-401-3487",
      "contactType": "Admissions and Donation Help",
      "areaServed": "PH",
      "availableLanguage": ["en", "tl"]
    },
    "sameAs": [
      "https://www.facebook.com/ARTreachMissionsInc"
    ]
  };

  const handleLinkClick = (page: ActivePage) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="site_footer" className="bg-[#1C1F1A] text-[#EDE8E0] border-t-2 border-gold-dark/40 relative overflow-hidden">
      
      {/* JSON-LD Schema Injection */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaMarkup) }}
      />

      {/* Elegant Aesthetic Accents */}
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-gold-dark via-[#DFBA73] to-[#4E5D45]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Brand Integrity */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#7A2E2E] flex items-center justify-center text-[#DFBA73] border border-[#DFBA73]/30">
                <span className="font-serif text-lg font-bold">A</span>
              </div>
              <div>
                <h3 className="font-serif text-lg font-bold tracking-wider text-[#FDFBF7]">ARTreach Missions Inc.</h3>
                <p className="text-[10px] font-mono uppercase tracking-widest text-gold-cream">Silang, Cavite</p>
              </div>
            </div>
            
            <p className="text-sm text-neutral-400 font-sans leading-relaxed">
              Nearly a quarter century of dedicated arts stewardship. We champion creative education as a direct tool for intellectual development, cultural agency, and community growth.
            </p>

            <div className="flex items-center gap-2 text-xs font-mono text-gold-cream/90 bg-[#7A2E2E]/10 py-1.5 px-3 rounded-lg border border-gold-dark/20 w-fit">
              <Sparkles className="w-4 h-4" />
              <span>24 Years of Teaching Arts</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="font-serif text-md font-semibold tracking-wider text-[#FDFBF7] uppercase border-b border-neutral-800 pb-2">
              Explore Our Work
            </h4>
            <ul className="space-y-2 text-sm font-sans" id="footer_quick_links">
              {[
                { label: 'Home Entrance', page: 'home' as ActivePage },
                { label: 'Our Legacy & Milestones', page: 'about' as ActivePage },
                { label: 'Art Workshops & Curriculums', page: 'programs' as ActivePage },
                { label: 'Student Art Exhibitions', page: 'gallery' as ActivePage },
                { label: 'Sponsorship & Direct Support', page: 'support' as ActivePage },
                { label: 'Get in Touch', page: 'contact' as ActivePage },
              ].map((link, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => handleLinkClick(link.page)}
                    className="text-neutral-400 hover:text-[#DFBA73] transition-colors duration-200 flex items-center gap-2 group focus:outline-none"
                  >
                    <span className="w-1 h-1 rounded-full bg-neutral-600 group-hover:bg-[#DFBA73] transition-colors"></span>
                    <span>{link.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Institutional Contact Detail */}
          <div className="space-y-6">
            <h4 className="font-serif text-md font-semibold tracking-wider text-[#FDFBF7] uppercase border-b border-neutral-800 pb-2">
              Our Base Office
            </h4>
            <ul className="space-y-4 text-sm font-sans text-neutral-400" id="footer_contact_info">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gold-dark mt-0.5 shrink-0" />
                <span>Silang, Cavite, Philippines, 4118</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#607954] shrink-0" />
                <span className="font-mono">0916 401 3487</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-gold-dark shrink-0" />
                <span className="font-mono text-xs">artreachmissions@gmail.com</span>
              </li>
            </ul>
          </div>

          {/* Social Presence & Tagline */}
          <div className="space-y-6">
            <h4 className="font-serif text-md font-semibold tracking-wider text-[#FDFBF7] uppercase border-b border-neutral-800 pb-2">
              Connect With Us
            </h4>
            <p className="text-sm text-neutral-400">
              Follow our daily journeys and student updates on our active social profiles.
            </p>
            
            <div className="flex gap-4">
              <a
                href="https://www.facebook.com/ARTreachMissionsInc"
                target="_blank"
                rel="noreferrer"
                id="footer_facebook_link"
                className="w-10 h-10 rounded-full bg-[#7A2E2E]/20 hover:bg-[#7A2E2E] border border-gold-dark/30 flex items-center justify-center text-[#DFBA73] hover:text-[#FDFBF7] transition-all duration-300"
                title="Follow ARTreach Missions on Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <button
                onClick={() => handleLinkClick('contact')}
                id="footer_mail_shortcut"
                className="w-10 h-10 rounded-full bg-[#607954]/20 hover:bg-[#607954] border border-gold-dark/30 flex items-center justify-center text-[#DFBA73] hover:text-[#FDFBF7] transition-all duration-300 pointer"
                title="Send a message inquiry"
              >
                <Mail className="w-5 h-5" />
              </button>
            </div>

            <div className="border border-neutral-800 bg-neutral-900/60 p-4 rounded-xl space-y-1">
              <span className="text-[10px] font-mono text-gold-cream uppercase tracking-widest block">Inspiration Tagline</span>
              <p className="text-xs font-serif italic text-neutral-300 font-light">
                "24 Years of Teaching Arts, 7,000+ Students Empowered."
              </p>
            </div>
          </div>

        </div>

        {/* Closing Foundation Tag */}
        <div className="mt-16 pt-8 border-t border-neutral-800 text-center flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono text-neutral-500">
          <p>© {currentYear} ARTreach Missions Inc. All Rights Reserved. SEC registered nonprofit organization.</p>
          <p className="flex items-center gap-1">
            <span>Preserving Philippine Heritage with</span>
            <Heart className="w-3 h-3 text-[#7A2E2E] fill-[#7A2E2E]" />
            <span>in Cavite</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
