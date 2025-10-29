// ============================================
// FILE: components/Hero.tsx
// ============================================

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export const Hero = () => {
  return (
    <section className="pt-32 pb-24 px-6 min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Animated Background Gradient */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
      </div>

      <div className="max-w-5xl mx-auto text-center">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-tight">
          Your open ecosystem for<br />
          <span className="relative">
            <span className="text-blue-600">pixel-perfect</span>
            <span className="absolute bottom-0 left-0 w-full h-1 bg-blue-600/30 rounded-full"></span>
          </span> solutions.
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
          Build secure, scalable, and stunning digital products — faster than ever.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link href="/contact" className="group px-8 py-4 bg-blue-600 text-white rounded-full text-base font-medium hover:bg-blue-700 transition-all hover:shadow-2xl hover:scale-105 flex items-center gap-2 inline-flex">
            Get Started
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <button className="px-8 py-4 border-2 border-gray-900 text-gray-900 rounded-full text-base font-medium hover:bg-gray-900 hover:text-white transition-all">
            Explore Solutions
          </button>
        </div>
      </div>
    </section>
  );
};
