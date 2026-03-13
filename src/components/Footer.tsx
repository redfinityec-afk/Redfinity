import React from 'react';
import { Instagram, Twitter, Facebook, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black pt-24 pb-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-redfinity rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xl">R</span>
              </div>
              <span className="text-2xl font-extrabold tracking-tighter text-white">
                RED<span className="text-redfinity">FINITY</span>
              </span>
            </div>
            <p className="text-medium-gray text-sm leading-relaxed">
              Líderes en conectividad digital en Ecuador. Ofreciendo la mejor red, los mejores planes y una experiencia infinitamente superior.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:text-redfinity transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:text-redfinity transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:text-redfinity transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:text-redfinity transition-colors">
                <Youtube size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-6">Servicios</h4>
            <ul className="space-y-4 text-sm text-medium-gray">
              <li><a href="#" className="hover:text-redfinity transition-colors">Chips Prepago</a></li>
              <li><a href="#" className="hover:text-redfinity transition-colors">Portabilidad Claro</a></li>
              <li><a href="#" className="hover:text-redfinity transition-colors">Internet Hogar</a></li>
              <li><a href="#" className="hover:text-redfinity transition-colors">Planes Corporativos</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6">Compañía</h4>
            <ul className="space-y-4 text-sm text-medium-gray">
              <li><a href="#" className="hover:text-redfinity transition-colors">Sobre Nosotros</a></li>
              <li><a href="#" className="hover:text-redfinity transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-redfinity transition-colors">Carreras</a></li>
              <li><a href="#" className="hover:text-redfinity transition-colors">Puntos de Venta</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6">Legal</h4>
            <ul className="space-y-4 text-sm text-medium-gray">
              <li><a href="#" className="hover:text-redfinity transition-colors">Términos y Condiciones</a></li>
              <li><a href="#" className="hover:text-redfinity transition-colors">Política de Privacidad</a></li>
              <li><a href="#" className="hover:text-redfinity transition-colors">Cookies</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-white/40">
          <p>© 2026 Redfinity — Infinitamente conectados</p>
          <p>Desarrollado con pasión por la tecnología.</p>
        </div>
      </div>
    </footer>
  );
}
