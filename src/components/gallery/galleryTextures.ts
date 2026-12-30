import * as THREE from 'three';
import { GalleryStation, Lang, Theme } from '../../types/portfolio';
import { PROFILE } from '../../data/portfolioData';

/**
 * Text wrapping helper for high-DPI CanvasTextures
 */
function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  maxLines = 4
): number {
  const words = text.split(/\s+/);
  let line = '';
  let currentY = y;
  let lineCount = 0;

  for (let i = 0; i < words.length; i++) {
    const test = line ? `${line} ${words[i]}` : words[i];
    if (ctx.measureText(test).width > maxWidth && line) {
      lineCount++;
      if (lineCount >= maxLines) {
        ctx.fillText(`${line}…`, x, currentY);
        return currentY + lineHeight;
      }
      ctx.fillText(line, x, currentY);
      line = words[i];
      currentY += lineHeight;
    } else {
      line = test;
    }
  }
  if (line) {
    ctx.fillText(line, x, currentY);
    currentY += lineHeight;
  }
  return currentY;
}

/**
 * Mathematical Rub el Hizb (8-pointed Islamic star) drawing primitive
 */
function drawEightPointStar(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  outerR: number,
  innerR: number,
  strokeStyle: string,
  lineWidth: number,
  fillStyle?: string
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.beginPath();
  for (let i = 0; i < 16; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const a = (i * Math.PI) / 8 - Math.PI / 2;
    const px = Math.cos(a) * r;
    const py = Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  if (fillStyle) {
    ctx.fillStyle = fillStyle;
    ctx.fill();
  }
  ctx.strokeStyle = strokeStyle;
  ctx.lineWidth = lineWidth;
  ctx.stroke();
  ctx.restore();
}

/**
 * Mathematical 12-Point Ottoman Rosette Medallion with interlaced petals
 */
function drawTwelvePointRosette(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  strokeStyle: string,
  accentStyle: string,
  lineWidth = 2
) {
  ctx.save();
  ctx.translate(cx, cy);

  // Outer double geometric bezel
  ctx.strokeStyle = strokeStyle;
  ctx.lineWidth = lineWidth;
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.91, 0, Math.PI * 2);
  ctx.stroke();

  // Interlaced 12-point star (three rotated squares / two hexagrams)
  for (let s = 0; s < 3; s++) {
    ctx.save();
    ctx.rotate((s * Math.PI) / 6);
    const side = radius * 1.24;
    ctx.strokeStyle = s === 0 ? accentStyle : strokeStyle;
    ctx.lineWidth = lineWidth;
    ctx.strokeRect(-side / 2, -side / 2, side, side);
    ctx.restore();
  }

  // 12 radial girih kite petals
  ctx.strokeStyle = accentStyle;
  ctx.lineWidth = lineWidth * 0.9;
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    const aNext = ((i + 0.5) * Math.PI) / 6;
    const aPrev = ((i - 0.5) * Math.PI) / 6;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * radius * 0.34, Math.sin(a) * radius * 0.34);
    ctx.lineTo(Math.cos(aNext) * radius * 0.62, Math.sin(aNext) * radius * 0.62);
    ctx.lineTo(Math.cos(a) * radius * 0.89, Math.sin(a) * radius * 0.89);
    ctx.lineTo(Math.cos(aPrev) * radius * 0.62, Math.sin(aPrev) * radius * 0.62);
    ctx.closePath();
    ctx.stroke();
  }

  ctx.restore();
}

/**
 * Authentic Islamic Star-and-Cross Girih Tile Pattern on a Canvas Region
 */
function drawGirihPattern(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  tileSize: number,
  strokeColor: string,
  lineWidth: number
) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();

  const cols = Math.ceil(w / tileSize) + 2;
  const rows = Math.ceil(h / tileSize) + 2;
  const rOut = tileSize * 0.38;
  const rIn = tileSize * 0.19;

  ctx.strokeStyle = strokeColor;
  ctx.lineWidth = lineWidth;

  for (let row = -1; row < rows; row++) {
    for (let col = -1; col < cols; col++) {
      const cx = x + col * tileSize + tileSize / 2;
      const cy = y + row * tileSize + tileSize / 2;

      // Primary 8-point star
      drawEightPointStar(ctx, cx, cy, rOut, rIn, strokeColor, lineWidth);

      // Diagonal connecting girih strapwork bridges
      ctx.beginPath();
      ctx.moveTo(cx + rOut, cy);
      ctx.lineTo(cx + tileSize - rOut, cy);
      ctx.moveTo(cx, cy + rOut);
      ctx.lineTo(cx, cy + tileSize - rOut);
      ctx.stroke();

      // Secondary corner diamond / octagonal intersection
      const hx = cx + tileSize / 2;
      const hy = cy + tileSize / 2;
      ctx.beginPath();
      ctx.moveTo(hx, hy - rIn * 1.18);
      ctx.lineTo(hx + rIn * 1.18, hy);
      ctx.lineTo(hx, hy + rIn * 1.18);
      ctx.lineTo(hx - rIn * 1.18, hy);
      ctx.closePath();
      ctx.stroke();
    }
  }
  ctx.restore();
}

/**
 * 1. NEO-ISLAMIC CARVED LIMESTONE / ILLUMINATED BASALT ROTUNDA WALL TEXTURE
 *    Features ashlar masonry courses, subtle carved girih relief band, Muqarnas frieze,
 *    and carved cedarwood dado wainscot with antique brass inlay!
 */
export function createIslamicWallTexture(theme: Theme): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d')!;
  const isLight = theme === 'light';

  // Rich architectural stone gradient — Night mode uses luminous royal slate-basalt with clear gold Girih relief!
  const grad = ctx.createLinearGradient(0, 0, 0, 1024);
  if (isLight) {
    grad.addColorStop(0, '#cfc3b0');
    grad.addColorStop(0.11, '#e6ddce');
    grad.addColorStop(0.5, '#ede5d7');
    grad.addColorStop(0.76, '#e1d6c4');
    grad.addColorStop(1, '#c8ba9f');
  } else {
    grad.addColorStop(0, '#182030');
    grad.addColorStop(0.12, '#243045');
    grad.addColorStop(0.52, '#2c3952');
    grad.addColorStop(0.76, '#232e42');
    grad.addColorStop(1, '#1a2232');
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 1024);

  // Subtle carved ashlar stone block courses across middle masonry zone
  ctx.strokeStyle = isLight ? 'rgba(92, 74, 52, 0.08)' : 'rgba(228, 190, 118, 0.05)';
  ctx.lineWidth = 1.5;
  const rowH = 64;
  for (let row = 2; row < 12; row++) {
    const ry = row * rowH;
    ctx.beginPath();
    ctx.moveTo(0, ry);
    ctx.lineTo(1024, ry);
    ctx.stroke();

    const offset = row % 2 === 0 ? 0 : 128;
    for (let cx = offset; cx < 1024; cx += 256) {
      ctx.beginPath();
      ctx.moveTo(cx, ry);
      ctx.lineTo(cx, ry + rowH);
      ctx.stroke();
    }
  }

  // Carved Ottoman Girih star-and-cross relief panel — whisper-soft museum brass relief in Dark Mode
  drawGirihPattern(
    ctx,
    0,
    136,
    1024,
    630,
    128,
    isLight ? 'rgba(130, 102, 62, 0.13)' : 'rgba(228, 190, 118, 0.105)',
    isLight ? 1.6 : 1.5
  );

  // TOP MUQARNAS-INSPIRED ARCHITECTURAL CORNICE FRIEZE
  ctx.fillStyle = isLight ? '#d8ccb8' : '#192130';
  ctx.fillRect(0, 0, 1024, 118);

  // Repeated pointed blind muqarnas scallops along top frieze
  const scallopW = 64;
  for (let x = 0; x < 1024; x += scallopW) {
    ctx.beginPath();
    ctx.moveTo(x, 102);
    ctx.quadraticCurveTo(x + scallopW * 0.25, 42, x + scallopW * 0.5, 34);
    ctx.quadraticCurveTo(x + scallopW * 0.75, 42, x + scallopW, 102);
    ctx.closePath();
    ctx.fillStyle = isLight ? 'rgba(110, 86, 54, 0.12)' : 'rgba(228, 190, 118, 0.08)';
    ctx.fill();
    ctx.strokeStyle = isLight ? 'rgba(162, 122, 58, 0.34)' : 'rgba(228, 190, 118, 0.25)';
    ctx.lineWidth = isLight ? 1.6 : 1.5;
    ctx.stroke();
  }

  // Double antique brass architectural molding beneath cornice
  ctx.fillStyle = isLight ? '#b58a42' : '#cda259';
  ctx.fillRect(0, 110, 1024, 6);
  ctx.fillStyle = isLight ? 'rgba(92,70,40,0.22)' : 'rgba(232,196,134,0.18)';
  ctx.fillRect(0, 124, 1024, 3);

  // BOTTOM CARVED CEDARWOOD DADO WAINSCOT + BRASS CHAIR RAIL
  const dadoTop = 790;
  const dadoGrad = ctx.createLinearGradient(0, dadoTop, 0, 1024);
  if (isLight) {
    dadoGrad.addColorStop(0, '#5a3f2b');
    dadoGrad.addColorStop(0.5, '#473020');
    dadoGrad.addColorStop(1, '#332216');
  } else {
    dadoGrad.addColorStop(0, '#271e17');
    dadoGrad.addColorStop(0.5, '#1d1611');
    dadoGrad.addColorStop(1, '#140f0b');
  }
  ctx.fillStyle = dadoGrad;
  ctx.fillRect(0, dadoTop, 1024, 234);

  // Carved geometric wood paneling inside wainscot
  drawGirihPattern(
    ctx,
    0,
    dadoTop + 26,
    1024,
    176,
    96,
    isLight ? 'rgba(218, 178, 106, 0.22)' : 'rgba(228, 190, 118, 0.14)',
    isLight ? 1.5 : 1.45
  );

  // Crisp antique brass chair rail & floor plinth bead
  ctx.fillStyle = isLight ? '#c2984e' : '#d2a85d';
  ctx.fillRect(0, dadoTop - 6, 1024, 9);
  ctx.fillRect(0, 1002, 1024, 6);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.repeat.set(10, 1); // Exactly 1 repeating architectural module per bay!
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * 2. LOUVRE ABU DHABI / OTTOMAN MASHRABIYA CIRCULAR SKYLIGHT OCULUS TEXTURE
 */
export function createMashrabiyaOculusTexture(theme: Theme): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d')!;
  const isLight = theme === 'light';

  // Luminous daylight sky vs glowing twilight-indigo night sky
  const grad = ctx.createRadialGradient(512, 512, 40, 512, 512, 512);
  if (isLight) {
    grad.addColorStop(0, '#fffdf7');
    grad.addColorStop(0.55, '#f6efe0');
    grad.addColorStop(1, '#dfd2bc');
  } else {
    grad.addColorStop(0, '#334d73');
    grad.addColorStop(0.5, '#20314b');
    grad.addColorStop(1, '#121b2c');
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 1024);

  // Geometric Mashrabiya lattice overlay
  drawGirihPattern(
    ctx,
    0,
    0,
    1024,
    1024,
    128,
    isLight ? 'rgba(130, 102, 62, 0.34)' : 'rgba(224, 180, 103, 0.30)',
    3.2
  );

  // Central monumental 12-Point Ottoman Dome Rosette
  drawTwelvePointRosette(
    ctx,
    512,
    512,
    430,
    isLight ? 'rgba(110, 84, 48, 0.52)' : 'rgba(224, 180, 103, 0.48)',
    isLight ? '#9c7233' : '#e4b96c',
    5
  );
  drawTwelvePointRosette(
    ctx,
    512,
    512,
    210,
    isLight ? 'rgba(110, 84, 48, 0.55)' : 'rgba(224, 180, 103, 0.55)',
    isLight ? '#a87c38' : '#f0c97e',
    4
  );

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * 3. HONED TRAVERTINE / BASALT MARBLE FLOOR WITH BRASS GEOMETRIC MEDALLION INLAY
 */
export function createIslamicFloorTexture(theme: Theme): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d')!;
  const isLight = theme === 'light';

  const grad = ctx.createRadialGradient(512, 512, 40, 512, 512, 512);
  if (isLight) {
    grad.addColorStop(0, '#cec5b7');
    grad.addColorStop(0.55, '#b8ae9f');
    grad.addColorStop(1, '#988f80');
  } else {
    grad.addColorStop(0, '#2a3242');
    grad.addColorStop(0.58, '#1e2431');
    grad.addColorStop(1, '#151923');
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 1024);

  // Subtle concentric marble rings inlaid with antique brass
  const brass = isLight ? 'rgba(155, 114, 48, 0.36)' : 'rgba(224, 180, 103, 0.34)';
  ctx.strokeStyle = brass;
  [145, 250, 385, 472].forEach((r, idx) => {
    ctx.lineWidth = idx === 1 || idx === 3 ? 3.5 : 1.8;
    ctx.beginPath();
    ctx.arc(512, 512, r, 0, Math.PI * 2);
    ctx.stroke();
  });

  // Subtle 12-point compass lines radiating across floor toward the 10 bays
  ctx.strokeStyle = isLight ? 'rgba(130, 96, 44, 0.16)' : 'rgba(224, 180, 103, 0.14)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 10; i++) {
    const a = (i * Math.PI * 2) / 10 - Math.PI / 2;
    ctx.beginPath();
    ctx.moveTo(512 + Math.cos(a) * 145, 512 + Math.sin(a) * 145);
    ctx.lineTo(512 + Math.cos(a) * 472, 512 + Math.sin(a) * 472);
    ctx.stroke();
  }

  // Central subtle Rub el Hizb geometric brass inlay ring around the plinth
  drawEightPointStar(ctx, 512, 512, 238, 172, brass, 3);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * 4. OTTOMAN POINTED-ARCH MASHRABIYA QAMARIYA TRANSOM (Sits in arch crown above each exhibit!)
 *    Features carved cedarwood lattice with backlit warm amber/emerald stained alabaster glow!
 */
export function createMashrabiyaTransomTexture(theme: Theme): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 768;
  canvas.height = 420;
  const ctx = canvas.getContext('2d')!;
  const isLight = theme === 'light';

  ctx.clearRect(0, 0, 768, 420);

  // Clip to authentic Ottoman pointed ogee arch silhouette
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(20, 412);
  ctx.lineTo(20, 320);
  ctx.bezierCurveTo(20, 145, 220, 62, 384, 16);
  ctx.bezierCurveTo(548, 62, 748, 145, 748, 320);
  ctx.lineTo(748, 412);
  ctx.closePath();
  ctx.clip();

  // Warm backlit alabaster / stained-glass lantern glow behind lattice
  const glassGrad = ctx.createRadialGradient(384, 240, 24, 384, 240, 360);
  if (isLight) {
    glassGrad.addColorStop(0, '#fff7e0');
    glassGrad.addColorStop(0.55, '#ead8b4');
    glassGrad.addColorStop(1, '#c8b08a');
  } else {
    glassGrad.addColorStop(0, '#f5c774');
    glassGrad.addColorStop(0.45, '#b67d35');
    glassGrad.addColorStop(0.82, '#3c4b57');
    glassGrad.addColorStop(1, '#1c2430');
  }
  ctx.fillStyle = glassGrad;
  ctx.fillRect(0, 0, 768, 420);

  // Intricate dark cedarwood Mashrabiya Girih lattice over the illuminated glass!
  drawGirihPattern(
    ctx,
    0,
    0,
    768,
    420,
    84,
    isLight ? '#462e1e' : '#1b130d',
    6.5
  );

  // Brass highlights tracing the Mashrabiya woodwork
  drawGirihPattern(
    ctx,
    0,
    0,
    768,
    420,
    84,
    isLight ? 'rgba(204, 160, 82, 0.55)' : 'rgba(240, 198, 118, 0.58)',
    1.8
  );

  // Central focal 8-point rosette medallion inside the arch crown
  drawEightPointStar(
    ctx,
    384,
    225,
    98,
    56,
    isLight ? '#3d2718' : '#18100a',
    7,
    isLight ? 'rgba(15, 104, 83, 0.25)' : 'rgba(245, 199, 116, 0.35)'
  );
  drawEightPointStar(
    ctx,
    384,
    225,
    98,
    56,
    isLight ? '#c79b4d' : '#f4cb7d',
    2.5
  );

  ctx.restore();

  // Outer carved brass & cedarwood ogee arch molding outline
  ctx.beginPath();
  ctx.moveTo(20, 412);
  ctx.lineTo(20, 320);
  ctx.bezierCurveTo(20, 145, 220, 62, 384, 16);
  ctx.bezierCurveTo(548, 62, 748, 145, 748, 320);
  ctx.lineTo(748, 412);
  ctx.closePath();
  ctx.strokeStyle = isLight ? '#3f291a' : '#261a12';
  ctx.lineWidth = 18;
  ctx.stroke();

  ctx.strokeStyle = isLight ? '#c2974d' : '#e4b96c';
  ctx.lineWidth = 4;
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * 5. HINGED OTTOMAN CARVED CEDARWOOD MASHRABIYA SHUTTER PANEL
 */
export function createMashrabiyaShutterTexture(theme: Theme): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 320;
  canvas.height = 960;
  const ctx = canvas.getContext('2d')!;
  const isLight = theme === 'light';

  // Rich carved Ottoman cedarwood base
  const woodGrad = ctx.createLinearGradient(0, 0, 320, 960);
  if (isLight) {
    woodGrad.addColorStop(0, '#5d402b');
    woodGrad.addColorStop(0.5, '#47301f');
    woodGrad.addColorStop(1, '#362316');
  } else {
    woodGrad.addColorStop(0, '#3a291d');
    woodGrad.addColorStop(0.5, '#2b1e15');
    woodGrad.addColorStop(1, '#1e150f');
  }
  ctx.fillStyle = woodGrad;
  ctx.fillRect(0, 0, 320, 960);

  // Outer brass inlay frame
  ctx.strokeStyle = isLight ? '#c79e54' : '#e2b668';
  ctx.lineWidth = 5;
  ctx.strokeRect(14, 14, 292, 932);

  // Top & Bottom carved Khatam wood medallions
  const drawMedallionBox = (topY: number, boxH: number) => {
    ctx.fillStyle = isLight ? '#3a2618' : '#1b120c';
    ctx.fillRect(30, topY, 260, boxH);
    ctx.strokeStyle = isLight ? 'rgba(210, 168, 92, 0.55)' : 'rgba(232, 190, 112, 0.6)';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(30, topY, 260, boxH);
    drawEightPointStar(
      ctx,
      160,
      topY + boxH / 2,
      62,
      34,
      isLight ? '#d2a75c' : '#ecc377',
      2.6
    );
  };
  drawMedallionBox(34, 175);
  drawMedallionBox(751, 175);

  // Middle turned-wood Mashrabiya latticework panel
  ctx.fillStyle = isLight ? '#2a1b11' : '#120d09';
  ctx.fillRect(30, 232, 260, 496);

  // Warm ambient backlit shimmer behind Mashrabiya woodwork
  const innerGlow = ctx.createLinearGradient(30, 232, 290, 728);
  innerGlow.addColorStop(0, isLight ? 'rgba(246, 224, 180, 0.28)' : 'rgba(235, 184, 96, 0.24)');
  innerGlow.addColorStop(1, isLight ? 'rgba(210, 172, 112, 0.12)' : 'rgba(235, 184, 96, 0.08)');
  ctx.fillStyle = innerGlow;
  ctx.fillRect(30, 232, 260, 496);

  drawGirihPattern(
    ctx,
    30,
    232,
    260,
    496,
    65,
    isLight ? '#c89e54' : '#e0b467',
    3.4
  );

  ctx.strokeStyle = isLight ? '#c79e54' : '#e2b668';
  ctx.lineWidth = 3;
  ctx.strokeRect(30, 232, 260, 496);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * 6. SILKY CURVED-WALL AMBIENT WINDOW HALO (True multi-stop Gaussian falloff — ZERO harsh rectangular edges!)
 */
export function createWarmArchGlowTexture(theme: Theme): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  const isLight = theme === 'light';

  ctx.clearRect(0, 0, 512, 512);
  // Elliptical vertical scaling so soft light hugs the full tall Mashrabiya window + pointed arch evenly
  ctx.save();
  ctx.translate(256, 260);
  ctx.scale(1.0, 1.06);
  const grad = ctx.createRadialGradient(0, 0, 14, 0, 0, 218);
  if (isLight) {
    grad.addColorStop(0.0, 'rgba(255, 248, 224, 0.42)');
    grad.addColorStop(0.24, 'rgba(255, 242, 206, 0.30)');
    grad.addColorStop(0.48, 'rgba(250, 232, 186, 0.16)');
    grad.addColorStop(0.70, 'rgba(244, 220, 168, 0.06)');
    grad.addColorStop(0.86, 'rgba(240, 214, 158, 0.012)');
    grad.addColorStop(1.0, 'rgba(240, 214, 158, 0)');
  } else {
    grad.addColorStop(0.0, 'rgba(248, 206, 124, 0.52)');
    grad.addColorStop(0.24, 'rgba(238, 188, 102, 0.36)');
    grad.addColorStop(0.48, 'rgba(214, 158, 76, 0.18)');
    grad.addColorStop(0.70, 'rgba(176, 128, 62, 0.065)');
    grad.addColorStop(0.86, 'rgba(130, 94, 48, 0.012)');
    grad.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
  }
  ctx.fillStyle = grad;
  ctx.fillRect(-256, -260, 512, 512);
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * 6b. RADIANT GOLDEN HOVER AURA (Blooms softly around the entire Mashrabiya window on hover!)
 */
export function createHoverAuraTexture(theme: Theme): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  const isLight = theme === 'light';

  ctx.clearRect(0, 0, 512, 512);
  ctx.save();
  ctx.translate(256, 258);
  ctx.scale(1.0, 1.05);
  const grad = ctx.createRadialGradient(0, 0, 22, 0, 0, 224);
  if (isLight) {
    grad.addColorStop(0.0, 'rgba(255, 232, 168, 0.62)');
    grad.addColorStop(0.28, 'rgba(252, 214, 128, 0.42)');
    grad.addColorStop(0.54, 'rgba(242, 194, 102, 0.19)');
    grad.addColorStop(0.76, 'rgba(232, 180, 88, 0.055)');
    grad.addColorStop(0.90, 'rgba(232, 180, 88, 0.008)');
    grad.addColorStop(1.0, 'rgba(232, 180, 88, 0)');
  } else {
    grad.addColorStop(0.0, 'rgba(255, 218, 134, 0.72)');
    grad.addColorStop(0.28, 'rgba(246, 194, 102, 0.48)');
    grad.addColorStop(0.54, 'rgba(224, 162, 72, 0.22)');
    grad.addColorStop(0.76, 'rgba(182, 126, 52, 0.065)');
    grad.addColorStop(0.90, 'rgba(140, 94, 38, 0.01)');
    grad.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
  }
  ctx.fillStyle = grad;
  ctx.fillRect(-256, -258, 512, 512);
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * 7. REGAL HIGH-CONTRAST ARCHITECTURAL NAME CARTOUCHE ABOVE PORTRAIT ARCH
 *    High-legibility monumental typography readable effortlessly from across the entire rotunda!
 */
export function createPortraitCartoucheTexture(lang: Lang, theme: Theme): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1280;
  canvas.height = 320;
  const ctx = canvas.getContext('2d')!;
  const isLight = theme === 'light';
  const isAr = lang === 'ar';

  // Deep architectural bronze-obsidian museum title plate for unmistakable long-distance contrast!
  const plateGrad = ctx.createLinearGradient(0, 0, 1280, 320);
  if (isLight) {
    plateGrad.addColorStop(0, '#192220');
    plateGrad.addColorStop(1, '#131918');
  } else {
    plateGrad.addColorStop(0, '#1f2838');
    plateGrad.addColorStop(1, '#171f2c');
  }
  ctx.fillStyle = plateGrad;
  ctx.fillRect(10, 10, 1260, 300);

  // Gleaming double antique-gold architectural border
  ctx.strokeStyle = isLight ? '#c89b4b' : '#e6bc6f';
  ctx.lineWidth = 6;
  ctx.strokeRect(10, 10, 1260, 300);
  ctx.strokeStyle = 'rgba(230, 188, 111, 0.42)';
  ctx.lineWidth = 2;
  ctx.strokeRect(26, 26, 1228, 268);

  // Twin side 8-point antique gold stars
  const starColor = '#e6bc6f';
  drawEightPointStar(ctx, 92, 160, 34, 17, starColor, 3, 'rgba(230,188,111,0.16)');
  drawEightPointStar(ctx, 1188, 160, 34, 17, starColor, 3, 'rgba(230,188,111,0.16)');

  ctx.textAlign = 'center';
  ctx.direction = isAr ? 'rtl' : 'ltr';

  // Monumental bold name clearly legible from afar
  ctx.fillStyle = '#fdfaf2';
  ctx.font = `800 ${isAr ? '92px' : '82px'} ${isAr ? '"IBM Plex Sans Arabic"' : '"Plus Jakarta Sans"'}, sans-serif`;
  ctx.fillText(PROFILE.name[lang], 640, 152);

  // Crisp bold antique-gold role subtitle
  ctx.fillStyle = '#e8c174';
  ctx.font = `700 ${isAr ? '36px' : '32px'} ${isAr ? '"IBM Plex Sans Arabic"' : '"Plus Jakarta Sans"'}, sans-serif`;
  ctx.fillText(
    isAr
      ? 'مصمم واجهات وتجربة مستخدم  ·  Bench HR  ·  القاهرة'
      : 'UI/UX PRODUCT DESIGNER  ·  BENCH HR  ·  CAIRO',
    640,
    236
  );

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * 8. HIGH-CONTRAST SCULPTED MUSEUM WALL PLAQUE (Mounted cleanly beside each arched bay)
 */
export function createWallPlaqueTexture(
  station: GalleryStation,
  lang: Lang,
  theme: Theme
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 640;
  canvas.height = 460;
  const ctx = canvas.getContext('2d')!;
  const isLight = theme === 'light';
  const isAr = lang === 'ar';

  // Crisp high-contrast museum parchment (Day) vs illuminated deep slate (Night)
  ctx.fillStyle = isLight ? '#f4ead8' : '#212938';
  ctx.fillRect(0, 0, 640, 460);

  // Brass / Bronze architectural bezel border
  ctx.strokeStyle = isLight ? '#7a5926' : '#e0b467';
  ctx.lineWidth = 8;
  ctx.strokeRect(4, 4, 632, 452);

  // Top bar accent
  ctx.fillStyle = isLight ? '#0f6853' : '#e0b467';
  ctx.fillRect(0, 0, 640, 14);

  ctx.direction = isAr ? 'rtl' : 'ltr';
  ctx.textAlign = isAr ? 'right' : 'left';
  const x = isAr ? 594 : 46;

  // Exhibit number + category
  ctx.fillStyle = isLight ? '#5c4d3a' : '#c6beb0';
  ctx.font = `700 24px ${isAr ? '"IBM Plex Sans Arabic"' : '"JetBrains Mono"'}, monospace`;
  ctx.fillText(`${station.indexLabel} · ${station.categoryTag[lang]}`, x, 74);

  // Title (large, razor sharp)
  ctx.fillStyle = isLight ? '#120f0c' : '#f8f3e8';
  ctx.font = `800 42px ${isAr ? '"IBM Plex Sans Arabic"' : '"Plus Jakarta Sans"'}, sans-serif`;
  const afterTitle = wrapText(ctx, station.title[lang], x, 138, 548, 50, 2);

  // Duration / Year in brand brass/emerald
  ctx.fillStyle = isLight ? '#0c5c49' : '#e8be72';
  ctx.font = `700 26px ${isAr ? '"IBM Plex Sans Arabic"' : '"Plus Jakarta Sans"'}, sans-serif`;
  ctx.fillText(station.duration[lang], x, afterTitle + 18);

  // Brief description
  ctx.fillStyle = isLight ? '#2e2922' : '#d8d0c2';
  ctx.font = `600 25px ${isAr ? '"IBM Plex Sans Arabic"' : '"Plus Jakarta Sans"'}, sans-serif`;
  wrapText(ctx, station.plaqueSummary[lang], x, afterTitle + 68, 548, 36, 3);

  // Divider + CTA
  ctx.fillStyle = isLight ? 'rgba(180,136,62,0.32)' : 'rgba(224,180,103,0.32)';
  ctx.fillRect(46, 390, 548, 2);

  ctx.fillStyle = isLight ? '#171411' : '#f8f3e8';
  ctx.font = `700 22px ${isAr ? '"IBM Plex Sans Arabic"' : '"Plus Jakarta Sans"'}, sans-serif`;
  ctx.fillText(isAr ? 'اضغط على النافذة للتقريب والعرض ↖' : 'CLICK WINDOW TO ZOOM IN ↗', x, 430);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * 9. ILLUMINATED ARCHIVAL CV BROADSHEET POSTER (Station 09)
 */
export function createCvPosterTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 900;
  canvas.height = 1160;
  const ctx = canvas.getContext('2d')!;

  // Warm fine archival vellum paper
  ctx.fillStyle = '#fbf7ef';
  ctx.fillRect(0, 0, 900, 1160);

  // Double brass architectural inner border
  ctx.strokeStyle = '#b4883e';
  ctx.lineWidth = 4;
  ctx.strokeRect(28, 28, 844, 1104);
  ctx.strokeStyle = 'rgba(180,136,62,0.3)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(40, 40, 820, 1080);

  // Corner 8-point brass marks
  drawEightPointStar(ctx, 828, 92, 22, 11, '#b4883e', 2);

  ctx.fillStyle = '#14171a';
  ctx.font = '800 50px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Abdelrahman Ghanem', 72, 124);

  ctx.fillStyle = '#0f6853';
  ctx.font = '700 23px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('UI/UX Designer — Arabic (RTL) & MENA Products', 72, 166);

  ctx.fillStyle = '#4f483e';
  ctx.font = '600 18px "JetBrains Mono", monospace';
  ctx.fillText('Cairo, Egypt · abdoghanem.ux@gmail.com · +201010096256', 72, 206);

  const drawHeader = (label: string, y: number) => {
    ctx.fillStyle = '#a87c38';
    ctx.font = '700 18px "JetBrains Mono", monospace';
    ctx.fillText(label, 72, y);
    ctx.fillStyle = 'rgba(168,124,56,0.35)';
    ctx.fillRect(72, y + 12, 756, 2);
  };

  drawHeader('SUMMARY', 274);
  ctx.fillStyle = '#25211c';
  ctx.font = '500 22px "Plus Jakarta Sans", sans-serif';
  wrapText(
    ctx,
    'UI/UX Designer with 2+ years of hands-on experience in mobile and web products for MENA markets. Currently designing Bench HR — a multi-module Arabic RTL HR & payroll SaaS trusted by 100+ companies in Saudi Arabia.',
    72,
    324,
    756,
    32,
    4
  );

  drawHeader('EXPERIENCE', 480);
  ctx.fillStyle = '#14171a';
  ctx.font = '700 25px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('UI/UX Designer — Bench HR (Riyadh, Remote)', 72, 534);
  ctx.fillStyle = '#0f6853';
  ctx.font = '600 19px "JetBrains Mono", monospace';
  ctx.fillText('Mar 2025 – Present · bench.sa · 100+ Saudi Companies', 72, 566);
  ctx.fillStyle = '#3c362e';
  ctx.font = '500 20px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('– Led system-wide redesign & 164-component RTL/LTR design system.', 72, 608);
  ctx.fillText('– Attendance, time-off, payslips, sentiments & recognition modules.', 72, 642);

  ctx.fillStyle = '#14171a';
  ctx.font = '700 24px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('UI/UX Designer (Contract) — Ragea Fady Software', 72, 706);
  ctx.fillStyle = '#6e6559';
  ctx.font = '600 19px "JetBrains Mono", monospace';
  ctx.fillText('Jan 2025 – Mar 2025 · 50+ Screens · Component Library & QA', 72, 738);

  drawHeader('EDUCATION & CREDENTIALS', 816);
  ctx.fillStyle = '#14171a';
  ctx.font = '700 23px "Plus Jakarta Sans", sans-serif';
  ctx.fillText("Bachelor's Degree in Management Information Systems (MIS)", 72, 868);
  ctx.fillStyle = '#4f483e';
  ctx.font = '500 19px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Institute of Management Information Systems · 2019 – 2023', 72, 898);

  ctx.fillStyle = '#14171a';
  ctx.font = '700 23px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Google UX Design Professional Certificate (Verified)', 72, 952);
  ctx.fillStyle = '#4f483e';
  ctx.font = '500 19px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Coursera (Google) · May 2024 – December 2024', 72, 982);

  drawHeader('TOOLS & AI WORKFLOW', 1054);
  ctx.fillStyle = '#14171a';
  ctx.font = '600 20px "JetBrains Mono", monospace';
  ctx.fillText('Figma · FigJam · Photoshop · ChatGPT · Claude Code · Gemini', 72, 1102);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * 10. BESPOKE OTTOMAN ROYAL INVITATION CONTACT ARTWORK (Station 10 — Completely Redesigned!)
 *     Features a radiant 12-point Islamic brass compass star, AG monogram, emerald-obsidian ground,
 *     and refined architectural channel typography.
 */
export function createContactPosterTexture(lang: Lang): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1240;
  canvas.height = 1000;
  const ctx = canvas.getContext('2d')!;
  const isAr = lang === 'ar';

  // Deep Ottoman Emerald-Obsidian architectural ground with soft warm brass zenith halo
  const bgGrad = ctx.createRadialGradient(620, 260, 40, 620, 500, 780);
  bgGrad.addColorStop(0, '#173830');
  bgGrad.addColorStop(0.52, '#0e221e');
  bgGrad.addColorStop(1, '#091412');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, 1240, 1000);

  // Subtle carved girih geometric pattern across background
  drawGirihPattern(ctx, 36, 36, 1168, 928, 116, 'rgba(224, 180, 103, 0.08)', 1.5);

  // Double antique gold architectural border + inner pointed arch frame
  ctx.strokeStyle = '#e0b467';
  ctx.lineWidth = 4;
  ctx.strokeRect(36, 36, 1168, 928);
  ctx.strokeStyle = 'rgba(224, 180, 103, 0.34)';
  ctx.lineWidth = 1.6;
  ctx.strokeRect(54, 54, 1132, 892);

  // Four corner 8-point brass stars
  [
    [88, 88],
    [1152, 88],
    [88, 912],
    [1152, 912],
  ].forEach(([cx, cy]) => {
    drawEightPointStar(ctx, cx, cy, 20, 10, '#e0b467', 2);
  });

  // Hero Central 12-Point Brass Star Rosette + AG Monogram
  drawTwelvePointRosette(
    ctx,
    620,
    258,
    132,
    'rgba(224, 180, 103, 0.45)',
    '#e4b96c',
    2.4
  );
  ctx.beginPath();
  ctx.arc(620, 258, 56, 0, Math.PI * 2);
  ctx.fillStyle = '#0e221e';
  ctx.fill();
  ctx.strokeStyle = '#e4b96c';
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.fillStyle = '#f6f0e4';
  ctx.font = '800 38px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('AG', 620, 272);

  // Center Editorial Invitation Headline
  ctx.direction = isAr ? 'rtl' : 'ltr';
  ctx.fillStyle = '#e4b96c';
  ctx.font = `700 22px ${isAr ? '"IBM Plex Sans Arabic"' : '"JetBrains Mono"'}, monospace`;
  ctx.fillText(
    isAr ? 'مكتب التصميم · تواصل ومشاريع مختارة' : 'PRIVATE COMMISSION · DIRECT CHANNELS',
    620,
    448
  );

  ctx.fillStyle = '#faf5ea';
  ctx.font = `800 58px ${isAr ? '"IBM Plex Sans Arabic"' : '"Plus Jakarta Sans"'}, sans-serif`;
  ctx.fillText(
    isAr ? 'خلّينا نبني منتج استثنائي' : 'Let’s craft something lasting',
    620,
    528
  );

  // Brass architectural rule with center diamond
  ctx.strokeStyle = 'rgba(224, 180, 103, 0.4)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(150, 588);
  ctx.lineTo(590, 588);
  ctx.moveTo(650, 588);
  ctx.lineTo(1090, 588);
  ctx.stroke();
  drawEightPointStar(ctx, 620, 588, 14, 7, '#e4b96c', 2, '#e4b96c');

  // Symmetrical 2-Column Direct Contact Plate
  ctx.direction = 'ltr';
  ctx.textAlign = 'center';

  // Left plate: Email
  ctx.fillStyle = 'rgba(255, 255, 255, 0.045)';
  ctx.fillRect(110, 636, 485, 134);
  ctx.strokeStyle = 'rgba(224, 180, 103, 0.28)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(110, 636, 485, 134);

  ctx.fillStyle = '#e4b96c';
  ctx.font = '700 18px "JetBrains Mono", monospace';
  ctx.fillText('DIRECT EMAIL', 352, 682);
  ctx.fillStyle = '#ffffff';
  ctx.font = '700 26px "JetBrains Mono", monospace';
  ctx.fillText('abdoghanem.ux@gmail.com', 352, 728);

  // Right plate: WhatsApp / Phone
  ctx.fillStyle = 'rgba(255, 255, 255, 0.045)';
  ctx.fillRect(645, 636, 485, 134);
  ctx.strokeStyle = 'rgba(224, 180, 103, 0.28)';
  ctx.strokeRect(645, 636, 485, 134);

  ctx.fillStyle = '#e4b96c';
  ctx.font = '700 18px "JetBrains Mono", monospace';
  ctx.fillText('WHATSAPP & PHONE', 888, 682);
  ctx.fillStyle = '#ffffff';
  ctx.font = '700 27px "JetBrains Mono", monospace';
  ctx.fillText('+20 101 009 6256', 888, 728);

  // Bottom unified social coordinates strip
  ctx.fillStyle = '#c5d4ce';
  ctx.font = '600 21px "JetBrains Mono", monospace';
  ctx.fillText(
    'behance.net/b0da  ·  linkedin.com/in/b0da  ·  github.com/b0da-ux',
    620,
    842
  );
  ctx.fillStyle = '#e4b96c';
  ctx.font = '600 19px "JetBrains Mono", monospace';
  ctx.fillText(
    'instagram.com/abdoghanem.ph  ·  facebook.com/3bdo.ph1',
    620,
    884
  );

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
