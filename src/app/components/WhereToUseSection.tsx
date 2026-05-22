import { Footprints, School, Hospital, ShoppingBag, Train, Building2 } from 'lucide-react';

export function WhereToUseSection() {
  const places = [
    { icon: Footprints, name: 'Calçadas', gradient: 'from-cyan-500/20 to-blue-500/20', iconColor: 'text-cyan-400' },
    { icon: School, name: 'Escolas', gradient: 'from-purple-500/20 to-indigo-500/20', iconColor: 'text-purple-400' },
    { icon: Hospital, name: 'Hospitais', gradient: 'from-indigo-500/20 to-blue-500/20', iconColor: 'text-indigo-400' },
    { icon: ShoppingBag, name: 'Shoppings', gradient: 'from-blue-500/20 to-cyan-500/20', iconColor: 'text-blue-400' },
    { icon: Train, name: 'Estações', gradient: 'from-cyan-500/20 to-teal-500/20', iconColor: 'text-cyan-400' },
    { icon: Building2, name: 'Prédios Públicos', gradient: 'from-purple-500/20 to-pink-500/20', iconColor: 'text-purple-400' }
  ];

  return (
    <section className="w-full bg-[#020617] py-20 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple-500/5 rounded-full blur-3xl"></div>

      <div className="max-w-[1400px] mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-white via-indigo-200 to-cyan-200 bg-clip-text text-transparent">
              Onde usar piso tátil?
            </span>
          </h2>
          <p className="text-slate-400 text-lg">Aplicações versáteis para diversos ambientes</p>
        </div>

        <div className="grid grid-cols-6 gap-6 mb-16">
          {places.map((place, index) => (
            <div
              key={index}
              className="bg-slate-900/40 backdrop-blur-sm rounded-2xl p-8 border border-purple-500/20 hover:border-cyan-500/40 hover:shadow-[0_0_40px_rgba(139,92,246,0.2)] transition-all duration-300 group cursor-pointer"
            >
              <div className="flex flex-col items-center text-center">
                <div className={`w-20 h-20 bg-gradient-to-br ${place.gradient} rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 group-hover:shadow-[0_0_30px_rgba(139,92,246,0.3)] transition-all duration-300`}>
                  <place.icon className={`${place.iconColor} group-hover:drop-shadow-[0_0_10px_rgba(139,92,246,0.8)]`} size={32} />
                </div>
                <p className="font-medium text-white group-hover:text-cyan-400 transition-colors">{place.name}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-slate-900/60 via-purple-900/40 to-slate-900/60 backdrop-blur-xl rounded-3xl p-12 border border-purple-500/20 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl"></div>

          <div className="text-center relative z-10">
            <h3 className="text-3xl font-bold mb-4">
              <span className="bg-gradient-to-r from-white to-cyan-200 bg-clip-text text-transparent">
                Tem um projeto de acessibilidade?
              </span>
            </h3>
            <p className="text-lg mb-8 text-slate-300 max-w-2xl mx-auto">
              Fale com nossos especialistas e receba um orçamento personalizado
            </p>
            <button className="bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-600 text-white px-10 py-4 rounded-xl font-semibold shadow-[0_0_40px_rgba(34,211,238,0.4)] hover:shadow-[0_0_50px_rgba(34,211,238,0.6)] transition-all hover:scale-105">
              Solicitar Orçamento
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
