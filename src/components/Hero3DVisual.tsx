import { useEffect, useRef, useState } from 'react';
import { Code2, Film, Layers, Sparkles } from 'lucide-react';

interface Point3D {
  x: number;
  y: number;
  z: number;
}

const PHI = (1 + Math.sqrt(5)) / 2;

const ICOSAHEDRON_VERTICES: Point3D[] = [
  { x: -1, y: PHI, z: 0 },
  { x: 1, y: PHI, z: 0 },
  { x: -1, y: -PHI, z: 0 },
  { x: 1, y: -PHI, z: 0 },
  { x: 0, y: -1, z: PHI },
  { x: 0, y: 1, z: PHI },
  { x: 0, y: -1, z: -PHI },
  { x: 0, y: 1, z: -PHI },
  { x: PHI, y: 0, z: -1 },
  { x: PHI, y: 0, z: 1 },
  { x: -PHI, y: 0, z: -1 },
  { x: -PHI, y: 0, z: 1 },
].map((v) => {
  const len = Math.hypot(v.x, v.y, v.z);
  return { x: v.x / len, y: v.y / len, z: v.z / len };
});

const ICOSAHEDRON_EDGES: [number, number][] = [
  [0, 11], [0, 5], [0, 1], [0, 7], [0, 10],
  [1, 5], [5, 11], [11, 10], [10, 7], [7, 1],
  [3, 9], [3, 4], [3, 2], [3, 6], [3, 8],
  [4, 9], [2, 4], [6, 2], [8, 6], [9, 8],
  [1, 9], [5, 4], [11, 2], [10, 6], [7, 8],
  [4, 1], [2, 5], [6, 11], [8, 10], [9, 7],
];

export function Hero3DVisual() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationId = 0;
    let angleY = 0.4;
    let angleX = 0.35;

    const particles = Array.from({ length: 28 }, (_, i) => ({
      theta: (i / 28) * Math.PI * 2,
      phi: ((i * 7) % 13) * 0.24 - 1.2,
      radius: 1.22 + (i % 4) * 0.14,
      size: 1.3 + (i % 3) * 0.7,
    }));

    const render = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
        canvas.width = width * dpr;
        canvas.height = height * dpr;
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;
      const scale = Math.min(width, height) * 0.28;

      // Ambient gold lighting glow
      const glow = ctx.createRadialGradient(cx, cy, 10, cx, cy, scale * 1.65);
      glow.addColorStop(0, 'rgba(245, 215, 110, 0.22)');
      glow.addColorStop(0.45, 'rgba(212, 175, 55, 0.08)');
      glow.addColorStop(1, 'rgba(7, 20, 38, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);
      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);

      const project = (p: Point3D, r = scale) => {
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.x * sinY + p.z * cosY;
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = p.y * sinX + z1 * cosX;
        const perspective = 3.2 / (3.2 - z2);
        return {
          x: cx + x1 * r * perspective,
          y: cy + y2 * r * perspective,
          z: z2,
        };
      };

      // Orbital rings
      for (const ringScale of [1.28, 1.48]) {
        ctx.beginPath();
        for (let i = 0; i <= 72; i += 1) {
          const t = (i / 72) * Math.PI * 2;
          const pt = project({
            x: Math.cos(t) * ringScale,
            y: Math.sin(t) * ringScale * 0.36,
            z: Math.sin(t) * ringScale * 0.85,
          });
          if (i === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.strokeStyle =
          ringScale > 1.35 ? 'rgba(212, 175, 55, 0.16)' : 'rgba(245, 215, 110, 0.26)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Projected icosahedron vertices
      const projected = ICOSAHEDRON_VERTICES.map((v) => project(v));

      // Draw edges with depth-based metallic gold luminance
      for (const [a, b] of ICOSAHEDRON_EDGES) {
        const pa = projected[a];
        const pb = projected[b];
        const depth = (pa.z + pb.z) * 0.5;
        const alpha = Math.max(0.18, Math.min(0.95, 0.45 + depth * 0.38));

        ctx.beginPath();
        ctx.moveTo(pa.x, pa.y);
        ctx.lineTo(pb.x, pb.y);
        ctx.strokeStyle =
          depth > 0.15
            ? `rgba(245, 215, 110, ${alpha})`
            : `rgba(212, 175, 55, ${alpha * 0.72})`;
        ctx.lineWidth = depth > 0.15 ? 1.8 : 1.1;
        ctx.stroke();
      }

      // Inner crystal core wireframe
      const innerProjected = ICOSAHEDRON_VERTICES.map((v) => project(v, scale * 0.52));
      for (const [a, b] of ICOSAHEDRON_EDGES) {
        ctx.beginPath();
        ctx.moveTo(innerProjected[a].x, innerProjected[a].y);
        ctx.lineTo(innerProjected[b].x, innerProjected[b].y);
        ctx.strokeStyle = 'rgba(245, 215, 110, 0.28)';
        ctx.lineWidth = 0.9;
        ctx.stroke();
      }

      // Glowing vertices
      for (const pt of projected) {
        const alpha = Math.max(0.3, Math.min(1, 0.6 + pt.z * 0.35));
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.z > 0 ? 3.1 : 2.1, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(245, 215, 110, ${alpha})`;
        ctx.fill();
      }

      // Orbiting golden light particles
      for (const p of particles) {
        const px = Math.cos(p.theta + angleY * 0.6) * p.radius;
        const pz = Math.sin(p.theta + angleY * 0.6) * p.radius;
        const py = Math.sin(p.phi + angleX * 0.4) * 0.85;
        const pt = project({ x: px, y: py, z: pz });
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(245, 215, 110, 0.55)';
        ctx.fill();
      }

      ctx.restore();

      if (!prefersReducedMotion) {
        angleY += 0.0055;
        angleX += 0.0022;
        animationId = window.requestAnimationFrame(render);
      }
    };

    render();
    return () => {
      if (animationId) window.cancelAnimationFrame(animationId);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -ny * 10, y: nx * 10 });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0 });

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      className="relative mx-auto flex h-[380px] w-full max-w-[520px] items-center justify-center sm:h-[450px]"
      style={{ perspective: '1200px' }}
    >
      {/* Navy & Gold Ambient Halo */}
      <div className="pointer-events-none absolute inset-6 rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.16)_0%,rgba(11,29,51,0.55)_55%,transparent_75%)] blur-2xl" />

      {/* 3D Interactive Stage */}
      <div
        className="relative h-full w-full rounded-3xl border border-[#D4AF37]/25 bg-[#0B1D33]/50 backdrop-blur-xl shadow-[0_30px_80px_rgba(2,8,18,0.75)] transition-transform duration-300 ease-out"
        style={{
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Subtle Corner Accents */}
        <span className="absolute left-4 top-4 h-4 w-4 border-l-2 border-t-2 border-[#D4AF37]/60 rounded-tl-sm" />
        <span className="absolute right-4 top-4 h-4 w-4 border-r-2 border-t-2 border-[#D4AF37]/60 rounded-tr-sm" />
        <span className="absolute bottom-4 left-4 h-4 w-4 border-b-2 border-l-2 border-[#D4AF37]/60 rounded-bl-sm" />
        <span className="absolute bottom-4 right-4 h-4 w-4 border-b-2 border-r-2 border-[#D4AF37]/60 rounded-br-sm" />

        {/* Live 3D Wireframe Sphere & Gold Light Canvas */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="h-full w-full rounded-3xl"
        />

        {/* Center Monogram Seal */}
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center justify-center rounded-full border border-[#F5D76E]/35 bg-[#071426]/80 px-4 py-3 backdrop-blur-md shadow-[0_0_30px_rgba(212,175,55,0.25)]"
          style={{ transform: 'translate(-50%, -50%) translateZ(36px)' }}
        >
          <span
            className="text-xs font-bold tracking-[0.35em] text-[#F5D76E]"
            style={{ fontFamily: 'var(--font-serif-luxury)' }}
          >
            LOVEX
          </span>
          <span className="mt-0.5 text-[9px] tracking-[0.26em] text-white/70">
            STUDIO 3D
          </span>
        </div>

        {/* Floating Glass Card 1 - Web Architecture */}
        <div
          className="animate-float-slow glass-card absolute left-3 top-6 sm:-left-6 sm:top-10 flex items-center gap-3 rounded-2xl px-3.5 py-2.5"
          style={{ transform: 'translateZ(48px)' }}
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#D4AF37]/15 text-[#F5D76E] border border-[#D4AF37]/30">
            <Code2 className="h-4 w-4" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-semibold text-white">Modern Web</p>
            <p className="text-[11px] text-[#D4AF37]">Responsive &amp; Fast</p>
          </div>
        </div>

        {/* Floating Glass Card 2 - Video Production */}
        <div
          className="animate-float-gentle glass-card absolute right-3 top-14 sm:-right-6 sm:top-20 flex items-center gap-3 rounded-2xl px-3.5 py-2.5"
          style={{ transform: 'translateZ(56px)' }}
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#D4AF37]/15 text-[#F5D76E] border border-[#D4AF37]/30">
            <Film className="h-4 w-4" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-semibold text-white">Video &amp; Shoot</p>
            <p className="text-[11px] text-[#D4AF37]">Brand Storytelling</p>
          </div>
        </div>

        {/* Floating Glass Card 3 - Creative Identity */}
        <div
          className="animate-float-slow glass-card absolute bottom-5 left-1/2 -translate-x-1/2 sm:left-8 sm:translate-x-0 flex items-center gap-3 rounded-2xl px-4 py-2.5"
          style={{ transform: 'translateZ(42px)' }}
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#D4AF37]/15 text-[#F5D76E] border border-[#D4AF37]/30">
            <Layers className="h-4 w-4" aria-hidden="true" />
          </div>
          <div className="whitespace-nowrap">
            <p className="text-xs font-semibold text-white">Menus &amp; Templates</p>
            <p className="text-[11px] text-[#F5D76E] inline-flex items-center gap-1">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              Luxury Brand Identity
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
