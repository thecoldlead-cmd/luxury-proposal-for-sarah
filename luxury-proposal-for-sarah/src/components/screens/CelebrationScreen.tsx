import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';
import { Heart, Sparkles, Share2, Download, Copy, Check } from 'lucide-react';
import { ThemeMode, WeddingPlanningData } from '../../types';
import { soundEngine } from '../../lib/soundEngine';

interface CelebrationScreenProps {
  themeMode: ThemeMode;
  proposalId: string;
  planningData: WeddingPlanningData;
}

export const CelebrationScreen: React.FC<CelebrationScreenProps> = ({
  proposalId,
  planningData,
}) => {
  const fireworksCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    soundEngine.playCelebrationFanfare();

    // Trigger continuous fireworks & confetti
    const duration = 6 * 1000;
    const animationEnd = Date.now() + duration;

    const interval: NodeJS.Timeout = setInterval(() => {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);

      confetti({
        startVelocity: 30,
        spread: 360,
        ticks: 60,
        origin: { x: Math.random(), y: Math.random() - 0.2 },
        colors: ['#f4a261', '#e8a598', '#f0c27b', '#ffffff', '#f28482'],
      });
    }, 300);

    // Canvas Fireworks Simulation
    const canvas = fireworksCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    interface FireworkParticle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      alpha: number;
      color: string;
      size: number;
    }

    const fwParticles: FireworkParticle[] = [];
    const colors = ['#f4a261', '#e8a598', '#f0c27b', '#f28482', '#ffffff'];

    const createFirework = () => {
      const sx = Math.random() * width;
      const sy = Math.random() * (height * 0.5);
      const color = colors[Math.floor(Math.random() * colors.length)];

      for (let i = 0; i < 40; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 5 + 2;
        fwParticles.push({
          x: sx,
          y: sy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1.0,
          color,
          size: Math.random() * 3 + 1.5,
        });
      }
    };

    const fwInterval = setInterval(createFirework, 600);

    let animId: number;
    const renderFw = () => {
      ctx.fillStyle = 'rgba(7, 3, 11, 0.2)';
      ctx.fillRect(0, 0, width, height);

      for (let i = fwParticles.length - 1; i >= 0; i--) {
        const p = fwParticles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.05; // gravity
        p.alpha -= 0.015;

        if (p.alpha <= 0) {
          fwParticles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      animId = requestAnimationFrame(renderFw);
    };

    renderFw();

    return () => {
      clearInterval(interval);
      clearInterval(fwInterval);
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const handleCopyProposal = () => {
    navigator.clipboard.writeText(
      `💍 Sarah & Noman are officially engaged! Proposal ID: ${proposalId}. Wedding Date: ${planningData.weddingDate || '2026-11-20'}`
    );
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.2 }}
      className="min-h-screen pt-24 pb-16 px-4 flex flex-col items-center justify-center text-center z-10 relative max-w-3xl mx-auto"
    >
      {/* Fireworks canvas layer */}
      <canvas
        ref={fireworksCanvasRef}
        className="fixed inset-0 pointer-events-none z-0"
      />

      {/* Sunset Magical Radial Atmosphere */}
      <div className="absolute w-[650px] h-[650px] bg-gradient-to-tr from-[#f28482]/30 via-[#f4a261]/20 to-[#f0c27b]/20 rounded-full blur-3xl pointer-events-none animate-pulse" />

      {/* Title Header */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="space-y-4 mb-8 z-10"
      >
        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-rose-500/20 border border-rose-400/40 text-rose-200 text-sm font-semibold tracking-widest uppercase shadow-lg">
          <Sparkles className="w-4 h-4 text-amber-300 animate-spin" />
          <span>She Said YES! 💍</span>
        </div>

        <h1 className="font-serif-luxury text-4xl sm:text-6xl md:text-7xl font-bold rose-gold-text drop-shadow-[0_0_35px_rgba(232,165,152,0.8)]">
          ❤️ Sarah & Noman ❤️
        </h1>

        <div className="text-2xl sm:text-3xl font-serif-luxury text-[#f0c27b] font-bold tracking-wide">
          Officially Engaged
        </div>

        <p className="text-base sm:text-xl text-[#fceade]/90 italic font-serif-luxury">
          "Forever Starts With Your YES."
        </p>
      </motion.div>

      {/* Vows Promise Card */}
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="glass-card p-8 sm:p-10 rounded-3xl mb-8 space-y-6 max-w-2xl mx-auto z-10 border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
      >
        <div className="text-lg sm:text-xl text-white/95 leading-relaxed font-serif-luxury italic space-y-3">
          <p>"I promise to love you,</p>
          <p>respect you,</p>
          <p>support you,</p>
          <p>and stand beside you</p>
          <p>for the rest of our lives."</p>
        </div>

        <div className="pt-6 border-t border-white/10 text-right">
          <p className="text-sm text-[#e8a598]">Forever Yours,</p>
          <p className="font-serif-luxury text-2xl font-bold text-[#f0c27b]">
            ❤️ Noman
          </p>
        </div>
      </motion.div>

      {/* Engagement Certificate & Share Actions */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.9 }}
        className="flex flex-wrap items-center justify-center gap-4 z-10"
      >
        <button
          onClick={handleCopyProposal}
          className="px-6 py-3.5 rounded-full bg-white/15 hover:bg-white/25 text-white font-medium text-sm border border-white/30 transition-all cursor-pointer flex items-center gap-2 shadow-lg"
        >
          {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4 text-[#f4a261]" />}
          <span>{copied ? 'Engagement Copied!' : 'Copy Proposal Certificate'}</span>
        </button>

        <div className="text-xs text-white/60 py-2">
          Certificate ID: <span className="font-mono text-[#f0c27b]">{proposalId}</span>
        </div>
      </motion.div>
    </motion.div>
  );
};
