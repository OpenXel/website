// ============================================
// FILE: components/Footer.tsx
// ============================================
// import { Link } from 'lucide-react';
import React from 'react';
import Link from "next/link";


export const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            {/* FOOTER LOGO: Replace with your logo */}
            <div className="text-3xl font-bold mb-4">
              {/* Option 1: Text Logo */}
              Open<span className="text-blue-500">Xel</span>
              
              {/* Option 2: Image Logo (uncomment below) */}
              {/* <img src="/logo-white.svg" alt="Openxel" className="h-10" /> */}
            </div>
            <p className="text-gray-400 mb-6">
              Your open ecosystem for pixel-perfect solutions.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold mb-4">Company</h4>
            <ul className="space-y-2 text-gray-400">
              <li><Link href="/#solutions" className="hover:text-white transition-colors">Solutions</Link></li>
              <li><Link href="/#about" className="hover:text-white transition-colors">About</Link></li>
              <li><Link href="/#" className="hover:text-white transition-colors">Careers</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-4">Connect</h4>
            <ul className="space-y-2 text-gray-400">
              <li><Link href="#contact" className="hover:text-white transition-colors">Contact</Link></li>
              <li><Link href="https://www.linkedin.com/company/openxel/" className="hover:text-white transition-colors">LinkedIn</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-gray-800 text-center text-gray-400 text-sm">
          © 2025 OpenXel. All rights reserved.
        </div>
      </div>
    </footer>
  );
};
