'use client';

export function Header() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full border-b border-gray-200 bg-white/90 backdrop-blur-sm">
      <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
        <button
          onClick={() => scrollToSection('hero')}
          className="text-xl font-bold text-gray-900 hover:text-gray-700 cursor-pointer"
        >
          Traças Control
        </button>
        <ul className="flex gap-6">
          <li>
            <button
              onClick={() => scrollToSection('hero')}
              className="text-gray-700 hover:text-gray-900 transition-colors"
            >
              Início
            </button>
          </li>
          <li>
            <button
              onClick={() => scrollToSection('sobre')}
              className="text-gray-700 hover:text-gray-900 transition-colors"
            >
              Sobre
            </button>
          </li>
          <li>
            <button
              onClick={() => scrollToSection('instagram')}
              className="text-gray-700 hover:text-gray-900 transition-colors"
            >
              Instagram
            </button>
          </li>
        </ul>
      </nav>
    </header>
  );
}

