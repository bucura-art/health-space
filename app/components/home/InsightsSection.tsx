'use client';

import React from 'react';
import './home-modules.css';

const InsightsSection = () => {
  return (
    <section className="feature-section" id="insights">
      <div className="feature-anchor-circle">
        <span className="text-white text-xl font-black">4</span>
      </div>
      <div className="feature-content">
        
        {/* Left Side: Branding & Description */}
        <div className="space-y-6 pl-14 md:pl-0">
          <div className="inline-block border-2 border-stone-900 text-stone-900 px-4 py-1 rounded-full font-black text-sm uppercase tracking-widest mb-2">
            Health Analytics
          </div>
          <h2 className="heading-xl">
            Personalized <br />
            <span className="heading-xl">Insights.</span>
          </h2>
          <p className="text-xl md:text-2xl text-stone-700 mb-8 max-w-lg leading-snug">
            Understand your patterns through AI-driven insights from conversations and habits to show you the story of your well-being.
          </p>
          
          <ul className="space-y-4 pt-2">
            {[
              'Real-time health pattern detection',
              'Well-being scoring and recommendations',
              'Healthy activities notifications and reminders',
            ].map((item) => (
              <li key={item} className="flex items-center gap-3 text-stone-900 font-bold text-lg">
                <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-[#005aff] text-xs">✓</div>
                {item}
              </li>
            ))}
          </ul>
          
        </div>

        {/* Right Side: Mocked Dashboard */}
        <div className="grid grid-cols-2 gap-4">
          {/* Heart Rate Card */}
          <div className="insight-card col-span-2 md:col-span-1 bg-white border-2 border-brand-blue/10">
            <div className="flex justify-between items-start mb-4">
              <span className="text-stone-700 font-black text-xs uppercase">Heart Rate</span>
            </div>
            <div className="flex items-center justify-center py-2">
              <div className="stat-ring">
                <div className="stat-ring-content">
                  <span className="text-3xl font-black text-stone-900">78</span>
                  <span className="text-[10px] font-bold text-stone-400 uppercase">BPM</span>
                </div>
              </div>
            </div>
            <p className="text-[10px] text-center text-stone-600 font-bold mt-2 italic">Last check-in: 2 hours ago</p>
          </div>

          {/* Mood Trend Card */}
          <div className="insight-card col-span-2 md:col-span-1 bg-white">
            <span className="text-stone-700 font-black text-xs uppercase mb-4">Mood Trend</span>
            <div className="flex items-end gap-2 h-24 pb-2">
              {[40, 60, 45, 80, 55, 90, 75].map((h, i) => (
                <div 
                  key={i} 
                  className="bar-grow bg-brand-blue/20" 
                  style={{ height: `${h}%`, backgroundColor: i === 5 ? '#005aff' : '' }}
                />
              ))}
            </div>
            <p className="text-xs font-bold text-stone-600 mt-2">Improving by 12%</p>
          </div>

          {/* Notifications Card */}
          <div className="insight-card col-span-2 bg-white border-2 border-stone-900">
            <div className="flex justify-between items-start">
              <div>
                <h4 className="font-black text-xl text-stone-900">Reminders & Notifications</h4>
                <p className="text-sm font-medium text-stone-500">Your attention to notifications and reminders</p>
              </div>
              <span className="text-2xl">🔔</span>
            </div>
            <div className="mt-6 flex items-center gap-4">
              <div className="grow bg-stone-100 h-3 rounded-full overflow-hidden">
                <div className="bg-[#005aff] h-full w-[68%]" />
              </div>
              <span className="font-black text-stone-900">68%</span>
            </div>
            
            {/* Simulated Notifications */}
            <div className="mt-6 space-y-3">
              <div className="insight-notification">
                <span className="text-xl">💊</span>
                <div>
                  <p className="text-[10px] font-black text-[#005aff] uppercase tracking-wider">Medication Adherence</p>
                  <p className="text-sm font-bold text-stone-800 leading-tight">
                    It&apos;s been a week since your last medication dose. Don&apos;t forget to take your pills as scheduled.
                  </p>
                </div>
              </div>

              <div className="insight-notification" style={{ animationDelay: '200ms' }}>
                <span className="text-xl">💧</span>
                <div>
                  <p className="text-[10px] font-black text-[#005aff] uppercase tracking-wider">Hydration Goal</p>
                  <p className="text-sm font-bold text-stone-800 leading-tight">
                    It is day 10 of your hydration journey, Remember to drink a glass of water when you wake up.
                  </p>
                </div>
              </div>

              <div className="insight-notification" style={{ animationDelay: '400ms' }}>
                <span className="text-xl">🛌</span>
                <div>
                  <p className="text-[10px] font-black text-[#005aff] uppercase tracking-wider">Sleep Reminder</p>
                  <p className="text-sm font-bold text-stone-800 leading-tight">
                    Your sleep quality has been declining. Try to go to bed by 10 PM for better rest.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default InsightsSection;