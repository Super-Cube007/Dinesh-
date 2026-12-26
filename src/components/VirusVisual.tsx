import { useEffect, useRef } from 'react';
import type { VirusVisualId } from '../data/viruses';

export interface LayerVisibility {
  shell: boolean;
  spikes: boolean;
  genome: boolean;
}

interface VirusVisualProps {
  id: VirusVisualId;
  className?: string;
  animate?: boolean;
  variant?: 'card' | 'hero' | 'modal';
  layers?: LayerVisibility;
}

// Deterministic pseudo-random generator so each specimen renders identically every time
function mulberry32(seed: number) {
  let a = seed;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function drawBokeh(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  color: string,
  seed: number,
  count: number,
  time: number
) {
  const rand = mulberry32(seed);
  ctx.save();
  for (let i = 0; i < count; i++) {
    const bx = rand() * w;
    const by = rand() * h;
    const r = (rand() * 0.032 + 0.006) * Math.min(w, h);
    const driftX = Math.sin(time * 0.4 + i * 1.7) * 4;
    const driftY = Math.cos(time * 0.35 + i * 2.1) * 3;
    const alpha = 0.05 + rand() * 0.14;
    const grad = ctx.createRadialGradient(bx + driftX, by + driftY, 0, bx + driftX, by + driftY, r);
    grad.addColorStop(0, `${color}${Math.round(alpha * 255).toString(16).padStart(2, '0')}`);
    grad.addColorStop(1, `${color}00`);
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(bx + driftX, by + driftY, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawBacteriophage(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  time: number,
  variant: 'card' | 'hero' | 'modal',
  layers: LayerVisibility
) {
  const isHero = variant === 'hero';
  const cx = isHero ? w * 0.56 : w * 0.5;
  const cy = isHero ? h * 0.52 : h * 0.54;
  const scale = Math.min(w, h) * (isHero ? 0.44 : 0.41);

  if (!isHero) {
    const bg = ctx.createRadialGradient(cx, cy * 0.9, scale * 0.1, cx, cy, Math.max(w, h) * 0.72);
    bg.addColorStop(0, '#0f365c');
    bg.addColorStop(0.55, '#09213a');
    bg.addColorStop(1, '#040f1f');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);
    drawBokeh(ctx, w, h, '#38d9c0', 101, 14, time);
  } else {
    const glow = ctx.createRadialGradient(cx - scale * 0.15, cy - scale * 0.2, 0, cx, cy, scale * 1.45);
    glow.addColorStop(0, 'rgba(42, 208, 195, 0.28)');
    glow.addColorStop(0.48, 'rgba(30, 128, 184, 0.14)');
    glow.addColorStop(1, 'rgba(6, 17, 36, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);
    drawBokeh(ctx, w, h, '#2dd4bf', 202, 18, time);
  }

  ctx.save();
  ctx.translate(cx, cy);
  const tilt = isHero ? 0.34 + Math.sin(time * 0.6) * 0.04 : Math.sin(time * 0.55) * 0.05;
  ctx.rotate(tilt);

  const headY = -scale * 0.48;
  const headRx = scale * 0.31;
  const headRy = scale * 0.42;

  // Tail legs (back layer)
  if (layers.spikes) {
    const legSpecs = [
      { sx: -0.1, kx: -0.58, ky: 0.28, fx: -0.96, fy: 0.76, back: true },
      { sx: 0.1, kx: 0.58, ky: 0.24, fx: 0.98, fy: 0.72, back: true },
      { sx: -0.14, kx: -0.78, ky: 0.58, fx: -1.16, fy: 0.98, back: false },
      { sx: 0.14, kx: 0.78, ky: 0.56, fx: 1.12, fy: 0.95, back: false },
      { sx: -0.06, kx: -0.44, ky: 0.74, fx: -0.62, fy: 1.1, back: false },
      { sx: 0.06, kx: 0.44, ky: 0.72, fx: 0.64, fy: 1.08, back: false },
    ];
    legSpecs.forEach((leg, i) => {
      const flex = Math.sin(time * 0.9 + i * 0.8) * 0.02;
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.strokeStyle = leg.back ? 'rgba(66, 175, 224, 0.55)' : 'rgba(130, 232, 235, 0.88)';
      ctx.lineWidth = Math.max(1.4, scale * (leg.back ? 0.026 : 0.032));
      ctx.shadowColor = '#38d9c0';
      ctx.shadowBlur = leg.back ? 4 : 10;
      ctx.beginPath();
      ctx.moveTo(leg.sx * scale, scale * 0.48);
      ctx.lineTo((leg.kx + flex) * scale, leg.ky * scale);
      ctx.lineTo((leg.fx + flex * 1.4) * scale, leg.fy * scale);
      ctx.stroke();

      // glowing joint node
      ctx.fillStyle = i % 2 === 0 ? '#f472b6' : '#5eead4';
      ctx.beginPath();
      ctx.arc((leg.kx + flex) * scale, leg.ky * scale, Math.max(1.8, scale * 0.026), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
  }

  // Contractile sheath & collar
  if (layers.shell) {
    // Collar
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(-scale * 0.14, -scale * 0.06, scale * 0.28, scale * 0.06);

    const sheathTop = 0;
    const sheathRings = 9;
    for (let i = 0; i < sheathRings; i++) {
      const y = sheathTop + i * scale * 0.055;
      const ringGrad = ctx.createLinearGradient(-scale * 0.13, y, scale * 0.13, y);
      ringGrad.addColorStop(0, '#0f5e84');
      ringGrad.addColorStop(0.42, '#5eead4');
      ringGrad.addColorStop(0.7, '#38bdf8');
      ringGrad.addColorStop(1, '#134e70');
      ctx.fillStyle = ringGrad;
      ctx.beginPath();
      ctx.roundRect(-scale * 0.115, y, scale * 0.23, scale * 0.044, scale * 0.018);
      ctx.fill();
    }

    // Baseplate
    ctx.fillStyle = '#2dd4bf';
    ctx.beginPath();
    ctx.moveTo(-scale * 0.17, scale * 0.49);
    ctx.lineTo(scale * 0.17, scale * 0.49);
    ctx.lineTo(scale * 0.12, scale * 0.57);
    ctx.lineTo(-scale * 0.12, scale * 0.57);
    ctx.closePath();
    ctx.fill();
  }

  // Icosahedral elongated head vertices
  const top = { x: 0, y: headY - headRy };
  const upperL = { x: -headRx, y: headY - headRy * 0.44 };
  const upperR = { x: headRx, y: headY - headRy * 0.44 };
  const upperMid = { x: Math.sin(time * 0.7) * scale * 0.04, y: headY - headRy * 0.3 };
  const midL = { x: -headRx * 0.96, y: headY + headRy * 0.32 };
  const midR = { x: headRx * 0.96, y: headY + headRy * 0.32 };
  const midC = { x: Math.sin(time * 0.7) * scale * 0.04, y: headY + headRy * 0.42 };
  const bottom = { x: 0, y: headY + headRy };

  // Internal coiled DNA glow
  if (layers.genome) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(top.x, top.y);
    ctx.lineTo(upperR.x, upperR.y);
    ctx.lineTo(midR.x, midR.y);
    ctx.lineTo(bottom.x, bottom.y);
    ctx.lineTo(midL.x, midL.y);
    ctx.lineTo(upperL.x, upperL.y);
    ctx.closePath();
    ctx.clip();

    const dnaGlow = ctx.createRadialGradient(0, headY, scale * 0.02, 0, headY, headRy * 0.85);
    dnaGlow.addColorStop(0, 'rgba(244, 63, 94, 0.95)');
    dnaGlow.addColorStop(0.5, 'rgba(225, 29, 72, 0.55)');
    dnaGlow.addColorStop(1, 'rgba(30, 64, 175, 0.15)');
    ctx.fillStyle = dnaGlow;
    ctx.fillRect(-headRx * 1.2, headY - headRy * 1.2, headRx * 2.4, headRy * 2.4);

    // Coiled DNA strands inside head
    ctx.strokeStyle = 'rgba(255, 160, 185, 0.85)';
    ctx.lineWidth = Math.max(1.2, scale * 0.022);
    for (let k = -3; k <= 3; k++) {
      ctx.beginPath();
      for (let t = -1; t <= 1; t += 0.15) {
        const py = headY + t * headRy * 0.65;
        const px = Math.sin(t * 7 + k * 1.2 + time * 1.2) * headRx * 0.56;
        if (t === -1) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
    }
    ctx.restore();
  }

  // Faceted translucent capsid
  if (layers.shell) {
    const facets: Array<{ pts: Array<{ x: number; y: number }>; fill: string }> = [
      { pts: [top, upperL, upperMid], fill: 'rgba(56, 189, 248, 0.28)' },
      { pts: [top, upperMid, upperR], fill: 'rgba(94, 234, 212, 0.22)' },
      { pts: [upperL, midL, midC, upperMid], fill: 'rgba(34, 211, 238, 0.16)' },
      { pts: [upperMid, midC, midR, upperR], fill: 'rgba(99, 102, 241, 0.18)' },
      { pts: [midL, bottom, midC], fill: 'rgba(56, 189, 248, 0.22)' },
      { pts: [midC, bottom, midR], fill: 'rgba(139, 92, 246, 0.22)' },
    ];
    facets.forEach((f) => {
      ctx.beginPath();
      f.pts.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
      ctx.closePath();
      ctx.fillStyle = f.fill;
      ctx.fill();
      ctx.strokeStyle = 'rgba(125, 249, 255, 0.85)';
      ctx.lineWidth = Math.max(1.2, scale * 0.018);
      ctx.stroke();
    });

    // Subtle crystalline mesh dots along head edges
    ctx.fillStyle = '#e0f2fe';
    [top, upperL, upperR, upperMid, midL, midR, midC, bottom].forEach((pt) => {
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, Math.max(1.6, scale * 0.022), 0, Math.PI * 2);
      ctx.fill();
    });
  }

  ctx.restore();
}

function drawInfluenza(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  time: number,
  layers: LayerVisibility
) {
  const cx = w * 0.5;
  const cy = h * 0.5;
  const r = Math.min(w, h) * 0.28;

  const bg = ctx.createRadialGradient(cx, cy, r * 0.1, cx, cy, Math.max(w, h) * 0.72);
  bg.addColorStop(0, '#1e4244');
  bg.addColorStop(0.55, '#122b30');
  bg.addColorStop(1, '#08151a');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);
  drawBokeh(ctx, w, h, '#e3b341', 303, 14, time);

  ctx.save();
  ctx.translate(cx, cy);

  // Outer hemagglutinin / neuraminidase spikes
  if (layers.spikes) {
    const spikeCount = 26;
    for (let i = 0; i < spikeCount; i++) {
      const a = (i / spikeCount) * Math.PI * 2 + time * 0.15;
      const isNA = i % 4 === 0;
      const len = r * (isNA ? 1.44 : 1.36);
      const x1 = Math.cos(a) * r * 0.96;
      const y1 = Math.sin(a) * r * 0.96;
      const x2 = Math.cos(a) * len;
      const y2 = Math.sin(a) * len;

      ctx.strokeStyle = isNA ? '#7dd3fc' : '#f2c94c';
      ctx.lineWidth = Math.max(1.8, r * 0.075);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();

      ctx.fillStyle = isNA ? '#bae6fd' : '#fde047';
      ctx.beginPath();
      ctx.arc(x2, y2, r * (isNA ? 0.1 : 0.075), 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Lipid bilayer cross-section shell
  if (layers.shell) {
    const outerGrad = ctx.createRadialGradient(-r * 0.25, -r * 0.25, r * 0.1, 0, 0, r);
    outerGrad.addColorStop(0, '#5a6f3d');
    outerGrad.addColorStop(0.75, '#2b4738');
    outerGrad.addColorStop(1, '#c8a836');
    ctx.fillStyle = outerGrad;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();

    // Inner dark cavity
    const innerGrad = ctx.createRadialGradient(0, 0, r * 0.1, 0, 0, r * 0.8);
    innerGrad.addColorStop(0, '#182b2d');
    innerGrad.addColorStop(1, '#0c181a');
    ctx.fillStyle = innerGrad;
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.78, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = 'rgba(242, 201, 76, 0.75)';
    ctx.lineWidth = Math.max(1.5, r * 0.07);
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.88, 0, Math.PI * 2);
    ctx.stroke();
  }

  // 8 coiled RNA segments
  if (layers.genome) {
    const colors = ['#fde047', '#f59e0b', '#fbbf24', '#38bdf8', '#a3e635', '#facc15', '#fb923c', '#5eead4'];
    for (let s = 0; s < 8; s++) {
      const angle = (s / 8) * Math.PI * 2 + time * 0.2;
      const sx = Math.cos(angle) * r * 0.36;
      const sy = Math.sin(angle) * r * 0.36;
      ctx.save();
      ctx.translate(sx, sy);
      ctx.rotate(angle + Math.PI / 2);
      ctx.strokeStyle = colors[s];
      ctx.lineWidth = Math.max(1.6, r * 0.07);
      ctx.beginPath();
      for (let t = -1; t <= 1; t += 0.2) {
        const px = t * r * 0.22;
        const py = Math.sin(t * 9 + time * 1.4 + s) * r * 0.06;
        if (t === -1) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.restore();
    }
  }

  ctx.restore();
}

function drawCoronavirus(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  time: number,
  layers: LayerVisibility
) {
  const cx = w * 0.5;
  const cy = h * 0.5;
  const r = Math.min(w, h) * 0.26;

  const bg = ctx.createRadialGradient(cx, cy, r * 0.1, cx, cy, Math.max(w, h) * 0.72);
  bg.addColorStop(0, '#5a1620');
  bg.addColorStop(0.55, '#330c12');
  bg.addColorStop(1, '#1a060a');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);
  drawBokeh(ctx, w, h, '#ef4444', 404, 15, time);

  ctx.save();
  ctx.translate(cx, cy);

  // Back ring of spike proteins
  if (layers.spikes) {
    const spikeRing = 18;
    for (let i = 0; i < spikeRing; i++) {
      const a = (i / spikeRing) * Math.PI * 2 + time * 0.12;
      const len = r * 1.48;
      const x1 = Math.cos(a) * r * 0.9;
      const y1 = Math.sin(a) * r * 0.9;
      const x2 = Math.cos(a) * len;
      const y2 = Math.sin(a) * len;

      ctx.strokeStyle = '#991b1b';
      ctx.lineWidth = Math.max(2, r * 0.085);
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();

      // Club-shaped trimer cap
      const capGrad = ctx.createRadialGradient(
        x2 - r * 0.03,
        y2 - r * 0.03,
        0,
        x2,
        y2,
        r * 0.16
      );
      capGrad.addColorStop(0, '#fca5a5');
      capGrad.addColorStop(0.5, '#dc2626');
      capGrad.addColorStop(1, '#7f1d1d');
      ctx.fillStyle = capGrad;
      ctx.beginPath();
      ctx.arc(x2, y2, r * 0.145, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Main textured lipid sphere
  if (layers.shell) {
    const sphereGrad = ctx.createRadialGradient(-r * 0.28, -r * 0.28, r * 0.08, 0, 0, r);
    sphereGrad.addColorStop(0, '#e5e7eb');
    sphereGrad.addColorStop(0.32, '#9ca3af');
    sphereGrad.addColorStop(0.75, '#4b5563');
    sphereGrad.addColorStop(1, '#1f2937');
    ctx.fillStyle = sphereGrad;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Internal coiled RNA glimpse when shell is hidden
  if (layers.genome) {
    ctx.save();
    if (layers.shell) ctx.globalAlpha = 0.25;
    ctx.strokeStyle = '#fda4af';
    ctx.lineWidth = Math.max(1.8, r * 0.06);
    ctx.beginPath();
    for (let t = 0; t < Math.PI * 10; t += 0.2) {
      const rr = (t / (Math.PI * 10)) * r * 0.72;
      const px = Math.cos(t + time * 0.4) * rr;
      const py = Math.sin(t + time * 0.4) * rr;
      if (t === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
    ctx.restore();
  }

  // Foreground spikes mapped on sphere face
  if (layers.spikes) {
    const rand = mulberry32(414);
    for (let i = 0; i < 20; i++) {
      const angle = rand() * Math.PI * 2 + time * 0.08;
      const dist = Math.sqrt(rand()) * r * 0.78;
      const px = Math.cos(angle) * dist;
      const py = Math.sin(angle) * dist;
      const sr = r * (0.095 + (1 - dist / r) * 0.06);
      const sg = ctx.createRadialGradient(px - sr * 0.3, py - sr * 0.3, 0, px, py, sr);
      sg.addColorStop(0, '#fecaca');
      sg.addColorStop(0.45, '#ef4444');
      sg.addColorStop(1, '#7f1d1d');
      ctx.fillStyle = sg;
      ctx.beginPath();
      ctx.arc(px, py, sr, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  ctx.restore();
}

function drawAdenovirus(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  time: number,
  layers: LayerVisibility
) {
  const cx = w * 0.5;
  const cy = h * 0.5;
  const r = Math.min(w, h) * 0.3;

  const bg = ctx.createRadialGradient(cx, cy, r * 0.1, cx, cy, Math.max(w, h) * 0.72);
  bg.addColorStop(0, '#103c70');
  bg.addColorStop(0.58, '#082342');
  bg.addColorStop(1, '#030e1c');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);
  drawBokeh(ctx, w, h, '#60a5fa', 505, 16, time);

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(time * 0.12);

  // Outer hexagonal silhouette vertices
  const verts = Array.from({ length: 6 }, (_, i) => {
    const a = (i * Math.PI) / 3 - Math.PI / 2;
    return { x: Math.cos(a) * r, y: Math.sin(a) * r };
  });

  // Inner triangular core shifted slightly
  const innerVerts = Array.from({ length: 3 }, (_, i) => {
    const a = (i * Math.PI * 2) / 3 - Math.PI / 2 + Math.sin(time * 0.5) * 0.08;
    return { x: Math.cos(a) * r * 0.54, y: Math.sin(a) * r * 0.54 };
  });

  // Fiber proteins projecting from penton vertices
  if (layers.spikes) {
    verts.forEach((v, i) => {
      const a = (i * Math.PI) / 3 - Math.PI / 2;
      const ex = Math.cos(a) * r * 1.44;
      const ey = Math.sin(a) * r * 1.44;
      ctx.strokeStyle = '#93c5fd';
      ctx.lineWidth = Math.max(1.5, r * 0.045);
      ctx.beginPath();
      ctx.moveTo(v.x, v.y);
      ctx.lineTo(ex, ey);
      ctx.stroke();

      ctx.fillStyle = '#dbeafe';
      ctx.beginPath();
      ctx.arc(ex, ey, r * 0.08, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  // Faceted icosahedral faces
  if (layers.shell) {
    const shades = ['#2563eb', '#3b82f6', '#1d4ed8', '#60a5fa', '#1e40af', '#38bdf8'];
    for (let i = 0; i < 6; i++) {
      const v1 = verts[i];
      const v2 = verts[(i + 1) % 6];
      const iv = innerVerts[Math.floor(i / 2) % 3];
      ctx.beginPath();
      ctx.moveTo(v1.x, v1.y);
      ctx.lineTo(v2.x, v2.y);
      ctx.lineTo(iv.x, iv.y);
      ctx.closePath();
      ctx.fillStyle = `${shades[i]}b8`;
      ctx.fill();
      ctx.strokeStyle = 'rgba(191, 219, 254, 0.8)';
      ctx.lineWidth = Math.max(1, r * 0.03);
      ctx.stroke();
    }

    // Center triangular face
    ctx.beginPath();
    innerVerts.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
    ctx.closePath();
    ctx.fillStyle = 'rgba(147, 197, 253, 0.55)';
    ctx.fill();
    ctx.strokeStyle = '#e0f2fe';
    ctx.lineWidth = Math.max(1.2, r * 0.032);
    ctx.stroke();
  }

  // Double-stranded DNA core glow
  if (layers.genome) {
    ctx.save();
    ctx.globalAlpha = layers.shell ? 0.45 : 0.95;
    ctx.strokeStyle = '#7dd3fc';
    ctx.lineWidth = Math.max(1.4, r * 0.05);
    ctx.beginPath();
    for (let t = -Math.PI; t < Math.PI; t += 0.2) {
      const px = Math.cos(t * 2 + time) * r * 0.34;
      const py = Math.sin(t * 3 + time * 0.7) * r * 0.34;
      if (t === -Math.PI) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
    ctx.restore();
  }

  ctx.restore();
}

function drawHIV(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  time: number,
  layers: LayerVisibility
) {
  const cx = w * 0.5;
  const cy = h * 0.5;
  const r = Math.min(w, h) * 0.29;

  const bg = ctx.createRadialGradient(cx, cy, r * 0.1, cx, cy, Math.max(w, h) * 0.72);
  bg.addColorStop(0, '#5a1878');
  bg.addColorStop(0.55, '#2e0b3d');
  bg.addColorStop(1, '#14041c');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);
  drawBokeh(ctx, w, h, '#e879f9', 606, 16, time);

  ctx.save();
  ctx.translate(cx, cy);

  // gp120/gp41 envelope knobs
  if (layers.spikes) {
    const spikeCount = 22;
    for (let i = 0; i < spikeCount; i++) {
      const a = (i / spikeCount) * Math.PI * 2 + time * 0.1;
      const x1 = Math.cos(a) * r * 0.94;
      const y1 = Math.sin(a) * r * 0.94;
      const x2 = Math.cos(a) * r * 1.24;
      const y2 = Math.sin(a) * r * 1.24;
      ctx.strokeStyle = '#d946ef';
      ctx.lineWidth = Math.max(1.8, r * 0.065);
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();

      ctx.fillStyle = '#f5d0fe';
      ctx.beginPath();
      ctx.arc(x2, y2, r * 0.09, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Translucent envelope
  if (layers.shell) {
    const envGrad = ctx.createRadialGradient(-r * 0.2, -r * 0.2, r * 0.1, 0, 0, r);
    envGrad.addColorStop(0, 'rgba(192, 132, 252, 0.36)');
    envGrad.addColorStop(0.75, 'rgba(126, 34, 206, 0.45)');
    envGrad.addColorStop(1, 'rgba(217, 70, 239, 0.85)');
    ctx.fillStyle = envGrad;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();

    // Characteristic conical capsid
    ctx.save();
    ctx.rotate(-0.35 + Math.sin(time * 0.45) * 0.04);
    ctx.beginPath();
    ctx.moveTo(-r * 0.24, -r * 0.56);
    ctx.quadraticCurveTo(0, -r * 0.68, r * 0.24, -r * 0.56);
    ctx.lineTo(r * 0.11, r * 0.52);
    ctx.quadraticCurveTo(0, r * 0.6, -r * 0.11, r * 0.52);
    ctx.closePath();
    const coneGrad = ctx.createLinearGradient(-r * 0.22, 0, r * 0.22, 0);
    coneGrad.addColorStop(0, '#581c87');
    coneGrad.addColorStop(0.5, '#a855f7');
    coneGrad.addColorStop(1, '#4c1d95');
    ctx.fillStyle = coneGrad;
    ctx.fill();
    ctx.strokeStyle = 'rgba(245, 208, 254, 0.72)';
    ctx.lineWidth = Math.max(1.2, r * 0.04);
    ctx.stroke();
    ctx.restore();
  }

  // Twin ssRNA strands
  if (layers.genome) {
    ctx.save();
    ctx.rotate(-0.35);
    [-1, 1].forEach((side) => {
      ctx.strokeStyle = '#67e8f9';
      ctx.lineWidth = Math.max(1.5, r * 0.055);
      ctx.beginPath();
      for (let t = -1; t <= 1; t += 0.16) {
        const py = t * r * 0.36;
        const px = side * r * 0.07 + Math.sin(t * 9 + time * 1.4) * r * 0.04;
        if (t === -1) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
    });
    ctx.restore();
  }

  ctx.restore();
}

function drawEbola(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  time: number,
  layers: LayerVisibility
) {
  const bg = ctx.createRadialGradient(w * 0.45, h * 0.5, 10, w * 0.5, h * 0.5, Math.max(w, h) * 0.75);
  bg.addColorStop(0, '#134e23');
  bg.addColorStop(0.55, '#0a2d15');
  bg.addColorStop(1, '#04140a');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);
  drawBokeh(ctx, w, h, '#4ade80', 707, 16, time);

  const unit = Math.min(w, h);
  const drawFilamentPath = () => {
    const wave = Math.sin(time * 0.75) * unit * 0.03;
    ctx.beginPath();
    ctx.moveTo(w * 0.14, h * 0.46 + wave);
    ctx.bezierCurveTo(
      w * 0.24,
      h * 0.12,
      w * 0.44,
      h * 0.18,
      w * 0.38,
      h * 0.48
    );
    ctx.bezierCurveTo(
      w * 0.33,
      h * 0.72,
      w * 0.16,
      h * 0.66,
      w * 0.26,
      h * 0.46
    );
    ctx.bezierCurveTo(
      w * 0.36,
      h * 0.26,
      w * 0.62,
      h * 0.58 - wave,
      w * 0.86,
      h * 0.56 + wave * 0.7
    );
  };

  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  if (layers.spikes) {
    ctx.shadowColor = '#4ade80';
    ctx.shadowBlur = unit * 0.09;
    drawFilamentPath();
    ctx.strokeStyle = 'rgba(134, 239, 172, 0.45)';
    ctx.lineWidth = unit * 0.125;
    ctx.stroke();
    ctx.shadowBlur = 0;
  }

  if (layers.shell) {
    drawFilamentPath();
    ctx.strokeStyle = '#15803d';
    ctx.lineWidth = unit * 0.092;
    ctx.stroke();

    drawFilamentPath();
    ctx.strokeStyle = '#4ade80';
    ctx.lineWidth = unit * 0.048;
    ctx.stroke();
  }

  if (layers.genome) {
    drawFilamentPath();
    ctx.setLineDash([unit * 0.025, unit * 0.02]);
    ctx.lineDashOffset = -time * 12;
    ctx.strokeStyle = '#dcfce7';
    ctx.lineWidth = unit * 0.02;
    ctx.stroke();
    ctx.setLineDash([]);
  }

  ctx.restore();
}

function drawRabies(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  time: number,
  layers: LayerVisibility
) {
  const cx = w * 0.5;
  const cy = h * 0.5;
  const unit = Math.min(w, h);
  const bg = ctx.createRadialGradient(cx, cy, 10, cx, cy, Math.max(w, h) * 0.75);
  bg.addColorStop(0, '#334155');
  bg.addColorStop(0.55, '#1e293b');
  bg.addColorStop(1, '#0b1120');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);
  drawBokeh(ctx, w, h, '#94a3b8', 808, 12, time);

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(-0.22 + Math.sin(time * 0.5) * 0.03);
  const bw = unit * 0.72;
  const bh = unit * 0.36;

  if (layers.spikes) {
    for (let i = 0; i < 18; i++) {
      const px = -bw * 0.42 + (i / 17) * bw * 0.8;
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = Math.max(1.4, unit * 0.018);
      ctx.beginPath();
      ctx.moveTo(px, -bh * 0.48);
      ctx.lineTo(px, -bh * 0.66);
      ctx.moveTo(px, bh * 0.48);
      ctx.lineTo(px, bh * 0.66);
      ctx.stroke();
    }
  }

  if (layers.shell) {
    const grad = ctx.createLinearGradient(0, -bh * 0.5, 0, bh * 0.5);
    grad.addColorStop(0, '#94a3b8');
    grad.addColorStop(0.5, '#e2e8f0');
    grad.addColorStop(1, '#475569');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(-bw * 0.44, -bh * 0.48);
    ctx.lineTo(bw * 0.14, -bh * 0.48);
    ctx.quadraticCurveTo(bw * 0.52, -bh * 0.48, bw * 0.52, 0);
    ctx.quadraticCurveTo(bw * 0.52, bh * 0.48, bw * 0.14, bh * 0.48);
    ctx.lineTo(-bw * 0.44, bh * 0.48);
    ctx.closePath();
    ctx.fill();
  }

  if (layers.genome) {
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = Math.max(1.5, unit * 0.025);
    for (let x = -bw * 0.36; x < bw * 0.28; x += unit * 0.075) {
      ctx.beginPath();
      ctx.moveTo(x, -bh * 0.32);
      ctx.lineTo(x + unit * 0.03, bh * 0.32);
      ctx.stroke();
    }
  }
  ctx.restore();
}

function drawZika(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  time: number,
  layers: LayerVisibility
) {
  const cx = w * 0.5;
  const cy = h * 0.5;
  const r = Math.min(w, h) * 0.32;
  const bg = ctx.createRadialGradient(cx, cy, r * 0.1, cx, cy, Math.max(w, h) * 0.72);
  bg.addColorStop(0, '#0e5266');
  bg.addColorStop(0.55, '#072d3a');
  bg.addColorStop(1, '#04171e');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);
  drawBokeh(ctx, w, h, '#22d3ee', 909, 16, time);

  ctx.save();
  ctx.translate(cx, cy);
  if (layers.shell) {
    const sg = ctx.createRadialGradient(-r * 0.25, -r * 0.25, r * 0.05, 0, 0, r);
    sg.addColorStop(0, '#a5f3fc');
    sg.addColorStop(0.45, '#06b6d4');
    sg.addColorStop(1, '#164e63');
    ctx.fillStyle = sg;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();
  }
  if (layers.spikes) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.clip();
    ctx.strokeStyle = 'rgba(207, 250, 254, 0.5)';
    ctx.lineWidth = Math.max(1.2, r * 0.05);
    for (let i = -4; i <= 4; i++) {
      const y = i * r * 0.26 + Math.sin(time * 0.5 + i) * 2;
      ctx.beginPath();
      ctx.moveTo(-r, y);
      ctx.lineTo(r, y + r * 0.18);
      ctx.stroke();
    }
    ctx.restore();
  }
  if (layers.genome) {
    ctx.strokeStyle = '#fef08a';
    ctx.lineWidth = Math.max(1.5, r * 0.06);
    ctx.globalAlpha = layers.shell ? 0.35 : 0.95;
    ctx.beginPath();
    for (let t = 0; t < Math.PI * 6; t += 0.25) {
      const rr = (t / (Math.PI * 6)) * r * 0.65;
      const px = Math.cos(t + time * 0.4) * rr;
      const py = Math.sin(t + time * 0.4) * rr;
      if (t === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
  }
  ctx.restore();
}

function drawTMV(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  time: number,
  layers: LayerVisibility
) {
  const cx = w * 0.5;
  const cy = h * 0.5;
  const unit = Math.min(w, h);
  const bg = ctx.createRadialGradient(cx, cy, 10, cx, cy, Math.max(w, h) * 0.72);
  bg.addColorStop(0, '#2e4e18');
  bg.addColorStop(0.55, '#192d0c');
  bg.addColorStop(1, '#0b1405');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);
  drawBokeh(ctx, w, h, '#a3e635', 1010, 14, time);

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(-0.28);
  const rw = unit * 0.92;
  const rh = unit * 0.22;

  if (layers.shell) {
    const rungs = 16;
    for (let i = 0; i < rungs; i++) {
      const x = -rw * 0.48 + (i / (rungs - 1)) * rw * 0.96;
      const shimmer = Math.sin(time * 1.1 + i * 0.55) * 0.1 + 0.9;
      ctx.fillStyle = i % 2 === 0 ? `rgba(132, 204, 22, ${shimmer})` : `rgba(101, 163, 13, ${shimmer})`;
      ctx.beginPath();
      ctx.roundRect(x, -rh * 0.5, rw / rungs * 0.85, rh, rh * 0.25);
      ctx.fill();
    }
  }
  if (layers.genome) {
    ctx.strokeStyle = '#fef9c3';
    ctx.lineWidth = Math.max(1.5, unit * 0.025);
    ctx.beginPath();
    for (let t = -1; t <= 1; t += 0.08) {
      const px = t * rw * 0.46;
      const py = Math.sin(t * 20 + time * 1.2) * rh * 0.25;
      if (t === -1) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
  }
  ctx.restore();
}

export function VirusVisual({
  id,
  className = '',
  animate = false,
  variant = 'card',
  layers = { shell: true, spikes: true, genome: true },
}: VirusVisualProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const shouldAnimate = animate && !prefersReduced;

    let rafId = 0;
    const startTime = performance.now();

    const renderFrame = (now: number) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = Math.round(rect.width * dpr);
      const targetH = Math.round(rect.height * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, rect.width, rect.height);

      const time = shouldAnimate ? (now - startTime) / 1000 : 0.4;

      switch (id) {
        case 'bacteriophage-t4':
          drawBacteriophage(ctx, rect.width, rect.height, time, variant, layers);
          break;
        case 'influenza':
          drawInfluenza(ctx, rect.width, rect.height, time, layers);
          break;
        case 'coronavirus':
          drawCoronavirus(ctx, rect.width, rect.height, time, layers);
          break;
        case 'adenovirus':
          drawAdenovirus(ctx, rect.width, rect.height, time, layers);
          break;
        case 'hiv':
          drawHIV(ctx, rect.width, rect.height, time, layers);
          break;
        case 'ebola':
          drawEbola(ctx, rect.width, rect.height, time, layers);
          break;
        case 'rabies':
          drawRabies(ctx, rect.width, rect.height, time, layers);
          break;
        case 'zika':
          drawZika(ctx, rect.width, rect.height, time, layers);
          break;
        case 'tmv':
          drawTMV(ctx, rect.width, rect.height, time, layers);
          break;
      }

      if (shouldAnimate) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame(startTime);

    const observer = new ResizeObserver(() => {
      if (!shouldAnimate) {
        renderFrame(performance.now());
      }
    });
    observer.observe(canvas);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [id, animate, variant, layers.shell, layers.spikes, layers.genome]);

  return (
    <canvas
      ref={canvasRef}
      className={`block h-full w-full ${className}`}
      aria-hidden="true"
    />
  );
}
