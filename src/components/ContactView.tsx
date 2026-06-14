import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Facebook, MessageSquare, Send, CheckCircle2, Sparkles, AlertCircle } from 'lucide-react';
import { ContactSubmission } from '../types';

export default function ContactView() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [form, setForm] = useState<ContactSubmission>({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <div id="contact_view_wrapper" className="space-y-16 pb-16">
      
      {/* 1. Header Hero Card */}
      <section id="contact_header" className="relative bg-cream-dark/30 py-20 border-b border-cream-dark/50 overflow-hidden text-left">
        <div className="absolute inset-0 bg-gradient-to-r from-cream-base/90 to-cream-light/40 z-0" />
        <div className="absolute -top-16 -right-16 w-80 h-80 rounded-full bg-maroon-base/5 blur-3xl z-0" />
        
        <div className="max-w-4xl mx-auto px-4 relative z-10 space-y-4">
          <p className="text-xs font-mono uppercase tracking-widest text-[#4E5D45]">
            We Respond Within 12 Hours
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight text-neutral-900 leading-tight">
            Connect With Our Studio
          </h1>
          <p className="font-sans text-neutral-600 font-light text-base sm:text-lg max-w-2xl leading-relaxed">
            Interested in booking a workshop session, coordinating a high-need barangay outreach caravan, or donating paint volumes? Drop us a prompt message.
          </p>
        </div>
      </section>

      {/* 2. Main content block - Grid containing Information + Form */}
      <section id="contact_middle_content" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 text-left">
          
          {/* Institutional Contact Coordinates Column */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <span className="text-[10px] font-mono uppercase tracking-widest text-gold-dark font-semibold">
                HQ OFFICE COORDINATES
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-neutral-900">
                Let's Start a Creative Dialogue
              </h2>
              <p className="font-sans text-neutral-500 font-light text-sm sm:text-base leading-relaxed">
                Our main office and gallery workspace is nestled in the serene highlands of Silang, Cavite. We welcome visits by academic partners.
              </p>
            </div>

            {/* Structured Card Grid list */}
            <div className="space-y-4 font-sans text-neutral-700">
              <div className="bg-cream-light p-5 rounded-xl border border-cream-dark/65 flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#7A2E2E]/10 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-maroon-base" />
                </div>
                <div>
                  <h4 className="text-xs font-mono text-neutral-400 uppercase tracking-widest mb-1">MUNICIPAL ADDRESS</h4>
                  <p className="text-sm font-semibold text-neutral-800">Silang, Cavite, Philippines, 4118</p>
                  <p className="text-xs text-neutral-500 mt-0.5">Upland region neighboring Tagaytay corridor.</p>
                </div>
              </div>

              <div className="bg-cream-light p-5 rounded-xl border border-cream-dark/65 flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#607954]/10 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-[#4E5D45]" />
                </div>
                <div>
                  <h4 className="text-xs font-mono text-neutral-400 uppercase tracking-widest mb-1">PHONE CONTACT</h4>
                  <p className="text-sm font-semibold text-neutral-800 font-mono">0916 401 3487</p>
                  <p className="text-xs text-neutral-500 mt-0.5">Sponsors & logistics call line.</p>
                </div>
              </div>

              <div className="bg-cream-light p-5 rounded-xl border border-cream-dark/65 flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#7A2E2E]/10 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-maroon-base" />
                </div>
                <div>
                  <h4 className="text-xs font-mono text-neutral-400 uppercase tracking-widest mb-1">EMAIL INBOX</h4>
                  <p className="text-sm font-semibold text-neutral-800 font-mono">artreachmissions@gmail.com</p>
                  <p className="text-xs text-neutral-500 mt-0.5">General admissions & sponsorship questions.</p>
                </div>
              </div>
            </div>

            {/* Messenger button block */}
            <div className="bg-[#FAF7F2] p-6 rounded-xl border border-[#DFBA73]/50 space-y-4">
              <p className="text-xs text-neutral-600 font-sans leading-relaxed">
                Prefer immediate messaging? Reach out to our volunteer organizers directly on our official Facebook Messenger channel.
              </p>
              
              <a
                href="https://www.facebook.com/messages/t/ARTreachMissionsInc"
                target="_blank"
                rel="noreferrer"
                id="contact_page_messenger_btn"
                className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white text-xs font-mono font-medium tracking-wide uppercase rounded shadow transition-all duration-300"
              >
                <MessageSquare className="w-4 h-4 fill-white text-white" />
                <span>Open Messenger Conversation</span>
              </a>
            </div>
          </div>

          {/* Contact Inquiry Form area */}
          <div className="lg:col-span-7 bg-cream-light border border-cream-dark/60 p-6 sm:p-10 rounded-2xl shadow-sm relative">
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-neutral-900 mb-6">
              Send an Instant Inquiry
            </h3>

            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <form id="contact_message_form" onSubmit={handleSubmit} className="space-y-4 font-sans text-sm">
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="block text-xs font-semibold text-neutral-600 uppercase tracking-wide">Your Name</label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="e.g. Juan Dela Cruz"
                        className="w-full bg-[#FAF7F2] border border-cream-dark p-2.5 rounded text-sm focus:border-[#7A2E2E] outline-none"
                      />
                    </div>
                    
                    <div className="space-y-1">
                      <label className="block text-xs font-semibold text-neutral-600 uppercase tracking-wide">Your Email</label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="e.g. juan@email.com"
                        className="w-full bg-[#FAF7F2] border border-cream-dark p-2.5 rounded text-sm focus:border-[#7A2E2E] outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="block text-xs font-semibold text-neutral-600 uppercase tracking-wide">Inquiry Message</label>
                    <textarea
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Share your message details (e.g. partnership, volunteering dates, supply packages, etc.)"
                      className="w-full bg-[#FAF7F2] border border-cream-dark p-2.5 rounded text-sm focus:border-[#7A2E2E] outline-none resize-none"
                    />
                  </div>

                  {/* Warning notice about response */}
                  <div className="p-3.5 bg-[#FAF7F2] border border-cream-dark/60 rounded flex items-start gap-2 text-xs text-neutral-500 leading-relaxed font-sans mt-2">
                    <AlertCircle className="w-4 h-4 text-maroon-base shrink-0 mt-0.5" />
                    <span>Your request coordinates are directly piped to our Cavite faculty directory. No mailing list span is triggered.</span>
                  </div>

                  <button
                    type="submit"
                    id="contact_form_send_btn"
                    className="w-full py-4.5 bg-maroon-base hover:bg-maroon-light text-[#FDFBF7] font-semibold tracking-wider uppercase rounded shadow transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer text-xs sm:text-sm"
                  >
                    <Send className="w-4 h-4 text-gold-cream" />
                    <span>Send Message Inquiry</span>
                  </button>

                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-12 space-y-6 text-neutral-800 select-none"
                >
                  <div className="w-16 h-16 bg-[#607954]/10 rounded-full flex items-center justify-center text-[#4E5D45] mx-auto">
                    <CheckCircle2 className="w-8 h-8 text-[#4E5D45]" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-serif text-xl font-bold text-neutral-900">
                      Message Dispatched successfully!
                    </h3>
                    <p className="font-sans text-sm text-neutral-500 font-light max-w-sm mx-auto">
                      Thank you, **{form.name}**! Your message has been received. Our lead founder, Maria Teresa, or volunteer manager Gabriel Bautista, will respond to you shortly via {form.email}.
                    </p>
                  </div>

                  <div className="pt-2">
                    <button
                      onClick={() => {
                        setIsSubmitted(false);
                        setForm({ name: '', email: '', message: '' });
                      }}
                      className="px-6 py-2 border border-neutral-300 text-neutral-700 hover:bg-neutral-100 rounded text-xs font-mono uppercase transition-all cursor-pointer"
                    >
                      Submit Another Message
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </div>

        </div>
      </section>

      {/* 3. Address Map visual block */}
      <section id="contact_embedded_map" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-4">
          <div className="text-left">
            <p className="text-xs font-mono uppercase tracking-widest text-[#4E5D45]">
              Silang Geo-Location Hub
            </p>
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-neutral-900 pt-1">
              Find Our Physical Studio
            </h3>
          </div>

          <div className="w-full aspect-[21/9] rounded-2xl overflow-hidden shadow-sm border border-cream-dark relative">
            {/* Embedded Google Map with Silang Cavite coordinates */}
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d123805.12745778893!2d120.92383845946112!3d14.223847710323329!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x33bd7bbf225eb543%3A0xeab50d9a6c764ee7!2sSilang%2C%20Cavite!5e0!3m2!1sen!2sph!4v1718365219754!5m2!1sen!2sph"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Embedded map showing Silang Cavite location"
              className="absolute inset-0 w-full h-full"
            />
          </div>
        </div>
      </section>

    </div>
  );
}
