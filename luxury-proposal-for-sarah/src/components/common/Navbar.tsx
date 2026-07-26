import React, { useState } from 'react';
import { Volume2, VolumeX, Sun, Moon, Maximize2, Sparkles, Heart } from 'lucide-react';
import { soundEngine } from '../../lib/soundEngine';
import { ProposalStage, ThemeMode } from '../../types';

interface NavbarProps {
  themeMode: ThemeMode;
  onToggleTheme: () => void;
  currentStage: ProposalStage;
  onSelectStage: (stage: ProposalStage) => void;
  onOpenAIVowGenerator: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  themeMode,
  onToggleTheme,
  currentStage,
  onSelectStage,
  onOpenAIVowGenerator,
}) => {
  const [isMuted, setIsMuted] = useState(false);

  const handleToggleMusic = () => {
    const muted = soundEngine.toggleMute();
    setIsMuted(muted);
  };

  const handleToggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-4 sm:px-8 py-3 transition-all duration-300">
      <div className={`max-w-6xl mx-auto rounded-2xl px-4 py-2.5 flex items-center justify-between ${
        themeMode === 'dark' ? 'glass-panel' : 'glass-panel-light'
      }`}>
        {/* Brand Logo */}
        <button
          onClick={() => onSelectStage('welcome')}
          className="flex items-center gap-2 group text-left cursor-pointer focus:outline-none"
        >
          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#e8a598] to-[#f4a261] flex items-center justify-center text-white shadow-md group-hover:scale-110 transition-transform">
            <Heart className="w-5 h-5 fill-current animate-pulse" />
          </div>
          <div>
            <div className="font-serif-luxury text-base sm:text-lg font-bold tracking-wide rose-gold-text">
              Sarah & Noman
            </div>
            <div className="text-[10px] tracking-widest uppercase opacity-70">
              Forever Proposal
            </div>
          </div>
        </button>

        {/* Action Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* AI Memory / Vow Generator button */}
          <button
            onClick={onOpenAIVowGenerator}
            className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
              themeMode === 'dark'
                ? 'bg-[#e8a598]/20 hover:bg-[#e8a598]/30 text-[#fceade] border border-[#e8a598]/40'
                : 'bg-[#e8a598]/30 hover:bg-[#e8a598]/40 text-[#6a2c3a] border border-[#e8a598]/50'
            }`}
            title="Generate AI Romantic Vows for Sarah"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#f4a261] animate-spin" style={{ animationDuration: '6s' }} />
            <span>AI Love Memory</span>
          </button>

          {/* Music Toggle */}
          <button
            onClick={handleToggleMusic}
            className={`p-2 rounded-full transition-colors ${
              themeMode === 'dark'
                ? 'bg-white/10 hover:bg-white/20 text-white'
                : 'bg-black/5 hover:bg-black/10 text-gray-800'
            }`}
            title={isMuted ? 'Unmute Romantic Music' : 'Mute Music'}
          >
            {isMuted ? (
              <VolumeX className="w-4 h-4 text-rose-400" />
            ) : (
              <Volume2 className="w-4 h-4 text-[#e8a598] animate-pulse" />
            )}
          </button>

          {/* Theme Toggle */}
          <button
            onClick={onToggleTheme}
            className={`p-2 rounded-full transition-colors ${
              themeMode === 'dark'
                ? 'bg-white/10 hover:bg-white/20 text-amber-300'
                : 'bg-black/5 hover:bg-black/10 text-purple-700'
            }`}
            title={`Switch to ${themeMode === 'dark' ? 'Light' : 'Dark'} Mode`}
          >
            {themeMode === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Fullscreen Button */}
          <button
            onClick={handleToggleFullscreen}
            className={`p-2 rounded-full transition-colors hidden sm:flex ${
              themeMode === 'dark'
                ? 'bg-white/10 hover:bg-white/20 text-white'
                : 'bg-black/5 hover:bg-black/10 text-gray-800'
            }`}
            title="Fullscreen Celebration"
          >
            <Maximize2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
