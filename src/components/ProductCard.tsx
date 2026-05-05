import { Product } from '../types';
import { ExternalLink, ShoppingCart, Puzzle } from 'lucide-react';
import { motion } from 'framer-motion';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <motion.div
      id={`product-card-${product.id}`}
      whileHover={{ y: -12, scale: 1.02 }}
      className={`bg-white rounded-[40px] p-6 shadow-2xl transition-all duration-300 flex flex-col h-full border-8 ${
        product.category === 'regulacao' ? 'border-autism-blue' :
        product.category === 'vestuario' ? 'border-autism-green' :
        product.category === 'brinquedos' ? 'border-autism-red' :
        'border-autism-yellow'
      }`}
    >
      <div className="aspect-square rounded-[32px] overflow-hidden mb-8 bg-slate-50 relative group border-2 border-slate-100">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="space-y-3 mb-8 flex-grow">
        <div className="flex items-center gap-2">
          <div className={`w-3 h-3 rounded-full ${
            product.category === 'regulacao' ? 'bg-autism-blue' :
            product.category === 'vestuario' ? 'bg-autism-green' :
            product.category === 'brinquedos' ? 'bg-autism-red' :
            'bg-autism-yellow'
          }`} />
          <p className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">
            {product.category === 'regulacao' ? 'Regulação Sensorial' :
             product.category === 'vestuario' ? 'Vestuário Adaptado' :
             product.category === 'brinquedos' ? 'Brinquedos Terapêuticos' :
             product.category.toUpperCase()}
          </p>
        </div>
        <h3 className="text-2xl font-black text-slate-800 line-clamp-2 leading-tight uppercase italic">
          {product.name}
        </h3>
      </div>

      <div className="flex items-center justify-between mt-auto pt-8 border-t-2 border-dashed border-slate-100">
        <div>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Preço Sugerido</p>
          <p className="text-3xl font-black text-slate-900 leading-none tracking-tighter">
            R$ {product.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </p>
        </div>
        <a
          id={`buy-btn-${product.id}`}
          href={product.link}
          target="_blank"
          rel="noopener noreferrer"
          className={`p-6 rounded-3xl transition-all shadow-xl active:scale-95 group ${
            product.category === 'regulacao' ? 'bg-autism-blue text-white shadow-autism-blue/30' :
            product.category === 'vestuario' ? 'bg-autism-green text-white shadow-autism-green/30' :
            product.category === 'brinquedos' ? 'bg-autism-red text-white shadow-autism-red/30' :
            'bg-autism-yellow text-slate-900 shadow-autism-yellow/30'
          }`}
          title={`Ver na ${product.affiliate}`}
        >
          <ShoppingCart className="w-8 h-8 group-hover:scale-110 transition-transform" />
        </a>
      </div>

      <div className="mt-4 flex items-center justify-between opacity-60">
        <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">
          Afiliado {product.affiliate}
        </span>
        <ExternalLink className="w-3 h-3 text-slate-300" />
      </div>
    </motion.div>
  );
}
