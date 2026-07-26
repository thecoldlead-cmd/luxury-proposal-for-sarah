import React from 'react';
import { Heart, RotateCcw } from 'lucide-react';
import { ThemeMode } from '../../types';

interface FooterProps {
  themeMode: ThemeMode;
  proposalId: string;
  onResetExperience: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  themeMode,
  proposalId,
  onResetExperience,
}) => {
  return (
    <footer className="w-full py-8 px-4 mt-auto text-center z-10 relative">
      <div className={`max-w-3xl mx-auto rounded-2xl p-6 ${
        themeMode === 'dark' ? 'glass-panel' : 'glass-panel-light'
      }`}>
        <div className="flex items-center justify-center gap-2 text-sm font-medium mb-2">
          <span>Created with endless devotion by</span>
          <span className="font-semibold text-[#e8a598]">Noman</span>
          <Heart className="w-4 h-4 fill-rose-500 text-rose-500 animate-bounce" />
          <span>especially for</span>
          <span className="font-semibold text-[#e8a598]">Sarah</span>
        </div>

        <p className="text-xs opacity-70 mb-4 italic font-serif-luxury">
          "Every love story is beautiful, but ours is my absolute favorite."
        </p>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/10 text-xs opacity-60">
          <div>
            Proposal Certificate ID: <span className="font-mono text-[#f4a261]">{proposalId}</span>
          </div>

          <button
            onClick={onResetExperience}
            className="flex items-center gap-1.5 hover:opacity-100 transition-opacity hover:text-[#e8a598] cursor-pointer"
            title="Re-play Welcome Experience"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Re-experience Memory</span>
          </button>
        </div>
      </div>
    </footer>
  );
};
