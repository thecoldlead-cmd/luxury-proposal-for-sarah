import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, Clock, MapPin, Heart, MessageSquare, ArrowRight, Sparkles } from 'lucide-react';
import { FeelingOption, ThemeMode, WeddingPlanningData } from '../../types';
import { soundEngine } from '../../lib/soundEngine';

interface WeddingPlanningScreenProps {
  themeMode: ThemeMode;
  initialData: WeddingPlanningData;
  onSubmitPlanning: (data: WeddingPlanningData) => void;
}

const feelingsList: FeelingOption[] = [
  '🥰 In Love',
  '❤️ Ready Forever',
  '😍 Excited',
  '😊 Happy',
  '🤍 Peaceful',
  '💍 Can\'t Wait',
];

export const WeddingPlanningScreen: React.FC<WeddingPlanningScreenProps> = ({
  themeMode,
  initialData,
  onSubmitPlanning,
}) => {
  const [weddingDate, setWeddingDate] = useState<string>(initialData.weddingDate || '2026-11-20');
  const [weddingTime, setWeddingTime] = useState<string>(initialData.weddingTime || '17:00');
  const [weddingLocation, setWeddingLocation] = useState<string>(
    initialData.weddingLocation || 'A romantic beach resort at sunset 🌅'
  );
  const [personalMessage, setPersonalMessage] = useState<string>(
    initialData.personalMessage || 'I choose you today and every day for the rest of my life ❤️'
  );
  const [selectedFeeling, setSelectedFeeling] = useState<FeelingOption | null>(
    initialData.selectedFeeling || '❤️ Ready Forever'
  );

  const handleFeelingSelect = (feeling: FeelingOption) => {
    soundEngine.playSparkleChime();
    setSelectedFeeling(feeling);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    soundEngine.playSparkleChime();
    onSubmitPlanning({
      weddingDate,
      weddingTime,
      weddingLocation,
      personalMessage,
      selectedFeeling,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.8 }}
      className="min-h-screen pt-24 pb-16 px-4 flex flex-col items-center justify-center z-10 relative max-w-3xl mx-auto"
    >
      <div className="text-center mb-8 space-y-2">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#e8a598]/20 border border-[#e8a598]/40 text-[#fceade] text-xs font-semibold tracking-widest uppercase">
          <Sparkles className="w-3.5 h-3.5 text-[#f4a261]" />
          <span>Our Future Together</span>
        </div>
        <h1 className="font-serif-luxury text-3xl sm:text-5xl font-bold rose-gold-text">
          When would you like to marry me? 💍
        </h1>
        <p className="text-sm sm:text-base text-white/80 font-light">
          Help me plan the first official day of our forever, my love.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="w-full space-y-8">
        {/* Main Wedding Form Card */}
        <div className={`p-6 sm:p-10 rounded-3xl space-y-6 ${
          themeMode === 'dark' ? 'glass-card' : 'glass-card-light'
        }`}>
          {/* Wedding Date Input */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-medium text-[#e8a598]">
              <Calendar className="w-4 h-4 text-[#f4a261]" />
              <span>📅 Wedding Date</span>
            </label>
            <input
              type="date"
              value={weddingDate}
              onChange={(e) => setWeddingDate(e.target.value)}
              required
              className="w-full px-4 py-3.5 rounded-xl bg-white/10 border border-white/20 text-white focus:outline-none focus:border-[#f4a261] focus:ring-2 focus:ring-[#f4a261]/30 transition-all font-sans text-base"
            />
          </div>

          {/* Wedding Time Input */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-medium text-[#e8a598]">
              <Clock className="w-4 h-4 text-[#f4a261]" />
              <span>⏰ Wedding Time</span>
            </label>
            <input
              type="time"
              value={weddingTime}
              onChange={(e) => setWeddingTime(e.target.value)}
              required
              className="w-full px-4 py-3.5 rounded-xl bg-white/10 border border-white/20 text-white focus:outline-none focus:border-[#f4a261] focus:ring-2 focus:ring-[#f4a261]/30 transition-all font-sans text-base"
            />
          </div>

          {/* Dream Location Input */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-medium text-[#e8a598]">
              <MapPin className="w-4 h-4 text-[#f4a261]" />
              <span>📍 Dream Wedding Location</span>
            </label>
            <input
              type="text"
              value={weddingLocation}
              onChange={(e) => setWeddingLocation(e.target.value)}
              placeholder="e.g. Paris, Maldives, or a cozy garden setting..."
              required
              className="w-full px-4 py-3.5 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:border-[#f4a261] focus:ring-2 focus:ring-[#f4a261]/30 transition-all font-sans text-base"
            />
          </div>

          {/* Personal Message Input */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-medium text-[#e8a598]">
              <MessageSquare className="w-4 h-4 text-[#f4a261]" />
              <span>💌 Leave a message for our forever</span>
            </label>
            <textarea
              value={personalMessage}
              onChange={(e) => setPersonalMessage(e.target.value)}
              rows={3}
              placeholder="Write your sweet words to Noman..."
              className="w-full px-4 py-3.5 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:border-[#f4a261] focus:ring-2 focus:ring-[#f4a261]/30 transition-all font-serif-luxury italic text-base resize-none"
            />
          </div>
        </div>

        {/* Feelings Selector Grid */}
        <div className={`p-6 sm:p-8 rounded-3xl space-y-4 ${
          themeMode === 'dark' ? 'glass-card' : 'glass-card-light'
        }`}>
          <div className="flex items-center gap-2 text-base font-serif-luxury font-bold rose-gold-text">
            <Heart className="w-5 h-5 text-rose-400 fill-current" />
            <span>How do you feel right now?</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
            {feelingsList.map((feeling) => {
              const isSelected = selectedFeeling === feeling;
              return (
                <motion.button
                  key={feeling}
                  type="button"
                  onClick={() => handleFeelingSelect(feeling)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`p-4 rounded-2xl text-center text-sm font-semibold transition-all cursor-pointer border ${
                    isSelected
                      ? 'bg-gradient-to-r from-[#e8a598] to-[#f4a261] text-gray-900 border-white shadow-[0_0_25px_rgba(232,165,152,0.8)] scale-105'
                      : 'bg-white/5 hover:bg-white/15 text-white/90 border-white/15'
                  }`}
                >
                  {feeling}
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Next Button */}
        <div className="flex justify-center pt-2">
          <motion.button
            type="submit"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-4 sm:px-12 sm:py-5 rounded-full bg-gradient-to-r from-[#e8a598] via-[#e2856e] to-[#c47161] text-white font-bold text-lg shadow-[0_0_35px_rgba(232,165,152,0.6)] hover:shadow-[0_0_55px_rgba(244,162,181,0.9)] transition-all cursor-pointer flex items-center gap-3 border border-white/30"
          >
            <span className="font-serif-luxury tracking-wider">Confirm Our Memory</span>
            <ArrowRight className="w-5 h-5" />
          </motion.button>
        </div>
      </form>
    </motion.div>
  );
};
