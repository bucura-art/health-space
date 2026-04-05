'use client';

import React from 'react';
import './home-modules.css';

const GuidanceSection = () => {
  const missions = [
    {
      id: 1,
      title: 'Hydration sprint',
      progress: 60,
      icon: '💧',
      status: 'Progress',
      color: 'bg-blue-500',
      activity: 'Drink 1L of water per day'
    },
    {
      id: 2,
      title: 'Digital well-being',
      progress: 100,
      icon: '📵',
      status: 'Progress',
      color: 'bg-green-500',
      activity: 'No phone usage after 22:00 PM'
    },
    {
      id: 3,
      title: 'Quit smoking',
      progress: 40,
      icon: '🚭',
      status: 'Progress',
      color: 'bg-orange-500',
      activity: 'Limit to 2 cigarettes per day'
    },
    {
      id: 4,
      title: 'Physical Exercise',
      progress: 20,
      icon: '🏃',
      status: 'Joined',
      color: 'bg-purple-500',
      activity: 'Ride, Jump, Run, or Walk for 30 minutes per day'
    }
  ];

  return (
    <section className="feature-section" id="guidance">
      <div className="feature-anchor-circle">
        <span className="text-white text-xl font-black">2</span>
      </div>
      <div className="feature-content">
        
        {/* Left Side: Description */}
        <div className="space-y-6 pl-14 md:pl-0">
          <div className="inline-block border-2 border-stone-900 text-stone-900 px-4 py-1 rounded-full font-black text-sm uppercase tracking-widest mb-2">
            Health Guidance
          </div>
          <h2 className="heading-xl">
            Healthy <br />
            <span className="heading-xl">Best practices.</span>
          </h2>
          <p className="text-xl md:text-2xl text-stone-700 mb-8 max-w-lg leading-snug">
            Explore healthy journeys tailored by doctors, coaches and experts. Small steps, measured progress, lasting impact.
          </p>
          <ul className="space-y-4 pt-2">
            {[
              'Custom step-by-step journeys',
              'Peers encouragement & nudges',
              'Daily and weekly habit tracking',
            ].map((item) => (
              <li key={item} className="flex items-center gap-3 text-stone-900 font-bold text-lg">
                <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-brand-blue text-xs">✓</div>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Right Side: Simulated Mission List */}
        <div className="space-y-4">
          {missions.map((mission) => (
            <div key={mission.id} className="mission-card group">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{mission.icon}</span>
                  <div>
                    <h5 className="font-bold text-stone-900">{mission.title}</h5>
                    <p className="text-sm text-stone-900 mt-1 leading-tight">{mission.activity}</p>
                  </div>
                </div>
                <div className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${mission.status === 'Completed' ? 'bg-green-100 text-green-600' : 'bg-blue-50 text-brand-blue'}`}>
                  {mission.status}
                </div>
              </div>
              
              <div className="progress-bar-bg">
                <div 
                  className={`h-full ${mission.color} transition-all duration-1000`} 
                  style={{ width: `${mission.progress}%` }}
                />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default GuidanceSection;
