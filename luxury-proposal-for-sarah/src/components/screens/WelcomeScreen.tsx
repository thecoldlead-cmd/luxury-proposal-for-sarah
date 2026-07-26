import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Heart } from 'lucide-react';
import { soundEngine } from '../../lib/soundEngine';

interface WelcomeScreenProps {
  onOpenHeart: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onOpenHeart }) => {
  const [step, setStep] = useState<number>(0);

  useEffect(() => {
    // Sequence timing
    const t1 = setTimeout(() => {
      soundEngine.playSoftPianoNote(261.63, 4.0, 0.2); // Soft initial C piano note
      setStep(1); // "Dear Sarah ❤️"
    }, 1200);

    const t2 = setTimeout(() => {
      soundEngine.playSoftPianoNote(329.63, 4.0, 0.15); // E note
      setStep(2); // "This little surprise was created only for you."
    }, 2800);

    const t3 = setTimeout(() => {
      soundEngine.playSoftPianoNote(392.0, 4.5, 0.18); // G note
      setStep(3); // "With all my love, Noman ❤️"
    }, 4500);

    const t4 = setTimeout(() => {
      soundEngine.playSparkleChime();
      setStep(4); // Button "✨ Open My Heart"
    }, 6000);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, []);

  const handleButtonClick = () => {
    soundEngine.startAmbientMusic();
    soundEngine.playSparkleChime();
    onOpenHeart();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.15, filter: 'blur(10px)' }}
      transition={{ duration: 1.2, ease: 'easeInOut' }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#07030b] text-white px-6 text-center select-none overflow-hidden"
    >
      {/* Background ambient radial glow */}
      <div className="absolute w-[500px] h-[500px] bg-gradient-to-tr from-[#e8a598]/20 via-[#f4a261]/10 to-transparent rounded-full blur-3xl pointer-events-none animate-pulse" />

      <div className="max-w-2xl mx-auto space-y-8 z-10">
        {/* Step 1: Dear Sarah */}
        {step >= 1 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2 }}
          >
            <h1 className="font-serif-luxury text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight rose-gold-text drop-shadow-[0_0_25px_rgba(232,165,152,0.4)]">
              Dear Sarah ❤️
            </h1>
          </motion.div>
        )}

        {/* Step 2: Surprise text */}
        {step >= 2 && (
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2 }}
            className="text-lg sm:text-2xl font-light text-[#fceade]/90 tracking-wide font-serif-luxury italic"
          >
            "This little surprise was created only for you."
          </motion.p>
        )}

        {/* Step 3: From Noman */}
        {step >= 3 && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2 }}
            className="text-base sm:text-xl text-[#e8a598] font-medium tracking-wider"
          >
            <p>With all my love,</p>
            <p className="font-serif-luxury text-2xl sm:text-3xl font-bold mt-1 text-[#f0c27b]">
              Noman ❤️
            </p>
          </motion.div>
        )}

        {/* Step 4: Open My Heart Button */}
        {step >= 4 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, type: 'spring', stiffness: 200 }}
            className="pt-6"
          >
            <button
              onClick={handleButtonClick}
              className="group relative inline-flex items-center gap-3 px-8 py-4 sm:px-10 sm:py-5 text-lg sm:text-xl font-semibold text-white rounded-full bg-gradient-to-r from-[#e8a598] via-[#e2856e] to-[#c47161] shadow-[0_0_35px_rgba(232,165,152,0.6)] hover:shadow-[0_0_55px_rgba(244,162,181,0.9)] hover:scale-105 transition-all duration-300 cursor-pointer overflow-hidden border border-white/30"
            >
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              <Sparkles className="w-6 h-6 text-[#fff2d6] animate-spin" style={{ animationDuration: '4s' }} />
              <span className="relative z-10 tracking-wide font-serif-luxury">
                ✨ Open My Heart
              </span>
              <Heart className="w-5 h-5 fill-current text-white animate-bounce" />
            </button>
          </motion.div>
        )}
      </div>

      {/* Subtle indicator hint */}
      <div className="absolute bottom-8 text-xs text-white/40 tracking-widest uppercase">
        Turn on sound for the full cinematic experience 🎵
      </div>
    </motion.div>
  );
};
