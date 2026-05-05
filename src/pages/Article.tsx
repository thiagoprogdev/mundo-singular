import { useParams, Link, useNavigate } from 'react-router-dom';
import { ARTICLES } from '../constants';
import { ArrowLeft, Clock, Instagram, Youtube, Twitter, Puzzle } from 'lucide-react';
import { useEffect } from 'react';
import { motion } from 'framer-motion';

export default function ArticleDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const article = ARTICLES.find(a => a.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!article) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-32 text-center">
        <h2 className="text-3xl font-black mb-6 text-slate-800 tracking-tighter">Artigo não encontrado</h2>
        <Link id="not-found-back" to="/" className="text-autism-blue font-black hover:underline flex items-center justify-center gap-2">
          <ArrowLeft className="w-5 h-5" />
          Voltar para a home
        </Link>
      </div>
    );
  }

  const readTime = Math.ceil(article.content.split(' ').length / 150);

  return (
    <article className="pb-32">
      <header className="bg-white pt-20 pb-32 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-autism-blue/5 rounded-full blur-[120px]" />
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <button
            id="article-back-btn"
            onClick={() => navigate(-1)}
            className="group flex items-center gap-2 text-autism-blue px-6 py-2 rounded-xl bg-autism-blue/10 font-bold mb-12 hover:bg-autism-blue hover:text-white transition-all w-fit"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            Voltar
          </button>
          
          <div className="flex items-center gap-4 mb-8">
            <div className="flex items-center gap-2 bg-slate-100 px-4 py-1.5 rounded-full border border-slate-200">
               <Puzzle className="w-3.5 h-3.5 text-autism-blue" />
               <span className="text-[10px] font-black text-slate-800 uppercase tracking-widest leading-none">
                 {article.category}
               </span>
            </div>
            <div className="flex items-center gap-2 text-slate-400">
              <Clock className="w-3.5 h-3.5" />
              <span className="text-xs font-bold uppercase tracking-widest">{readTime} min de leitura</span>
            </div>
          </div>

          <h1 className="text-4xl md:text-7xl font-black text-slate-900 leading-[1.1] mb-10 tracking-tighter">
            {article.title}
          </h1>

          <div className="flex items-center gap-4 border-t border-slate-100 pt-10">
            <div className="w-14 h-14 rounded-2xl bg-autism-blue flex items-center justify-center font-black text-white text-xl shadow-lg shadow-autism-blue/20">
              MS
            </div>
            <div>
              <p className="text-lg font-black text-slate-900 leading-none mb-1">Mundo Singular Portal</p>
              <p className="text-sm font-bold text-slate-400 capitalize">Atualizado em {new Date(article.date).toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })}</p>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 -mt-24 mb-20">
        <motion.img
          id="article-header-img"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          src={article.image}
          alt={article.title}
          className="w-full aspect-video object-cover rounded-[56px] shadow-[0_32px_64px_-12px_rgba(0,0,0,0.1)] border-8 border-white"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-16">
        <aside className="lg:col-span-1 hidden lg:block">
          <div className="sticky top-32 space-y-10">
            <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.25em]">Apoio</h4>
            <div className="flex flex-col gap-4">
              <div className="w-14 h-14 bg-autism-blue rounded-2xl flex items-center justify-center rotate-6 shadow-lg shadow-autism-blue/20"><Puzzle className="w-6 h-6 text-white" /></div>
              <div className="w-14 h-14 bg-autism-yellow rounded-2xl flex items-center justify-center -rotate-12 shadow-lg shadow-autism-yellow/20"><Puzzle className="w-6 h-6 text-amber-900" /></div>
              <div className="w-14 h-14 bg-autism-red rounded-2xl flex items-center justify-center rotate-3 shadow-lg shadow-autism-red/20"><Puzzle className="w-6 h-6 text-white" /></div>
            </div>
          </div>
        </aside>

        <div className="lg:col-span-11">
          <div className="prose prose-slate prose-xl max-w-none">
            {article.content.split('\n\n').map((para, i) => (
              <p
                key={i}
                className="text-slate-600 leading-relaxed mb-8 text-xl font-medium"
                dangerouslySetInnerHTML={{ __html: para.replace(/\*\*(.*?)\*\*/g, '<strong class="text-slate-900 font-black">$1</strong>') }}
              />
            ))}
          </div>

          <div className="mt-24 p-12 md:p-20 bg-slate-900 rounded-[64px] text-white relative overflow-hidden">
             <div className="absolute top-0 right-0 w-64 h-64 bg-autism-blue/20 rounded-full blur-[100px] -mr-32 -mt-32" />
             
             <h3 className="text-3xl md:text-5xl font-black mb-8 tracking-tighter leading-tight relative z-10">Este portal ajuda você?</h3>
             <p className="text-slate-400 mb-12 leading-relaxed text-xl font-medium relative z-10">
               Nossa missão é gratuita e baseada em acolhimento. Você pode nos ajudar conhecendo nossa loja de produtos especializados, onde cada compra ajuda a manter o Mundo Singular ativo.
             </p>
             <div className="flex flex-wrap gap-6 relative z-10">
               <Link id="article-cta-btn" to="/loja" className="bg-autism-yellow text-slate-900 px-10 py-5 rounded-[24px] font-black hover:bg-white transition-all shadow-xl shadow-autism-yellow/10 active:scale-95">
                 Visite Nossa Loja
               </Link>
               <div className="flex items-center gap-4">
                 <div className="flex gap-2">
                   <a href="#" className="w-12 h-12 flex items-center justify-center bg-white/10 rounded-2xl hover:bg-white/20 transition-all"><Instagram className="w-5 h-5" /></a>
                   <a href="#" className="w-12 h-12 flex items-center justify-center bg-white/10 rounded-2xl hover:bg-white/20 transition-all"><Youtube className="w-5 h-5" /></a>
                 </div>
                 <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Siga-nos</span>
               </div>
             </div>
          </div>
        </div>
      </div>
    </article>
  );
}
