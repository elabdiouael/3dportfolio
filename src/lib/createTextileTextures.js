import * as THREE from 'three';

const textileCache = new Map();

function buildTextile(key, w, h, rx, ry, draw) {
  if (typeof document === 'undefined') return null;
  const id = `${key}-${rx}-${ry}`;
  if (textileCache.has(id)) return textileCache.get(id);

  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  draw(ctx, w, h);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(rx, ry);
  tex.anisotropy = 4;
  tex.needsUpdate = true;

  textileCache.set(id, tex);
  return tex;
}

export function getVintageRugMaps() {
  const map = buildTextile('vintage-rug-v2', 512, 512, 1, 1, (ctx, w, h) => {
    ctx.fillStyle = '#1f2b3a';
    ctx.fillRect(0, 0, w, h);

    const borders = [
      [14, '#b85a38', 8],
      [25, '#e8dcc8', 3],
      [34, '#c78c3a', 10],
      [48, '#e8dcc8', 3],
      [56, '#0f5242', 6],
    ];
    borders.forEach(([inset, color, lw]) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = lw;
      ctx.strokeRect(inset, inset, w - inset * 2, h - inset * 2);
    });

    for (let i = 62; i < w - 62; i += 24) {
      ctx.fillStyle = '#d97a4a';
      ctx.fillRect(i, 30, 10, 8);
      ctx.fillRect(i, h - 38, 10, 8);
      ctx.fillRect(30, i, 8, 10);
      ctx.fillRect(w - 38, i, 8, 10);
    }

    const drawDiamond = (cx, cy, rx, ry, fill, stroke) => {
      ctx.fillStyle = fill;
      ctx.beginPath();
      ctx.moveTo(cx, cy - ry);
      ctx.lineTo(cx + rx, cy);
      ctx.lineTo(cx, cy + ry);
      ctx.lineTo(cx - rx, cy);
      ctx.closePath();
      ctx.fill();
      if (stroke) {
        ctx.strokeStyle = stroke;
        ctx.lineWidth = 3;
        ctx.stroke();
      }
    };

    drawDiamond(w / 2, h / 2, 130, 155, '#a84c2c', '#e8dcc8');
    drawDiamond(w / 2, h / 2, 90, 108, '#1b3556', '#d69e49');
    drawDiamond(w / 2, h / 2, 48, 58, '#e8dcc8', '#065f46');
    drawDiamond(w / 2, h / 2, 19, 23, '#b85a38', null);

    const motifs = [
      [115, 115],
      [w - 115, 115],
      [115, h - 115],
      [w - 115, h - 115],
      [w / 2, 94],
      [w / 2, h - 94],
      [98, h / 2],
      [w - 98, h / 2],
    ];
    motifs.forEach(([mx, my], idx) => {
      drawDiamond(mx, my, 26, 26, idx % 2 === 0 ? '#c97142' : '#c7933e', '#e8dcc8');
      drawDiamond(mx, my, 11, 11, '#1f2b3a', null);
    });

    for (let i = 0; i < 380; i += 1) {
      const x = (i * 73) % w;
      const y = (i * 47) % h;
      ctx.fillStyle =
        i % 3 === 0 ? 'rgba(240, 232, 218, 0.13)' : 'rgba(31, 43, 58, 0.1)';
      ctx.fillRect(x, y, 10 + (i % 20), 2 + (i % 3));
    }
  });
  return { map };
}

export function getBoucleFabricMaps(repeatX = 6, repeatY = 3) {
  const map = buildTextile('boucle-v2', 128, 128, repeatX, repeatY, (ctx, w, h) => {
    ctx.fillStyle = '#ebe3d5';
    ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 4) {
      for (let x = 0; x < w; x += 4) {
        ctx.fillStyle =
          (x + y) % 8 === 0
            ? 'rgba(172, 156, 134, 0.34)'
            : 'rgba(255, 252, 246, 0.38)';
        ctx.fillRect(x, y, 3, 3);
      }
    }
  });
  return { map };
}

export function getKilimPatternMap() {
  return buildTextile('kilim-v2', 256, 256, 1, 1, (ctx, w, h) => {
    ctx.fillStyle = '#c85a32';
    ctx.fillRect(0, 0, w, h);

    const bands = ['#e89b48', '#f2e6d0', '#1e3a8a', '#f2e6d0', '#065f46'];
    for (let y = 24; y < h - 24; y += 40) {
      ctx.strokeStyle = bands[((y / 40) | 0) % bands.length];
      ctx.lineWidth = 8;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 18) {
        const py = y + (x % 36 === 0 ? -9 : 9);
        if (x === 0) ctx.moveTo(x, py);
        else ctx.lineTo(x, py);
      }
      ctx.stroke();
    }
  });
}

export function getHijabFriezeMaps(repeatX = 4, repeatY = 1) {
  const map = buildTextile('hijab-v2', 512, 256, repeatX, repeatY, (ctx, w, h) => {
    ctx.fillStyle = '#e7dcc9';
    ctx.fillRect(0, 0, w, h);

    // Carved shadow & highlight relief baked directly into stucco frieze
    for (let x = 32; x < w; x += 64) {
      ctx.strokeStyle = 'rgba(138, 114, 86, 0.55)';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(x + 2, h * 0.52 + 2, 26, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = '#fbf6ec';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(x, h * 0.52, 26, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = '#b99b76';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(x, h * 0.52, 12, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.fillStyle = '#7b5030';
    ctx.fillRect(0, 0, w, 18);
    ctx.fillRect(0, h - 18, w, 18);
  });
  return { map };
}
