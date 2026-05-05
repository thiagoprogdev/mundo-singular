import { Link } from 'react-router-dom';
import { Puzzle, Instagram, Youtube, Twitter } from 'lucide-react';
import AutismLogo from './AutismLogo';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-100 pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center gap-4 mb-8">
              <div className="bg-white p-1 rounded-xl shadow-md border border-slate-100">
                <AutismLogo size="md" />
              </div>
              <span className="text-3xl font-black text-slate-900 tracking-tighter uppercase italic">Mundo <span className="text-autism-blue">Singular</span></span>
            </Link>
            <p className="text-slate-500 max-w-sm mb-8 leading-relaxed font-bold text-lg">
              Informação pura e acolhimento real. O portal dedicado a transformar a jornada das famílias atípicas através da conscientização.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-12 h-12 flex items-center justify-center bg-slate-50 rounded-2xl text-slate-400 hover:text-autism-blue hover:bg-autism-blue/10 transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-12 h-12 flex items-center justify-center bg-slate-50 rounded-2xl text-slate-400 hover:text-autism-blue hover:bg-autism-blue/10 transition-all">
                <Youtube className="w-5 h-5" />
              </a>
              <a href="#" className="w-12 h-12 flex items-center justify-center bg-slate-50 rounded-2xl text-slate-400 hover:text-autism-blue hover:bg-autism-blue/10 transition-all">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-black text-slate-900 mb-8 uppercase tracking-widest text-xs">Acesso Rápido</h4>
            <ul className="space-y-4 text-sm font-bold text-slate-500">
              <li><Link to="/" className="hover:text-autism-blue transition-colors">Artigos & Blog</Link></li>
              <li><Link to="/loja" className="hover:text-autism-blue transition-colors">Loja de Afiliados</Link></li>
              <li><Link to="#" className="hover:text-autism-blue transition-colors">Sobre o Projeto</Link></li>
              <li><Link to="#" className="hover:text-autism-blue transition-colors">Contato</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-black text-slate-900 mb-8 uppercase tracking-widest text-xs">Cores da Causa</h4>
            <div className="grid grid-cols-2 gap-2">
              <div className="h-10 bg-autism-blue rounded-lg" title="Azul: Representa a calma e o equilíbrio" />
              <div className="h-10 bg-autism-yellow rounded-lg" title="Amarelo: Representa a luz e a esperança" />
              <div className="h-10 bg-autism-red rounded-lg" title="Vermelho: Representa a paixão e o amor" />
              <div className="h-10 bg-autism-green rounded-lg" title="Verde: Representa o crescimento" />
            </div>
            <p className="mt-4 text-[10px] font-bold text-slate-400 uppercase leading-tight">
              O quebra-cabeça reflete a complexidade do espectro.
            </p>
          </div>
        </div>

        <div className="border-t border-slate-50 pt-12 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest text-center md:text-left">
            © {new Date().getFullYear()} Mundo Singular. Feito com amor por e para famílias atípicas.
          </p>
          <div className="flex items-center gap-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">
            <Link to="#" className="hover:text-slate-600 transition-colors">Privacidade</Link>
            <Link to="#" className="hover:text-slate-600 transition-colors">Termos</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
