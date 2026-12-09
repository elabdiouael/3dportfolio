import * as THREE from 'three';

const mapCache = new Map();

function createCachedColorMap(key, size, repeatX, repeatY, painter) {
  if (typeof document === 'undefined') return null;
  const fullKey = `${key}-${repeatX}-${repeatY}`;
  if (mapCache.has(fullKey)) return mapCache.get(fullKey);

  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  painter(ctx, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = 4;
  tex.needsUpdate = true;

  mapCache.set(fullKey, tex);
  return tex;
}

/**
 * Richly Mottled Venetian Tadelakt / Limewash Plaster (baked depth, zero bump shader cost)
 */
export function getTadelaktPlasterMaps(repeatX = 3, repeatY = 2) {
  const map = createCachedColorMap('tadelakt-v2', 512, repeatX, repeatY, (ctx, s) => {
    ctx.fillStyle = '#efe5d6';
    ctx.fillRect(0, 0, s, s);

    for (let i = 0; i < 220; i += 1) {
      const x = (i * 137) % s;
      const y = (i * 89) % s;
      const r = 34 + (i % 78);
      const grad = ctx.createRadialGradient(x, y, 3, x, y, r);
      const tone =
        i % 3 === 0
          ? 'rgba(205, 182, 152, 0.22)'
          : i % 3 === 1
            ? 'rgba(255, 251, 244, 0.24)'
            : 'rgba(222, 203, 176, 0.18)';
      grad.addColorStop(0, tone);
      grad.addColorStop(1, 'rgba(239, 229, 214, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, s, s);
    }
  });
  return { map };
}

/**
 * Wide-Plank European White Oak Flooring with Baked Bevels & Cathedral Grain
 */
export function getOakFloorMaps(repeatX = 4, repeatY = 8) {
  const plankTones = ['#ba966e', '#c6a47c', '#ae8a62', '#ccb08a', '#b59169', '#c19f78'];

  const map = createCachedColorMap('oak-v2', 512, repeatX, repeatY, (ctx, s) => {
    const planks = 6;
    const pw = s / planks;

    for (let p = 0; p < planks; p += 1) {
      const x0 = p * pw;
      ctx.fillStyle = plankTones[p % plankTones.length];
      ctx.fillRect(x0, 0, pw, s);

      for (let g = 0; g < 60; g += 1) {
        const gx = x0 + ((g * 19) % pw);
        ctx.fillStyle =
          g % 2 === 0 ? 'rgba(86, 58, 32, 0.11)' : 'rgba(242, 222, 194, 0.1)';
        ctx.fillRect(gx, 0, 1 + (g % 2), s);
      }

      const ky = ((p * 177 + 80) % (s - 80)) + 40;
      const kx = x0 + pw * 0.5;
      const kGrad = ctx.createRadialGradient(kx, ky, 2, kx, ky, 16);
      kGrad.addColorStop(0, 'rgba(78, 50, 26, 0.36)');
      kGrad.addColorStop(1, 'rgba(78, 50, 26, 0)');
      ctx.fillStyle = kGrad;
      ctx.fillRect(x0, ky - 20, pw, 40);

      // Baked shadow + highlight micro-bevel along plank seam
      ctx.fillStyle = 'rgba(62, 40, 20, 0.5)';
      ctx.fillRect(x0, 0, 2, s);
      ctx.fillStyle = 'rgba(255, 240, 218, 0.22)';
      ctx.fillRect(x0 + 2, 0, 1, s);

      const jointY = ((p * 190 + 95) % (s - 40)) + 20;
      ctx.fillStyle = 'rgba(62, 40, 20, 0.45)';
      ctx.fillRect(x0, jointY, pw, 2);
    }
  });
  return { map };
}

/**
 * Large-Format Honed Limestone / Travertine Slabs
 */
export function getTravertineMaps(repeatX = 6, repeatY = 6) {
  const map = createCachedColorMap('limestone-v2', 512, repeatX, repeatY, (ctx, s) => {
    ctx.fillStyle = '#e7dccb';
    ctx.fillRect(0, 0, s, s);

    for (let i = 0; i < 160; i += 1) {
      const x = (i * 67) % s;
      const y = (i * 43) % s;
      ctx.fillStyle =
        i % 2 === 0 ? 'rgba(192, 173, 146, 0.2)' : 'rgba(253, 248, 240, 0.24)';
      ctx.fillRect(x, y, 45 + (i % 65), 3 + (i % 5));
    }

    ctx.strokeStyle = 'rgba(142, 124, 100, 0.38)';
    ctx.lineWidth = 2;
    for (let k = 0; k <= s; k += 256) {
      ctx.beginPath();
      ctx.moveTo(k, 0);
      ctx.lineTo(k, s);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, k);
      ctx.lineTo(s, k);
      ctx.stroke();
    }
  });
  return { map };
}

/**
 * Hand-Chiseled Moroccan Fassi Zellige Mosaic with Baked Glaze Highlights
 */
export function getZelligeMaps(repeatX = 6, repeatY = 2) {
  const drawStar = (ctx, cx, cy, outerR, innerR, points, fill) => {
    ctx.fillStyle = fill;
    ctx.beginPath();
    for (let i = 0; i < points * 2; i += 1) {
      const r = i % 2 === 0 ? outerR : innerR;
      const a = (i * Math.PI) / points;
      const px = cx + Math.cos(a) * r;
      const py = cy + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(244, 236, 222, 0.82)';
    ctx.lineWidth = 2.2;
    ctx.stroke();

    // Glaze specular highlight glint
    ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
    ctx.beginPath();
    ctx.arc(cx - innerR * 0.25, cy - innerR * 0.25, innerR * 0.35, 0, Math.PI * 2);
    ctx.fill();
  };

  const map = createCachedColorMap('zellige-v2', 512, repeatX, repeatY, (ctx, s) => {
    ctx.fillStyle = '#f2eadb';
    ctx.fillRect(0, 0, s, s);

    const grid = 4;
    const cell = s / grid;
    const palette = ['#065f46', '#1e3a8a', '#b8562f', '#c59237'];

    for (let r = 0; r <= grid; r += 1) {
      for (let c = 0; c <= grid; c += 1) {
        const cx = c * cell;
        const cy = r * cell;
        drawStar(ctx, cx, cy, cell * 0.34, cell * 0.19, 8, palette[(r + c) % 2]);
        drawStar(ctx, cx, cy, cell * 0.15, cell * 0.08, 8, '#f5efe2');

        if (r < grid && c < grid) {
          drawStar(
            ctx,
            cx + cell * 0.5,
            cy + cell * 0.5,
            cell * 0.28,
            cell * 0.12,
            4,
            palette[2 + ((r + c) % 2)]
          );
        }
      }
    }
  });
  return { map };
}
