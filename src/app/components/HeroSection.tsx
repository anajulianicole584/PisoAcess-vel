import { Accessibility, ArrowRight } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="w-full min-h-screen relative overflow-hidden flex items-center bg-[#020617]">
      {/* Ambient Lighting */}
      <div className="absolute inset-0">
        {/* Neon Vertical Lights */}
        <div className="absolute left-20 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-[#00A6FF] to-transparent blur-sm opacity-50"></div>
        <div className="absolute left-40 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-[#A020F0] to-transparent blur-sm opacity-40"></div>
        <div className="absolute right-40 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-[#00A6FF] to-transparent blur-sm opacity-50"></div>
        <div className="absolute right-20 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-[#A020F0] to-transparent blur-sm opacity-40"></div>

        {/* Radial Glows */}
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-[#00A6FF]/20 rounded-full blur-[150px]"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-[#A020F0]/20 rounded-full blur-[150px]"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[200px] bg-[#C026FF]/10 rounded-full blur-[100px]"></div>
      </div>

      {/* Reflective Floor Effect */}
      <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-[#00A6FF]/5 via-transparent to-transparent"></div>

      <div className="max-w-[1920px] mx-auto px-12 py-32 relative z-10 w-full">
        <div className="grid grid-cols-2 gap-16 items-center">
          {/* LEFT CONTENT */}
          <div className="space-y-12">
            {/* Badge */}
            <div className="inline-flex items-center gap-3 px-5 py-2.5 bg-[#00A6FF]/10 backdrop-blur-xl border border-[#00A6FF]/30 rounded-full shadow-[0_0_30px_rgba(0,166,255,0.3)]">
              <Accessibility className="text-[#00A6FF]" size={20} />
              <span className="text-sm font-semibold text-white tracking-wide">ACESSIBILIDADE QUE TRANSFORMA VIDAS</span>
              <div className="w-2 h-2 bg-[#00A6FF] rounded-full animate-pulse shadow-[0_0_10px_rgba(0,166,255,1)]"></div>
            </div>

            {/* Main Title */}
            <div>
              <h1 className="text-8xl font-black leading-[1.05] tracking-tight">
                <span className="block text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.3)]">
                  PISOS TÁTEIS
                </span>
                <span className="block text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.3)]">
                  QUE{' '}
                  <span className="bg-gradient-to-r from-[#00A6FF] via-[#3ABEFF] to-[#A020F0] bg-clip-text text-transparent drop-shadow-[0_0_40px_rgba(0,166,255,0.8)]">
                    GUIAM,
                  </span>
                </span>
                <span className="block text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.3)]">
                  <span className="bg-gradient-to-r from-[#A020F0] via-[#C026FF] to-[#8B5CF6] bg-clip-text text-transparent drop-shadow-[0_0_40px_rgba(160,32,240,0.8)]">
                    PROTEGEM
                  </span>{' '}
                  E
                </span>
                <span className="block text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.3)]">
                  <span className="bg-gradient-to-r from-[#00A6FF] to-[#A020F0] bg-clip-text text-transparent drop-shadow-[0_0_40px_rgba(0,166,255,0.8)]">
                    TRANSFORMAM.
                  </span>
                </span>
              </h1>
            </div>

            {/* Subtitle */}
            <p className="text-xl text-[#B8C0CC] max-w-2xl leading-relaxed">
              Soluções inteligentes em PVC para ambientes acessíveis, seguros e modernos.
            </p>

            {/* CTA Buttons */}
            <div className="flex items-center gap-5">
              <button className="group bg-gradient-to-r from-[#00A6FF] via-[#008CFF] to-[#A020F0] text-white px-10 py-5 rounded-2xl font-bold text-base shadow-[0_0_50px_rgba(0,166,255,0.5)] hover:shadow-[0_0_80px_rgba(0,166,255,0.8)] transition-all hover:scale-105 flex items-center gap-3">
                Explorar produtos
                <ArrowRight className="group-hover:translate-x-2 transition-transform" size={22} />
              </button>
              <button className="px-10 py-5 bg-transparent border-2 border-[#FFCC00] text-white rounded-2xl font-bold text-base hover:bg-[#FFCC00]/10 hover:shadow-[0_0_40px_rgba(255,204,0,0.5)] transition-all">
                Solicitar orçamento
              </button>
            </div>
          </div>

          {/* RIGHT VISUAL */}
          <div className="relative h-[700px]" style={{ perspective: '1500px' }}>
            {/* Background Panel */}
            <div className="absolute top-20 right-0 w-[400px] h-[500px] bg-gradient-to-br from-[#020617] to-[#030B1A] border border-[#00A6FF]/20 rounded-3xl p-8 backdrop-blur-xl">
              <div className="space-y-6">
                <div className="text-4xl font-black leading-tight">
                  <div className="text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.5)]">ACESSIBILIDADE</div>
                  <div className="text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.5)]">É DIREITO.</div>
                  <div className="bg-gradient-to-r from-[#A020F0] to-[#C026FF] bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(160,32,240,1)]">
                    DESIGN
                  </div>
                  <div className="text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.5)]">É ESCOLHA.</div>
                  <div className="bg-gradient-to-r from-[#FFCC00] to-[#FFC400] bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(255,204,0,1)]">
                    INCLUSÃO
                  </div>
                  <div className="text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.5)]">É O FUTURO.</div>
                </div>
              </div>
            </div>

            {/* Main 3D Tactile Floor */}
            <div className="absolute top-0 left-0 w-full h-full" style={{ transform: 'rotateX(15deg) rotateY(-10deg) rotateZ(-2deg)' }}>
              {/* Reflective Surface */}
              <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-[#00A6FF]/10 to-transparent blur-xl"></div>

              {/* Floor Grid - Cross Pattern */}
              <div className="relative">
                {/* Horizontal Bar */}
                <div className="flex gap-2 mb-2">
                  {[...Array(7)].map((_, i) => (
                    <div
                      key={`h-${i}`}
                      className="w-24 h-24 rounded-2xl bg-gradient-to-br from-[#FFCC00] via-[#FFC400] to-[#F7B500] relative shadow-[0_20px_60px_rgba(255,204,0,0.6),inset_0_2px_4px_rgba(255,255,255,0.3)]"
                    >
                      {/* Directional Pattern */}
                      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
                        <div className="w-16 h-1.5 bg-[#020617]/40 rounded-full"></div>
                        <div className="w-16 h-1.5 bg-[#020617]/40 rounded-full"></div>
                        <div className="w-16 h-1.5 bg-[#020617]/40 rounded-full"></div>
                      </div>
                      {/* Glow */}
                      <div className="absolute inset-0 bg-gradient-to-br from-[#FFCC00] to-[#F7B500] rounded-2xl blur-2xl opacity-70"></div>
                      {/* Reflection */}
                      <div className="absolute -bottom-24 left-0 right-0 h-20 bg-gradient-to-t from-[#FFCC00]/20 to-transparent blur-lg"></div>
                    </div>
                  ))}
                </div>

                {/* Vertical Bar */}
                <div className="flex flex-col gap-2 absolute top-0 left-[288px]">
                  {[...Array(5)].map((_, i) => (
                    <div
                      key={`v-${i}`}
                      className="w-24 h-24 rounded-2xl bg-gradient-to-br from-[#FFCC00] via-[#FFC400] to-[#F7B500] relative shadow-[0_20px_60px_rgba(255,204,0,0.6),inset_0_2px_4px_rgba(255,255,255,0.3)]"
                    >
                      {/* Alert Pattern */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="grid grid-cols-3 gap-2">
                          {[...Array(9)].map((_, j) => (
                            <div key={j} className="w-3 h-3 bg-[#020617]/40 rounded-full"></div>
                          ))}
                        </div>
                      </div>
                      {/* Glow */}
                      <div className="absolute inset-0 bg-gradient-to-br from-[#FFCC00] to-[#F7B500] rounded-2xl blur-2xl opacity-70"></div>
                      {/* Reflection */}
                      <div className="absolute -bottom-24 left-0 right-0 h-20 bg-gradient-to-t from-[#FFCC00]/20 to-transparent blur-lg"></div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Neon Accent Lights */}
              <div className="absolute -right-20 top-1/3 w-2 h-40 bg-gradient-to-b from-transparent via-[#00A6FF] to-transparent blur-md shadow-[0_0_50px_rgba(0,166,255,1)]"></div>
              <div className="absolute -left-10 top-1/2 w-2 h-40 bg-gradient-to-b from-transparent via-[#A020F0] to-transparent blur-md shadow-[0_0_50px_rgba(160,32,240,1)]"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#020617] to-transparent"></div>
    </section>
  );
}
