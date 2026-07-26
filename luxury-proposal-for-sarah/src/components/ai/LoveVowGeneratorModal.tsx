import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Sparkles, Heart, Copy, Check, RefreshCw } from 'lucide-react';
import { soundEngine } from '../../lib/soundEngine';

interface LoveVowGeneratorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyVow?: (vowText: string) => void;
}

export const LoveVowGeneratorModal: React.FC<LoveVowGeneratorModalProps> = ({
  isOpen,
  onClose,
  onApplyVow,
}) => {
  const [topic, setTopic] = useState('Eternal Love & Soulmate Proposal');
  const [memory, setMemory] = useState('The unforgettable sparkle in your eyes when we first talked.');
  const [tone, setTone] = useState('Cinematic & Deeply Romantic');
  const [generatedVow, setGeneratedVow] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    soundEngine.playSparkleChime();

    try {
      const res = await fetch('/api/generate-vows', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic, memory, tone }),
      });

      const data = await res.json();
      if (data.vows) {
        setGeneratedVow(data.vows);
      } else {
        setGeneratedVow(
          "Dear Sarah,\n\nIn a world of billions, my heart chose only you. You are my morning sunrise, my evening peace, and my forever sanctuary.\n\nI promise to honor your dreams, protect your happiness, and hold your hand through every chapter of life.\n\nForever Yours, Noman ❤️"
        );
      }
    } catch {
      setGeneratedVow(
        "Dear Sarah ❤️,\n\nFrom our very first moment, you became my favorite memory and my entire future. Every beat of my heart belongs to you.\n\nI promise to love you unconditionally, today, tomorrow, and forever.\n\nForever Yours, Noman ❤️"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (!generatedVow) return;
    navigator.clipboard.writeText(generatedVow);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleApply = () => {
    if (generatedVow && onApplyVow) {
      onApplyVow(generatedVow);
    }
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-xl glass-card p-6 sm:p-8 rounded-3xl border border-white/20 shadow-2xl text-white space-y-6 overflow-hidden"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white/80 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Modal Header */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#e8a598] to-[#f0c27b] flex items-center justify-center text-gray-950 shadow-md">
              <Sparkles className="w-5 h-5 fill-current" />
            </div>
            <div>
              <h2 className="font-serif-luxury text-xl sm:text-2xl font-bold rose-gold-text">
                AI Romantic Vow Generator
              </h2>
              <p className="text-xs text-white/70">
                Craft a personalized love poem for Sarah powered by Gemini AI ✨
              </p>
            </div>
          </div>

          {/* Form inputs */}
          <div className="space-y-4 text-sm">
            <div>
              <label className="block text-xs uppercase tracking-widest text-[#e8a598] mb-1">
                Proposal Theme
              </label>
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white focus:outline-none focus:border-[#f4a261]"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-widest text-[#e8a598] mb-1">
                Special Shared Memory
              </label>
              <input
                type="text"
                value={memory}
                onChange={(e) => setMemory(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white focus:outline-none focus:border-[#f4a261]"
              />
            </div>
          </div>

          {/* Generate Button */}
          <button
            onClick={handleGenerate}
            disabled={loading}
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#e8a598] to-[#f4a261] text-gray-950 font-bold text-sm shadow-lg hover:brightness-110 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            {loading ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Weaving Romantic Words...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Generate Sarah's Love Poem</span>
              </>
            )}
          </button>

          {/* Generated Result Display */}
          {generatedVow && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-5 rounded-2xl bg-black/40 border border-[#e8a598]/30 space-y-4"
            >
              <div className="text-xs font-semibold text-[#f0c27b] uppercase tracking-wider flex items-center gap-1.5">
                <Heart className="w-3.5 h-3.5 fill-current text-rose-400" />
                <span>Generated Poem for Sarah</span>
              </div>

              <p className="font-serif-luxury italic text-sm text-white/90 whitespace-pre-line leading-relaxed">
                {generatedVow}
              </p>

              <div className="flex items-center justify-end gap-3 pt-2 border-t border-white/10">
                <button
                  onClick={handleCopy}
                  className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs text-white flex items-center gap-1.5 cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5 text-[#f4a261]" />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>

                {onApplyVow && (
                  <button
                    onClick={handleApply}
                    className="px-3.5 py-1.5 rounded-lg bg-[#e8a598] hover:bg-[#e2856e] text-xs text-gray-950 font-bold flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>Use as Forever Message</span>
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
