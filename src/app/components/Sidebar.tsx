import { Headphones, Calculator, Wallet, Sparkles } from 'lucide-react';

export function Sidebar() {
  return (
    <aside className="w-80 space-y-6">
      <div className="bg-slate-900/40 backdrop-blur-sm rounded-2xl p-6 border border-purple-500/20 hover:border-indigo-500/40 hover:shadow-[0_0_30px_rgba(99,102,241,0.2)] transition-all group">
        <div className="w-14 h-14 bg-gradient-to-br from-indigo-500/20 to-blue-500/20 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
          <Headphones className="text-indigo-400" size={26} />
        </div>
        <h3 className="font-semibold text-white mb-2">Atendimento especializado</h3>
        <p className="text-sm text-slate-400 mb-5">
          Nossa equipe está pronta para ajudar você a escolher o produto ideal.
        </p>
        <button className="w-full bg-gradient-to-r from-indigo-600 to-blue-600 text-white py-3 rounded-xl hover:shadow-[0_0_20px_rgba(99,102,241,0.4)] transition-all font-medium">
          Falar com Especialista
        </button>
      </div>

      <div className="bg-gradient-to-br from-cyan-600/20 to-blue-600/20 backdrop-blur-sm rounded-2xl p-6 border border-cyan-500/30 hover:shadow-[0_0_30px_rgba(34,211,238,0.3)] transition-all group relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl"></div>

        <div className="relative z-10">
          <div className="w-14 h-14 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <Calculator className="text-cyan-300" size={26} />
          </div>
          <div className="flex items-center gap-2 mb-2">
            <h3 className="font-semibold text-white">Calculadora de Piso Tátil</h3>
            <Sparkles className="text-cyan-400" size={16} />
          </div>
          <p className="text-sm text-cyan-100/80 mb-5">
            Descubra quantas placas você precisa para seu projeto.
          </p>
          <button className="w-full bg-white/90 backdrop-blur-sm text-cyan-600 py-3 rounded-xl hover:bg-white transition-all font-medium shadow-lg">
            Calcular Agora
          </button>
        </div>
      </div>

      <div className="bg-gradient-to-br from-purple-600/20 to-indigo-600/20 backdrop-blur-sm rounded-2xl p-6 border border-purple-500/30 hover:shadow-[0_0_30px_rgba(139,92,246,0.3)] transition-all group relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl"></div>

        <div className="relative z-10">
          <div className="w-14 h-14 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <Wallet className="text-purple-300" size={26} />
          </div>
          <h3 className="font-semibold text-white mb-2">Desconto de 5% no PIX</h3>
          <p className="text-sm text-purple-100/80 mb-5">
            Economize em todas as compras pagando à vista.
          </p>
          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10">
            <p className="text-xs text-purple-200/70 mb-2">Exemplo:</p>
            <div className="flex justify-between items-center">
              <span className="text-sm text-white/80">De R$ 100,00</span>
              <span className="font-bold text-lg bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">R$ 95,00</span>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
