import { Search, User, ShoppingCart } from 'lucide-react';

export function Header() {
  return (
    <header className="w-full fixed top-0 left-0 right-0 z-50 bg-[#020617]/80 backdrop-blur-xl border-b border-[#00A6FF]/10">
      <div className="max-w-[1920px] mx-auto px-12 py-5">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#00A6FF] via-[#A020F0] to-[#C026FF] flex items-center justify-center relative group">
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#00A6FF] via-[#A020F0] to-[#C026FF] blur-xl opacity-70 group-hover:opacity-100 transition-opacity"></div>
              <div className="w-7 h-7 border-2 border-white rounded-lg relative z-10"></div>
            </div>
            <h1 className="text-2xl font-bold text-white">PisoAcessível</h1>
          </div>

          {/* Navigation */}
          <nav className="flex items-center gap-8">
            <a href="#" className="text-white/80 hover:text-white text-sm font-medium transition-all hover:drop-shadow-[0_0_8px_rgba(0,166,255,0.6)]">
              Produtos
            </a>
            <a href="#" className="text-white/80 hover:text-white text-sm font-medium transition-all hover:drop-shadow-[0_0_8px_rgba(0,166,255,0.6)]">
              Soluções
            </a>
            <a href="#" className="text-white/80 hover:text-white text-sm font-medium transition-all hover:drop-shadow-[0_0_8px_rgba(0,166,255,0.6)]">
              Cases
            </a>
            <a href="#" className="text-white/80 hover:text-white text-sm font-medium transition-all hover:drop-shadow-[0_0_8px_rgba(0,166,255,0.6)]">
              Blog
            </a>
            <a href="#" className="text-white/80 hover:text-white text-sm font-medium transition-all hover:drop-shadow-[0_0_8px_rgba(0,166,255,0.6)]">
              Sobre nós
            </a>
            <a href="#" className="text-white/80 hover:text-white text-sm font-medium transition-all hover:drop-shadow-[0_0_8px_rgba(0,166,255,0.6)]">
              Contato
            </a>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-6">
            <button className="text-white/80 hover:text-white transition-all hover:drop-shadow-[0_0_8px_rgba(0,166,255,0.8)]">
              <Search size={22} />
            </button>
            <button className="text-white/80 hover:text-white transition-all hover:drop-shadow-[0_0_8px_rgba(0,166,255,0.8)]">
              <User size={22} />
            </button>
            <button className="text-white/80 hover:text-white transition-all hover:drop-shadow-[0_0_8px_rgba(0,166,255,0.8)] relative">
              <ShoppingCart size={22} />
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#00A6FF] text-black text-xs font-bold rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(0,166,255,1)]">
                0
              </span>
            </button>
            <button className="px-6 py-3 bg-transparent border-2 border-[#00A6FF] text-white rounded-2xl font-semibold text-sm hover:bg-[#00A6FF]/10 hover:shadow-[0_0_30px_rgba(0,166,255,0.5)] transition-all">
              Falar com especialista
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
