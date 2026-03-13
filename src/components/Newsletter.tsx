import React from 'react';
import { motion } from 'motion/react';
import { Send } from 'lucide-react';

export default function Newsletter() {
  return (
    <section className="py-24 bg-redfinity">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-extrabold text-white mb-4">Únete a la revolución digital</h2>
            <p className="text-white/80 text-lg">Recibe promociones exclusivas y las últimas novedades de Redfinity directamente en tu correo.</p>
          </div>
          
          <form className="flex flex-col sm:flex-row gap-4">
            <input 
              type="email" 
              placeholder="Tu correo electrónico"
              className="flex-grow px-8 py-5 rounded-full bg-white text-black font-medium focus:outline-none focus:ring-4 focus:ring-white/20"
              required
            />
            <button 
              type="submit"
              className="px-10 py-5 bg-black text-white font-bold rounded-full flex items-center justify-center gap-2 hover:scale-105 transition-transform"
            >
              Suscribirse
              <Send size={20} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
