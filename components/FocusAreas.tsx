// ============================================
// FILE: components/FocusAreas.tsx
// ============================================

'use client';
import React from 'react';
import { Shield, Package, Code, Cloud, Film } from 'lucide-react';
import { ServiceCard } from './ServiceCard';

export const FocusAreas = () => {
  const services = [
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Data Safety & Infrastructure",
      description: "Protect your business with enterprise-grade data security."
    },
    {
      icon: <Package className="w-8 h-8" />,
      title: "Prebuilt Components",
      description: "Accelerate your roadmap with modular, ready-to-use tools."
    },
    {
      icon: <Code className="w-8 h-8" />,
      title: "Software & App Development",
      description: "Custom, scalable products crafted for perfection."
    },
    {
      icon: <Cloud className="w-8 h-8" />,
      title: "DevOps Consultancy",
      description: "Automation and cloud scalability, simplified."
    },
    {
      icon: <Film className="w-8 h-8" />,
      title: "Motion & Creative Tech",
      description: "Bring your brand to life with cinematic storytelling."
    }
  ];

  return (
    <section id="solutions" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">What We Do</h2>
          <p className="text-xl text-gray-600">Solutions crafted for modern businesses</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <ServiceCard key={idx} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
};
