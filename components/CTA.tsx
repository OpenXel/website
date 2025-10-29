// ============================================
// FILE: components/CTA.tsx
// ============================================
import React from 'react';
import Link from 'next/link';

export const CTA = () => {
  return (
    <section id="contact" className="py-24 px-6 bg-blue-600 text-white">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-8">
          Let's build something<br />extraordinary — together.
        </h2>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link href="/contact" className="px-8 py-4 bg-white text-blue-600 rounded-full text-base font-medium hover:bg-gray-100 transition-all hover:shadow-2xl hover:scale-105">
            Talk to Us
          </Link>
          <Link href="/contact" className="px-8 py-4 border-2 border-white text-white rounded-full text-base font-medium hover:bg-white hover:text-blue-600 transition-all">
            See Our Work
          </Link>
        </div>
      </div>
    </section>
  );
};
