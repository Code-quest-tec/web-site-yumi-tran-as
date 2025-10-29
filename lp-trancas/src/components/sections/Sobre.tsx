export function Sobre() {
  return (
    <section id="sobre" className="min-h-screen flex items-center justify-center bg-white py-32">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-6 text-center">
            Sobre Nós
          </h2>
          <p className="text-lg text-gray-600 mb-8 text-center leading-relaxed">
            Especialistas em controle e eliminação de traças, oferecendo serviços
            profissionais para proteger suas roupas, alimentos e móveis desses insetos
            daninhos.
          </p>
          <div className="grid md:grid-cols-2 gap-8 mt-12">
            <div className="p-6 bg-gray-50 rounded-lg">
              <h3 className="text-xl font-semibold mb-3">Nossa Missão</h3>
              <p className="text-gray-600">
                Eliminar traças de forma segura e eficaz, protegendo os pertences de nossos
                clientes com métodos comprovados e produtos de alta qualidade.
              </p>
            </div>
            <div className="p-6 bg-gray-50 rounded-lg">
              <h3 className="text-xl font-semibold mb-3">Nossa Visão</h3>
              <p className="text-gray-600">
                Ser referência nacional em controle de traças, utilizando tecnologia
                avançada e técnicas ecológicas para um ambiente livre de pragas.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

