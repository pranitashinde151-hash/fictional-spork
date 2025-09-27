import React, { useState } from 'react';

const Hero = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <section className="bg-white pt-4 sm:pt-6 md:pt-12 pb-8 sm:pb-12 md:pb-20 w-full">
      <div className="w-full max-w-none xl:max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
        {/* Navigation */}
        <nav className="flex items-center justify-between mb-6 sm:mb-8 md:mb-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <img src="/images/logo.png" alt="Positivus" className="h-6 sm:h-7 md:h-8" />
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-black">Positivus</h1>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-6 xl:space-x-8 text-black">
            <a href="#about" className="hover:text-gray-600 transition-colors text-base xl:text-lg">About us</a>
            <a href="#services" className="hover:text-gray-600 transition-colors text-base xl:text-lg">Services</a>
            <a href="#cases" className="hover:text-gray-600 transition-colors text-base xl:text-lg">Use Cases</a>
            <a href="#pricing" className="hover:text-gray-600 transition-colors text-base xl:text-lg">Pricing</a>
            <a href="#blog" className="hover:text-gray-600 transition-colors text-base xl:text-lg">Blog</a>
            <button className="bg-white border border-black text-black px-4 py-2 xl:px-6 xl:py-3 rounded-xl xl:rounded-2xl hover:bg-gray-50 transition-colors text-base xl:text-lg">
              Request a quote
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="lg:hidden flex flex-col space-y-1 w-6 h-4 z-50"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle mobile menu"
          >
            <div className={`w-6 h-0.5 bg-black transition-transform ${isMobileMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`}></div>
            <div className={`w-6 h-0.5 bg-black transition-opacity ${isMobileMenuOpen ? 'opacity-0' : ''}`}></div>
            <div className={`w-6 h-0.5 bg-black transition-transform ${isMobileMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></div>
          </button>
        </nav>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white border rounded-lg shadow-lg p-4 mb-6 sm:mb-8 relative z-40">
            <div className="flex flex-col space-y-3">
              <a href="#about" className="text-black hover:text-gray-600 transition-colors py-2 text-base" onClick={() => setIsMobileMenuOpen(false)}>About us</a>
              <a href="#services" className="text-black hover:text-gray-600 transition-colors py-2 text-base" onClick={() => setIsMobileMenuOpen(false)}>Services</a>
              <a href="#cases" className="text-black hover:text-gray-600 transition-colors py-2 text-base" onClick={() => setIsMobileMenuOpen(false)}>Use Cases</a>
              <a href="#pricing" className="text-black hover:text-gray-600 transition-colors py-2 text-base" onClick={() => setIsMobileMenuOpen(false)}>Pricing</a>
              <a href="#blog" className="text-black hover:text-gray-600 transition-colors py-2 text-base" onClick={() => setIsMobileMenuOpen(false)}>Blog</a>
              <button className="bg-white border border-black text-black px-6 py-3 rounded-xl hover:bg-gray-50 transition-colors w-full mt-2 text-base">
                Request a quote
              </button>
            </div>
          </div>
        )}

        {/* Hero Content */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 sm:gap-8 lg:gap-16 mb-12 sm:mb-16 md:mb-20">
          {/* Left Content */}
          <div className="flex-1 space-y-4 sm:space-y-6 lg:space-y-8 text-center lg:text-left order-2 lg:order-1">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-medium text-black leading-tight">
              Navigating the digital landscape for success
            </h1>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-black leading-relaxed max-w-md sm:max-w-lg mx-auto lg:mx-0">
              Our digital marketing agency helps businesses grow and succeed online through a range of services including SEO, PPC, social media marketing, and content creation.
            </p>
            <div className="pt-2">
              <button className="bg-black text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl sm:rounded-2xl text-base sm:text-lg hover:bg-gray-800 transition-colors w-full sm:w-auto">
                Book a consultation
              </button>
            </div>
          </div>
          
          {/* Right Content - Hero Illustration */}
          <div className="flex-1 max-w-sm sm:max-w-md md:max-w-lg lg:max-w-2xl w-full order-1 lg:order-2">
            <div className="relative w-full h-64 sm:h-80 md:h-96 lg:h-[500px]">
              <img 
                src="/images/Illustration.png" 
                alt="Digital Marketing Illustration"
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>

        {/* Company Logos */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:flex lg:justify-between items-center gap-4 sm:gap-6 lg:gap-8 py-6 sm:py-8 lg:py-12 grayscale opacity-60">
          <img src="/svgs/Company logo-1.svg" alt="Company Logo" className="h-8 sm:h-10 lg:h-12 mx-auto lg:mx-0" />
          <img src="/svgs/Company logo-2.svg" alt="Company Logo" className="h-8 sm:h-10 lg:h-12 mx-auto lg:mx-0" />
          <img src="/svgs/Company logo-3.svg" alt="Company Logo" className="h-8 sm:h-10 lg:h-12 mx-auto lg:mx-0" />
          <img src="/svgs/Company logo-4.svg" alt="Company Logo" className="h-8 sm:h-10 lg:h-12 mx-auto lg:mx-0" />
          <img src="/svgs/Company logo-5.svg" alt="Company Logo" className="h-8 sm:h-10 lg:h-12 mx-auto lg:mx-0 col-span-2 sm:col-span-1" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
