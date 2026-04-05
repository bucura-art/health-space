'use client';

import React, { useEffect, useState } from 'react';

const ScrollLine = () => {
  const [scrollWidth, setScrollWidth] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const winScroll = document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = (winScroll / height) * 100;
      setScrollWidth(scrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="line-container">
      {/* The background track is handled by line-container's bg */}
      
      {/* The Filling Line */}
      <div 
        className="w-full bg-[#005aff] shadow-[0_0_10px_rgba(0,90,255,0.5)] transition-all duration-150 ease-out"
        style={{ height: `${scrollWidth}%` }}
      />
    </div>
  );
};

export default ScrollLine;