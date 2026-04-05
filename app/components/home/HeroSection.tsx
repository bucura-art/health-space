'use client';

import React, { useState, useEffect } from 'react';
import './home-modules.css';

const HeroSection: React.FC = () => {
  const [text, setText] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const words = ["Ask about", "Understand", "Improve"];
  const typingSpeed = isDeleting ? 100 : 200;

  useEffect(() => {
    const handleTyping = () => {
      const currentWord = words[wordIndex];
      
      if (!isDeleting) {
        setText(currentWord.substring(0, text.length + 1));
        if (text === currentWord) {
          setTimeout(() => setIsDeleting(true), 1500);
        }
      } else {
        setText(currentWord.substring(0, text.length - 1));
        if (text === '') {
          setIsDeleting(false);
          setWordIndex((prev) => (prev + 1) % words.length);
        }
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, wordIndex]);

  return (
    <section className="relative z-10 min-h-[60vh] flex flex-col items-start justify-center text-left px-8 md:px-20 pt-32 pb-16 bg-gradient-to-bl from-[#bdd3fe] via-[#e5edfe] to-[#fdfdfe] overflow-hidden">
      <div className="max-w-5xl">
        <h1 className="text-5xl md:text-8xl font-black text-stone-900 mb-6 tracking-tighter leading-[0.95]">
          <span className="text-[#005aff] block mb-2">
            {text}
            <span className="animate-pulse border-r-4 border-[#005aff] ml-1"></span>
          </span>
          Your health like never before.
        </h1>
      </div>
    </section>
  );
};

export default HeroSection;