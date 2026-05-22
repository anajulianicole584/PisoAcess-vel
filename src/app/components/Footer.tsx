import { Facebook, Instagram, Linkedin, Youtube, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="w-full bg-gradient-to-b from-[#030B1A] to-[#020617] text-white border-t border-[#00A6FF]/10">
      <div className="max-w-[1400px] mx-auto px-6 py-16">
        <div className="grid grid-cols-5 gap-10 mb-12">
          <div className="col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 via-purple-500 to-cyan-500 rounded-xl flex items-center justify-center relative">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 via-purple-500 to-cyan-500 rounded-xl blur-lg opacity-50"></div>
                <div className="w-7 h-7 border-2 border-white rounded-lg relative z-10"></div>
              </div>
              <div>
                <h3 className="text-xl font-bold bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">PisoAcessível</h3>
                <p className="text-xs text-slate-400">Soluções em Acessibilidade</p>
              </div>
            </div>
            <p className="text-sm text-slate-400 mb-6 leading-relaxed">
              Referência em produtos para acessibilidade, oferecendo soluções completas em pisos táteis PVC com qualidade e segurança.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-11 h-11 bg-slate-800/50 backdrop-blur-sm border border-purple-500/20 rounded-xl flex items-center justify-center hover:bg-gradient-to-br hover:from-indigo-500/20 hover:to-purple-500/20 hover:border-cyan-500/40 hover:shadow-[0_0_20px_rgba(139,92,246,0.3)] transition-all">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-11 h-11 bg-slate-800/50 backdrop-blur-sm border border-purple-500/20 rounded-xl flex items-center justify-center hover:bg-gradient-to-br hover:from-indigo-500/20 hover:to-purple-500/20 hover:border-cyan-500/40 hover:shadow-[0_0_20px_rgba(139,92,246,0.3)] transition-all">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-11 h-11 bg-slate-800/50 backdrop-blur-sm border border-purple-500/20 rounded-xl flex items-center justify-center hover:bg-gradient-to-br hover:from-indigo-500/20 hover:to-purple-500/20 hover:border-cyan-500/40 hover:shadow-[0_0_20px_rgba(139,92,246,0.3)] transition-all">
                <Linkedin size={20} />
              </a>
              <a href="#" className="w-11 h-11 bg-slate-800/50 backdrop-blur-sm border border-purple-500/20 rounded-xl flex items-center justify-center hover:bg-gradient-to-br hover:from-indigo-500/20 hover:to-purple-500/20 hover:border-cyan-500/40 hover:shadow-[0_0_20px_rgba(139,92,246,0.3)] transition-all">
                <Youtube size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-5 text-white">Institucional</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li><a href="#" className="hover:text-cyan-400 transition-colors">Sobre nós</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors">Trabalhe conosco</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors">Política de Privacidade</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors">Termos de Uso</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-5 text-white">Atendimento</h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li className="flex items-start gap-3">
                <div className="w-8 h-8 bg-purple-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone size={16} className="text-purple-400" />
                </div>
                <div>
                  <p className="text-white">(11) 3456-7890</p>
                  <p className="text-xs">Seg-Sex 8h às 18h</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-8 h-8 bg-cyan-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail size={16} className="text-cyan-400" />
                </div>
                <p className="text-white">contato@pisoacessivel.com.br</p>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-8 h-8 bg-indigo-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin size={16} className="text-indigo-400" />
                </div>
                <p className="text-white">São Paulo, SP</p>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-5 text-white">Newsletter</h4>
            <p className="text-sm text-slate-400 mb-5">Receba novidades e promoções exclusivas</p>
            <div className="space-y-3">
              <input
                type="email"
                placeholder="Seu e-mail"
                className="w-full px-4 py-3 rounded-xl bg-slate-800/50 backdrop-blur-sm border border-purple-500/20 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 text-white placeholder:text-slate-500 transition-all"
              />
              <button className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-xl hover:shadow-[0_0_25px_rgba(139,92,246,0.5)] transition-all font-medium">
                Inscrever-se
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-purple-500/10 pt-8">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div>
              <p className="text-sm text-slate-500 mb-3">Formas de Pagamento</p>
              <div className="flex gap-2">
                {['Visa', 'Master', 'Elo', 'PIX', 'Boleto'].map((payment) => (
                  <div key={payment} className="px-4 py-2 bg-slate-800/50 backdrop-blur-sm border border-purple-500/20 rounded-lg text-xs font-medium text-slate-300 hover:border-cyan-500/40 transition-all">
                    {payment}
                  </div>
                ))}
              </div>
            </div>
            <div className="text-sm text-slate-500">
              <p>© 2026 PisoAcessível. Todos os direitos reservados.</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
