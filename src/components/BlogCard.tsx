import { Article } from '../types';
import { Link } from 'react-router-dom';
import { BookOpen, ChevronRight, Puzzle } from 'lucide-react';
import { motion } from 'framer-motion';

interface BlogCardProps {
  article: Article;
}

export default function BlogCard({ article }: BlogCardProps) {
  return (
    <motion.div
      id={`article-card-${article.id}`}
      whileHover={{ y: -12, scale: 1.02 }}
      className={`bg-white rounded-[40px] overflow-hidden border-8 shadow-2xl transition-all duration-500 group flex flex-col h-full ${
        article.category === 'Dicas Práticas' ? 'border-autism-green' :
        article.category === 'Diagnóstico' ? 'border-autism-red' :
        article.category === 'Mitos' ? 'border-autism-yellow' :
        'border-autism-blue'
      }`}
    >
      <div className="relative h-64 overflow-hidden">
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-6 left-6">
          <div className={`flex items-center gap-2 px-6 py-2.5 rounded-2xl shadow-2xl ${
            article.category === 'Dicas Práticas' ? 'bg-autism-green' :
            article.category === 'Diagnóstico' ? 'bg-autism-red' :
            article.category === 'Mitos' ? 'bg-autism-yellow' :
            'bg-autism-blue'
          }`}>
            <span className="text-xs font-black text-white uppercase tracking-widest">
              {article.category}
            </span>
          </div>
        </div>
      </div>
      <div className="p-10 flex flex-col flex-grow bg-white">
        <div className="flex items-center gap-2 text-slate-400 text-[11px] font-black uppercase tracking-[0.2em] mb-4">
          <BookOpen className="w-4 h-4" />
          Conteúdo Singular
        </div>
        <h3 className="text-3xl font-black text-slate-900 leading-[1.1] mb-6 group-hover:text-autism-blue transition-colors tracking-tight italic uppercase">
          {article.title}
        </h3>
        <p className="text-slate-600 line-clamp-3 mb-10 flex-grow leading-relaxed font-bold text-lg">
          {article.excerpt}
        </p>
        <Link
          id={`read-more-${article.id}`}
          to={`/artigo/${article.id}`}
          className={`inline-flex items-center justify-between w-full p-6 transition-all font-black text-lg rounded-[24px] shadow-lg ${
            article.category === 'Dicas Práticas' ? 'bg-autism-green/10 text-autism-green hover:bg-autism-green hover:text-white' :
            article.category === 'Diagnóstico' ? 'bg-autism-red/10 text-autism-red hover:bg-autism-red hover:text-white' :
            article.category === 'Mitos' ? 'bg-autism-yellow/20 text-slate-900 hover:bg-autism-yellow hover:text-slate-900' :
            'bg-autism-blue/10 text-autism-blue hover:bg-autism-blue hover:text-white'
          }`}
        >
          <span>VER ARTIGO</span>
          <ChevronRight className="w-6 h-6" />
        </Link>
      </div>
    </motion.div>
  );
}
