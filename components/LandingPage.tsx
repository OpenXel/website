"use client";

import React, { useState, useEffect } from 'react';
import { ArrowRight, Shield, Package, Code, Cloud, Film, Menu, X } from 'lucide-react';
import Link from "next/link";

const LandingPage = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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

  const pillars = [
    { title: "Open by Design", subtitle: "Transparent, collaborative, agile." },
    { title: "Pixel-Perfect Precision", subtitle: "Detail that defines excellence." },
    { title: "Future-Ready", subtitle: "Scalable, adaptable, intelligent." },
    { title: "Secure & Compliant", subtitle: "Trust built into every layer." }
  ];

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans antialiased">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 backdrop-blur-xl border-b border-gray-200' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="text-2xl font-bold tracking-tight">
            Open<span className="text-blue-600">xel</span>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/#solutions" className="text-sm font-medium hover:text-blue-600 transition-colors">Solutions</Link>
            <Link href="/#about" className="text-sm font-medium hover:text-blue-600 transition-colors">About</Link>
            <Link href="/#contact" className="text-sm font-medium hover:text-blue-600 transition-colors">Contact</Link>
            <button className="px-6 py-2 bg-blue-600 text-white rounded-full text-sm font-medium hover:bg-blue-700 transition-all hover:shadow-lg hover:scale-105">
              Get Started
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <div className="px-6 py-4 space-y-4">
              <Link href="/#solutions" className="block text-sm font-medium">Solutions</Link>
              <Link href="/#about" className="block text-sm font-medium">About</Link>
              <Link href="/#contact" className="block text-sm font-medium">Contact</Link>
              <button className="w-full px-6 py-2 bg-blue-600 text-white rounded-full text-sm font-medium">
                Get Started
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-24 px-6 min-h-screen flex items-center justify-center relative overflow-hidden">
        {/* Animated Background */}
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
            <button className="group px-8 py-4 bg-blue-600 text-white rounded-full text-base font-medium hover:bg-blue-700 transition-all hover:shadow-2xl hover:scale-105 flex items-center gap-2">
              Get Started
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-8 py-4 border-2 border-gray-900 text-gray-900 rounded-full text-base font-medium hover:bg-gray-900 hover:text-white transition-all">
              Explore Solutions
            </button>
          </div>
        </div>
      </section>

      {/* Brand Essence Section */}
      <section id="about" className="py-24 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Innovation should be<br />open and precise.
            </h2>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              OpenXel empowers businesses to design, develop, and deploy smarter software — blending security, creativity, and speed.
            </p>
            <Link href="/#about" className="inline-flex items-center gap-2 text-blue-600 font-medium hover:gap-4 transition-all">
              Learn More About Us
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
          <div className="relative h-96 bg-gradient-to-br from-blue-500 to-purple-600 rounded-3xl overflow-hidden group">
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
            <div className="absolute inset-0 flex items-center justify-center text-white text-6xl font-bold opacity-20">
              OpenXel
            </div>
          </div>
        </div>
      </section>

      {/* Focus Areas Section */}
      <section id="solutions" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">What We Do</h2>
            <p className="text-xl text-gray-600">Solutions crafted for modern businesses</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <div 
                key={idx}
                className="group p-8 bg-white rounded-2xl border border-gray-200 hover:border-blue-500 hover:shadow-2xl transition-all duration-300 cursor-pointer hover:-translate-y-2"
              >
                <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Openxel Section */}
      <section className="py-24 px-6 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center">Why Choose Openxel</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {pillars.map((pillar, idx) => (
              <div key={idx} className="text-center group">
                <div className="w-12 h-1 bg-blue-500 mx-auto mb-6 group-hover:w-24 transition-all"></div>
                <h3 className="text-xl font-bold mb-2">{pillar.title}</h3>
                <p className="text-gray-400">{pillar.subtitle}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visual Preview Section */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8">
            Where innovation meets precision.
          </h2>
          
          <div className="relative h-96 bg-gradient-to-br from-gray-100 to-gray-200 rounded-3xl overflow-hidden mt-12">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="grid grid-cols-3 gap-4 opacity-20">
                {[...Array(9)].map((_, i) => (
                  <div key={i} className="w-24 h-24 bg-gray-400 rounded-lg animate-pulse" style={{animationDelay: `${i * 0.1}s`}}></div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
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

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="md:col-span-2">
              <div className="text-3xl font-bold mb-4">
                Open<span className="text-blue-500">xel</span>
              </div>
              <p className="text-gray-400 mb-6">
                Your open ecosystem for pixel-perfect solutions.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/#" className="hover:text-white transition-colors">Solutions</Link></li>
                <li><Link href="/#" className="hover:text-white transition-colors">About</Link></li>
                <li><Link href="/#" className="hover:text-white transition-colors">Careers</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Connect</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/#" className="hover:text-white transition-colors">Contact</Link></li>
                <li><Link href="/#" className="hover:text-white transition-colors">LinkedIn</Link></li>
                <li><Link href="/#" className="hover:text-white transition-colors">Twitter</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-gray-800 text-center text-gray-400 text-sm">
            © 2025 OpenXel. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;