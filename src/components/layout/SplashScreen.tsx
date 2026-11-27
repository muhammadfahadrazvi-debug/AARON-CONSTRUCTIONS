import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Sparkles } from 'lucide-react';

interface SplashScreenProps {
  onComplete?: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onComplete }) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      if (onComplete) onComplete();
    }, 1800);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.5, ease: 'easeInOut' } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#071120] text-white p-6"
        >
          {/* Subtle blueprint grid background */}
          <div className="absolute inset-0 opacity-5 pointer-events-none bg-[radial-gradient(#D97706_1px,transparent_1px)] [background-size:24px_24px]" />

          <motion.div
            initial={{ scale: 0.8, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center text-center relative z-10"
          >
            {/* Logo Emblem */}
            <div className="relative mb-6">
              <div className="w-28 h-28 md:w-32 md:h-32 rounded-full bg-white border-2 border-amber-400 p-2 shadow-2xl flex items-center justify-center overflow-hidden">
                <img
                  src="/assets/aistudio/unnamed_2f946df2.webp"
                  alt="AARON CONSTRUCTIONS"
                  className="w-full h-full object-contain"
                />
              </div>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                className="absolute -inset-1.5 rounded-full border border-amber-500/30 pointer-events-none"
              />
            </div>

            {/* Brand Title */}
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="text-2xl md:text-3xl font-heading font-extrabold tracking-wider text-white"
            >
              AARON <span className="text-amber-500">CONSTRUCTIONS</span>
            </motion.h1>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="text-xs md:text-sm text-amber-400 font-semibold tracking-widest uppercase mt-2"
            >
              Build Smart • Build Strong • Build With Trust
            </motion.p>

            {/* Founder Note */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.5 }}
              className="text-xs text-slate-400 mt-2 font-medium"
            >
              Under Leadership of <span className="text-slate-200 font-semibold">Er. Fahad Khan</span> (Civil Engineer)
            </motion.p>

            {/* Progress loading bar */}
            <div className="w-48 h-1 bg-slate-800 rounded-full mt-8 overflow-hidden">
              <motion.div
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 1.4, ease: 'easeInOut' }}
                className="h-full bg-gradient-to-r from-amber-600 via-amber-400 to-amber-500"
              />
            </div>
            
            <span className="text-[10px] text-slate-500 tracking-wider uppercase mt-2">
              Sambhal, Uttar Pradesh
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
