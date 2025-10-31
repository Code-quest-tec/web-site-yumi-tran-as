'use client';

import InstagramIcon from '@mui/icons-material/Instagram';

export function Instagram() {
  const instagramHandle = '@yumi_trancass';
  const instagramUrl = 'https://www.instagram.com/yumi_trancass';

  return (
    <section id="instagram" className="bg-gradient-to-b from-black via-[#0A0A0A] to-[#1A1A1A] py-16 md:py-24">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-md mx-auto text-center">
          {/* Title */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-3 md:mb-4">
            Nosso <span className="text-[#D4AF37]">Instagram</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto mb-8 md:mb-12"></div>

          {/* Icon and Handle */}
          <div className="flex items-center justify-center gap-2 mb-6 md:mb-8">
            <InstagramIcon className="text-[#D4AF37]" sx={{ fontSize: { xs: 24, sm: 28 } }} />
            <span className="text-[#D4AF37] font-bold text-lg sm:text-xl">{instagramHandle}</span>
          </div>

          {/* Large Instagram Logo */}
          <div className="mb-6 md:mb-8 flex justify-center">
            <div className="relative">
              <InstagramIcon className="text-[#D4AF37]" sx={{ fontSize: { xs: 96, sm: 112, md: 128 } }} />
            </div>
          </div>

          {/* Text */}
          <p className="text-base sm:text-lg text-gray-300 mb-6 md:mb-8 font-medium">Siga-nos e acompanhe nossos trabalhos</p>

          {/* View Profile Button */}
          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block w-full sm:w-auto bg-[#D4AF37] text-black px-8 sm:px-10 py-3 md:py-4 rounded-full font-semibold hover:bg-[#F4D03F] transition-all transform hover:scale-105 shadow-lg hover:shadow-xl shadow-[#D4AF37]/50 mb-12 text-sm sm:text-base"
          >
            Ver Perfil no Instagram
          </a>
        </div>
      </div>
    </section>
  );
}

