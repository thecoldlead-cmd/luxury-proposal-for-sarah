import React from 'react';
import { motion } from 'motion/react';
import { Heart, Calendar, Clock, MapPin, Sparkles, CheckCircle2 } from 'lucide-react';
import { DiamondRingCanvas } from '../3d/DiamondRingCanvas';
import { ThemeMode, WeddingPlanningData } from '../../types';
import { soundEngine } from '../../lib/soundEngine';

interface ConfirmationScreenProps {
  themeMode: ThemeMode;
  planningData: WeddingPlanningData;
  onFinalSeal: () => void;
  onEditPlanning: () => void;
}

export const ConfirmationScreen: React.FC<ConfirmationScreenProps> = ({
  themeMode,
  planningData,
  onFinalSeal,
  onEditPlanning,
}) => {
  const handleFinalClick = () => {
    soundEngine.playCelebrationFanfare();
    onFinalSeal();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.8 }}
      className="min-h-screen pt-24 pb-16 px-4 flex flex-col items-center justify-center text-center z-10 relative max-w-3xl mx-auto"
    >
      {/* 3D Ring Preview */}
      <div className="w-full max-w-sm mx-auto mb-2">
        <DiamondRingCanvas interactive={true} glow={true} />
      </div>

      <div className="space-y-3 mb-6">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#f0c27b]/20 border border-[#f0c27b]/40 text-[#fceade] text-xs font-semibold tracking-widest uppercase">
          <Sparkles className="w-3.5 h-3.5 text-[#f0c27b]" />
          <span>Official Marriage Proposal Covenant</span>
        </div>
        <h1 className="font-serif-luxury text-3xl sm:text-5xl font-bold rose-gold-text">
          I Can't Wait To Spend Forever With You.
        </h1>
      </div>

      {/* Summary Glass Card */}
      <div className={`w-full p-6 sm:p-10 rounded-3xl mb-8 space-y-6 text-left ${
        themeMode === 'dark' ? 'glass-card' : 'glass-card-light'
      }`}>
        {/* Bride & Groom Row */}
        <div className="grid grid-cols-2 gap-4 pb-6 border-b border-white/10 text-center">
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
            <div className="text-xs uppercase tracking-widest opacity-60 mb-1">Bride</div>
            <div className="font-serif-luxury text-xl sm:text-2xl font-bold text-[#e8a598]">
              Sarah ❤️
            </div>
          </div>
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
            <div className="text-xs uppercase tracking-widest opacity-60 mb-1">Groom</div>
            <div className="font-serif-luxury text-xl sm:text-2xl font-bold text-[#f0c27b]">
              Noman ❤️
            </div>
          </div>
        </div>

        {/* Wedding Details */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div className="flex items-center gap-3 p-3.5 rounded-xl bg-white/5">
            <Calendar className="w-5 h-5 text-[#f4a261] shrink-0" />
            <div>
              <div className="text-xs opacity-60">Wedding Date</div>
              <div className="font-medium text-white">{planningData.weddingDate || 'Not selected'}</div>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3.5 rounded-xl bg-white/5">
            <Clock className="w-5 h-5 text-[#f4a261] shrink-0" />
            <div>
              <div className="text-xs opacity-60">Wedding Time</div>
              <div className="font-medium text-white">{planningData.weddingTime || 'Not selected'}</div>
            </div>
          </div>

          <div className="sm:col-span-2 flex items-center gap-3 p-3.5 rounded-xl bg-white/5">
            <MapPin className="w-5 h-5 text-[#f4a261] shrink-0" />
            <div>
              <div className="text-xs opacity-60">Dream Wedding Location</div>
              <div className="font-medium text-white">{planningData.weddingLocation}</div>
            </div>
          </div>

          {planningData.selectedFeeling && (
            <div className="sm:col-span-2 flex items-center gap-3 p-3.5 rounded-xl bg-white/5">
              <Heart className="w-5 h-5 text-rose-400 fill-current shrink-0" />
              <div>
                <div className="text-xs opacity-60">Sarah's Feeling</div>
                <div className="font-semibold text-[#e8a598]">{planningData.selectedFeeling}</div>
              </div>
            </div>
          )}

          {planningData.personalMessage && (
            <div className="sm:col-span-2 p-4 rounded-xl bg-white/5 space-y-1">
              <div className="text-xs opacity-60">Sarah's Message to Noman</div>
              <p className="font-serif-luxury italic text-white/90">
                "{planningData.personalMessage}"
              </p>
            </div>
          )}
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="button"
            onClick={onEditPlanning}
            className="text-xs text-[#e8a598] hover:underline cursor-pointer"
          >
            ✏️ Edit wedding preferences
          </button>
        </div>
      </div>

      {/* Large Luxury Button */}
      <motion.button
        onClick={handleFinalClick}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="yes-glow-pulse px-10 py-5 sm:px-14 sm:py-6 text-xl sm:text-2xl font-bold rounded-full bg-gradient-to-r from-[#e8a598] via-[#e2856e] to-[#f0c27b] text-gray-950 shadow-[0_0_50px_rgba(232,165,152,0.9)] transition-all cursor-pointer flex items-center gap-3 border border-white/60"
      >
        <CheckCircle2 className="w-7 h-7 text-rose-700 fill-white" />
        <span className="font-serif-luxury tracking-wider">💍 Say YES Forever</span>
        <Sparkles className="w-6 h-6 text-amber-900" />
      </motion.button>
    </motion.div>
  );
};
