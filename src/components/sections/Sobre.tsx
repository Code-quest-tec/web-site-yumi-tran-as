import StarsOutlinedIcon from '@mui/icons-material/StarsOutlined';
import DiamondOutlinedIcon from '@mui/icons-material/DiamondOutlined';
import WorkspacePremiumOutlinedIcon from '@mui/icons-material/WorkspacePremiumOutlined';

export function Sobre() {
  return (
    <section id="sobre" className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[#1A1A1A] via-black to-[#0A0A0A] py-16 md:py-32">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-3 md:mb-4">
              Sobre a <span className="text-[#D4AF37]">Yummi Tranças</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto"></div>
          </div>
          
          <div className="mb-10 md:mb-12">
            <p className="text-base sm:text-lg md:text-xl text-gray-300 text-center leading-relaxed max-w-3xl mx-auto mb-6 md:mb-8 px-2">
              Na Yummi Tranças, acreditamos que cada cabelo conta uma história. 
              Somos especialistas em transformar seus fios em verdadeiras obras de arte, 
              criando penteados únicos e sofisticados que refletem sua personalidade.
            </p>
            <p className="text-base sm:text-lg text-gray-400 text-center leading-relaxed max-w-3xl mx-auto px-2">
              Com técnica refinada e dedicação artesanal, oferecemos um serviço exclusivo 
              que combina tradição e modernidade, sempre com um toque dourado de sofisticação.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8 mt-12 md:mt-16">
            <div className="p-5 sm:p-6 md:p-8 bg-gradient-to-br from-[#1A1A1A] to-[#2A2A2A] rounded-xl md:rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2 border border-[#D4AF37]/20">
              <div className="flex justify-center mb-3 md:mb-4">
                <StarsOutlinedIcon className="text-[#D4AF37]" sx={{ fontSize: { xs: 32, sm: 40, md: 48 } }} />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold mb-3 md:mb-4 text-center text-white">Qualidade</h3>
              <p className="text-sm sm:text-base text-gray-300 text-center">
                Materiais de primeira linha e técnicas comprovadas para resultados duradouros e perfeitos.
              </p>
            </div>
            
            <div className="p-5 sm:p-6 md:p-8 bg-gradient-to-br from-[#2A2A2A] to-[#1A1A1A] rounded-xl md:rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2 border-2 border-[#D4AF37]/30">
              <div className="flex justify-center mb-3 md:mb-4">
                <DiamondOutlinedIcon className="text-[#D4AF37]" sx={{ fontSize: { xs: 32, sm: 40, md: 48 } }} />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold mb-3 md:mb-4 text-center text-white">Exclusividade</h3>
              <p className="text-sm sm:text-base text-gray-300 text-center">
                Cada trança é única, criada especialmente para você, respeitando seu estilo e personalidade.
              </p>
            </div>
            
            <div className="p-5 sm:p-6 md:p-8 bg-gradient-to-br from-[#1A1A1A] to-[#2A2A2A] rounded-xl md:rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2 border border-[#D4AF37]/20 sm:col-span-2 lg:col-span-1">
              <div className="flex justify-center mb-3 md:mb-4">
                <WorkspacePremiumOutlinedIcon className="text-[#D4AF37]" sx={{ fontSize: { xs: 32, sm: 40, md: 48 } }} />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold mb-3 md:mb-4 text-center text-white">Sofisticação</h3>
              <p className="text-sm sm:text-base text-gray-300 text-center">
                Detalhes refinados que fazem a diferença, transformando seu visual com elegância e classe.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

