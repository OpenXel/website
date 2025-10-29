
// ============================================
// FILE: components/ProductShowcase.tsx
// ============================================

import React from 'react';

export const ProductShowcase = () => {
  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-8">
          Where innovation meets precision.
        </h2>
        
        {/* PRODUCT IMAGE: Replace with your product screenshots/mockups */}
        <div className="relative h-96 bg-gradient-to-br from-gray-100 to-gray-200 rounded-3xl overflow-hidden mt-12">
          {/* Option 1: Animated Grid Placeholder (current) */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="grid grid-cols-3 gap-4 opacity-20">
              {[...Array(9)].map((_, i) => (
                <div 
                  key={i} 
                  className="w-24 h-24 bg-gray-400 rounded-lg animate-pulse" 
                  style={{animationDelay: `${i * 0.1}s`}}
                ></div>
              ))}
            </div>
          </div>
          
          {/* Option 2: Replace with product images (uncomment below) */}
          {/* <img 
            src="/images/product-dashboard.png" 
            alt="Openxel Product Dashboard" 
            className="w-full h-full object-cover"
          /> */}
          
          {/* Option 3: Multiple product screenshots in a grid */}
          {/* <div className="grid grid-cols-2 gap-4 p-8">
            <img src="/images/product-1.png" alt="Product 1" className="rounded-lg" />
            <img src="/images/product-2.png" alt="Product 2" className="rounded-lg" />
            <img src="/images/product-3.png" alt="Product 3" className="rounded-lg" />
            <img src="/images/product-4.png" alt="Product 4" className="rounded-lg" />
          </div> */}
        </div>
      </div>
    </section>
  );
};
