import React from 'react';
import { motion } from 'motion/react';
import { BLOG_POSTS } from '../constants';

export default function Blog() {
  return (
    <section className="py-24 bg-dark-gray/20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div>
            <h2 className="text-4xl font-extrabold mb-4">Blog <span className="text-redfinity">Redfinity</span></h2>
            <p className="text-medium-gray">Noticias, guías y consejos sobre tecnología móvil.</p>
          </div>
          <button className="text-redfinity font-bold hover:underline">Ver todo el blog</button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BLOG_POSTS.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="aspect-video rounded-3xl overflow-hidden mb-6">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <h3 className="text-xl font-bold mb-3 group-hover:text-redfinity transition-colors">{post.title}</h3>
              <p className="text-sm text-medium-gray mb-6 line-clamp-2">{post.excerpt}</p>
              <button className="text-sm font-bold flex items-center gap-2 group-hover:gap-4 transition-all">
                Leer más <span className="text-redfinity">→</span>
              </button>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
