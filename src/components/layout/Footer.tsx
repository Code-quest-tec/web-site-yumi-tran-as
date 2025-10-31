export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-[#D4AF37]/20 bg-gradient-to-b from-black to-[#0A0A0A] mt-auto">
      <div className="container mx-auto px-4 sm:px-6 py-8 md:py-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-6 md:mb-8">
            <h3 className="text-2xl sm:text-3xl font-bold mb-2">
              <span className="text-white">Yummi</span>
              <span className="text-[#D4AF37] ml-1 md:ml-2">Tranças</span>
            </h3>
            <p className="text-sm sm:text-base text-gray-300 mt-3 md:mt-4">
              Transformando seu visual com arte e sofisticação
            </p>
          </div>

          <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-6 sm:gap-8 mb-6 md:mb-8">
            <div className="text-center">
              <h4 className="font-semibold text-white mb-1 md:mb-2 text-sm sm:text-base">Contato</h4>
              <p className="text-gray-400 text-xs sm:text-sm">
                WhatsApp: (11) 99999-9999
              </p>
            </div>
            <div className="text-center">
              <h4 className="font-semibold text-white mb-1 md:mb-2 text-sm sm:text-base">Redes Sociais</h4>
              <a
                href="https://www.instagram.com/yumi_trancass"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#D4AF37] hover:text-[#F4D03F] text-xs sm:text-sm transition-colors"
              >
                @yumi_trancass
              </a>
            </div>
          </div>

          <div className="border-t border-[#D4AF37]/20 pt-4 md:pt-6">
            <p className="text-center text-gray-400 text-xs sm:text-sm">
              © {currentYear} <span className="text-[#D4AF37] font-semibold">Yummi Tranças</span>. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

