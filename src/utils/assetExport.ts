import { BRAND_COLORS } from '../data/brand';
import { ParsedMask, loadParsedMask, renderMaskToCanvas } from '../components/MaskedLogo';

interface LogoDownloadOptions {
  src: string;
  color: string;
  filename: string;
  backgroundHex?: string;
  squareSize?: number;
  minWidth?: number;
}

interface LogoSvgDownloadOptions {
  src: string;
  color: string;
  filename: string;
  backgroundHex?: string;
}

interface Point2D {
  x: number;
  y: number;
}

function triggerBlobDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/**
 * Generates and downloads a high-resolution PNG of the finalized masked logo
 * (transparent cutout or placed on the matching solid brand canvas).
 */
export async function downloadLogoPng({
  src,
  color,
  filename,
  backgroundHex,
  squareSize,
  minWidth,
}: LogoDownloadOptions): Promise<void> {
  const mask = await loadParsedMask(src);
  const logoCanvas = renderMaskToCanvas(mask, color);

  const scale = minWidth && logoCanvas.width < minWidth ? minWidth / logoCanvas.width : 1;
  const scaledW = Math.round(logoCanvas.width * scale);
  const scaledH = Math.round(logoCanvas.height * scale);

  let outputCanvas = document.createElement('canvas');

  if (squareSize && backgroundHex) {
    outputCanvas.width = squareSize;
    outputCanvas.height = squareSize;
    const ctx = outputCanvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = backgroundHex;
      ctx.fillRect(0, 0, squareSize, squareSize);

      const safePadding = squareSize * 0.14;
      const maxW = squareSize - safePadding * 2;
      const maxH = squareSize - safePadding * 2;
      const fitScale = Math.min(maxW / logoCanvas.width, maxH / logoCanvas.height);
      const drawW = logoCanvas.width * fitScale;
      const drawH = logoCanvas.height * fitScale;
      const offsetX = (squareSize - drawW) / 2;
      const offsetY = (squareSize - drawH) / 2;

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(logoCanvas, offsetX, offsetY, drawW, drawH);
    }
  } else if (backgroundHex) {
    const padX = Math.round(scaledW * 0.12);
    const padY = Math.round(scaledH * 0.18);
    outputCanvas.width = scaledW + padX * 2;
    outputCanvas.height = scaledH + padY * 2;
    const ctx = outputCanvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = backgroundHex;
      ctx.fillRect(0, 0, outputCanvas.width, outputCanvas.height);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(logoCanvas, padX, padY, scaledW, scaledH);
    }
  } else if (scale > 1) {
    outputCanvas.width = scaledW;
    outputCanvas.height = scaledH;
    const ctx = outputCanvas.getContext('2d');
    if (ctx) {
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(logoCanvas, 0, 0, scaledW, scaledH);
    }
  } else {
    outputCanvas = logoCanvas;
  }

  await new Promise<void>((resolve, reject) => {
    outputCanvas.toBlob((blob) => {
      if (!blob) {
        reject(new Error('PNG export failed'));
        return;
      }
      triggerBlobDownload(blob, filename);
      resolve();
    }, 'image/png');
  });
}

function interpolateIso(a: number, b: number, iso: number): number {
  const denom = b - a;
  if (Math.abs(denom) < 1e-6) return 0.5;
  return Math.max(0, Math.min(1, (iso - a) / denom));
}

function perpendicularDistance(pt: Point2D, start: Point2D, end: Point2D): number {
  const dx = end.x - start.x;
  const dy = end.y - start.y;
  const lenSq = dx * dx + dy * dy;
  if (lenSq < 1e-9) {
    return Math.hypot(pt.x - start.x, pt.y - start.y);
  }
  const t = Math.max(0, Math.min(1, ((pt.x - start.x) * dx + (pt.y - start.y) * dy) / lenSq));
  return Math.hypot(pt.x - (start.x + t * dx), pt.y - (start.y + t * dy));
}

function signedLoopArea(points: Point2D[]): number {
  let area = 0;
  for (let i = 0; i < points.length; i++) {
    const a = points[i];
    const b = points[(i + 1) % points.length];
    area += (a.x * b.y - b.x * a.y) * 0.5;
  }
  return area;
}

function simplifyClosedLoop(points: Point2D[], epsilon: number): Point2D[] {
  if (points.length <= 4) return points;

  // Split closed loop at the farthest pair so RDP keeps sharp corners intact.
  let maxDist = -1;
  let splitIdx = 1;
  const origin = points[0];
  for (let i = 1; i < points.length; i++) {
    const d = (points[i].x - origin.x) ** 2 + (points[i].y - origin.y) ** 2;
    if (d > maxDist) {
      maxDist = d;
      splitIdx = i;
    }
  }

  const rdp = (segment: Point2D[]): Point2D[] => {
    if (segment.length <= 2) return segment;
    let bestDist = -1;
    let bestIdx = 0;
    const first = segment[0];
    const last = segment[segment.length - 1];
    for (let i = 1; i < segment.length - 1; i++) {
      const d = perpendicularDistance(segment[i], first, last);
      if (d > bestDist) {
        bestDist = d;
        bestIdx = i;
      }
    }
    if (bestDist > epsilon) {
      const left = rdp(segment.slice(0, bestIdx + 1));
      const right = rdp(segment.slice(bestIdx));
      return left.slice(0, -1).concat(right);
    }
    return [first, last];
  };

  const firstHalf = rdp(points.slice(0, splitIdx + 1));
  const secondHalf = rdp(points.slice(splitIdx).concat([origin]));
  const combined = firstHalf.slice(0, -1).concat(secondHalf.slice(0, -1));
  return combined.length >= 3 ? combined : points;
}

/**
 * Traces the monochrome logo mask using sub-pixel marching squares and RDP simplification
 * to produce clean, closed, plotter-ready vector SVG paths for glass stickers and shop signs.
 */
function traceMaskToSvgPaths(mask: ParsedMask, iso = 128): string[] {
  const pw = mask.width + 2;
  const ph = mask.height + 2;
  const padded = new Uint8Array(pw * ph);

  for (let y = 0; y < mask.height; y++) {
    padded.set(
      mask.alpha.subarray(y * mask.width, (y + 1) * mask.width),
      (y + 1) * pw + 1
    );
  }

  const edgePoints = new Map<string, Point2D>();
  const outgoing = new Map<string, string[]>();

  const getHKey = (x: number, y: number) => `h:${x}:${y}`;
  const getVKey = (x: number, y: number) => `v:${x}:${y}`;

  const addSegment = (fromKey: string, toKey: string, fromPt: Point2D, toPt: Point2D) => {
    if (!edgePoints.has(fromKey)) edgePoints.set(fromKey, fromPt);
    if (!edgePoints.has(toKey)) edgePoints.set(toKey, toPt);
    const list = outgoing.get(fromKey);
    if (list) {
      list.push(toKey);
    } else {
      outgoing.set(fromKey, [toKey]);
    }
  };

  for (let y = 0; y < ph - 1; y++) {
    for (let x = 0; x < pw - 1; x++) {
      const aTL = padded[y * pw + x];
      const aTR = padded[y * pw + x + 1];
      const aBR = padded[(y + 1) * pw + x + 1];
      const aBL = padded[(y + 1) * pw + x];

      const code =
        (aTL >= iso ? 8 : 0) |
        (aTR >= iso ? 4 : 0) |
        (aBR >= iso ? 2 : 0) |
        (aBL >= iso ? 1 : 0);

      if (code === 0 || code === 15) continue;

      const topKey = getHKey(x, y);
      const rightKey = getVKey(x + 1, y);
      const bottomKey = getHKey(x, y + 1);
      const leftKey = getVKey(x, y);

      const topPt = (): Point2D => ({ x: x + interpolateIso(aTL, aTR, iso) - 1, y: y - 1 });
      const rightPt = (): Point2D => ({ x: x, y: y + interpolateIso(aTR, aBR, iso) - 1 });
      const bottomPt = (): Point2D => ({ x: x + interpolateIso(aBL, aBR, iso) - 1, y: y });
      const leftPt = (): Point2D => ({ x: x - 1, y: y + interpolateIso(aTL, aBL, iso) - 1 });

      const connect = (from: 't' | 'r' | 'b' | 'l', to: 't' | 'r' | 'b' | 'l') => {
        const keyOf = (e: 't' | 'r' | 'b' | 'l') =>
          e === 't' ? topKey : e === 'r' ? rightKey : e === 'b' ? bottomKey : leftKey;
        const ptOf = (e: 't' | 'r' | 'b' | 'l') =>
          e === 't' ? topPt() : e === 'r' ? rightPt() : e === 'b' ? bottomPt() : leftPt();
        addSegment(keyOf(from), keyOf(to), ptOf(from), ptOf(to));
      };

      switch (code) {
        case 1:
          connect('l', 'b');
          break;
        case 2:
          connect('b', 'r');
          break;
        case 3:
          connect('l', 'r');
          break;
        case 4:
          connect('r', 't');
          break;
        case 5: {
          const center = (aTL + aTR + aBR + aBL) * 0.25;
          if (center >= iso) {
            connect('l', 't');
            connect('r', 'b');
          } else {
            connect('r', 't');
            connect('l', 'b');
          }
          break;
        }
        case 6:
          connect('b', 't');
          break;
        case 7:
          connect('l', 't');
          break;
        case 8:
          connect('t', 'l');
          break;
        case 9:
          connect('t', 'b');
          break;
        case 10: {
          const center = (aTL + aTR + aBR + aBL) * 0.25;
          if (center >= iso) {
            connect('t', 'r');
            connect('b', 'l');
          } else {
            connect('t', 'l');
            connect('b', 'r');
          }
          break;
        }
        case 11:
          connect('t', 'r');
          break;
        case 12:
          connect('r', 'l');
          break;
        case 13:
          connect('r', 'b');
          break;
        case 14:
          connect('b', 'l');
          break;
      }
    }
  }

  const paths: string[] = [];

  for (const [startKey, startTargets] of outgoing.entries()) {
    while (startTargets.length > 0) {
      const loop: Point2D[] = [];
      let currentKey = startKey;
      let guard = 0;

      while (guard++ < 250000) {
        const pt = edgePoints.get(currentKey);
        if (pt) loop.push(pt);
        const nextList = outgoing.get(currentKey);
        if (!nextList || nextList.length === 0) break;
        const nextKey = nextList.pop() as string;
        if (nextKey === startKey) break;
        currentKey = nextKey;
      }

      if (loop.length < 4) continue;
      if (Math.abs(signedLoopArea(loop)) < 4) continue;

      const simplified = simplifyClosedLoop(loop, 0.45);
      if (simplified.length < 3) continue;

      const fmt = (n: number) => n.toFixed(1).replace(/\.0$/, '');
      const commands = simplified.map(
        (p, idx) => `${idx === 0 ? 'M' : 'L'}${fmt(p.x)} ${fmt(p.y)}`
      );
      paths.push(`${commands.join(' ')} Z`);
    }
  }

  return paths;
}

/**
 * Generates and downloads a pure vector SVG file (no embedded raster image),
 * ideal for vinyl glass stickers, CNC/plotter cutting, and large-format shop signage.
 */
export async function downloadLogoSvg({
  src,
  color,
  filename,
  backgroundHex,
}: LogoSvgDownloadOptions): Promise<void> {
  const mask = await loadParsedMask(src);
  const paths = traceMaskToSvgPaths(mask, 128);
  const padX = backgroundHex ? Math.round(mask.width * 0.12) : 0;
  const padY = backgroundHex ? Math.round(mask.height * 0.18) : 0;
  const viewW = mask.width + padX * 2;
  const viewH = mask.height + padY * 2;

  const lines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${viewW} ${viewH}" width="${viewW}" height="${viewH}" shape-rendering="geometricPrecision">`,
  ];

  if (backgroundHex) {
    lines.push(
      `  <rect id="background" x="0" y="0" width="${viewW}" height="${viewH}" fill="${backgroundHex}" />`
    );
    lines.push(
      `  <g id="reval-logo-mark" transform="translate(${padX}, ${padY})">`,
      `    <path fill="${color}" fill-rule="evenodd" d="${paths.join(' ')}" />`,
      '  </g>'
    );
  } else {
    lines.push(
      `  <path id="reval-logo-mark" fill="${color}" fill-rule="evenodd" d="${paths.join(' ')}" />`
    );
  }

  lines.push('</svg>', '');

  const blob = new Blob([lines.join('\n')], { type: 'image/svg+xml;charset=utf-8' });
  triggerBlobDownload(blob, filename);
}

/**
 * Generates and downloads a structured plain-text brand color specification sheet
 * ready to share with print shops, signage contractors, and embroidery workshops.
 */
export function downloadColorPaletteSheet(): void {
  const lines = [
    'Reval Cafe (کافه روال) — Brand Color Specification Sheet',
    '======================================================',
    '',
    ...BRAND_COLORS.flatMap((token) => [
      `${token.name} (${token.role})`,
      `  HEX:      ${token.hex}`,
      `  RGB:      ${token.rgb}`,
      `  Contrast: ${token.contrastLabel}`,
      `  Usage:    ${token.note}`,
      '',
    ]),
    'CSS Custom Properties:',
    '----------------------',
    ':root {',
    '  --reval-cherry: #6B0F1A;',
    '  --reval-paper: #FBF9F5;',
    '  --reval-limestone: #F2EDE6;',
    '  --reval-charcoal: #1C1917;',
    '}',
    '',
  ];

  const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
  triggerBlobDownload(blob, 'reval-cafe-palette.txt');
}
