import React from 'react';
import { motion } from 'motion/react';
import { Check, ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../constants';
import { Product } from '../types';

interface PlansGridProps {
  onAddToCart: (product: Product) => void;
}

export default function PlansGrid({ onAddToCart }: PlansGridProps) {
  return (
    <section id="planes" className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-extrabold mb-4"
          >
            Nuestros <span className="text-redfinity">Servicios</span>
          </motion.h2>
          <p className="text-medium-gray max-w-xl mx-auto">
            Soluciones de conectividad diseñadas para tu estilo de vida digital.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {PRODUCTS.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative bg-dark-gray rounded-3xl p-8 border border-white/5 hover:border-redfinity/50 transition-all flex flex-col h-full"
            >
              <div className="mb-6">
                <h3 className="text-xl font-bold mb-2">{product.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-extrabold text-redfinity">
                    {product.price === 0 ? 'GRATIS' : `$${product.price}`}
                  </span>
                  {product.price > 0 && product.type === 'plan' && (
                    <span className="text-sm text-medium-gray">/mes</span>
                  )}
                </div>
              </div>

              <p className="text-medium-gray text-sm mb-8 flex-grow">
                {product.description}
              </p>

              {product.features && (
                <ul className="space-y-3 mb-8">
                  {product.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-xs text-white/80">
                      <Check size={14} className="text-redfinity" />
                      {feature}
                    </li>
                  ))}
                </ul>
              )}

              <button
                onClick={() => onAddToCart(product)}
                className="w-full py-4 bg-white/5 hover:bg-redfinity text-white font-bold rounded-2xl transition-all flex items-center justify-center gap-2 group-hover:bg-redfinity"
              >
                {product.type === 'internet' ? 'Contratar' : product.type === 'portability' ? 'Portar ahora' : 'Activar ahora'}
                <ArrowRight size={18} />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
