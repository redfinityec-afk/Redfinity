import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { CartItem } from '../types';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onRemove: (id: string) => void;
  onClear: () => void;
}

export default function Cart({ isOpen, onClose, items, onRemove, onClear }: CartProps) {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleWhatsApp = () => {
    const message = `Hola Redfinity, quiero realizar el siguiente pedido:\n\n${items
      .map((item) => `- ${item.name} (x${item.quantity}): $${item.price * item.quantity}`)
      .join('\n')}\n\nTotal: $${total}\n\nPor favor, contáctenme para la entrega.`;
    
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/593999999999?text=${encodedMessage}`, '_blank');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[110]"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-dark-gray z-[120] shadow-2xl flex flex-col"
          >
            <div className="p-6 border-b border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <ShoppingBag className="text-redfinity" />
                <h2 className="text-xl font-bold">Tu Carrito</h2>
              </div>
              <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full transition-colors">
                <X size={24} />
              </button>
            </div>

            <div className="flex-grow overflow-y-auto p-6 space-y-6 custom-scrollbar">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center opacity-40">
                  <ShoppingBag size={64} className="mb-4" />
                  <p className="text-lg">Tu carrito está vacío</p>
                  <button 
                    onClick={onClose}
                    className="mt-4 text-redfinity font-bold hover:underline"
                  >
                    Explorar planes
                  </button>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.id} className="flex gap-4 bg-white/5 p-4 rounded-2xl border border-white/5">
                    <div className="flex-grow">
                      <h3 className="font-bold text-sm">{item.name}</h3>
                      <p className="text-xs text-medium-gray mt-1">{item.description}</p>
                      <div className="flex items-center justify-between mt-4">
                        <span className="text-redfinity font-bold">
                          ${item.price * item.quantity}
                        </span>
                        <div className="flex items-center gap-3">
                          <span className="text-xs text-white/40">Cant: {item.quantity}</span>
                          <button 
                            onClick={() => onRemove(item.id)}
                            className="text-white/40 hover:text-redfinity transition-colors"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="p-6 border-t border-white/5 bg-black/20">
                <div className="flex items-center justify-between mb-6">
                  <span className="text-medium-gray">Subtotal</span>
                  <span className="text-2xl font-extrabold">${total}</span>
                </div>
                
                <div className="space-y-3">
                  <button
                    onClick={handleWhatsApp}
                    className="w-full py-4 bg-redfinity text-white font-bold rounded-2xl flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform"
                  >
                    Proceder por WhatsApp
                    <ArrowRight size={20} />
                  </button>
                  <button
                    onClick={onClear}
                    className="w-full py-3 text-white/40 text-sm font-medium hover:text-white transition-colors"
                  >
                    Vaciar carrito
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
