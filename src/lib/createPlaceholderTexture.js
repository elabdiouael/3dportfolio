import * as THREE from 'three';
import { INTERACTION_CONFIG } from '@/config/interaction.config';

export function createPlaceholderTexture(project) {
  if (typeof document === 'undefined') return null;

  const { width, height } = INTERACTION_CONFIG.placeholderTexture;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const accent = project.accentColor || '#1e3a8a';

  // Warm museum archival paper ground
  ctx.fillStyle = '#f8f6f0';
  ctx.fillRect(0, 0, width, height);

  // Subtle architectural grid Hairlines
  ctx.strokeStyle = 'rgba(23, 25, 28, 0.06)';
  ctx.lineWidth = 1;
  ctx.strokeRect(44, 44, width - 88, height - 88);

  ctx.beginPath();
  ctx.moveTo(44, height - 132);
  ctx.lineTo(width - 44, height - 132);
  ctx.stroke();

  // Architectural geometric composition on right side
  ctx.save();
  ctx.fillStyle = accent;
  ctx.globalAlpha = 0.12;
  ctx.fillRect(width - 370, 84, 286, 316);

  ctx.globalAlpha = 0.92;
  ctx.fillRect(width - 310, 128, 184, 228);

  ctx.fillStyle = '#f8f6f0';
  ctx.beginPath();
  ctx.arc(width - 218, 242, 54, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Accent bar + category metadata
  ctx.fillStyle = accent;
  ctx.fillRect(82, 96, 48, 5);

  ctx.fillStyle = '#5a6069';
  ctx.font = '600 20px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  const eyebrow = `${(project.category || 'EXHIBIT').toUpperCase()}  ·  ${project.year || ''}`;
  ctx.fillText(eyebrow, 82, 142);

  // Project Title
  ctx.fillStyle = '#17191c';
  ctx.font = '600 58px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.fillText(project.title || 'Untitled Exhibit', 80, 232);

  // Tech stack editorial caption at bottom
  const stackLine = Array.isArray(project.techStack)
    ? project.techStack.join('   /   ')
    : '';
  ctx.fillStyle = '#4a5058';
  ctx.font = '500 22px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillText(stackLine, 82, height - 76);

  // Interactive prompt badge
  ctx.fillStyle = accent;
  ctx.font = '600 19px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText(project.videoUrl ? 'FOCUS TO PREVIEW' : 'STATIC ARCHIVE', width - 82, height - 76);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;

  return texture;
}
