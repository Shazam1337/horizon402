'use client';

import { useEffect, useRef } from 'react';

export default function DynamicGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const dots: Array<{ x: number; y: number; opacity: number; pulse: number }> = [];
    const spacing = 40;
    const cols = Math.ceil(canvas.width / spacing);
    const rows = Math.ceil(canvas.height / spacing);

    // Initialize dots
    for (let i = 0; i < cols * rows; i++) {
      const x = (i % cols) * spacing;
      const y = Math.floor(i / cols) * spacing;
      dots.push({
        x,
        y,
        opacity: Math.random() * 0.5 + 0.2,
        pulse: Math.random() * Math.PI * 2,
      });
    }

    let animationFrame: number;
    let time = 0;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.strokeStyle = 'rgba(185, 138, 255, 0.1)';
      ctx.lineWidth = 0.5;

      time += 0.01;

      // Draw grid lines
      for (let i = 0; i < dots.length; i++) {
        const dot = dots[i];
        const pulse = Math.sin(time + dot.pulse) * 0.3 + 0.7;
        const currentOpacity = dot.opacity * pulse;

        // Draw dot
        ctx.fillStyle = `rgba(185, 138, 255, ${currentOpacity})`;
        ctx.beginPath();
        ctx.arc(dot.x, dot.y, 1, 0, Math.PI * 2);
        ctx.fill();

        // Draw connections to nearby dots (only for closer dots)
        for (let j = i + 1; j < dots.length; j++) {
          const otherDot = dots[j];
          const dx = otherDot.x - dot.x;
          const dy = otherDot.y - dot.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < spacing * 1.2) {
            ctx.strokeStyle = `rgba(185, 138, 255, ${currentOpacity * 0.15})`;
            ctx.beginPath();
            ctx.moveTo(dot.x, dot.y);
            ctx.lineTo(otherDot.x, otherDot.y);
            ctx.stroke();
          }
        }
      }

      animationFrame = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ mixBlendMode: 'screen' }}
    />
  );
}

