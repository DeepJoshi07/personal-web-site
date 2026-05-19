import { useEffect, useRef } from 'react';

export default function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const COLS = Math.floor(window.innerWidth / 18);
    const drops: number[] = Array(COLS).fill(1);
    const CHARS = 'TS JS PY AI ML 01 → ∞ λ ∑ ∆ // {} [] () => async await const let'.split('');

    function draw() {
      ctx!.fillStyle = 'rgba(5, 5, 16, 0.05)';
      ctx!.fillRect(0, 0, canvas!.width, canvas!.height);

      for (let i = 0; i < drops.length; i++) {
        const char = CHARS[Math.floor(Math.random() * CHARS.length)];
        const alpha = Math.random() > 0.5 ? 0.8 : 0.3;
        const isHighlight = Math.random() > 0.95;

        ctx!.font = `${isHighlight ? 'bold ' : ''}12px 'JetBrains Mono', monospace`;
        ctx!.fillStyle = isHighlight
          ? `rgba(0, 229, 255, ${alpha})`
          : `rgba(0, 255, 136, ${alpha})`;
        ctx!.fillText(char, i * 18, drops[i] * 18);

        if (drops[i] * 18 > canvas!.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    }

    const interval = setInterval(draw, 50);
    return () => {
      clearInterval(interval);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ opacity: 0.35 }}
    />
  );
}
