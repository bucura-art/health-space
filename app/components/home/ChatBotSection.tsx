'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import ChatWidget from './ChatWidget';
import './home-modules.css';

const ChatBotSection = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);

  return (
    <section className="feature-section" id="chatbot">
      <div className="feature-anchor-circle">
        <span className="text-white text-xl font-black">1</span>
      </div>
      <div className="feature-content">
        <div className="space-y-6 pl-14 md:pl-0">
          <div className="inline-block border-2 border-stone-900 text-stone-900 px-4 py-1 rounded-full font-black text-sm uppercase tracking-widest mb-2">
            AI Support
          </div>
          <h2 className="heading-xl">
            Baza <br />
            <span className="heading-xl">Shangazi AI.</span>
          </h2>
          <p className="text-xl md:text-2xl text-stone-700 mb-8 max-w-lg leading-snug">
            Get instant advice on mental and sexual reproductive health, 
            in different languages including Kinyaranda.
          </p>
          <ul className="space-y-4 pt-2">
            {['Get your health AI companion', 'SOS & Hotlines Recommendation', 'Kinyarwanda language support'].map((item) => (
              <li key={item} className="flex items-center gap-3 text-stone-900 font-bold text-lg">
                <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-[#005aff] text-xs">✓</div>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Right Side: Simulated Chat Card (Button) */}
        <button 
          onClick={() => setIsChatOpen(true)}
          className="relative group text-left transition-transform hover:scale-[1.01] active:scale-[0.99] w-full"
        >
          <div className="absolute -inset-4 bg-linear-to-tr from-blue-400 to-indigo-400 rounded-[2rem] blur-2xl opacity-20 group-hover:opacity-30 transition-opacity"></div>
          
          <div className="relative bg-white rounded-[2rem] h-[400px] w-full flex flex-col shadow-2xl overflow-hidden border-2 border-white pointer-events-none">
            {/* Chat Header */}
            <div className="p-4 bg-white border-b border-stone-100 flex items-center gap-3">
              <div className="relative w-10 h-10 rounded-xl overflow-hidden shadow-lg border-2 border-brand-blue">
                <Image 
                  src="/images/app-logo.jpg" 
                  alt="Auntie Avatar" 
                  fill 
                  sizes="40px"
                  className="object-cover" 
                />
              </div>
              <div>
                <h4 className="font-bold text-stone-900 text-base">Baza Shangazi</h4>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                  <span className="text-[10px] font-bold text-stone-500 uppercase tracking-wider">Online & Caring</span>
                </div>
              </div>
            </div>

            {/* Messages Area (Simulated Preview) */}
            <div className="grow overflow-y-auto p-5 space-y-4 custom-scrollbar bg-white">
              <div className="chat-bubble-user">Ese niki nakora ku bijyanye n&apos;ibibazo byanjye by&apos;imyororokere?</div>
              <div className="chat-bubble-ai">Ncobora kugufasha kuri ibyo bibazo. Mbwira neza ikibazo cyawe, ndagerageza kuguha inama zikwiriye.</div>
            </div>

            {/* Input Area (Simulated) */}
            <div className="p-4 bg-white border-t border-stone-100">
              <div className="relative flex items-center">
                <div className="absolute left-3 text-stone-400">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 10v2a7 7 0 01-14 0v-2m14 0h2m-2 0v2a7 7 0 01-14 0v-2m0 0H3" />
                  </svg>
                </div>
                <div className="w-full bg-white border-2 border-blue-50 rounded-2xl py-3 pl-12 pr-14 font-medium text-sm text-stone-400">
                  Baza shangazi..
                </div>
                <div className="absolute right-1.5 bg-[#005aff] text-white p-2.5 rounded-xl">
                  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg>
                </div>
              </div>
              <p className="text-[10px] text-center mt-3 font-black text-stone-700 uppercase tracking-widest">AI ishobora kwibeshya, genzura amakuru neza</p>
            </div>
          </div>
        </button>

        {/* The Actual Widget */}
        <ChatWidget isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
      </div>
    </section>
  );
};

export default ChatBotSection;
