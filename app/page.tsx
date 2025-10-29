// ============================================
// FILE: app/page.tsx (Main Page)
// ============================================
import React from 'react';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { BrandEssence } from '@/components/BrandEssence';
import { FocusAreas } from '@/components/FocusAreas';
import { WhyOpenxel } from '@/components/WhyOpenxel';
import { ProductShowcase } from '@/components/ProductShowcase';
import { CTA } from '@/components/CTA';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans antialiased">
      <Navbar />
      <Hero />
      <BrandEssence />
      <FocusAreas />
      <WhyOpenxel />
      <ProductShowcase />
      <CTA />
      <Footer />
    </div>
  );
}