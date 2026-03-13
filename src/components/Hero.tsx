import React, { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const scale = useTransform(scrollYProgress, [0, 0.5], [1.1, 1.0]);
  const opacity = useTransform(scrollYProgress, [0.5, 0.8], [1, 0]);
  const blur = useTransform(scrollYProgress, [0.4, 0.8], [0, 10]);
  const titleY = useTransform(scrollYProgress, [0, 0.3], [0, -100]);
  const titleOpacity = useTransform(scrollYProgress, [0.2, 0.4], [1, 0]);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(error => {
        console.log("Autoplay blocked:", error);
      });
    }
  }, []);

  return (
    <section ref={containerRef} className="relative h-[300vh] w-full">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Video Background */}
        <motion.div 
          style={{ scale, filter: `blur(${blur}px)`, opacity }}
          className="absolute inset-0 w-full h-full"
        >
          {/* Using iframe as the provided URL is an embed URL */}
          <iframe
            src="https://player.cloudinary.com/embed/?cloud_name=do6qnzh3u&public_id=Crea_una_transicin_dinmica_de_animacin_publicitari_8377aa3650_bu1t8e&autoplay=true&loop=true&muted=true"
            className="absolute inset-0 w-full h-full border-0 pointer-events-none scale-110 object-cover"
            allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
            title="Redfinity Hero Video"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black" />
        </motion.div>

        {/* Content */}
        <div className="relative h-full flex flex-col items-center justify-center text-center px-6">
          <motion.div
            style={{ y: titleY, opacity: titleOpacity }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            <h1 className="text-6xl md:text-9xl font-extrabold tracking-tighter text-white mb-2">
              RED<span className="text-redfinity">FINITY</span>
            </h1>
            <p className="text-xl md:text-3xl font-semibold text-white/90 mb-6 italic">
              “Infinitamente conectados.”
            </p>
            <p className="max-w-2xl mx-auto text-lg text-white/70 mb-10">
              Activa tu chip, porta tu número o contrata Internet hogar con la mejor conectividad del Ecuador.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="#planes"
                className="px-10 py-4 bg-redfinity text-white font-bold rounded-full hover:scale-105 transition-transform shadow-lg shadow-redfinity/20"
              >
                Ver planes
              </a>
              <a 
                href="#portabilidad"
                className="px-10 py-4 border-2 border-redfinity text-redfinity font-bold rounded-full hover:bg-redfinity hover:text-white transition-all"
              >
                Portar mi número
              </a>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-xs uppercase tracking-widest text-white/40">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-redfinity to-transparent" />
        </motion.div>
      </div>
    </section>
  );
}
