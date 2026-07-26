import React, { useEffect, useRef } from 'react';
import { ThemeMode } from '../../types';

interface LuxuryBackgroundProps {
  themeMode: ThemeMode;
  intensity?: 'normal' | 'celebration';
}

interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  alpha: number;
  maxAlpha: number;
  type: 'heart' | 'petal' | 'sparkle' | 'firefly' | 'bokeh';
  color: string;
  rotation: number;
  rotationSpeed: number;
  pulseSpeed: number;
  pulsePhase: number;
}

export const LuxuryBackgroundCanvas: React.FC<LuxuryBackgroundProps> = ({ themeMode, intensity = 'normal' }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    const count = intensity === 'celebration' ? 90 : 55;
    const particles: Particle[] = [];

    const colorsDark = ['#f4a261', '#e8a598', '#e29578', '#f7d6cd', '#f0c27b', '#f28482'];
    const colorsLight = ['#f3abb6', '#e8a598', '#d8a47f', '#f7cad0', '#e2856e', '#ffb5a7'];

    const getColors = () => (themeMode === 'dark' ? colorsDark : colorsLight);

    const createParticle = (): Particle => {
      const typeChoice = Math.random();
      let type: Particle['type'] = 'sparkle';
      if (typeChoice < 0.25) type = 'heart';
      else if (typeChoice < 0.50) type = 'petal';
      else if (typeChoice < 0.75) type = 'firefly';
      else if (typeChoice < 0.90) type = 'bokeh';

      const palette = getColors();
      const color = palette[Math.floor(Math.random() * palette.length)];

      return {
        x: Math.random() * width,
        y: Math.random() * height,
        size: type === 'bokeh' ? Math.random() * 40 + 20 : type === 'petal' ? Math.random() * 12 + 8 : Math.random() * 6 + 3,
        speedX: (Math.random() - 0.5) * 0.4,
        speedY: type === 'petal' ? Math.random() * 0.6 + 0.3 : type === 'firefly' ? (Math.random() - 0.5) * 0.6 : -(Math.random() * 0.5 + 0.2),
        alpha: Math.random() * 0.5 + 0.2,
        maxAlpha: Math.random() * 0.6 + 0.3,
        type,
        color,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.02,
        pulseSpeed: Math.random() * 0.03 + 0.01,
        pulsePhase: Math.random() * Math.PI * 2,
      };
    };

    for (let i = 0; i < count; i++) {
      particles.push(createParticle());
    }

    const drawHeart = (context: CanvasRenderingContext2D, x: number, y: number, size: number, color: string, alpha: number) => {
      context.save();
      context.translate(x, y);
      context.globalAlpha = alpha;
      context.fillStyle = color;
      context.shadowColor = color;
      context.shadowBlur = size * 1.5;

      context.beginPath();
      const topCurveHeight = size * 0.3;
      context.moveTo(0, topCurveHeight);
      // top left curve
      context.bezierCurveTo(0, 0, -size / 2, 0, -size / 2, topCurveHeight);
      // bottom left curve
      context.bezierCurveTo(-size / 2, (size + topCurveHeight) / 2, 0, size, 0, size);
      // bottom right curve
      context.bezierCurveTo(0, size, size / 2, (size + topCurveHeight) / 2, size / 2, topCurveHeight);
      // top right curve
      context.bezierCurveTo(size / 2, 0, 0, 0, 0, topCurveHeight);
      context.closePath();
      context.fill();
      context.restore();
    };

    const drawRosePetal = (context: CanvasRenderingContext2D, p: Particle) => {
      context.save();
      context.translate(p.x, p.y);
      context.rotate(p.rotation);
      context.globalAlpha = p.alpha;
      context.fillStyle = p.color;
      context.shadowColor = '#e8a598';
      context.shadowBlur = 8;

      context.beginPath();
      context.ellipse(0, 0, p.size * 0.6, p.size, 0, 0, Math.PI * 2);
      context.fill();

      // Subtle petal vein highlight
      context.strokeStyle = 'rgba(255,255,255,0.25)';
      context.lineWidth = 1;
      context.beginPath();
      context.moveTo(0, -p.size * 0.8);
      context.quadraticCurveTo(0, 0, 0, p.size * 0.8);
      context.stroke();

      context.restore();
    };

    const drawSparkle = (context: CanvasRenderingContext2D, p: Particle) => {
      context.save();
      context.translate(p.x, p.y);
      context.rotate(p.rotation);
      context.globalAlpha = p.alpha;
      context.strokeStyle = p.color;
      context.fillStyle = '#ffffff';
      context.shadowColor = p.color;
      context.shadowBlur = 10;
      context.lineWidth = 1.5;

      context.beginPath();
      context.moveTo(-p.size, 0);
      context.lineTo(p.size, 0);
      context.moveTo(0, -p.size);
      context.lineTo(0, p.size);
      context.stroke();

      context.beginPath();
      context.arc(0, 0, p.size * 0.3, 0, Math.PI * 2);
      context.fill();

      context.restore();
    };

    const drawFirefly = (context: CanvasRenderingContext2D, p: Particle) => {
      context.save();
      context.globalAlpha = p.alpha;
      context.fillStyle = '#fff4cc';
      context.shadowColor = '#ffe066';
      context.shadowBlur = p.size * 3;

      context.beginPath();
      context.arc(p.x, p.y, p.size * 0.5, 0, Math.PI * 2);
      context.fill();
      context.restore();
    };

    const drawBokeh = (context: CanvasRenderingContext2D, p: Particle) => {
      context.save();
      context.globalAlpha = p.alpha * 0.25;
      const grad = context.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size);
      grad.addColorStop(0, p.color);
      grad.addColorStop(1, 'transparent');
      context.fillStyle = grad;

      context.beginPath();
      context.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      context.fill();
      context.restore();
    };

    const drawLightRays = (context: CanvasRenderingContext2D) => {
      context.save();
      context.globalCompositeOperation = 'screen';
      const rayGrad = context.createLinearGradient(width * 0.3, 0, width * 0.7, height);
      if (themeMode === 'dark') {
        rayGrad.addColorStop(0, 'rgba(232, 165, 152, 0.08)');
        rayGrad.addColorStop(0.5, 'rgba(240, 194, 123, 0.04)');
        rayGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      } else {
        rayGrad.addColorStop(0, 'rgba(255, 215, 225, 0.25)');
        rayGrad.addColorStop(0.5, 'rgba(255, 235, 200, 0.15)');
        rayGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      }
      context.fillStyle = rayGrad;
      context.fillRect(0, 0, width, height);
      context.restore();
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw background gradient
      const bgGrad = ctx.createRadialGradient(width / 2, height / 2, 50, width / 2, height / 2, Math.max(width, height) * 0.8);
      if (themeMode === 'dark') {
        bgGrad.addColorStop(0, '#1c0f24');
        bgGrad.addColorStop(0.5, '#0e0714');
        bgGrad.addColorStop(1, '#050208');
      } else {
        bgGrad.addColorStop(0, '#fff5f7');
        bgGrad.addColorStop(0.5, '#fde8ed');
        bgGrad.addColorStop(1, '#f7d6de');
      }
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      drawLightRays(ctx);

      // Update & render particles
      particles.forEach((p) => {
        p.x += p.speedX;
        p.y += p.speedY;
        p.rotation += p.rotationSpeed;
        p.pulsePhase += p.pulseSpeed;

        // Pulsing alpha
        p.alpha = (Math.sin(p.pulsePhase) * 0.5 + 0.5) * p.maxAlpha;

        // Wrap around bounds
        if (p.y < -30) p.y = height + 30;
        if (p.y > height + 30) p.y = -30;
        if (p.x < -30) p.x = width + 30;
        if (p.x > width + 30) p.x = -30;

        switch (p.type) {
          case 'heart':
            drawHeart(ctx, p.x, p.y, p.size, p.color, p.alpha);
            break;
          case 'petal':
            drawRosePetal(ctx, p);
            break;
          case 'sparkle':
            drawSparkle(ctx, p);
            break;
          case 'firefly':
            drawFirefly(ctx, p);
            break;
          case 'bokeh':
            drawBokeh(ctx, p);
            break;
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [themeMode, intensity]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 transition-opacity duration-1000"
    />
  );
};
