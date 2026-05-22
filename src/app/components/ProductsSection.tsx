import { ShoppingCart, Star } from 'lucide-react';

export function ProductsSection() {
  const products = [
    {
      id: 1,
      name: 'Piso Tátil Alerta PVC',
      size: '25x25 cm',
      price: 'R$ 12,90',
      oldPrice: 'R$ 15,90',
      colors: ['#FFD700', '#06B6D4', '#1E293B', '#E8EEFF'],
      type: 'alerta',
      badge: 'Mais Vendido'
    },
    {
      id: 2,
      name: 'Piso Tátil Direcional PVC',
      size: '25x25 cm',
      price: 'R$ 12,90',
      oldPrice: 'R$ 15,90',
      colors: ['#FFD700', '#06B6D4', '#1E293B', '#E8EEFF'],
      type: 'direcional',
      badge: null
    },
    {
      id: 3,
      name: 'Piso Tátil Alerta PVC Premium',
      size: '25x25 cm',
      price: 'R$ 16,90',
      oldPrice: 'R$ 19,90',
      colors: ['#FFD700', '#06B6D4', '#EF4444', '#E8EEFF'],
      type: 'alerta',
      badge: 'Premium'
    },
    {
      id: 4,
      name: 'Piso Tátil Direcional PVC Premium',
      size: '25x25 cm',
      price: 'R$ 16,90',
      oldPrice: 'R$ 19,90',
      colors: ['#FFD700', '#06B6D4', '#EF4444', '#E8EEFF'],
      type: 'direcional',
      badge: 'Premium'
    }
  ];

  return (
    <section className="w-full bg-gradient-to-b from-[#020617] to-[#030B1A] py-20 relative overflow-hidden">
      <div className="absolute top-0 left-1/3 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>

      <div className="max-w-[1400px] mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-white via-indigo-200 to-cyan-200 bg-clip-text text-transparent">
              Conheça nossos pisos táteis
            </span>
          </h2>
          <p className="text-slate-400 text-lg">Qualidade e segurança em cada produto</p>
        </div>

        <div className="grid grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-slate-900/40 backdrop-blur-sm rounded-2xl border border-purple-500/20 hover:border-cyan-500/40 transition-all duration-300 overflow-hidden group hover:shadow-[0_0_40px_rgba(139,92,246,0.2)]"
            >
              <div className="aspect-square bg-gradient-to-br from-slate-800/50 to-slate-900/50 relative overflow-hidden">
                {product.badge && (
                  <div className="absolute top-3 right-3 z-20">
                    <span className="px-3 py-1 bg-gradient-to-r from-cyan-500 to-blue-500 text-white text-xs font-semibold rounded-full shadow-[0_0_15px_rgba(34,211,238,0.5)]">
                      {product.badge}
                    </span>
                  </div>
                )}

                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-cyan-500/5"></div>

                <div className="absolute inset-0 flex items-center justify-center p-8 group-hover:scale-105 transition-transform duration-300">
                  <div className="w-full h-full bg-slate-800/60 backdrop-blur-sm rounded-2xl shadow-xl p-4 border border-purple-500/10">
                    <div className="grid grid-cols-3 gap-2 h-full">
                      {[...Array(9)].map((_, i) => (
                        <div
                          key={i}
                          className={`rounded-lg ${
                            product.type === 'alerta'
                              ? 'bg-gradient-to-br from-yellow-400 to-amber-500'
                              : 'bg-gradient-to-br from-cyan-500 to-blue-600'
                          } relative`}
                          style={{
                            boxShadow: product.type === 'alerta'
                              ? '0 4px 12px rgba(251,191,36,0.3)'
                              : '0 4px 12px rgba(34,211,238,0.3)'
                          }}
                        >
                          <div className="w-full h-full flex items-center justify-center">
                            {product.type === 'alerta' ? (
                              <div className="grid grid-cols-2 gap-1">
                                <div className="w-1.5 h-1.5 bg-slate-900 rounded-full"></div>
                                <div className="w-1.5 h-1.5 bg-slate-900 rounded-full"></div>
                                <div className="w-1.5 h-1.5 bg-slate-900 rounded-full"></div>
                                <div className="w-1.5 h-1.5 bg-slate-900 rounded-full"></div>
                              </div>
                            ) : (
                              <div className="flex flex-col gap-0.5">
                                <div className="w-6 h-0.5 bg-yellow-300 rounded-full"></div>
                                <div className="w-6 h-0.5 bg-yellow-300 rounded-full"></div>
                                <div className="w-6 h-0.5 bg-yellow-300 rounded-full"></div>
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="text-yellow-400 fill-yellow-400" size={14} />
                  ))}
                  <span className="text-xs text-slate-400 ml-1">(4.9)</span>
                </div>

                <h3 className="font-semibold text-white mb-2">{product.name}</h3>
                <p className="text-sm text-slate-400 mb-4">{product.size}</p>

                <div className="flex items-center gap-2 mb-5">
                  <span className="text-xs text-slate-500">Cores:</span>
                  <div className="flex gap-2">
                    {product.colors.map((color, index) => (
                      <div
                        key={index}
                        className="w-7 h-7 rounded-lg border-2 border-purple-500/20 hover:border-cyan-400 hover:scale-110 transition-all cursor-pointer"
                        style={{
                          backgroundColor: color,
                          boxShadow: '0 0 10px rgba(139,92,246,0.2)'
                        }}
                      ></div>
                    ))}
                  </div>
                </div>

                <div className="mb-5">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">{product.price}</span>
                    <span className="text-sm text-slate-500 line-through">{product.oldPrice}</span>
                  </div>
                  <div className="inline-flex items-center gap-1 px-2 py-1 bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 border border-emerald-500/20 rounded-lg">
                    <span className="text-xs text-emerald-400 font-medium">5% OFF no PIX</span>
                  </div>
                </div>

                <button className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-xl hover:shadow-[0_0_30px_rgba(139,92,246,0.5)] transition-all flex items-center justify-center gap-2 font-medium group-hover:scale-[1.02]">
                  <ShoppingCart size={18} />
                  Ver Produto
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
