import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { Heart, Sparkles, AlertCircle } from 'lucide-react';
import { DiamondRingCanvas } from '../3d/DiamondRingCanvas';
import { soundEngine } from '../../lib/soundEngine';
import { ThemeMode } from '../../types';

interface MainProposalScreenProps {
  themeMode: ThemeMode;
  onAcceptProposal: () => void;
}

const noMessages = [
  "Are you really sure? 🥺",
  "I already bought the ring 💍",
  "Destiny says YES ❤️",
  "You can't escape true love.",
  "This button doesn't believe in NO.",
  "Nice try! But we belong together 💖",
];

export const MainProposalScreen: React.FC<MainProposalScreenProps> = ({
  themeMode,
  onAcceptProposal,
}) => {
  const [noCount, setNoCount] = useState(0);
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const [currentNoMessage, setCurrentNoMessage] = useState<string | null>(null);
  const [isNoTransformed, setIsNoTransformed] = useState(false);
  const noButtonRef = useRef<HTMLButtonElement | null>(null);

  const handleNoHover = () => {
    soundEngine.playHeartbeatSound();

    if (noCount >= 4) {
      setIsNoTransformed(true);
      return;
    }

    const nextCount = noCount + 1;
    setNoCount(nextCount);
    setCurrentNoMessage(noMessages[(nextCount - 1) % noMessages.length]);

    // Calculate random smooth offset
    const randomX = (Math.random() - 0.5) * 320;
    const randomY = (Math.random() - 0.5) * 220;
    setNoPos({ x: randomX, y: randomY });

    if (nextCount >= 5) {
      setIsNoTransformed(true);
    }
  };

  const handleYesClick = () => {
    soundEngine.playCelebrationFanfare();

    // Trigger Heart Confetti Explosion
    const end = Date.now() + 2.5 * 1000;
    const colors = ['#e8a598', '#f4a261', '#f0c27b', '#f28482', '#ffffff'];

    (function frame() {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: colors,
        shapes: ['circle'],
        scalar: 1.2,
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: colors,
        shapes: ['circle'],
        scalar: 1.2,
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    })();

    setTimeout(() => {
      onAcceptProposal();
    }, 1400);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 1.0 }}
      className="min-h-screen pt-24 pb-16 px-4 flex flex-col items-center justify-center text-center z-10 relative max-w-4xl mx-auto"
    >
      {/* 3D Ring Display */}
      <div className="w-full max-w-md mx-auto mb-2">
        <DiamondRingCanvas interactive={true} glow={true} />
      </div>

      {/* Main Title */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="space-y-3 mb-6"
      >
        <div className="text-4xl sm:text-5xl animate-bounce">💍</div>
        <h1 className="font-serif-luxury text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight rose-gold-text">
          Will You Marry Me, <br className="hidden sm:block" /> Sarah?
        </h1>
      </motion.div>

      {/* Romantic Poem / Message */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className={`max-w-2xl mx-auto p-6 sm:p-8 rounded-3xl mb-8 space-y-4 ${
          themeMode === 'dark' ? 'glass-card' : 'glass-card-light'
        }`}
      >
        <p className="text-base sm:text-lg text-white/90 leading-relaxed font-serif-luxury italic">
          "From the very first moment you entered my life, everything became brighter.
        </p>
        <p className="text-base sm:text-lg text-[#e8a598] font-medium">
          Your smile became my peace.
        </p>
        <p className="text-base sm:text-lg text-[#f0c27b] font-medium">
          Your happiness became my dream.
        </p>
        <p className="text-base sm:text-lg text-white/90 leading-relaxed font-serif-luxury italic">
          I cannot imagine a future without you. Today... I only want to ask you one question..."
        </p>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="pt-4 border-t border-white/10"
        >
          <div className="text-2xl sm:text-4xl font-serif-luxury font-bold rose-gold-text flex items-center justify-center gap-2">
            <Heart className="w-7 h-7 fill-rose-500 text-rose-500 animate-pulse" />
            <span>Will You Marry Me?</span>
            <Heart className="w-7 h-7 fill-rose-500 text-rose-500 animate-pulse" />
          </div>
        </motion.div>
      </motion.div>

      {/* Escape Message Notification Popup */}
      <AnimatePresence>
        {currentNoMessage && !isNoTransformed && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10 }}
            className="mb-6 px-4 py-2 rounded-full bg-rose-500/20 border border-rose-400/40 text-rose-200 text-sm font-medium flex items-center gap-2 shadow-lg"
          >
            <AlertCircle className="w-4 h-4 text-rose-300 animate-spin" />
            <span>{currentNoMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 relative min-h-[90px] w-full max-w-lg">
        {/* YES Button */}
        <motion.button
          onClick={handleYesClick}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="yes-glow-pulse relative z-20 px-10 py-5 text-xl font-bold rounded-full bg-gradient-to-r from-[#e8a598] via-[#e2856e] to-[#c47161] text-white shadow-[0_0_40px_rgba(232,165,152,0.8)] hover:shadow-[0_0_60px_rgba(244,162,181,1)] transition-all cursor-pointer flex items-center gap-3 border border-white/40"
        >
          <Heart className="w-6 h-6 fill-current text-white animate-bounce" />
          <span className="font-serif-luxury tracking-wider">❤️ YES</span>
          <Sparkles className="w-5 h-5 text-amber-200" />
        </motion.button>

        {/* NO Button (Escapes or Transforms into YES) */}
        {!isNoTransformed ? (
          <motion.button
            ref={noButtonRef}
            onMouseEnter={handleNoHover}
            onClick={handleNoHover}
            animate={{ x: noPos.x, y: noPos.y }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="px-8 py-4 text-lg font-medium rounded-full bg-white/10 hover:bg-white/20 text-white/80 border border-white/20 transition-all cursor-pointer flex items-center gap-2 select-none"
          >
            <span>🙈 NO</span>
          </motion.button>
        ) : (
          <motion.button
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1.1, rotate: 0 }}
            onClick={handleYesClick}
            whileHover={{ scale: 1.2 }}
            className="yes-glow-pulse px-10 py-5 text-xl font-bold rounded-full bg-gradient-to-r from-[#f0c27b] to-[#e8a598] text-gray-900 shadow-[0_0_45px_rgba(240,194,123,0.9)] transition-all cursor-pointer flex items-center gap-3 border border-white/50"
          >
            <Heart className="w-6 h-6 fill-current text-rose-600 animate-bounce" />
            <span className="font-serif-luxury tracking-wider">❤️ ALSO YES!</span>
          </motion.button>
        )}
      </div>
    </motion.div>
  );
};
