import { Link } from 'react-router-dom';
import { BookOpen, ShoppingBag, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AutismLogo from './AutismLogo';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-sm">
      <div className="h-2 w-full flex">
        <div className="h-full flex-1 bg-autism-blue" />
        <div className="h-full flex-1 bg-autism-yellow" />
        <div className="h-full flex-1 bg-autism-red" />
        <div className="h-full flex-1 bg-autism-green" />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-24 items-center">
          <Link id="logo-link" to="/" className="flex items-center gap-4 group">
            <motion.div 
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="bg-white p-1 rounded-xl shadow-lg border border-slate-100"
            >
              <AutismLogo size="md" />
            </motion.div>
            <div>
              <span className="text-2xl font-black text-slate-900 block leading-tight tracking-tighter uppercase italic">Mundo <span className="text-autism-blue">Singular</span></span>
              <span className="text-[10px] text-autism-red uppercase tracking-[0.3em] font-black leading-none block">Autismo em Foco</span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-10">
            <Link id="nav-home" to="/" className="text-sm font-black text-slate-600 hover:text-autism-blue transition-colors uppercase tracking-widest">Artigos</Link>
            <Link id="nav-shop" to="/loja" className="bg-autism-yellow text-slate-900 px-8 py-3 rounded-2xl text-sm font-black flex items-center gap-2 hover:bg-autism-yellow/80 hover:scale-105 transition-all shadow-xl shadow-autism-yellow/30 border-b-4 border-amber-500 active:border-b-0 active:translate-y-1">
              <ShoppingBag className="w-5 h-5" />
              LOJA ESPECIALIZADA
            </Link>
          </div>

          {/* Mobile Button */}
          <button id="mobile-menu-btn" onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2 text-slate-500 bg-slate-100 rounded-xl">
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-slate-100 overflow-hidden"
          >
            <div className="px-4 py-6 space-y-4">
              <Link id="mobile-nav-home" to="/" onClick={() => setIsOpen(false)} className="block text-lg font-bold text-slate-900 px-4 py-3 hover:bg-slate-50 rounded-xl">Artigos</Link>
              <Link id="mobile-nav-shop" to="/loja" onClick={() => setIsOpen(false)} className="flex items-center gap-2 text-lg font-black text-slate-900 bg-autism-yellow px-4 py-4 rounded-xl shadow-lg">
                <ShoppingBag className="w-5 h-5" />
                Nossa Loja
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
