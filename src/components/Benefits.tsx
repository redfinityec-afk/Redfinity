import React from 'react';
import { motion } from 'motion/react';
import { Shield, Zap, Truck, RefreshCw, UserCheck } from 'lucide-react';

const BENEFITS = [
  {
    icon: Shield,
    title: 'Cobertura nacional',
    desc: 'Conéctate en cualquier rincón del país con la red más estable.'
  },
  {
    icon: Zap,
    title: 'Activación rápida',
    desc: 'Tu servicio listo en minutos, sin esperas innecesarias.'
  },
  {
    icon: Truck,
    title: 'SIM a domicilio',
    desc: 'Recibe tu chip en la puerta de tu casa u oficina.'
  },
  {
    icon: RefreshCw,
    title: 'Portabilidad sencilla',
    desc: 'Cámbiate manteniendo tu número actual sin trámites complejos.'
  },
  {
    icon: UserCheck,
    title: 'Soporte personalizado',
    desc: 'Atención humana y experta para resolver todas tus dudas.'
  }
];

export default function Benefits() {
  return (
    <section id="beneficios" className="py-24 bg-dark-gray/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold mb-4">¿Por qué <span className="text-redfinity">Redfinity</span>?</h2>
          <p className="text-medium-gray">La experiencia premium que tu conexión merece.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {BENEFITS.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex flex-col items-center text-center group"
            >
              <div className="w-16 h-16 rounded-2xl bg-redfinity/10 flex items-center justify-center mb-6 group-hover:bg-redfinity transition-colors duration-500">
                <benefit.icon size={32} className="text-redfinity group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-bold mb-2">{benefit.title}</h3>
              <p className="text-xs text-medium-gray leading-relaxed">
                {benefit.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
