import { BRAND_COLORS } from '../data/brand';
import { loadParsedMask, renderMaskToCanvas } from '../components/MaskedLogo';

interface LogoDownloadOptions {
  src: string;
  color: string;
  filename: string;
  backgroundHex?: string;
  squareSize?: number;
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
 * (transparent cutout or centered on a solid square brand canvas such as a social avatar).
 */
export async function downloadLogoPng({
  src,
  color,
  filename,
  backgroundHex,
  squareSize,
}: LogoDownloadOptions): Promise<void> {
  const mask = await loadParsedMask(src);
  const logoCanvas = renderMaskToCanvas(mask, color);

  let outputCanvas = logoCanvas;

  if (squareSize && backgroundHex) {
    outputCanvas = document.createElement('canvas');
    outputCanvas.width = squareSize;
    outputCanvas.height = squareSize;
    const ctx = outputCanvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = backgroundHex;
      ctx.fillRect(0, 0, squareSize, squareSize);

      const safePadding = squareSize * 0.14;
      const maxW = squareSize - safePadding * 2;
      const maxH = squareSize - safePadding * 2;
      const scale = Math.min(maxW / logoCanvas.width, maxH / logoCanvas.height);
      const drawW = logoCanvas.width * scale;
      const drawH = logoCanvas.height * scale;
      const offsetX = (squareSize - drawW) / 2;
      const offsetY = (squareSize - drawH) / 2;

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(logoCanvas, offsetX, offsetY, drawW, drawH);
    }
  } else if (backgroundHex) {
    outputCanvas = document.createElement('canvas');
    outputCanvas.width = logoCanvas.width + 80;
    outputCanvas.height = logoCanvas.height + 80;
    const ctx = outputCanvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = backgroundHex;
      ctx.fillRect(0, 0, outputCanvas.width, outputCanvas.height);
      ctx.drawImage(logoCanvas, 40, 40);
    }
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
    '  --reval-maroon-baseline: #470206;',
    '}',
    '',
  ];

  const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
  triggerBlobDownload(blob, 'reval-cafe-palette.txt');
}
