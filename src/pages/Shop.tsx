import { PRODUCTS } from '../constants';
import ProductCard from '../components/ProductCard';
import { Search, ShoppingBag, Star, Info } from 'lucide-react';
import { useState } from 'react';
import { motion } from 'framer-motion';

export default function Shop() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todos');

  const categories = [
    { id: 'Todos', label: 'Todos os Grupos' },
    { id: 'brinquedos', label: 'Brinquedos Sensoriais' },
    { id: 'regulacao', label: 'Regulação Sensorial' },
    { id: 'educativos', label: 'Educativos' },
    { id: 'vestuario', label: 'Vestuário e Acessórios' },
    { id: 'desenvolvimento', label: 'Desenvolvimento' }
  ];

  const filteredProducts = PRODUCTS.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'Todos' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 bg-autism-yellow/10 text-amber-700 px-5 py-2.5 rounded-2xl mb-8 border border-autism-yellow/20">
          <ShoppingBag className="w-4 h-4" />
          <span className="text-xs font-black uppercase tracking-widest">Loja de Afiliados Selecionados</span>
        </div>
        <h1 className="text-4xl md:text-7xl font-black text-slate-900 mb-6 tracking-tighter leading-none">Recursos que <span className="text-autism-blue">Ajudam</span></h1>
        <p className="text-lg text-slate-500 leading-relaxed font-medium">
          Uma curadoria especial de produtos que auxiliam no desenvolvimento, conforto e regulação sensorial. Escolha a categoria abaixo.
        </p>
      </div>

      {/* Shop Controls */}
      <div className="space-y-10 mb-16">
        <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
           <div className="relative w-full lg:w-1/2">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-6 h-6 text-slate-400" />
            <input
              id="product-search"
              type="text"
              placeholder="Ex: abafador, pop-it, manta..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-16 pr-6 py-5 bg-white rounded-[24px] border-2 border-slate-100 focus:border-autism-blue outline-none transition-all shadow-xl shadow-slate-100/50 text-lg font-medium"
            />
          </div>

          <div className="bg-slate-900 px-8 py-5 rounded-[24px] flex items-center gap-4 text-white w-full lg:w-auto">
             <div className="bg-autism-blue p-2 rounded-xl">
               <Info className="w-5 h-5 text-white" />
             </div>
             <p className="text-[11px] font-bold text-slate-300 uppercase tracking-widest leading-relaxed">
               Estes produtos são vendidos por nossos <br /> parceiros (Amazon, Shopee, etc)
             </p>
          </div>
        </div>

        <div className="flex items-center gap-3 overflow-x-auto pb-4 no-scrollbar">
          {categories.map((cat, idx) => (
            <button
              id={`prod-cat-${cat.id}`}
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-8 py-4 rounded-2xl text-sm font-black whitespace-nowrap transition-all border-2 ${
                selectedCategory === cat.id
                  ? idx % 4 === 0 ? 'bg-autism-blue border-autism-blue text-white shadow-xl shadow-autism-blue/20' :
                    idx % 4 === 1 ? 'bg-autism-yellow border-autism-yellow text-slate-900 shadow-xl shadow-autism-yellow/20' :
                    idx % 4 === 2 ? 'bg-autism-red border-autism-red text-white shadow-xl shadow-autism-red/20' :
                    'bg-autism-green border-autism-green text-white shadow-xl shadow-autism-green/20'
                  : 'bg-white text-slate-500 border-slate-100 hover:border-slate-200 shadow-sm'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredProducts.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.05 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="text-center py-32 bg-white rounded-[48px] border-2 border-dashed border-slate-200">
           <ShoppingBag className="w-16 h-16 text-slate-200 mx-auto mb-6" />
           <h3 className="text-2xl font-black text-slate-400">Nenhum produto nesta categoria.</h3>
           <button onClick={() => { setSearchTerm(''); setSelectedCategory('Todos'); }} className="mt-6 text-autism-blue font-black hover:underline">Ver todos os produtos</button>
        </div>
      )}

      {/* Bottom Info Banner */}
      <div className="mt-24 bg-white rounded-[48px] p-12 md:p-20 border-2 border-slate-100 relative overflow-hidden text-center">
         <div className="absolute top-0 right-0 w-48 h-48 bg-autism-blue/5 rounded-full blur-3xl" />
         <div className="absolute bottom-0 left-0 w-48 h-48 bg-autism-yellow/5 rounded-full blur-3xl" />
         
         <div className="flex justify-center mb-10">
            <div className="p-5 bg-autism-blue rounded-3xl shadow-xl shadow-autism-blue/20">
               <ShoppingBag className="w-10 h-10 text-white" />
            </div>
         </div>
         <h3 className="text-3xl font-black mb-6 tracking-tighter">Transparência e Segurança</h3>
         <p className="text-slate-500 max-w-3xl mx-auto leading-relaxed text-lg font-medium">
           O <span className="text-slate-900 font-bold">Mundo Singular</span> não armazena dados de pagamento. Somos um guia de compras. Ao selecionar um item, você será levado para plataformas seguras como Amazon ou Mercado Livre para concluir seu pedido. Ganhamos uma pequena comissão por cada venda, o que ajuda a manter este portal no ar.
         </p>
      </div>
    </div>
  );
}
