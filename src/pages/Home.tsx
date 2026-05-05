import { ARTICLES } from '../constants';
import BlogCard from '../components/BlogCard';
import { Search, ArrowRight, Puzzle, Star, MousePointer2 } from 'lucide-react';
import { useState } from 'react';
import { motion } from 'framer-motion';
import AutismLogo from '../components/AutismLogo';

export default function Home() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todos');

  const categories = ['Todos', ...Array.from(new Set(ARTICLES.map(a => a.category)))];

  const filteredArticles = ARTICLES.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         article.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'Todos' || article.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="flex flex-col gap-12 pb-20">
      {/* Hero Section */}
      <section id="hero" className="relative pt-16 pb-24 bg-white overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20">
          <div className="absolute top-10 left-[10%] w-64 h-64 bg-autism-blue rounded-full blur-[100px]" />
          <div className="absolute bottom-10 right-[10%] w-64 h-64 bg-autism-yellow rounded-full blur-[100px]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-autism-red rounded-full blur-[120px]" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="inline-flex items-center gap-4 bg-white p-4 rounded-[32px] mb-12 shadow-2xl border-2 border-autism-blue/20"
            >
              <AutismLogo size="lg" />
              <div className="text-left pr-4">
                <span className="text-xs font-black text-slate-400 uppercase tracking-[0.3em] block mb-1">Portal Oficial</span>
                <span className="text-2xl font-black text-slate-900 tracking-tighter uppercase italic">Mundo <span className="text-autism-blue">Singular</span></span>
              </div>
            </motion.div>
            
            <h1 className="text-6xl md:text-[120px] font-black text-slate-900 leading-[0.8] tracking-tighter mb-10 uppercase italic">
              O Portal <br /> 
              <span className="text-autism-blue">Singular</span> <br />
              <span className="text-autism-red">Diferente</span>.
            </h1>
            
            <p className="text-2xl md:text-3xl text-slate-600 mb-14 leading-relaxed max-w-3xl mx-auto font-black uppercase italic">
              Não somos apenas informação. <br />
              <span className="bg-autism-yellow px-2">Somos acolhimento real</span> para sua família.
            </p>

            {/* Search Bar in Hero */}
            <div className="relative max-w-3xl mx-auto group">
              <div className="absolute -inset-2 bg-gradient-to-r from-autism-blue via-autism-yellow to-autism-red rounded-[40px] blur-xl opacity-20 group-hover:opacity-40 transition-opacity" />
              <Search className="absolute left-8 top-1/2 -translate-y-1/2 w-8 h-8 text-autism-blue" />
              <input
                id="home-search"
                type="text"
                placeholder="Qual sua dúvida hoje? Ex: crises, sinais, escola..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="relative w-full pl-20 pr-8 py-8 bg-white rounded-[40px] border-4 border-slate-100 focus:border-autism-blue outline-none transition-all shadow-2xl text-xl font-bold placeholder:text-slate-300"
              />
              <div className="absolute right-8 top-1/2 -translate-y-1/2 hidden md:flex items-center gap-2 bg-slate-50 px-6 py-3 rounded-2xl border border-slate-100 text-slate-400 text-sm font-black uppercase tracking-widest shadow-sm">
                <MousePointer2 className="w-4 h-4" />
                Busque agora
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Articles Section */}
      <section id="articles-portal" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full -mt-8">
        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-20">
          {categories.map((cat, idx) => (
            <button
              id={`cat-filter-${cat}`}
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-10 py-4 rounded-full text-sm font-black transition-all border-4 shadow-xl ${
                selectedCategory === cat
                  ? idx % 4 === 0 ? 'bg-autism-blue border-autism-blue text-white scale-110 shadow-autism-blue/40' :
                    idx % 4 === 1 ? 'bg-autism-yellow border-autism-yellow text-slate-900 scale-110 shadow-autism-yellow/40' :
                    idx % 4 === 2 ? 'bg-autism-red border-autism-red text-white scale-110 shadow-autism-red/40' :
                    'bg-autism-green border-autism-green text-white scale-110 shadow-autism-green/40'
                  : 'bg-white text-slate-400 border-slate-100 hover:border-slate-200 hover:text-slate-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {filteredArticles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {filteredArticles.map((article, idx) => (
              <motion.div
                key={article.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <BlogCard article={article} />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-32 bg-white rounded-[48px] border-2 border-dashed border-slate-200">
            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <Search className="w-10 h-10 text-slate-300" />
            </div>
            <h3 className="text-2xl font-bold text-slate-400">Poxa, não encontramos esse artigo.</h3>
            <button 
              onClick={() => { setSearchTerm(''); setSelectedCategory('Todos'); }}
              className="mt-6 text-autism-blue font-black flex items-center gap-2 mx-auto hover:gap-3 transition-all"
            >
              Ver todos os artigos
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        )}
      </section>

      {/* Decorative Ribbon/Icon Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mt-12">
        <div className="bg-slate-900 rounded-[48px] p-12 md:p-20 relative overflow-hidden text-center text-white">
          <div className="absolute top-0 right-0 w-64 h-64 bg-autism-blue/20 rounded-full blur-[100px] -mr-32 -mt-32" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-autism-red/20 rounded-full blur-[100px] -ml-32 -mb-32" />
          
          <div className="relative z-10 max-w-3xl mx-auto">
             <div className="flex justify-center gap-4 mb-8">
               <div className="w-12 h-12 bg-autism-blue rounded-xl flex items-center justify-center rotate-3"><Puzzle className="w-6 h-6 text-white" /></div>
               <div className="w-12 h-12 bg-autism-yellow rounded-xl flex items-center justify-center -rotate-6"><Star className="w-6 h-6 text-amber-900" /></div>
               <div className="w-12 h-12 bg-autism-red rounded-xl flex items-center justify-center rotate-12"><Puzzle className="w-6 h-6 text-white" /></div>
               <div className="w-12 h-12 bg-autism-green rounded-xl flex items-center justify-center -rotate-3"><Star className="w-6 h-6 text-white" /></div>
             </div>
             
             <h2 className="text-3xl md:text-5xl font-black mb-6 tracking-tighter">O Mundo Singular é feito para você.</h2>
             <p className="text-slate-400 text-lg leading-relaxed font-medium mb-10">
               Explique de forma simples, entenda o que é real, identifique os sinais e saiba como lidar com cada momento. Somos um portal de informação pura para apoiar sua jornada.
             </p>
             
             <div className="flex flex-wrap items-center justify-center gap-8">
               <div className="flex items-center gap-3">
                 <div className="w-2 h-2 rounded-full bg-autism-blue" />
                 <span className="text-sm font-bold text-slate-300">Sinais Clínicos</span>
               </div>
               <div className="flex items-center gap-3">
                 <div className="w-2 h-2 rounded-full bg-autism-yellow" />
                 <span className="text-sm font-bold text-slate-300">Dicas Diárias</span>
               </div>
               <div className="flex items-center gap-3">
                 <div className="w-2 h-2 rounded-full bg-autism-red" />
                 <span className="text-sm font-bold text-slate-300">Suporte Emocional</span>
               </div>
               <div className="flex items-center gap-3">
                 <div className="w-2 h-2 rounded-full bg-autism-green" />
                 <span className="text-sm font-bold text-slate-300">Conscientização</span>
               </div>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
}
