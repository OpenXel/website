// ============================================
// FILE: components/Navbar.tsx
// ============================================

"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 backdrop-blur-xl border-b border-gray-200' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* LOGO: Replace with your actual logo image */}
        <div className="text-2xl font-bold tracking-tight">
          {/* Option 1: Text Logo */}
         {/* <Link href="/" className="text-2xl font-bold tracking-tight">
            Open<span className="text-blue-600">Xel</span>
          </Link> */}
          
          {/* Option 2: Image Logo (uncomment and add your logo) */}
           <Link href="/" className="text-2xl font-bold tracking-tight">
            <img src="logo_openxel.png" alt="OpenXel" className="h-25" />
          </Link>
         
        </div>
        
        
        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          <Link href="/#solutions" className="text-sm font-medium hover:text-blue-600 transition-colors">Solutions</Link>
          <Link href="/#about" className="text-sm font-medium hover:text-blue-600 transition-colors">About</Link>
          <Link href="/#contact" className="text-sm font-medium hover:text-blue-600 transition-colors">Contact</Link>
          <Link href="/contact" className="px-6 py-2 bg-blue-600 text-white rounded-full text-sm font-medium hover:bg-blue-700 transition-all hover:shadow-lg hover:scale-105 inline-flex items-center justify-center">
            Get Started
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="px-6 py-4 space-y-4">
            <Link href="/#solutions" className="block text-sm font-medium">Solutions</Link >
            <Link href="/#about" className="block text-sm font-medium">About</Link>
            <Link href="/#contact" className="block text-sm font-medium">Contact</Link>
            <Link href="/contact" className="w-full px-6 py-2 bg-blue-600 text-white rounded-full text-sm font-medium inline-flex justify-center">
              Get Started
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};
