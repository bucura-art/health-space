'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { facilities, Facility } from '../../data/facilities';
import './home-modules.css';

const FacilitiesSection = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [selected, setSelected] = useState<Facility | null>(facilities.find(f => f.id === 3) || null);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="feature-section" id="facilities">
      <div className="feature-anchor-circle">
        <span className="text-white text-xl font-black">3</span>
      </div>
      <div className="feature-content">
        
        {/* Left Side: Description */}
        <div className="space-y-6 pl-14 md:pl-0">
          <div className="inline-block border-2 border-stone-900 text-stone-900 px-4 py-1 rounded-full font-black text-sm uppercase tracking-widest mb-2">
            Facilities Locator
          </div>
          <h2 className="heading-xl">
            Health Services <br />
            <span className="heading-xl">Near You.</span>
          </h2>
          <p className="text-xl md:text-2xl text-stone-700 mb-8 max-w-lg leading-snug">
            Quickly find specialized counselors, youth centers, and support facilities across Rwanda. Private, secure, and always accessible.
          </p>
          
          <ul className="space-y-4 pt-2">
            {[
              'Real-time GPS direction support',
              'Find mind ease places in one click',
              'Confidential access to youth support services'
            ].map((item) => (
              <li key={item} className="flex items-center gap-3 text-stone-900 font-bold text-lg">
                <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-[#005aff] text-xs">✓</div>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Right Side: Map Interface */}
        <div className="map-container relative flex items-center justify-center">
          {isLoading ? (
            <div className="relative flex items-center justify-center flex-col gap-8">
              <div className="relative flex items-center justify-center w-20 h-20">
                <div className="loading-circle" />
                <div className="loading-circle delay-75" style={{ animationDelay: '0.5s' }} />
                <div className="loading-circle delay-150" style={{ animationDelay: '1s' }} />
                <div className="w-4 h-4 bg-brand-blue rounded-full shadow-lg z-10" />
              </div>
              <p className="font-black text-stone-400 uppercase tracking-[0.3em] animate-pulse">Locating...</p>
            </div>
          ) : (
            <>
              {/* Layer 1: Clipped Map & Markers */}
              <div className="absolute inset-0 overflow-hidden rounded-[2.5rem]">
                <div 
                  className="relative w-full h-full"
                  style={{ animation: 'fade-in-zoom 0.7s ease-out forwards' }}
                >
                  <Image 
                    src="/images/rwanda-map.png" 
                    alt="Rwanda Map" 
                    fill 
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-contain scale-105 md:scale-100 opacity-40 grayscale p-8"
                  />
                  
                  {facilities.map((f) => (
                    <div 
                      key={f.id}
                      className={`map-marker ${f.color}`}
                      style={{ left: f.coords.x, top: f.coords.y }}
                      onClick={() => setSelected(f)}
                    >
                      <div className={`marker-pulse ${f.color}`} />
                    </div>
                  ))}
                </div>
              </div>

              {/* Layer 2: Popups (Outside the clipping container) */}
              {selected && (
                <div className="facility-popup">
                  <button onClick={() => setSelected(null)} className="absolute top-3 right-3 text-stone-700 hover:text-stone-900">✕</button>
                  <h4 className="font-black text-stone-900 text-lg leading-tight mb-1 mt-2">{selected.name}</h4>
                  <p className="text-sm font-bold text-stone-500 mb-4">{selected.location}</p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {selected.services.map(s => (
                      <span key={s} className="bg-blue-50 text-[10px] font-bold px-2 py-1 rounded-md text-brand-blue"># {s}</span>
                    ))}
                  </div>
                  <a href={selected.gmaps} target="_blank" rel="noreferrer" className="block w-full bg-[#005aff] text-white text-center py-3 rounded-2xl font-black text-sm hover:bg-[0044cc]/80 transition-colors">Get Directions</a>
                </div>
              )}
            </>
          )}
        </div>

      </div>
    </section>
  );
};

export default FacilitiesSection;