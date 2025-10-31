'use client';

import { useState, useEffect, useRef } from 'react';

export function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 });
  const sectionRef = useRef<HTMLElement>(null);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        setMousePosition({ x, y });
      }
    };

    const section = sectionRef.current;
    if (section) {
      section.addEventListener('mousemove', handleMouseMove);
      return () => {
        section.removeEventListener('mousemove', handleMouseMove);
      };
    }
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-[#0A0A0A] to-[#1A1A1A] pt-20 md:pt-24 pb-16 px-4 relative overflow-hidden"
    >
      {/* Interactive mouse follower effect */}
      <div
        className="absolute pointer-events-none transition-all duration-700 ease-out"
        style={{
          left: `${mousePosition.x}%`,
          top: `${mousePosition.y}%`,
          transform: 'translate(-50%, -50%)',
        }}
      >
        <div className="w-[500px] h-[500px] md:w-[700px] md:h-[700px] bg-[#D4AF37]/5 rounded-full blur-3xl"></div>
      </div>

      {/* Static decorative elements */}
      <div className="absolute top-20 left-5 md:left-10 w-48 h-48 md:w-72 md:h-72 bg-[#D4AF37]/10 rounded-full blur-3xl transition-opacity duration-1000"></div>
      <div className="absolute bottom-20 right-5 md:right-10 w-64 h-64 md:w-96 md:h-96 bg-[#D4AF37]/5 rounded-full blur-3xl transition-opacity duration-1000"></div>
      
      {/* Additional interactive gradient */}
      <div
        className="absolute inset-0 opacity-30 pointer-events-none transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle 600px at ${mousePosition.x}% ${mousePosition.y}%, rgba(212, 175, 55, 0.15) 0%, transparent 50%)`,
        }}
      ></div>
      
      <div className="container mx-auto px-4 text-center relative z-10">
        <div className="mb-6 md:mb-8">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-3 md:mb-4">
            <span className="text-white">Yummi</span>
            <span className="text-[#D4AF37] ml-2 md:ml-3">Tranças</span>
          </h1>
          <div className="w-24 md:w-32 h-1 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto mt-3 md:mt-4"></div>
        </div>
        <p className="text-lg sm:text-xl md:text-2xl text-gray-300 mb-3 md:mb-4 max-w-3xl mx-auto font-light px-2">
          Arte e Beleza em cada Trança
        </p>
        <p className="text-base sm:text-lg text-gray-400 mb-8 md:mb-12 max-w-2xl mx-auto px-4">
          Transforme seu visual com nossos penteados exclusivos e sofisticados. 
          Cada trança é uma obra de arte única.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center px-4">
          <button
            onClick={() => scrollToSection('servicos')}
            className="w-full sm:w-auto px-6 md:px-8 py-3 md:py-4 bg-[#D4AF37] text-black font-semibold rounded-full hover:bg-[#F4D03F] transition-all transform hover:scale-105 shadow-lg hover:shadow-xl shadow-[#D4AF37]/50 text-sm md:text-base"
          >
            Ver Serviços
          </button>
          <button
            onClick={() => scrollToSection('instagram')}
            className="w-full sm:w-auto px-6 md:px-8 py-3 md:py-4 bg-transparent text-white font-semibold rounded-full border-2 border-[#D4AF37] hover:bg-[#D4AF37]/10 transition-all transform hover:scale-105 shadow-md text-sm md:text-base"
          >
            Nosso Instagram
          </button>
        </div>
      </div>
    </section>
  );
}

