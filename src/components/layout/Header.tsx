'use client';

import { useState } from 'react';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setIsMenuOpen(false); // Close menu on mobile after clicking
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full border-b border-[#D4AF37]/20 bg-black/95 backdrop-blur-md shadow-lg">
      <nav className="container mx-auto px-4 py-3 md:py-5 flex items-center justify-between">
        <button
          onClick={() => scrollToSection('hero')}
          className="text-xl md:text-2xl font-bold cursor-pointer flex items-center gap-1 md:gap-2 group"
        >
          <span className="text-white group-hover:text-[#D4AF37] transition-colors">Yummi</span>
          <span className="text-[#D4AF37] font-extrabold">Tranças</span>
        </button>
        
        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-6 lg:gap-8 items-center">
          <li>
            <button
              onClick={() => scrollToSection('hero')}
              className="text-gray-300 hover:text-[#D4AF37] transition-colors font-medium text-sm lg:text-base"
            >
              Início
            </button>
          </li>
          <li>
            <button
              onClick={() => scrollToSection('servicos')}
              className="text-gray-300 hover:text-[#D4AF37] transition-colors font-medium text-sm lg:text-base"
            >
              Serviços
            </button>
          </li>
          <li>
            <button
              onClick={() => scrollToSection('sobre')}
              className="text-gray-300 hover:text-[#D4AF37] transition-colors font-medium text-sm lg:text-base"
            >
              Sobre
            </button>
          </li>
          <li>
            <button
              onClick={() => scrollToSection('instagram')}
              className="text-gray-300 hover:text-[#D4AF37] transition-colors font-medium text-sm lg:text-base"
            >
              Instagram
            </button>
          </li>
        </ul>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden text-[#D4AF37] p-2"
          aria-label="Toggle menu"
        >
          {isMenuOpen ? (
            <CloseIcon sx={{ fontSize: 24 }} />
          ) : (
            <MenuIcon sx={{ fontSize: 24 }} />
          )}
        </button>
      </nav>

      {/* Mobile Menu */}
      <div 
        className={`md:hidden border-t border-[#D4AF37]/20 bg-black/98 backdrop-blur-md overflow-hidden transition-all duration-300 ease-in-out ${
          isMenuOpen 
            ? 'max-h-96 opacity-100 translate-x-0' 
            : 'max-h-0 opacity-0 translate-x-full'
        }`}
      >
        <ul className="flex flex-col py-4 px-4 space-y-4">
          <li className={`transition-all duration-300 delay-75 ${isMenuOpen ? 'translate-x-0 opacity-100' : 'translate-x-8 opacity-0'}`}>
            <button
              onClick={() => scrollToSection('hero')}
              className="w-full text-left text-gray-300 hover:text-[#D4AF37] transition-colors font-medium py-2"
            >
              Início
            </button>
          </li>
          <li className={`transition-all duration-300 delay-100 ${isMenuOpen ? 'translate-x-0 opacity-100' : 'translate-x-8 opacity-0'}`}>
            <button
              onClick={() => scrollToSection('servicos')}
              className="w-full text-left text-gray-300 hover:text-[#D4AF37] transition-colors font-medium py-2"
            >
              Serviços
            </button>
          </li>
          <li className={`transition-all duration-300 delay-150 ${isMenuOpen ? 'translate-x-0 opacity-100' : 'translate-x-8 opacity-0'}`}>
            <button
              onClick={() => scrollToSection('sobre')}
              className="w-full text-left text-gray-300 hover:text-[#D4AF37] transition-colors font-medium py-2"
            >
              Sobre
            </button>
          </li>
          <li className={`transition-all duration-300 delay-200 ${isMenuOpen ? 'translate-x-0 opacity-100' : 'translate-x-8 opacity-0'}`}>
            <button
              onClick={() => scrollToSection('instagram')}
              className="w-full text-left text-gray-300 hover:text-[#D4AF37] transition-colors font-medium py-2"
            >
              Instagram
            </button>
          </li>
        </ul>
      </div>
    </header>
  );
}

