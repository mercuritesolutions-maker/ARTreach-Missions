import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Gift, Users, HeartHandshake, CheckCircle2, Sparkles, Smile, ShieldAlert } from 'lucide-react';
import { VolunteerSubmission } from '../types';

export default function SupportView() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [volunteerForm, setVolunteerForm] = useState<VolunteerSubmission>({
    fullName: '',
    email: '',
    phone: '',
    areaOfInterest: 'Teaching Support',
    experience: ''
  });

  const [donationAmount, setDonationAmount] = useState<number | string>('2500');
  const [customDonation, setCustomDonation] = useState('');
  const [isDonatedSuccess, setIsDonatedSuccess] = useState(false);

  // Core funding breakdown mapping
  const sponsorshipItems = [
    { amount: 500, label: '₱500 / $10', title: 'Modular Art Toolbox', desc: 'Sponsors 1 full ARTreach Student Box including 1x cold-press pad, 12x heavy acrylic colors, and 5x goat hair brushes.' },
    { amount: 2500, label: '₱2,500 / $50', title: '12-Week Studio Scholarship', desc: 'Sponsors 1 child’s full curriculum tuition, gallery curating service, and weekly professional mentoring sessions.' },
    { amount: 10000, label: '₱10,000 / $200', title: 'Rural Mountain Caravan', desc: 'Fuels the Sining Alay mobile caravan for 1 complete mountain barangay expedition (kits for 35 children and local transport).' }
  ];

  const handleVolunteerSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      // Auto success dismiss
    }, 10000);
  };

  const handleDonationSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsDonatedSuccess(true);
  };

  return (
    <div id="support_view_wrapper" className="space-y-16 pb-16">
      
      {/* 1. Header Hero Card */}
      <section id="support_header" className="relative bg-cream-dark/30 py-20 border-b border-cream-dark/50 overflow-hidden text-left">
        <div className="absolute inset-0 bg-gradient-to-r from-cream-base/90 to-cream-light/40 z-0" />
        <div className="absolute -top-16 -right-16 w-80 h-80 rounded-full bg-maroon-base/5 blur-3xl z-0" />
        
        <div className="max-w-4xl mx-auto px-4 relative z-10 space-y-4">
          <p className="text-xs font-mono uppercase tracking-widest text-[#4E5D45]">
            Give Back to Cavite’s Young Artists
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight text-neutral-900 leading-tight">
            Partnership & Direct Support
          </h1>
          <p className="font-sans text-neutral-600 font-light text-base sm:text-lg max-w-2xl leading-relaxed">
            As a 100% self-funded nonprofit, every wooden easel we purchase and every traveling mile we drive relies on the immediate grace of citizens like you.
          </p>
        </div>
      </section>

      {/* 2. Donation Impact Matrix section */}
      <section id="support_impact_matrix" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <span className="text-xs font-mono uppercase tracking-widest text-gold-dark font-semibold">
            Institutional Stewardship Info
          </span>
          <h2 className="font-serif text-3xl font-bold text-neutral-900 tracking-tight">
            Where Your Donation Goes
          </h2>
          <p className="font-sans text-neutral-500 font-light text-sm sm:text-base">
            We operate with absolute structural transparency in Silang. Here is exactly what specific tier sponsorships produce for our youth:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          {sponsorshipItems.map((item, idx) => (
            <div 
              key={idx}
              className="bg-cream-light rounded-xl p-6 border border-cream-dark shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-full bg-[#7A2E2E]/10 flex items-center justify-center text-maroon-base">
                  <Gift className="w-5 h-5 text-maroon-base" />
                </div>
                
                <h3 className="text-2xl font-serif font-bold text-[#7A2E2E]">
                  {item.label}
                </h3>
                
                <p className="text-sm font-sans font-semibold text-neutral-800 uppercase tracking-widest">
                  {item.title}
                </p>
                
                <p className="text-xs sm:text-sm text-neutral-600 font-sans font-light leading-relaxed">
                  {item.desc}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-cream-dark">
                <button
                  id={`select_sponsor_btn_${idx}`}
                  onClick={() => {
                    setDonationAmount(item.amount);
                    setCustomDonation('');
                    const docEl = document.getElementById('donation_pledge_anchor');
                    if (docEl) docEl.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="w-full py-2 bg-cream-base hover:bg-[#7A2E2E] hover:text-cream-light border border-cream-dark text-neutral-700 font-sans text-xs tracking-wider uppercase font-semibold rounded transition-all cursor-pointer text-center"
                >
                  Select This Tier
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. The Pledging Form / Simulated Gateway Component */}
      <section id="donation_pledge_anchor" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#FAF7F2] rounded-2xl border border-[#DFBA73] p-8 sm:p-12 text-left relative overflow-hidden shadow-xl">
          <div className="absolute top-0 right-0 w-48 h-48 bg-gold-cream/10 rounded-full blur-2xl pointer-events-none" />

          {/* Header */}
          <div className="space-y-3 mb-8">
            <div className="flex items-center gap-2 text-xs font-mono text-[#4E5D45]">
              <Heart className="w-4 h-4 text-maroon-base animate-pulse" />
              <span>SECURED LOCAL DONATION PANEL</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-neutral-900 tracking-tight">
              Make Your Sponsorship Impact
            </h2>
            <p className="font-sans text-sm text-neutral-500 font-light">
              We process secure direct banking declarations, GCash wire transfers, and localized cash drops at our Silang, Cavite branch.
            </p>
          </div>

          <AnimatePresence mode="wait">
            {!isDonatedSuccess ? (
              <form id="donation_pledge_form" onSubmit={handleDonationSubmit} className="space-y-6">
                
                {/* Visual Selectors */}
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-neutral-700 uppercase tracking-widest">
                    PLEDGE AMOUNT (PHP)
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {[500, 1000, 2500, 10000].map((amt) => (
                      <button
                        type="button"
                        key={amt}
                        onClick={() => {
                          setDonationAmount(amt);
                          setCustomDonation('');
                        }}
                        className={`py-3 px-4 text-sm font-semibold rounded border transition-all text-center focus:outline-none ${
                          donationAmount === amt && !customDonation
                            ? 'bg-maroon-base border-maroon-dark text-cream-base shadow-sm'
                            : 'bg-cream-light border-cream-dark hover:border-gold-cream text-neutral-700'
                        }`}
                      >
                        ₱{amt.toLocaleString()}
                      </button>
                    ))}
                    <input
                      type="number"
                      placeholder="Custom (PHP)"
                      value={customDonation}
                      onChange={(e) => {
                        setCustomDonation(e.target.value);
                        setDonationAmount(e.target.value);
                      }}
                      className="py-3 px-4 text-sm text-center font-semibold rounded bg-cream-base border border-cream-dark hover:border-[#DFBA73] outline-none text-neutral-800"
                    />
                  </div>
                </div>

                {/* Submitting Personal Particulars */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div className="space-y-1">
                    <label className="block text-xs font-semibold text-neutral-700 uppercase">Your Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Maria Clara Santos"
                      className="w-full bg-[#FAF7F2] border border-cream-dark p-2.5 rounded text-sm focus:border-[#7A2E2E] outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-xs font-semibold text-neutral-700 uppercase">Your Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. mariasantos@email.com"
                      className="w-full bg-[#FAF7F2] border border-cream-dark p-2.5 rounded text-sm focus:border-[#7A2E2E] outline-none"
                    />
                  </div>
                </div>

                {/* Secure notice regarding GCash and Bank accounts */}
                <div className="p-4 bg-orange-50 rounded-xl border border-orange-200 text-xs sm:text-sm text-neutral-700 space-y-2 font-sans">
                  <p className="font-semibold flex items-center gap-1.5 text-maroon-base uppercase text-xs">
                    <ShieldAlert className="w-4.5 h-4.5" /> GCash & Banking Details Inside
                  </p>
                  <p className="font-light text-neutral-600">
                    To make an actual direct tax-deductible wire transfer, you can transmit directly to our authorized nonprofit routing numbers.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 font-mono text-xs text-neutral-800 pt-1">
                    <p className="bg-[#FAF7F2] p-2 rounded">
                      <strong>✨ GCash Mobile:</strong> <br /> 0916 401 3487 (M. Teresa E.)
                    </p>
                    <p className="bg-[#FAF7F2] p-2 rounded">
                      <strong>✨ Bank Transfer (BPI):</strong> <br /> Account Name: ARTreach Missions <br /> Account Number: 3121-5582-41
                    </p>
                  </div>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  id="final_pledge_submit_btn"
                  className="w-full py-4 bg-maroon-base hover:bg-maroon-light text-[#FDFBF7] font-semibold tracking-wider uppercase rounded shadow hover:shadow-lg transition-all duration-300 pointer text-center flex items-center justify-center gap-2 text-xs sm:text-sm"
                >
                  <Heart className="w-4 h-4 text-gold-cream fill-gold-cream" />
                  <span>Declare Pledge & Request Receipt</span>
                </button>

              </form>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12 space-y-6 text-neutral-800 select-none"
              >
                <div className="w-16 h-16 bg-[#607954]/10 rounded-full flex items-center justify-center text-[#4E5D45] mx-auto">
                  <CheckCircle2 className="w-10 h-10 text-[#4E5D45]" />
                </div>
                
                <div className="space-y-2">
                  <h3 className="font-serif text-2xl font-bold text-neutral-900">
                    Sustaining Pledge Registered!
                  </h3>
                  <p className="font-sans text-sm text-neutral-500 font-light max-w-md mx-auto">
                    Mabuting Araw! We are deeply honored by your creative investment of **₱{Number(donationAmount).toLocaleString()}**. An official electronic receipt containing our SEC credentials and tracking reference has been drafted to your email address.
                  </p>
                </div>

                <div className="pt-4">
                  <button
                    onClick={() => {
                      setIsDonatedSuccess(false);
                      setCustomDonation('');
                    }}
                    className="px-6 py-2.5 bg-neutral-900 hover:bg-neutral-800 text-cream-base text-xs font-mono uppercase tracking-wider rounded transition-all cursor-pointer"
                  >
                    Examine New Pledge
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </section>

      {/* 4. Volunteer Sign-up form section */}
      <section id="volunteer_sign_up" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-cream-light border border-cream-dark/60 rounded-2xl p-8 sm:p-12 text-left relative overflow-hidden shadow-sm">
          
          <div className="space-y-3 mb-8">
            <span className="text-xs font-mono uppercase tracking-widest text-[#4E5D45] bg-[#607954]/10 py-1 px-3 rounded-full font-semibold">
              Join the Mobile Caravan
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-neutral-900 tracking-tight">
              Register as an ARTreach Volunteer
            </h2>
            <p className="font-sans text-sm text-neutral-500 font-light">
              We travel down country lanes to deliver supplies twice monthly. Sign up below to join our packing list or drive local cargo circles.
            </p>
          </div>

          <AnimatePresence mode="wait">
            {!formSubmitted ? (
              <form id="volunteer_registration_form" onSubmit={handleVolunteerSubmit} className="space-y-5 font-sans">
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                  <div className="space-y-1">
                    <label className="block text-xs font-semibold text-neutral-700 uppercase">Your Full Name</label>
                    <input
                      type="text"
                      required
                      value={volunteerForm.fullName}
                      onChange={(e) => setVolunteerForm({ ...volunteerForm, fullName: e.target.value })}
                      placeholder="e.g. Cardo Dalisay"
                      className="w-full bg-[#FAF7F2] border border-cream-dark p-2.5 rounded text-sm focus:border-[#7A2E2E] outline-none"
                    />
                  </div>
                  
                  <div className="space-y-1">
                    <label className="block text-xs font-semibold text-neutral-700 uppercase">Your Email Address</label>
                    <input
                      type="email"
                      required
                      value={volunteerForm.email}
                      onChange={(e) => setVolunteerForm({ ...volunteerForm, email: e.target.value })}
                      placeholder="e.g. cardodalisay@email.com"
                      className="w-full bg-[#FAF7F2] border border-cream-dark p-2.5 rounded text-sm focus:border-[#7A2E2E] outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="block text-xs font-semibold text-neutral-700 uppercase">Your Contact Mobile</label>
                    <input
                      type="text"
                      required
                      value={volunteerForm.phone}
                      onChange={(e) => setVolunteerForm({ ...volunteerForm, phone: e.target.value })}
                      placeholder="e.g. 0916 111 2222"
                      className="w-full bg-[#FAF7F2] border border-cream-dark p-2.5 rounded text-sm focus:border-[#7A2E2E] outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div className="space-y-1">
                    <label className="block text-xs font-semibold text-neutral-700 uppercase">Primary Interest Area</label>
                    <select
                      value={volunteerForm.areaOfInterest}
                      onChange={(e) => setVolunteerForm({ ...volunteerForm, areaOfInterest: e.target.value })}
                      className="w-full bg-[#FAF7F2] border border-cream-dark p-2.5 rounded text-sm outline-none focus:border-[#7A2E2E]"
                    >
                      <option value="Teaching Support">Fine Art Teaching Circle (In-class mentor)</option>
                      <option value="Logistics & Packing">Supplies Logistics (Packing individual toolkits)</option>
                      <option value="Transport & Caravan Driving">Caravan Driving (Transporting easels and crates)</option>
                      <option value="Graphic and Tech Support">Digital Identity (Web, photography, and curation)</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="block text-xs font-semibold text-neutral-700 uppercase">Previous Art or Mentoring Experience</label>
                    <input
                      type="text"
                      value={volunteerForm.experience}
                      onChange={(e) => setVolunteerForm({ ...volunteerForm, experience: e.target.value })}
                      placeholder="e.g. Fine Arts graduate, student helper, etc."
                      className="w-full bg-[#FAF7F2] border border-cream-dark p-2.5 rounded text-sm focus:border-[#7A2E2E] outline-none"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-4.5 bg-neutral-900 hover:bg-neutral-800 text-[#FDFBF7] font-semibold tracking-wider uppercase rounded shadow transition-all duration-300 cursor-pointer text-center text-xs flex items-center justify-center gap-2"
                  >
                    <Users className="w-4 h-4 text-gold-cream" />
                    <span>Send Volunteer Registration</span>
                  </button>
                </div>
              </form>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-10 space-y-6 text-neutral-800 select-none"
              >
                <div className="w-16 h-16 bg-[#607954]/10 rounded-full flex items-center justify-center text-[#4E5D45] mx-auto">
                  <Smile className="w-8 h-8 text-[#4E5D45]" />
                </div>

                <div className="space-y-2">
                  <h3 className="font-serif text-xl font-bold text-neutral-900">
                    Caravan Registration Process On Course!
                  </h3>
                  <p className="font-sans text-sm text-neutral-500 font-light max-w-sm mx-auto">
                    Thank you, **{volunteerForm.fullName}**! Kuya Gabriel Bautista will review your availability and trigger a text/WhatsApp confirmation for our next packing event.
                  </p>
                </div>

                <div className="pt-2">
                  <button
                    onClick={() => {
                      setFormSubmitted(false);
                      setVolunteerForm({
                        fullName: '',
                        email: '',
                        phone: '',
                        areaOfInterest: 'Teaching Support',
                        experience: ''
                      });
                    }}
                    className="px-6 py-2 border border-neutral-300 text-neutral-700 hover:bg-neutral-100 rounded text-xs font-mono uppercase transition-all cursor-pointer"
                  >
                    Submit Another Application
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </section>

    </div>
  );
}
