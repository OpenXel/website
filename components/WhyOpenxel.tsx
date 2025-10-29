// ============================================
// FILE: components/WhyOpenxel.tsx
// ============================================

import React from 'react';

interface PillarProps {
  title: string;
  subtitle: string;
}

const Pillar: React.FC<PillarProps> = ({ title, subtitle }) => {
  return (
    <div className="text-center group">
      <div className="w-12 h-1 bg-blue-500 mx-auto mb-6 group-hover:w-24 transition-all"></div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-gray-400">{subtitle}</p>
    </div>
  );
};

export const WhyOpenxel = () => {
  const pillars = [
    { title: "Open by Design", subtitle: "Transparent, collaborative, agile." },
    { title: "Pixel-Perfect Precision", subtitle: "Detail that defines excellence." },
    { title: "Future-Ready", subtitle: "Scalable, adaptable, intelligent." },
    { title: "Secure & Compliant", subtitle: "Trust built into every layer." }
  ];

  return (
    <section className="py-24 px-6 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center">Why Choose Openxel</h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {pillars.map((pillar, idx) => (
            <Pillar key={idx} {...pillar} />
          ))}
        </div>
      </div>
    </section>
  );
};