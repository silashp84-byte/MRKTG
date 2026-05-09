import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";
import { MarketingContent } from "../lib/gemini";
import { Sparkles } from "lucide-react";

interface AnimatedReelProps {
  content: MarketingContent;
  imageUrl: string;
}

export default function AnimatedReel({ content, imageUrl }: AnimatedReelProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = [
    { type: 'title', badge: 'PRODUTO ELITE', text: content.shortDescription },
    ...content.benefits.map((b, i) => ({ type: 'benefit', badge: `BENEFÍCIO 0${i+1}`, text: b })),
    { type: 'cta', badge: 'OFERTA LIMITADA', text: content.callToAction }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <div className="relative aspect-[9/16] w-full max-w-[400px] overflow-hidden rounded-2xl bg-slate-950 shadow-2xl mx-auto border-4 border-white/10 ring-1 ring-white/20">
      {/* Background Image */}
      <motion.img
        key={imageUrl}
        src={imageUrl}
        alt="Product background"
        initial={{ scale: 1.2, opacity: 0 }}
        animate={{ scale: 1.1, opacity: 0.5 }}
        transition={{ duration: 1.5 }}
        className="absolute inset-0 h-full w-full object-cover"
        referrerPolicy="no-referrer"
      />
      
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />

      {/* Overlay Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-end p-8 pb-12 text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 1.05 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="w-full"
          >
            <div className="mb-4 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-500/40 backdrop-blur-md text-[9px] font-black uppercase tracking-widest text-indigo-300">
              <Sparkles size={10} fill="currentColor" /> {slides[currentSlide].badge}
            </div>
            
            <h2 className="text-2xl font-black leading-tight text-white drop-shadow-2xl">
              {slides[currentSlide].text}
            </h2>
            
            <div className="mt-8 flex justify-center gap-1.5">
              {slides.map((_, i) => (
                <div
                  key={i}
                  className={`h-0.5 rounded-full transition-all duration-500 ${
                    i === currentSlide ? "w-8 bg-indigo-400" : "w-1.5 bg-white/20"
                  }`}
                />
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Aesthetic Accents */}
      <div className="absolute top-6 left-6 flex flex-col gap-1 items-start">
        <div className="w-12 h-1 bg-white/20 rounded-full" />
        <div className="w-6 h-1 bg-indigo-500/40 rounded-full" />
      </div>
      
      <div className="absolute bottom-6 right-6 opacity-20">
        <div className="w-12 h-12 border-2 border-white rounded-full flex items-center justify-center text-[10px] font-bold text-white uppercase tracking-tighter">
          4K
        </div>
      </div>
    </div>
  );
}

