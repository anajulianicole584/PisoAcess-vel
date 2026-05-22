import { Truck, CreditCard, ShieldCheck, Zap } from 'lucide-react';

export function BenefitsSection() {
  const benefits = [
    {
      icon: Truck,
      title: 'Enviamos para todo o Brasil',
      description: 'Entrega rápida e segura',
      gradient: 'from-cyan-500/20 to-blue-500/20',
      iconColor: 'text-cyan-400',
      borderColor: 'border-cyan-500/20',
      hoverGlow: 'hover:shadow-[0_0_30px_rgba(34,211,238,0.2)]'
    },
    {
      icon: CreditCard,
      title: 'Pagamento facilitado',
      description: 'Parcele em até 12x sem juros',
      gradient: 'from-purple-500/20 to-indigo-500/20',
      iconColor: 'text-purple-400',
      borderColor: 'border-purple-500/20',
      hoverGlow: 'hover:shadow-[0_0_30px_rgba(139,92,246,0.2)]'
    },
    {
      icon: ShieldCheck,
      title: 'Compra 100% segura',
      description: 'Ambiente protegido',
      gradient: 'from-indigo-500/20 to-blue-500/20',
      iconColor: 'text-indigo-400',
      borderColor: 'border-indigo-500/20',
      hoverGlow: 'hover:shadow-[0_0_30px_rgba(99,102,241,0.2)]'
    },
    {
      icon: Zap,
      title: 'Desconto no PIX',
      description: '5% de desconto à vista',
      gradient: 'from-emerald-500/20 to-cyan-500/20',
      iconColor: 'text-emerald-400',
      borderColor: 'border-emerald-500/20',
      hoverGlow: 'hover:shadow-[0_0_30px_rgba(16,185,129,0.2)]'
    }
  ];

  return (
    <section className="w-full bg-[#020617] py-12 border-y border-purple-500/10">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="grid grid-cols-4 gap-6">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className={`bg-slate-900/40 backdrop-blur-sm p-6 rounded-xl border ${benefit.borderColor} ${benefit.hoverGlow} transition-all duration-300 group hover:border-opacity-40`}
            >
              <div className={`w-14 h-14 bg-gradient-to-br ${benefit.gradient} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <benefit.icon className={benefit.iconColor} size={26} />
              </div>
              <h3 className="font-semibold text-white mb-2">{benefit.title}</h3>
              <p className="text-sm text-slate-400">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
