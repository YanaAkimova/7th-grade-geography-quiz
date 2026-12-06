import React, { useEffect, useRef } from 'react';

export const EarthSpaceCanvas: React.FC<{ className?: string }> = ({
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = 0;
    let height = 0;

    const stars = Array.from({ length: 140 }, (_, i) => ({
      x: ((i * 73) % 1000) / 1000,
      y: ((i * 197) % 1000) / 1000,
      r: 0.6 + ((i * 17) % 14) / 10,
      phase: i * 0.6,
    }));

    // Stylized longitudinal landmass bands for continuous smooth rotation
    const landBlobs = [
      { lon: 0.15, lat: -0.1, rx: 0.28, ry: 0.34 },
      { lon: 0.55, lat: 0.2, rx: 0.35, ry: 0.28 },
      { lon: 1.05, lat: -0.25, rx: 0.22, ry: 0.24 },
      { lon: 1.65, lat: 0.12, rx: 0.36, ry: 0.4 },
      { lon: 2.35, lat: -0.15, rx: 0.24, ry: 0.32 },
      { lon: 3.1, lat: 0.18, rx: 0.42, ry: 0.32 },
      { lon: 3.9, lat: -0.22, rx: 0.26, ry: 0.26 },
      { lon: 4.7, lat: 0.08, rx: 0.32, ry: 0.38 },
      { lon: 5.5, lat: -0.18, rx: 0.28, ry: 0.25 },
    ];

    const cityLights = Array.from({ length: 75 }, (_, i) => ({
      lon: ((i * 0.47) % (Math.PI * 2)),
      lat: ((Math.sin(i * 1.9) * 0.68)),
      size: 0.9 + (i % 3) * 0.6,
      alpha: 0.45 + (i % 5) * 0.11,
    }));

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const start = performance.now();

    const draw = (now: number) => {
      const t = (now - start) / 1000;

      // Deep space background
      ctx.fillStyle = '#030712';
      ctx.fillRect(0, 0, width, height);

      // Subtle stars
      for (const s of stars) {
        const twinkle = 0.45 + 0.55 * Math.sin(t * 1.2 + s.phase);
        ctx.fillStyle = `rgba(226, 232, 240, ${twinkle * 0.75})`;
        ctx.beginPath();
        ctx.arc(s.x * width, s.y * height, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Position Earth on the right half on desktop, centered-lower on mobile
      const isWide = width >= 768;
      const cx = isWide ? width * 0.72 : width * 0.55;
      const cy = isWide ? height * 0.52 : height * 0.62;
      const radius = Math.min(width, height) * (isWide ? 0.39 : 0.34);

      // Sun flare on upper-left of Earth
      const sunX = cx - radius * 1.25;
      const sunY = cy - radius * 0.65;
      const sunGlow = ctx.createRadialGradient(
        sunX,
        sunY,
        radius * 0.04,
        sunX,
        sunY,
        radius * 1.6
      );
      sunGlow.addColorStop(0, 'rgba(254, 249, 195, 0.95)');
      sunGlow.addColorStop(0.15, 'rgba(125, 211, 252, 0.45)');
      sunGlow.addColorStop(0.55, 'rgba(14, 165, 233, 0.08)');
      sunGlow.addColorStop(1, 'rgba(3, 7, 18, 0)');
      ctx.fillStyle = sunGlow;
      ctx.fillRect(0, 0, width, height);

      // Atmospheric halo
      const halo = ctx.createRadialGradient(
        cx,
        cy,
        radius * 0.92,
        cx,
        cy,
        radius * 1.18
      );
      halo.addColorStop(0, 'rgba(56, 189, 248, 0.52)');
      halo.addColorStop(0.5, 'rgba(14, 165, 233, 0.18)');
      halo.addColorStop(1, 'rgba(3, 7, 18, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.18, 0, Math.PI * 2);
      ctx.fill();

      // Clip sphere
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.clip();

      // Base Ocean
      const oceanGrad = ctx.createLinearGradient(
        cx - radius,
        cy - radius * 0.4,
        cx + radius,
        cy + radius * 0.5
      );
      oceanGrad.addColorStop(0, '#0ea5e9');
      oceanGrad.addColorStop(0.45, '#0369a1');
      oceanGrad.addColorStop(0.7, '#0f172a');
      oceanGrad.addColorStop(1, '#020617');
      ctx.fillStyle = oceanGrad;
      ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);

      // Rotating continents
      const spin = t * 0.14;
      for (const blob of landBlobs) {
        const angle = (blob.lon + spin) % (Math.PI * 2);
        const relX = Math.sin(angle);
        const depth = Math.cos(angle);
        if (depth > -0.25) {
          const px = cx + relX * radius * 0.85;
          const py = cy + blob.lat * radius;
          const sx = blob.rx * radius * Math.max(0.2, Math.abs(depth));
          const sy = blob.ry * radius;
          ctx.fillStyle = 'rgba(34, 197, 94, 0.38)';
          ctx.beginPath();
          ctx.ellipse(px, py, sx, sy, 0.25, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Day/Night terminator shadow
      const shadowGrad = ctx.createRadialGradient(
        cx - radius * 0.52,
        cy - radius * 0.25,
        radius * 0.15,
        cx + radius * 0.2,
        cy + radius * 0.1,
        radius * 1.35
      );
      shadowGrad.addColorStop(0, 'rgba(56, 189, 248, 0.08)');
      shadowGrad.addColorStop(0.42, 'rgba(2, 6, 23, 0.15)');
      shadowGrad.addColorStop(0.58, 'rgba(2, 6, 23, 0.78)');
      shadowGrad.addColorStop(1, 'rgba(2, 6, 23, 0.96)');
      ctx.fillStyle = shadowGrad;
      ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);

      // Night side golden city lights
      for (const city of cityLights) {
        const angle = (city.lon + spin) % (Math.PI * 2);
        const relX = Math.sin(angle);
        const depth = Math.cos(angle);
        // Visible on front hemisphere AND mostly on night right side
        if (depth > 0.05 && relX > -0.08) {
          const px = cx + relX * radius * 0.9;
          const py = cy + city.lat * radius * 0.82;
          const nightFactor = Math.min(1, (relX + 0.08) * 2.2);
          ctx.fillStyle = `rgba(251, 191, 36, ${city.alpha * nightFactor})`;
          ctx.beginPath();
          ctx.arc(px, py, city.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Subtle atmospheric inner limb highlight
      ctx.strokeStyle = 'rgba(125, 211, 252, 0.45)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(cx, cy, radius - 1, 0, Math.PI * 2);
      ctx.stroke();

      ctx.restore();

      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      aria-hidden="true"
    />
  );
};
