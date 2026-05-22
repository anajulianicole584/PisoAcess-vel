import { Leaf, Recycle, Droplet, Award } from 'lucide-react';

export function SustainabilitySection() {
  const features = [
    {
      icon: Recycle,
      title: 'PVC Reciclável',
      description: 'Material 100% reciclável'
    },
    {
      icon: Leaf,
      title: 'Produção Sustentável',
      description: 'Processo eco-friendly'
    },
    {
      icon: Droplet,
      title: 'Menos Impacto',
      description: 'Redução de resíduos'
    },
    {
      icon: Award,
      title: 'Certificações',
      description: 'Selos ambientais'
    }
  ];

  return (
    <section className="w-full py-20 bg-[#020617] relative overflow-hidden">
      {/* Green Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#10B981]/10 rounded-full blur-[150px]"></div>

      <div className="max-w-[1920px] mx-auto px-12 relative z-10">
        <div className="bg-gradient-to-br from-[#10B981]/20 via-[#059669]/10 to-transparent backdrop-blur-xl border border-[#10B981]/30 rounded-[3rem] p-16 relative overflow-hidden">
          {/* Glow Effects */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#10B981]/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#059669]/20 rounded-full blur-3xl"></div>

          <div className="relative z-10">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-3 px-6 py-3 bg-[#10B981]/10 backdrop-blur-xl border border-[#10B981]/30 rounded-full mb-6">
                <Leaf className="text-[#10B981]" size={24} />
                <span className="text-xl font-bold text-white">COMPROMISSO COM A SUSTENTABILIDADE</span>
              </div>
              <p className="text-[#B8C0CC] text-lg max-w-2xl mx-auto">
                Nossos pisos táteis são produzidos com responsabilidade ambiental, garantindo qualidade sem comprometer o futuro do planeta.
              </p>
            </div>

            <div className="grid grid-cols-4 gap-8">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="bg-[#030B1A]/60 backdrop-blur-sm border border-[#10B981]/20 rounded-2xl p-8 text-center hover:border-[#10B981]/50 hover:shadow-[0_0_40px_rgba(16,185,129,0.2)] transition-all group"
                >
                  <div className="w-20 h-20 bg-gradient-to-br from-[#10B981]/20 to-[#059669]/20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                    <feature.icon className="text-[#10B981]" size={40} />
                  </div>
                  <h3 className="text-white font-bold text-xl mb-3">{feature.title}</h3>
                  <p className="text-[#B8C0CC] text-sm">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
