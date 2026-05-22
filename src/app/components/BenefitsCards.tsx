import { Shield, Leaf, Zap, Award, Palette, CheckCircle } from 'lucide-react';

export function BenefitsCards() {
  const benefits = [
    { icon: Shield, title: 'Segurança', color: '#00A6FF' },
    { icon: Leaf, title: 'Sustentável', color: '#10B981' },
    { icon: Zap, title: 'Instalação rápida', color: '#FFCC00' },
    { icon: Award, title: 'Alta resistência', color: '#A020F0' },
    { icon: Palette, title: 'Design moderno', color: '#00A6FF' },
    { icon: CheckCircle, title: 'Conformidade', color: '#C026FF' }
  ];

  return (
    <section className="w-full py-16 bg-[#020617] relative">
      <div className="max-w-[1920px] mx-auto px-12">
        <div className="grid grid-cols-6 gap-6">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="group relative bg-gradient-to-br from-[#030B1A]/60 to-[#020617]/60 backdrop-blur-xl border border-white/5 rounded-3xl p-8 hover:border-[#00A6FF]/40 transition-all duration-300"
              style={{
                boxShadow: '0 10px 40px rgba(0,0,0,0.3)'
              }}
            >
              {/* Glow Effect */}
              <div
                className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 blur-xl transition-opacity"
                style={{
                  background: `radial-gradient(circle at center, ${benefit.color}15, transparent)`
                }}
              ></div>

              <div className="relative z-10 flex flex-col items-center text-center space-y-4">
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center transition-all group-hover:scale-110"
                  style={{
                    background: `linear-gradient(135deg, ${benefit.color}20, ${benefit.color}10)`,
                    boxShadow: `0 0 30px ${benefit.color}30`
                  }}
                >
                  <benefit.icon
                    size={32}
                    style={{ color: benefit.color }}
                    className="drop-shadow-[0_0_10px_currentColor]"
                  />
                </div>
                <h3 className="text-white font-bold text-lg">{benefit.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
