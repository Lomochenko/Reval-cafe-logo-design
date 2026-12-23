import { useEffect, useState } from 'react';

interface MaskedLogoProps {
  src: string;
  alt: string;
  color?: string;
  className?: string;
  onDarkFallback?: boolean;
}

interface ParsedMask {
  width: number;
  height: number;
  alpha: Uint8ClampedArray;
}

const maskPromiseCache = new Map<string, Promise<ParsedMask>>();
const tintedUrlCache = new Map<string, string>();

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean;
  const num = parseInt(full, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function loadParsedMask(src: string): Promise<ParsedMask> {
  const existing = maskPromiseCache.get(src);
  if (existing) return existing;

  const promise = new Promise<ParsedMask>((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const w = img.naturalWidth || img.width;
        const h = img.naturalHeight || img.height;
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas context unavailable'));
          return;
        }
        ctx.drawImage(img, 0, 0);
        const imageData = ctx.getImageData(0, 0, w, h);
        const data = imageData.data;

        // Sample corner pixel to establish background maroon floor accurately.
        const bgR = data[0];
        const bgG = data[1];
        const bgB = data[2];

        const rawAlpha = new Uint8ClampedArray(w * h);
        let minX = w;
        let minY = h;
        let maxX = 0;
        let maxY = 0;

        for (let y = 0; y < h; y++) {
          for (let x = 0; x < w; x++) {
            const idx = y * w + x;
            const p = idx * 4;
            const r = data[p];
            const g = data[p + 1];
            const b = data[p + 2];

            // Compute normalized ramp from exact corner maroon -> pure white.
            const tR = (r - bgR) / Math.max(1, 255 - bgR);
            const tG = (g - bgG) / Math.max(1, 255 - bgG);
            const tB = (b - bgB) / Math.max(1, 255 - bgB);
            const t = Math.max(0, Math.min(1, tR * 0.25 + tG * 0.4 + tB * 0.35));

            // Light noise gate to keep the background crisp & anti-aliased edges smooth.
            const alphaVal = t < 0.06 ? 0 : t > 0.94 ? 255 : Math.round(((t - 0.06) / 0.88) * 255);
            rawAlpha[idx] = alphaVal;

            if (alphaVal > 24) {
              if (x < minX) minX = x;
              if (y < minY) minY = y;
              if (x > maxX) maxX = x;
              if (y > maxY) maxY = y;
            }
          }
        }

        if (maxX <= minX || maxY <= minY) {
          resolve({ width: w, height: h, alpha: rawAlpha });
          return;
        }

        // Add subtle balanced padding around cropped logo bounds.
        const pad = 16;
        const cropX = Math.max(0, minX - pad);
        const cropY = Math.max(0, minY - pad);
        const cropW = Math.min(w - cropX, maxX - minX + 1 + pad * 2);
        const cropH = Math.min(h - cropY, maxY - minY + 1 + pad * 2);

        const cropped = new Uint8ClampedArray(cropW * cropH);
        for (let y = 0; y < cropH; y++) {
          const srcStart = (cropY + y) * w + cropX;
          cropped.set(rawAlpha.subarray(srcStart, srcStart + cropW), y * cropW);
        }

        resolve({ width: cropW, height: cropH, alpha: cropped });
      } catch (err) {
        reject(err);
      }
    };
    img.onerror = (err) => reject(err);
    img.src = src;
  });

  maskPromiseCache.set(src, promise);
  return promise;
}

function renderTintedDataUrl(mask: ParsedMask, hexColor: string): string {
  const [r, g, b] = hexToRgb(hexColor);
  const canvas = document.createElement('canvas');
  canvas.width = mask.width;
  canvas.height = mask.height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  const imgData = ctx.createImageData(mask.width, mask.height);
  const out = imgData.data;
  const alpha = mask.alpha;
  for (let i = 0; i < alpha.length; i++) {
    const p = i * 4;
    out[p] = r;
    out[p + 1] = g;
    out[p + 2] = b;
    out[p + 3] = alpha[i];
  }
  ctx.putImageData(imgData, 0, 0);
  return canvas.toDataURL('image/png');
}

/**
 * Extracts a crisp, cropped monochrome alpha mask directly from the original
 * attached PNG logo so it renders accurately on any surface without box edges.
 */
export function MaskedLogo({
  src,
  alt,
  color = '#FFFFFF',
  className = 'w-full h-full object-contain',
  onDarkFallback = true,
}: MaskedLogoProps) {
  const cacheKey = `${src}::${color.toUpperCase()}`;
  const [dataUrl, setDataUrl] = useState<string | null>(() => tintedUrlCache.get(cacheKey) ?? null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    const cached = tintedUrlCache.get(cacheKey);
    if (cached) {
      setDataUrl(cached);
      setFailed(false);
      return;
    }

    loadParsedMask(src)
      .then((mask) => {
        if (!active) return;
        const rendered = renderTintedDataUrl(mask, color);
        if (rendered) {
          tintedUrlCache.set(cacheKey, rendered);
          setDataUrl(rendered);
          setFailed(false);
        } else {
          setFailed(true);
        }
      })
      .catch(() => {
        if (active) setFailed(true);
      });

    return () => {
      active = false;
    };
  }, [src, color, cacheKey]);

  if (dataUrl) {
    return (
      <img
        src={dataUrl}
        alt={alt}
        referrerPolicy="no-referrer"
        className={`select-none ${className}`}
        draggable={false}
      />
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      className={`select-none ${onDarkFallback && !failed ? 'mix-blend-lighten' : ''} ${className}`}
      draggable={false}
    />
  );
}
