// ============================================
// FILE: components/BrandEssence.tsx
// ============================================

"use client";

import React from 'react';
import { ArrowRight } from 'lucide-react';
import Link from "next/link";

export const BrandEssence = () => {
  return (
    <section id="about" className="py-24 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
            Innovation should be<br />open and precise.
          </h2>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            Openxel empowers businesses to design, develop, and deploy smarter software — blending security, creativity, and speed.
          </p>
          <Link href="/#" className="inline-flex items-center gap-2 text-blue-600 font-medium hover:gap-4 transition-all">
            Learn More About Us
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
        
        {/* IMAGE: Replace with your company image or illustration */}
        <div className="relative h-96 bg-gradient-to-br from-blue-500 to-purple-600 rounded-3xl overflow-hidden group">
          {/* Option 1: Gradient Placeholder (current) */}
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
          <div className="absolute inset-0 flex items-center justify-center text-white text-6xl font-bold opacity-20">
            OpenXel
          </div>
          
          {/* Option 2: Replace with actual image (uncomment below) */}
          {/* <img 
            src="/images/team-collaboration.jpg" 
            alt="Openxel Team" 
            className="w-full h-full object-cover"
          /> */}
        </div>
      </div>
    </section>
  );
};
