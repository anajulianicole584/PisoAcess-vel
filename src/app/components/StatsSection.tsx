export function StatsSection() {
  const stats = [
    { value: '10K+', label: 'Projetos entregues', gradient: 'from-[#00A6FF] to-[#008CFF]' },
    { value: '98%', label: 'Satisfação', gradient: 'from-[#A020F0] to-[#C026FF]' },
    { value: '24h', label: 'Suporte ativo', gradient: 'from-[#FFCC00] to-[#FFC400]' },
    { value: 'Todo o Brasil', label: 'Entregas', gradient: 'from-[#00A6FF] to-[#A020F0]' }
  ];

  const companies = [
    'Ambev', 'Vivo', 'Petrobras', 'Magalu', 'Raízen', 'Rede D\'Or'
  ];

  return (
    <section className="w-full py-20 bg-[#020617] relative">
      <div className="max-w-[1920px] mx-auto px-12">
        {/* Stats Cards */}
        <div className="grid grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="relative bg-gradient-to-br from-[#030B1A]/80 to-[#020617]/80 backdrop-blur-xl border border-[#00A6FF]/20 rounded-3xl p-10 hover:border-[#00A6FF]/50 transition-all group"
              style={{
                boxShadow: '0 20px 60px rgba(0,166,255,0.1)'
              }}
            >
              <div className="relative z-10">
                <div className={`text-5xl font-black mb-3 bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(0,166,255,0.8)]`}>
                  {stat.value}
                </div>
                <div className="text-[#B8C0CC] text-base font-medium">{stat.label}</div>
              </div>

              {/* Glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#00A6FF]/5 to-[#A020F0]/5 rounded-3xl opacity-0 group-hover:opacity-100 blur-2xl transition-opacity"></div>
            </div>
          ))}
        </div>

        {/* Partners */}
        <div className="text-center mb-12">
          <h3 className="text-[#B8C0CC] text-sm font-semibold tracking-wider uppercase mb-8">
            Empresas que confiam
          </h3>
          <div className="flex items-center justify-center gap-16">
            {companies.map((company, index) => (
              <div
                key={index}
                className="text-white/40 hover:text-white text-2xl font-bold transition-all hover:drop-shadow-[0_0_20px_rgba(0,166,255,0.6)] cursor-pointer"
              >
                {company}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
