import { toFaDigits } from '../data/brand';
import { MENU_CATEGORIES, MENU_THEMES, MenuPriceMap, MenuTheme } from '../data/menu';
import { loadParsedMask, renderMaskToCanvas } from '../components/MaskedLogo';

const A4_WIDTH = 2480;
const A4_HEIGHT = 3508;
const A4_PDF_WIDTH_PT = 595.28; // 210 mm
const A4_PDF_HEIGHT_PT = 841.89; // 297 mm
const MENU_FOOTER_LOGO_SRC = '/assets/aistudio/reval-logo-cherry-bg_1__be5507e0.png';

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
): void {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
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
 * Renders the Reval Cafe paper menu at true A4 300 DPI (2480x3508px)
 * with exact symmetrical 14 mm top (MENU ink) and bottom (footer pill) margins,
 * and descender-aware standard spacing between category headings and divider rules.
 */
async function renderMenuCanvas(
  prices: MenuPriceMap,
  theme: MenuTheme,
  opaqueWhiteBackdrop: boolean
): Promise<HTMLCanvasElement> {
  if (document.fonts?.ready) {
    try {
      await Promise.all([
        document.fonts.load('800 400px "Barlow Condensed"'),
        document.fonts.load('700 85px "Ordibehesht"'),
        document.fonts.load('400 60px "Ordibehesht"'),
        document.fonts.load('400 60px "Lalezar"'),
        document.fonts.ready,
      ]);
    } catch {
      await document.fonts.ready;
    }
  }

  const canvas = document.createElement('canvas');
  canvas.width = A4_WIDTH;
  canvas.height = A4_HEIGHT;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas context unavailable');

  if (opaqueWhiteBackdrop) {
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, A4_WIDTH, A4_HEIGHT);
  } else {
    ctx.clearRect(0, 0, A4_WIDTH, A4_HEIGHT);
  }

  // Rounded paper sheet with whisper-subtle border
  const paperInset = 4;
  const paperRadius = 83; // ~7 mm
  ctx.save();
  drawRoundedRect(
    ctx,
    paperInset,
    paperInset,
    A4_WIDTH - paperInset * 2,
    A4_HEIGHT - paperInset * 2,
    paperRadius
  );
  ctx.fillStyle = theme.paperHex;
  ctx.fill();
  ctx.strokeStyle = theme.borderRgba;
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.clip();

  // Exact A4 print margins @ 300 DPI (1 mm = 11.811 px, 1 pt = 4.167 px)
  const marginX = 189; // 16 mm left & right
  const edgeMarginY = 165; // 14 mm exact top (MENU ink) & bottom (footer pill)
  const contentW = A4_WIDTH - marginX * 2; // 178 mm (2102 px)
  const colGap = 165; // 14 mm column gutter
  const colW = (contentW - colGap) / 2; // 82 mm (968.5 px)

  // Giant bold condensed English "MENU" wordmark positioned so its top ink edge sits at exact edgeMarginY
  ctx.save();
  ctx.direction = 'ltr';
  ctx.fillStyle = theme.primaryHex;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  const baseSize = 760;
  ctx.font = `800 ${baseSize}px "Barlow Condensed", "Impact", sans-serif`;
  const measuredBaseW = ctx.measureText('MENU').width || baseSize * 2.1;
  const targetSize = Math.round(baseSize * ((contentW * 0.94) / measuredBaseW));
  ctx.font = `800 ${targetSize}px "Barlow Condensed", "Impact", sans-serif`;
  const menuMetrics = ctx.measureText('MENU');
  const menuAscent = Math.round(menuMetrics.actualBoundingBoxAscent || targetSize * 0.7);
  const menuDescent = Math.round(menuMetrics.actualBoundingBoxDescent || 0);
  const menuBaselineY = edgeMarginY + menuAscent;
  ctx.fillText('MENU', A4_WIDTH / 2, menuBaselineY);
  ctx.restore();

  // Compact rounded primary-color pill anchored at exact same bottom margin (edgeMarginY = 14 mm)
  const faFontFamily = '"Ordibehesht", "Lalezar", "Vazirmatn", sans-serif';
  const mask = await loadParsedMask(MENU_FOOTER_LOGO_SRC);
  const logoCanvas = renderMaskToCanvas(mask, theme.onPrimaryHex);

  const logoDrawH = 190; // 16.1 mm
  const logoDrawW = Math.round(logoDrawH * (logoCanvas.width / logoCanvas.height));

  const lineTop = 'با کافه روال';
  const lineBottom = 'همه چی رواله';
  ctx.direction = 'rtl';
  ctx.font = `400 79px ${faFontFamily}`; // 19 pt @ 300 DPI
  const textBlockW = Math.max(
    ctx.measureText(lineTop).width,
    ctx.measureText(lineBottom).width
  );

  const gap = 88; // 7.5 mm
  const pillPadX = 100; // 8.5 mm
  const pillPadY = 53; // 4.5 mm
  const pillW = pillPadX * 2 + textBlockW + gap + logoDrawW;
  const pillH = pillPadY * 2 + logoDrawH; // 296 px (~25.1 mm)
  const pillX = (A4_WIDTH - pillW) / 2;
  const pillY = A4_HEIGHT - edgeMarginY - pillH;
  const pillRadius = 65; // 5.5 mm

  // Compute balanced column region between MENU bottom ink + 10mm and footer pill top - 11mm
  const menuBottomY = menuBaselineY + menuDescent;
  const colsTopY = menuBottomY + 118; // ~10 mm gap below MENU
  const colsBottomLimitY = pillY - 124; // ~10.5 mm gap above footer pill
  const availColsH = colsBottomLimitY - colsTopY;

  // Measure uniform heading rule offset clear of all Persian descenders
  ctx.font = `700 85px ${faFontFamily}`; // 20.5 pt
  const sampleHeadingMetrics = ctx.measureText('بر پایه قهوه سیروپ ها');
  const headingAscent = Math.round(sampleHeadingMetrics.actualBoundingBoxAscent || 62);
  const headingDescent = Math.round(sampleHeadingMetrics.actualBoundingBoxDescent || 26);
  const ruleOffsetBelowBaseline = Math.max(38, headingDescent + 18); // ~3.2 mm clear of descenders
  const firstItemOffsetBelowRule = 74; // ~6.3 mm from rule to first item baseline (visual gap ~3.4 mm)
  const headingTotalBlock = headingAscent + ruleOffsetBelowBaseline + firstItemOffsetBelowRule;

  // Distribute remaining vertical height evenly across 12 intra-category row steps and 2 section gaps
  // so both 15-item columns terminate on the exact same baseline above the footer pill.
  const totalRowAndGapH = availColsH - headingTotalBlock * 3 - 20;
  const sectionGap = Math.max(150, Math.round(totalRowAndGapH * 0.11));
  const rowHeight = Math.round((totalRowAndGapH - sectionGap * 2) / 12);
  const startHeadingBaselineY = colsTopY + headingAscent;

  const drawColumn = (column: 'right' | 'left', rightEdgeX: number) => {
    const leftEdgeX = rightEdgeX - colW;
    const cats = MENU_CATEGORIES.filter((cat) => cat.column === column);
    let y = startHeadingBaselineY;

    for (let c = 0; c < cats.length; c++) {
      const cat = cats[c];

      // Category heading — 20.5 pt (85 px @ 300 DPI)
      ctx.fillStyle = theme.primaryHex;
      ctx.textAlign = 'right';
      ctx.textBaseline = 'alphabetic';
      ctx.font = `700 85px ${faFontFamily}`;
      ctx.fillText(cat.title, rightEdgeX, y);

      // Standard descender-safe hairline divider underneath heading
      const ruleY = y + ruleOffsetBelowBaseline;
      ctx.strokeStyle = theme.dividerRgba;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(leftEdgeX, ruleY);
      ctx.lineTo(rightEdgeX, ruleY);
      ctx.stroke();

      y = ruleY + firstItemOffsetBelowRule;

      for (let i = 0; i < cat.items.length; i++) {
        const item = cat.items[i];
        const priceText = toFaDigits(prices[item.id] ?? String(item.demoPrice));

        // Item row — 14.5 pt (60 px @ 300 DPI)
        ctx.fillStyle = theme.primaryHex;
        ctx.font = `400 60px ${faFontFamily}`;

        ctx.textAlign = 'right';
        ctx.fillText(item.name, rightEdgeX, y);
        const nameW = ctx.measureText(item.name).width;

        ctx.textAlign = 'left';
        ctx.fillText(priceText, leftEdgeX, y);
        const priceW = ctx.measureText(priceText).width;

        const leaderStartX = leftEdgeX + priceW + 26;
        const leaderEndX = rightEdgeX - nameW - 26;
        if (leaderEndX > leaderStartX + 20) {
          ctx.save();
          ctx.strokeStyle = theme.dottedRgba;
          ctx.lineWidth = 3;
          ctx.setLineDash([4, 15]);
          ctx.beginPath();
          ctx.moveTo(leaderStartX, y - 12);
          ctx.lineTo(leaderEndX, y - 12);
          ctx.stroke();
          ctx.restore();
        }

        if (i < cat.items.length - 1) {
          y += rowHeight;
        }
      }

      if (c < cats.length - 1) {
        y += sectionGap + headingAscent;
      }
    }
  };

  drawColumn('right', A4_WIDTH - marginX);
  drawColumn('left', marginX + colW);

  // Draw footer pill
  drawRoundedRect(ctx, pillX, pillY, pillW, pillH, pillRadius);
  ctx.fillStyle = theme.primaryHex;
  ctx.fill();

  const logoX = pillX + pillPadX;
  const logoY = pillY + pillPadY;
  const centerY = pillY + pillH / 2;
  const textCenterX = pillX + pillPadX + logoDrawW + gap + textBlockW / 2;

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(logoCanvas, logoX, logoY, logoDrawW, logoDrawH);

  ctx.fillStyle = theme.onPrimaryHex;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `400 79px ${faFontFamily}`;
  ctx.fillText(lineTop, textCenterX, centerY - 46);
  ctx.fillText(lineBottom, textCenterX, centerY + 50);

  ctx.restore();
  return canvas;
}

/**
 * Downloads the selected menu paper as a 300 DPI A4 PNG with transparent rounded corners.
 */
export async function downloadMenuA4Png(
  prices: MenuPriceMap,
  theme: MenuTheme = MENU_THEMES[0]
): Promise<void> {
  const canvas = await renderMenuCanvas(prices, theme, false);
  await new Promise<void>((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (!blob) {
        reject(new Error('Menu PNG export failed'));
        return;
      }
      triggerBlobDownload(blob, theme.filename);
      resolve();
    }, 'image/png');
  });
}

/**
 * Wraps a 300 DPI A4 JPEG byte stream inside a minimal spec-compliant PDF 1.4 file
 * sized strictly to ISO A4 (210 x 297 mm / 595.28 x 841.89 pt) so printing never fails
 * or drops embedded Persian fonts in print shops or browser iframes.
 */
function buildA4PdfBlobFromJpeg(
  jpegBytes: Uint8Array,
  imgWidth: number,
  imgHeight: number
): Blob {
  const encoder = new TextEncoder();
  const chunks: Uint8Array[] = [];
  const offsets: number[] = [0];
  let cursor = 0;

  const pushBytes = (bytes: Uint8Array) => {
    chunks.push(bytes);
    cursor += bytes.byteLength;
  };
  const pushStr = (text: string) => pushBytes(encoder.encode(text));

  pushStr('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');

  offsets.push(cursor);
  pushStr('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');

  offsets.push(cursor);
  pushStr('2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n');

  offsets.push(cursor);
  pushStr(
    `3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${A4_PDF_WIDTH_PT} ${A4_PDF_HEIGHT_PT}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>\nendobj\n`
  );

  offsets.push(cursor);
  pushStr(
    `4 0 obj\n<< /Type /XObject /Subtype /Image /Width ${imgWidth} /Height ${imgHeight} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpegBytes.byteLength} >>\nstream\n`
  );
  pushBytes(jpegBytes);
  pushStr('\nendstream\nendobj\n');

  const contentStream = `q\n${A4_PDF_WIDTH_PT} 0 0 ${A4_PDF_HEIGHT_PT} 0 0 cm\n/Im0 Do\nQ\n`;
  const contentBytes = encoder.encode(contentStream);
  offsets.push(cursor);
  pushStr(`5 0 obj\n<< /Length ${contentBytes.byteLength} >>\nstream\n`);
  pushBytes(contentBytes);
  pushStr('endstream\nendobj\n');

  const xrefOffset = cursor;
  pushStr(`xref\n0 ${offsets.length}\n0000000000 65535 f \n`);
  for (let i = 1; i < offsets.length; i++) {
    pushStr(`${String(offsets[i]).padStart(10, '0')} 00000 n \n`);
  }

  pushStr(
    `trailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`
  );

  return new Blob(chunks as BlobPart[], { type: 'application/pdf' });
}

/**
 * Downloads the selected menu paper as a print-ready true A4 PDF file (300 DPI).
 */
export async function downloadMenuA4Pdf(
  prices: MenuPriceMap,
  theme: MenuTheme = MENU_THEMES[0]
): Promise<void> {
  const canvas = await renderMenuCanvas(prices, theme, true);
  const jpegBlob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) reject(new Error('Menu JPEG encoding failed'));
        else resolve(blob);
      },
      'image/jpeg',
      0.95
    );
  });
  const buffer = await jpegBlob.arrayBuffer();
  const pdfBlob = buildA4PdfBlobFromJpeg(
    new Uint8Array(buffer),
    A4_WIDTH,
    A4_HEIGHT
  );
  const pdfFilename = theme.filename.replace(/\.png$/i, '-print.pdf');
  triggerBlobDownload(pdfBlob, pdfFilename);
}
