import * as THREE from 'three';

const textureCache = new Map();

function buildTexture(key, width, height, repeatX, repeatY, drawFn) {
  if (typeof document === 'undefined') return null;
  if (textureCache.has(key)) return textureCache.get(key);

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  drawFn(ctx, width, height);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = 4;
  tex.needsUpdate = true;

  textureCache.set(key, tex);
  return tex;
}

export function getTravertineTexture(repeatX = 10, repeatY = 10) {
  return buildTexture(`travertine-${repeatX}-${repeatY}`, 512, 512, repeatX, repeatY, (ctx, w, h) => {
    ctx.fillStyle = '#eae2d3';
    ctx.fillRect(0, 0, w, h);

    // Subtle organic stone veins
    for (let i = 0; i < 90; i += 1) {
      const y = (i * 37) % h;
      const x = (i * 73) % w;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(198, 184, 162, 0.18)' : 'rgba(255, 252, 245, 0.24)';
      ctx.fillRect(x, y, 80 + (i % 60), 3 + (i % 4));
    }

    // Large architectural limestone tile joints
    ctx.strokeStyle = 'rgba(148, 134, 114, 0.28)';
    ctx.lineWidth = 2;
    const step = 256;
    for (let x = 0; x <= w; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y <= h; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
  });
}

export function getCedarWoodTexture(repeatX = 2, repeatY = 2) {
  return buildTexture(`cedar-${repeatX}-${repeatY}`, 512, 512, repeatX, repeatY, (ctx, w, h) => {
    ctx.fillStyle = '#8e5c37';
    ctx.fillRect(0, 0, w, h);

    for (let i = 0; i < 140; i += 1) {
      const y = (i * 19) % h;
      ctx.fillStyle = i % 3 === 0 ? 'rgba(66, 38, 18, 0.16)' : 'rgba(176, 126, 84, 0.14)';
      ctx.fillRect(0, y, w, 2 + (i % 5));
    }

    // Plank seams
    ctx.strokeStyle = 'rgba(52, 30, 14, 0.28)';
    ctx.lineWidth = 2;
    for (let y = 0; y < h; y += 128) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
  });
}

export function getBeniOurainRugTexture() {
  return buildTexture('beni-ourain-rug', 1024, 600, 1, 1, (ctx, w, h) => {
    // Warm natural ivory wool ground
    ctx.fillStyle = '#f5efe2';
    ctx.fillRect(0, 0, w, h);

    // Soft wool fleck texture
    for (let i = 0; i < 500; i += 1) {
      const x = (i * 97) % w;
      const y = (i * 53) % h;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(216, 205, 186, 0.35)' : 'rgba(255, 253, 248, 0.4)';
      ctx.fillRect(x, y, 6, 4);
    }

    // Moroccan geometric border frame
    ctx.strokeStyle = '#242933';
    ctx.lineWidth = 8;
    ctx.strokeRect(42, 42, w - 84, h - 84);

    ctx.strokeStyle = '#1e3a8a';
    ctx.lineWidth = 3;
    ctx.strokeRect(58, 58, w - 116, h - 116);

    // Traditional Berber diamond lattice
    ctx.strokeStyle = '#262b34';
    ctx.lineWidth = 6;
    const cols = 6;
    const rows = 3;
    const innerW = w - 160;
    const innerH = h - 160;
    const cellW = innerW / cols;
    const cellH = innerH / rows;

    for (let r = 0; r < rows; r += 1) {
      for (let c = 0; c < cols; c += 1) {
        const cx = 80 + c * cellW + cellW / 2;
        const cy = 80 + r * cellH + cellH / 2;
        ctx.beginPath();
        ctx.moveTo(cx, cy - cellH / 2);
        ctx.lineTo(cx + cellW / 2, cy);
        ctx.lineTo(cx, cy + cellH / 2);
        ctx.lineTo(cx - cellW / 2, cy);
        ctx.closePath();
        ctx.stroke();

        // Inner accent motif
        ctx.fillStyle = (r + c) % 2 === 0 ? '#1e3a8a' : '#047857';
        ctx.beginPath();
        ctx.arc(cx, cy, 7, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  });
}

export function getSdaderFabricTexture() {
  return buildTexture('sdader-fabric', 512, 512, 3, 1, (ctx, w, h) => {
    ctx.fillStyle = '#1d367d';
    ctx.fillRect(0, 0, w, h);

    // Subtle woven jacquard threads
    ctx.strokeStyle = 'rgba(255, 248, 232, 0.08)';
    ctx.lineWidth = 2;
    for (let y = 0; y < h; y += 12) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // Gold/cream Moroccan sfifa trim band
    ctx.fillStyle = '#d4af63';
    ctx.fillRect(0, h * 0.46, w, 14);
    ctx.fillStyle = '#f5efe2';
    ctx.fillRect(0, h * 0.46 + 4, w, 6);
  });
}
