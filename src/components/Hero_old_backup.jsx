import React, { useState } from 'react';

const Hero = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <section className="bg-white pt-8 md:pt-12 pb-12 md:pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Navigation */}
        <nav className="flex items-center justify-between mb-8 md:mb-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-black rounded-sm flex items-center justify-center">
              <div className="w-6 h-6 bg-primary-green rounded-sm"></div>
            </div>
            <span className="text-xl font-bold text-black">Positivus</span>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8 text-black">
            <a href="#about" className="hover:text-gray-600 transition-colors text-lg">About us</a>
            <a href="#services" className="hover:text-gray-600 transition-colors text-lg">Services</a>
            <a href="#cases" className="hover:text-gray-600 transition-colors text-lg">Use Cases</a>
            <a href="#pricing" className="hover:text-gray-600 transition-colors text-lg">Pricing</a>
            <a href="#blog" className="hover:text-gray-600 transition-colors text-lg">Blog</a>
            <button className="bg-white border border-black text-black px-6 py-3 rounded-2xl hover:bg-gray-50 transition-colors text-lg">
              Request a quote
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden flex flex-col space-y-1 w-6 h-4"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <div className="w-6 h-0.5 bg-black"></div>
            <div className="w-6 h-0.5 bg-black"></div>
            <div className="w-6 h-0.5 bg-black"></div>
          </button>
        </nav>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border rounded-lg shadow-lg p-4 mb-8">
            <div className="flex flex-col space-y-4">
              <a href="#about" className="text-black hover:text-gray-600 transition-colors">About us</a>
              <a href="#services" className="text-black hover:text-gray-600 transition-colors">Services</a>
              <a href="#cases" className="text-black hover:text-gray-600 transition-colors">Use Cases</a>
              <a href="#pricing" className="text-black hover:text-gray-600 transition-colors">Pricing</a>
              <a href="#blog" className="text-black hover:text-gray-600 transition-colors">Blog</a>
              <button className="bg-white border border-black text-black px-6 py-3 rounded-2xl hover:bg-gray-50 transition-colors w-full">
                Request a quote
              </button>
            </div>
          </div>
        )}

        {/* Hero Content */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-16 mb-16 md:mb-20">
          {/* Left Content */}
          <div className="flex-1 space-y-6 lg:space-y-8 text-center lg:text-left">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium text-black leading-tight">
              Navigating the digital landscape for success
            </h1>
            <p className="text-base md:text-lg lg:text-xl text-black leading-relaxed max-w-lg mx-auto lg:mx-0">
              Our digital marketing agency helps businesses grow and succeed online through a range of services including SEO, PPC, social media marketing, and content creation.
            </p>
            <div>
              <button className="bg-black text-white px-8 py-4 rounded-2xl text-lg hover:bg-gray-800 transition-colors w-full sm:w-auto">
                Book a consultation
              </button>
            </div>
          </div>
          
          {/* Right Content - Hero Illustration */}
          <div className="flex-1 max-w-2xl w-full">
            <div className="relative w-full h-80 md:h-96 lg:h-[500px]">
              {/* Hero Illustration SVG */}
              <img 
                src="/images/Illustration.png" 
                alt="Digital Marketing Illustration"
                className="w-full h-full object-contain"
              />

                <circle cx="450" cy="350" r="60" fill="#B9FF66" opacity="0.5"/>
                <circle cx="500" cy="80" r="40" fill="#000" opacity="0.1"/>
                
                {/* Laptop/Screen */}
                <rect x="180" y="200" width="240" height="160" rx="12" fill="#191A23"/>
                <rect x="190" y="210" width="220" height="130" rx="4" fill="#fff"/>
                
                {/* Graph/Chart elements */}
                <rect x="200" y="240" width="30" height="60" fill="#B9FF66"/>
                <rect x="240" y="220" width="30" height="80" fill="#B9FF66"/>
                <rect x="280" y="200" width="30" height="100" fill="#B9FF66"/>
                <rect x="320" y="180" width="30" height="120" fill="#B9FF66"/>
                
                {/* Decorative elements */}
                <circle cx="100" cy="300" r="25" fill="#B9FF66"/>
                <path d="M480 200 L520 180 L520 220 Z" fill="#191A23"/>
                <rect x="450" y="120" width="60" height="40" rx="8" fill="#f3f3f3"/>
                
                {/* Digital marketing icons */}
                <circle cx="80" cy="180" r="20" fill="#B9FF66"/>
                <text x="80" y="185" textAnchor="middle" fontSize="16">�</text>
                
                <circle cx="520" cy="320" r="20" fill="#191A23"/>
                <text x="520" y="325" textAnchor="middle" fontSize="16" fill="white">📈</text>
                
                <circle cx="150" cy="380" r="18" fill="#B9FF66"/>
                <text x="150" y="385" textAnchor="middle" fontSize="14">💰</text>
              </svg>
            </div>
          </div>
        </div>

        {/* Company Logos */}
        <div className="flex flex-wrap justify-center lg:justify-between items-center gap-6 lg:gap-8 py-8 lg:py-12 grayscale opacity-60">
          {/* Amazon */}
          <div className="flex items-center">
            <svg width="120" height="40" viewBox="0 0 120 40" fill="none">
              <path d="M69.3 28.9c-5.4 4-13.2 6.1-19.9 6.1-9.4 0-17.9-3.5-24.3-9.3-.5-.5-.1-1.1.5-.7 7.1 4.1 15.9 6.6 25 6.6 6.1 0 12.9-1.3 19.1-3.9.9-.4 1.7.6.8 1.2z" fill="#FF9900"/>
              <path d="M71.4 26.5c-.7-.9-4.6-.4-6.4-.2-.5.1-.6-.4-.1-.7 3.1-2.2 8.2-1.6 8.8-.8.6.8-.2 6.3-3.3 8.9-.5.4-.9.2-.7-.3.6-1.5 2-4.9 1.7-5.9z" fill="#FF9900"/>
              <path d="M64.7 9.1v-2c0-.3.2-.5.5-.5h9c.3 0 .5.2.5.5v1.7c0 .3-.2.6-.5.9l-4.7 6.7c1.7-.1 3.6.2 5.2 1.1.4.2.5.5.5.9v2.1c0 .3-.3.6-.6.4-2.7-1.4-6.3-1.6-9.3.1-.3.2-.6-.1-.6-.4v-2c0-.3 0-.8.3-1.2l5.4-7.8h-4.7c-.3 0-.5-.2-.5-.5z" fill="#000"/>
              <path d="M20.6 20.3h-2.7c-.3 0-.5-.2-.5-.4V9.6c0-.3.3-.5.6-.5h2.5c.3 0 .5.2.5.4v1.4h.1c.7-1.4 1.8-2.1 3.4-2.1 1.6 0 2.6.7 3.3 2.1.7-1.4 2.3-2.1 3.6-2.1 1.1 0 2.3.5 3 1.3.8.9 1 2.2 1 3.6v7.1c0 .3-.3.5-.6.5h-2.7c-.3 0-.5-.2-.5-.4v-6c0-.7.1-2.5-.9-2.5-.4 0-.7.2-.9.6-.2.4-.2 1.1-.2 1.7v5.9c0 .3-.3.5-.6.5h-2.7c-.3 0-.5-.2-.5-.4v-6c0-1.3.2-3.1-1-3.1-.4 0-.7.2-.9.6-.2.4-.2 1.1-.2 1.7v5.9c0 .3-.3.5-.6.5z" fill="#000"/>
              <path d="M75.1 8.7c4 0 6.2 3.4 6.2 7.8 0 4.2-2.4 7.6-6.2 7.6-3.9 0-6.1-3.4-6.1-7.7 0-4.3 2.2-7.7 6.1-7.7zm0 2.8c-2 0-2.1 2.7-2.1 4.4 0 1.7-.1 5.3 2.1 5.3 2.1 0 2.2-3 2.2-4.8 0-1.2-.1-2.6-.4-3.7-.3-.9-.7-1.2-1.8-1.2z" fill="#000"/>
              <path d="M87.7 20.3h-2.7c-.3 0-.5-.2-.5-.4V9.6c0-.3.3-.5.6-.5h2.5c.3 0 .5.2.5.4v1.7h.1c.8-1.6 1.9-2.4 3.7-2.4 1.2 0 2.4.4 3.2 1.6.7 1.1.7 2.9.7 4.2v5.6c0 .3-.3.5-.6.5h-2.7c-.3 0-.5-.2-.5-.4v-4.8c0-1.9.2-4.7-2.1-4.7-.8 0-1.5.5-1.9 1.3-.4 1-.5 2-.5 3.1v4.9c0 .3-.3.5-.6.5z" fill="#000"/>
            </svg>
          </div>
          
          {/* Dribbble */}
          <div className="flex items-center">
            <svg width="120" height="40" viewBox="0 0 120 40" fill="none">
              <path d="M60 8c-6.6 0-12 5.4-12 12s5.4 12 12 12 12-5.4 12-12-5.4-12-12-12zm0 21.6c-5.3 0-9.6-4.3-9.6-9.6s4.3-9.6 9.6-9.6 9.6 4.3 9.6 9.6-4.3 9.6-9.6 9.6z" fill="#0D0C22"/>
              <path d="M25.2 24h16.8l-2.4-6.8H23.5c.2 2.3.9 4.5 1.7 6.8z" fill="#0D0C22"/>
              <path d="M78.5 17.2H94.4c-.8-2.3-1.5-4.5-1.7-6.8H76.8l1.7 6.8z" fill="#0D0C22"/>
            </svg>
          </div>
          
          {/* HubSpot */}
          <div className="flex items-center">
            <svg width="120" height="40" viewBox="0 0 120 40" fill="none">
              <path d="M25 15h8v2h-6v3h5v2h-5v4h6v2h-8V15z" fill="#33475B"/>
              <path d="M52 15v8c0 2.2-1.8 4-4 4s-4-1.8-4-4v-8h2v8c0 1.1.9 2 2 2s2-.9 2-2v-8h2z" fill="#33475B"/>
              <circle cx="88" cy="20" r="8" fill="#FF7A59"/>
            </svg>
          </div>
          
          {/* Notion */}
          <div className="flex items-center">
            <svg width="120" height="40" viewBox="0 0 120 40" fill="none">
              <path d="M30 10h60v20H30V10z" fill="none" stroke="#000" strokeWidth="2"/>
              <path d="M35 15h10v2H35v-2zm0 4h15v2H35v-2zm0 4h12v2H35v-2z" fill="#000"/>
            </svg>
          </div>
          
          {/* Netflix */}
          <div className="flex items-center">
            <svg width="120" height="40" viewBox="0 0 120 40" fill="none">
              <path d="M25 10h8l8 20h-6l-1-3h-8l-1 3h-6l8-20zm4 4l-2 8h4l-2-8z" fill="#D81F26"/>
              <path d="M75 10v20h-4V18l-6 12h-2l-6-12v12h-4V10h6l6 12 6-12h4z" fill="#D81F26"/>
            </svg>
          </div>
          
          {/* Zoom */}
          <div className="flex items-center">
            <svg width="120" height="40" viewBox="0 0 120 40" fill="none">
              <path d="M30 15h12v2H34v8h8v2H30V15z" fill="#2D8CFF"/>
              <circle cx="55" cy="20" r="5" fill="none" stroke="#2D8CFF" strokeWidth="2"/>
              <circle cx="75" cy="20" r="5" fill="none" stroke="#2D8CFF" strokeWidth="2"/>
              <path d="M90 15v12h8v-8h-8z" fill="#2D8CFF"/>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
