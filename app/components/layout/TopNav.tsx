'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

const TopNav = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 flex items-center justify-between md:justify-center gap-6 px-8 md:px-20 py-4 border-b border-stone-200/50 bg-white/80 backdrop-blur-xl shadow-sm transition-all duration-300">
      {/* Logo Section */}
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg overflow-hidden border border-white/50 shadow-sm">
          <Image
            src="/images/app-logo.jpg"
            alt="Health Space Logo"
            width={32}
            height={32}
            className="object-cover"
            priority
          />
        </div>
        <span className="text-lg font-black tracking-tight text-stone-900 whitespace-nowrap">
          HEALTH SPACE
        </span>
      </div>
      
      {/* Navigation Link */}
      <Link 
        href="/join"
        className="bg-[#005aff] text-white px-5 py-2 rounded-xl font-bold text-sm uppercase tracking-wider hover:bg-[#0044cc]/80 transition-all shadow-lg active:scale-95"
      >
        Join
      </Link>
    </nav>
  );
};

export default TopNav;