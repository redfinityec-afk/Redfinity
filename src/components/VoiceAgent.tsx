import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mic, X, Send, Loader2 } from 'lucide-react';
import { GoogleGenAI, Modality } from "@google/genai";
import { Product } from '../types';
import { PRODUCTS } from '../constants';

interface VoiceAgentProps {
  onAddToCart: (product: Product) => void;
}

export default function VoiceAgent({ onAddToCart }: VoiceAgentProps) {
  const [isActive, setIsActive] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [transcription, setTranscription] = useState<{ user: string; agent: string }>({
    user: '',
    agent: ''
  });
  const [isProcessing, setIsProcessing] = useState(false);

  // Gemini Live API logic would go here. 
  // For this demo, we'll simulate the interaction as requested.
  
  const handleToggle = () => {
    if (!isActive) {
      setIsActive(true);
      startAgent();
    } else {
      setIsActive(false);
      setIsListening(false);
    }
  };

  const startAgent = () => {
    setTranscription({
      user: '',
      agent: 'Hola, bienvenido a Redfinity. ¿Quieres activar un chip nuevo o portar tu número?'
    });
    // Speak the greeting
    speak('Hola, bienvenido a Redfinity. ¿Quieres activar un chip nuevo o portar tu número?');
  };

  const speak = (text: string) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'es-EC';
    window.speechSynthesis.speak(utterance);
  };

  const handleUserVoice = () => {
    setIsListening(true);
    // Simulate speech recognition
    setTimeout(() => {
      setIsListening(false);
      setIsProcessing(true);
      
      // Mock user input
      const mockUserInput = "Quiero activar un chip nuevo";
      setTranscription(prev => ({ ...prev, user: mockUserInput }));

      // Process with "Gemini"
      setTimeout(() => {
        setIsProcessing(false);
        const agentResponse = "¡Excelente elección! He añadido un Chip Nuevo a tu carrito. ¿Deseas algo más?";
        setTranscription(prev => ({ ...prev, agent: agentResponse }));
        speak(agentResponse);
        
        // Auto-add to cart
        const chip = PRODUCTS.find(p => p.id === 'chip-nuevo');
        if (chip) onAddToCart(chip);
      }, 1500);
    }, 3000);
  };

  return (
    <div className="fixed bottom-8 right-8 z-[100]">
      <AnimatePresence>
        {isActive && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="absolute bottom-20 right-0 w-80 glass rounded-3xl p-6 shadow-2xl overflow-hidden"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-redfinity rounded-full animate-pulse" />
                <span className="text-xs font-bold uppercase tracking-widest text-white/60">Agente Redfinity</span>
              </div>
              <button onClick={() => setIsActive(false)} className="text-white/40 hover:text-white">
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
              {transcription.agent && (
                <div className="bg-white/5 rounded-2xl p-3 text-sm text-white/90">
                  {transcription.agent}
                </div>
              )}
              {transcription.user && (
                <div className="bg-redfinity/10 border border-redfinity/20 rounded-2xl p-3 text-sm text-white/90 ml-4">
                  {transcription.user}
                </div>
              )}
              {isProcessing && (
                <div className="flex justify-center py-2">
                  <Loader2 className="animate-spin text-redfinity" size={20} />
                </div>
              )}
            </div>

            <div className="mt-6 flex justify-center">
              <button
                onClick={handleUserVoice}
                disabled={isListening || isProcessing}
                className={`relative w-16 h-16 rounded-full flex items-center justify-center transition-all ${
                  isListening ? 'bg-redfinity scale-110 shadow-[0_0_20px_rgba(225,6,0,0.5)]' : 'bg-dark-gray hover:bg-redfinity/20'
                }`}
              >
                {isListening ? (
                  <div className="absolute inset-0 rounded-full animate-ping bg-redfinity opacity-20" />
                ) : null}
                <Mic size={28} className={isListening ? 'text-white' : 'text-redfinity'} />
              </button>
            </div>
            <p className="text-center text-[10px] text-white/40 mt-3">
              {isListening ? 'Escuchando...' : 'Toca para hablar'}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={handleToggle}
        className={`w-16 h-16 rounded-full flex items-center justify-center shadow-xl transition-colors ${
          isActive ? 'bg-white text-redfinity' : 'bg-redfinity text-white'
        }`}
      >
        {isActive ? <X size={32} /> : <Mic size={32} />}
        {!isActive && (
          <span className="absolute inset-0 rounded-full animate-ping bg-redfinity opacity-20" />
        )}
      </motion.button>
    </div>
  );
}
