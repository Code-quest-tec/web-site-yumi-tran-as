'use client';

export function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-white pt-24"
    >
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
          Controle de Traças Profissional
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Soluções eficazes e seguras para eliminar traças de roupas e traças de alimentos,
          protegendo seu lar com métodos modernos e sustentáveis.
        </p>
      </div>
    </section>
  );
}

