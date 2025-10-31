import FavoriteBorderOutlinedIcon from '@mui/icons-material/FavoriteBorderOutlined';
import AutoAwesomeOutlinedIcon from '@mui/icons-material/AutoAwesomeOutlined';
import StarBorderOutlinedIcon from '@mui/icons-material/StarBorderOutlined';
import StarOutlinedIcon from '@mui/icons-material/StarOutlined';
import DiamondOutlinedIcon from '@mui/icons-material/DiamondOutlined';
import FaceOutlinedIcon from '@mui/icons-material/FaceOutlined';
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';

export function Servicos() {
  const servicos = [
    {
      titulo: 'Tranças',
      descricao: 'Variedade de estilos de tranças artesanais para todos os gostos e ocasiões.',
      Icone: FavoriteBorderOutlinedIcon,
      cor: 'from-[#1A1A1A] to-[#2A2A2A]'
    },
    {
      titulo: 'CrochêBraids',
      descricao: 'Técnica moderna que combina crochê com tranças para um visual único e sofisticado.',
      Icone: AutoAwesomeOutlinedIcon,
      cor: 'from-[#2A2A2A] to-[#1A1A1A]'
    },
    {
      titulo: 'Entrelace',
      descricao: 'Tranças entrelaçadas com precisão, criando padrões elegantes e duradouros.',
      Icone: StarBorderOutlinedIcon,
      cor: 'from-[#1A1A1A] to-[#2A2A2A]'
    },
    {
      titulo: 'Nagô',
      descricao: 'Tranças tradicionais africanas com acabamento impecável e estilo autêntico.',
      Icone: StarOutlinedIcon,
      cor: 'from-[#2A2A2A] to-[#1A1A1A]'
    },
    {
      titulo: 'Penteados com Trança',
      descricao: 'Penteados exclusivos que combinam tranças com criatividade para ocasiões especiais.',
      Icone: DiamondOutlinedIcon,
      cor: 'from-[#1A1A1A] to-[#2A2A2A]'
    },
    {
      titulo: 'Maquiagem Blindada',
      descricao: 'Maquiagem de longa duração perfeita para eventos, resistente à água e suor.',
      Icone: FaceOutlinedIcon,
      cor: 'from-[#2A2A2A] to-[#1A1A1A]'
    },
    {
      titulo: 'Atendimento a Domicílio',
      descricao: 'Serviço personalizado no conforto da sua casa, com todo o cuidado e atenção que você merece.',
      Icone: HomeOutlinedIcon,
      cor: 'from-[#1A1A1A] to-[#2A2A2A]'
    }
  ];

  return (
    <section id="servicos" className="min-h-screen flex items-center justify-center bg-gradient-to-b from-black via-[#0A0A0A] to-[#1A1A1A] py-16 md:py-32">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-3 md:mb-4">
              Nossos <span className="text-[#D4AF37]">Serviços</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto mb-4 md:mb-6"></div>
            <p className="text-base md:text-lg text-gray-400 max-w-2xl mx-auto px-2">
              Serviços especializados em tranças, penteados e maquiagem para realçar sua beleza
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
            {servicos.map((servico, index) => (
              <div
                key={index}
                className={`p-5 sm:p-6 md:p-8 bg-gradient-to-br ${servico.cor} rounded-xl md:rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2 border border-[#D4AF37]/20 group`}
              >
                <div className="flex justify-center mb-3 md:mb-4 transform group-hover:scale-110 transition-transform">
                  <servico.Icone className="text-[#D4AF37]" sx={{ fontSize: { xs: 40, sm: 48, md: 60 } }} />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold mb-2 md:mb-3 text-center text-white">
                  {servico.titulo}
                </h3>
                <p className="text-sm sm:text-base text-gray-300 text-center leading-relaxed">
                  {servico.descricao}
                </p>
                <div className="mt-4 md:mt-6 flex justify-center">
                  <div className="w-12 h-0.5 bg-[#D4AF37]"></div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 md:mt-16 text-center px-4">
            <p className="text-base md:text-lg text-gray-300 mb-4 md:mb-6">
              Entre em contato para agendar seu atendimento personalizado
            </p>
            <a
              href="https://wa.me/5511999999999"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block w-full sm:w-auto px-6 md:px-8 py-3 md:py-4 bg-[#D4AF37] text-black font-semibold rounded-full hover:bg-[#F4D03F] transition-all transform hover:scale-105 shadow-lg hover:shadow-xl shadow-[#D4AF37]/50 text-sm md:text-base"
            >
              Agendar Agora
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

