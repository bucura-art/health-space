'use client';

import React, { useState } from 'react';
import Image from 'next/image';

const FooterSection: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleFormSubmit = () => {
    setSubmitted(true);
  };

  return (
    <footer className="relative overflow-hidden bg-stone-900">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40"
        style={{ backgroundImage: "url('/images/footer-image.jpg')" }}
      />
      <div className="relative bg-gradient-to-t from-black/80 via-transparent to-transparent py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="w-24 h-24 mx-auto mb-8 rounded-2xl overflow-hidden shadow-2xl opacity-90 border border-white/10">
            <Image 
              src="/images/app-logo.jpg" 
              alt="Rwanda Health Space" 
              width={96}
              height={96}
              className="object-cover"
            />
          </div>
          <h3 className="text-3xl md:text-4xl font-bold text-white mb-4 drop-shadow-2xl tracking-tight">HEALTH SPACE APP</h3>
          <p className="text-lg md:text-2xl text-white/80 mb-16 max-w-2xl mx-auto leading-relaxed">
            A mobile app with real-time AI support, personalized health insights, guided healthy programs and easy access to health facilities in Rwanda.
            </p>
          <p className="text-4xl md:text-5xl font-black text-yellow-400 mb-8 drop-shadow-lg tracking-widest">COMING SOON</p>
          
          <div className="mb-12 flex justify-center px-4 min-h-[64px]">
            <form 
              action="https://docs.google.com/forms/d/e/1FAIpQLSdGGb52LGkp3Ql3G1Rj75sjTuK--CtTZou-LxOi1jSdfKjvVw/formResponse"
              method="POST"
              target="hidden_iframe"
              onSubmit={handleFormSubmit}
              className={`flex flex-col sm:flex-row gap-3 w-full max-w-md mx-auto ${submitted ? 'hidden' : ''}`}
            >
              <input 
                type="email" 
                name="entry.1602231229"
                placeholder="Enter your email" 
                required
                className="flex-1 px-4 py-3 rounded-lg bg-white text-stone-900 font-medium focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <button 
                type="submit"
                className="w-full sm:w-auto px-6 py-3 bg-[#005aff] hover:bg-[#0044cc] text-white font-bold rounded-lg transition-all duration-300 shadow-lg"
              >
                Join waitlist
              </button>
            </form>
            {submitted && (
              <div className="text-green-400 font-black text-xl tracking-widest animate-pulse py-3">
                THANK YOU! YOU&apos;RE ON THE LIST.
              </div>
            )}
          </div>
          
          {/* Hidden iframe to prevent page reload */}
          <iframe 
            name="hidden_iframe" 
            id="hidden_iframe" 
            style={{ display: 'none' }}
          ></iframe>

          <div className="flex flex-wrap justify-center gap-6 text-xs font-bold mb-12 px-8 tracking-widest">
            <a href="privacy" className="text-white transition-colors duration-300 drop-shadow-lg flex items-center gap-1 group">
              Privacy
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="group-hover:translate-y-[-2px] transition-transform duration-300">
                <path d="M12 3L12 15M12 3L9 6M12 3L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M20 10V19C20 20.1046 19.1046 21 18 21H6C4.89543 21 4 20.1046 4 19V10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            <a href="terms" className="text-white transition-colors duration-300 drop-shadow-lg flex items-center gap-1 group">
              Terms
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="group-hover:translate-y-[-2px] transition-transform duration-300">
                <path d="M12 3L12 15M12 3L9 6M12 3L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M20 10V19C20 20.1046 19.1046 21 18 21H6C4.89543 21 4 20.1046 4 19V10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            <a href="feedback" className="text-white transition-colors duration-300 drop-shadow-lg flex items-center gap-1 group">
              Feedback
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="group-hover:translate-y-[-2px] transition-transform duration-300">
                <path d="M12 3L12 15M12 3L9 6M12 3L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M20 10V19C20 20.1046 19.1046 21 18 21H6C4.89543 21 4 20.1046 4 19V10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
