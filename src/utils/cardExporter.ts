import { DiaryEntry } from '../types/diary';

function wrapKoreanLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number
): string[] {
  const paragraphs = text.split('\n');
  const lines: string[] = [];

  for (const para of paragraphs) {
    if (!para.trim()) {
      if (lines.length > 0 && lines.length < maxLines) {
        lines.push('');
      }
      continue;
    }

    let current = '';
    for (const char of Array.from(para)) {
      const test = current + char;
      if (ctx.measureText(test).width > maxWidth && current.length > 0) {
        lines.push(current);
        current = char === ' ' ? '' : char;
        if (lines.length >= maxLines) break;
      } else {
        current = test;
      }
    }
    if (lines.length >= maxLines) break;
    if (current) {
      lines.push(current);
    }
    if (lines.length >= maxLines) break;
  }

  if (lines.length === maxLines && text.length > lines.join('').length) {
    const last = lines[maxLines - 1];
    lines[maxLines - 1] = last.slice(0, Math.max(0, last.length - 1)) + '…';
  }

  return lines;
}

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

export async function downloadKeepsakeCard(entry: DiaryEntry): Promise<void> {
  const width = 1200;
  const height = 1500;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Background paper
  ctx.fillStyle = '#F7F7F5';
  ctx.fillRect(0, 0, width, height);

  // Inner editorial card surface
  const pad = 72;
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(pad, pad, width - pad * 2, height - pad * 2);
  ctx.strokeStyle = '#E4E4DE';
  ctx.lineWidth = 2;
  ctx.strokeRect(pad, pad, width - pad * 2, height - pad * 2);

  const innerX = pad + 72;
  const innerWidth = width - (pad + 72) * 2;
  let cursorY = pad + 84;

  // Top metadata line
  ctx.fillStyle = '#575753';
  ctx.font = '500 22px "JetBrains Mono", "Noto Sans KR", monospace';
  const formattedDate = entry.date.replace(/-/g, '.');
  ctx.fillText(`${formattedDate}  ·  ${entry.emotion}  ·  ${entry.atmosphere}`, innerX, cursorY);

  // Small ink seal stamp on top right
  const stampX = width - pad - 156;
  const stampY = pad + 56;
  ctx.strokeStyle = '#1E3A5F';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(stampX, stampY, 84, 42);
  ctx.fillStyle = '#1E3A5F';
  ctx.font = '700 20px "Gowun Batang", serif';
  ctx.fillText('여운', stampX + 22, stampY + 28);

  cursorY += 34;

  // Hairline divider
  ctx.strokeStyle = '#EAEAE4';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(innerX, cursorY);
  ctx.lineTo(innerX + innerWidth, cursorY);
  ctx.stroke();

  cursorY += 56;

  // Optional photograph
  if (entry.imageUrl) {
    const img = await loadImage(entry.imageUrl);
    if (img) {
      const imgH = 380;
      const imgRatio = img.width / img.height;
      const boxRatio = innerWidth / imgH;

      let sx = 0;
      let sy = 0;
      let sw = img.width;
      let sh = img.height;

      if (imgRatio > boxRatio) {
        sw = img.height * boxRatio;
        sx = (img.width - sw) / 2;
      } else {
        sh = img.width / boxRatio;
        sy = (img.height - sh) / 2;
      }

      ctx.drawImage(img, sx, sy, sw, sh, innerX, cursorY, innerWidth, imgH);
      cursorY += imgH + 54;
    }
  }

  // Entry title
  ctx.fillStyle = '#18181B';
  ctx.font = '700 40px "Gowun Batang", Georgia, serif';
  const titleLines = wrapKoreanLines(ctx, entry.title, innerWidth, 2);
  for (const line of titleLines) {
    ctx.fillText(line, innerX, cursorY);
    cursorY += 54;
  }

  cursorY += 18;

  // Entry body
  ctx.fillStyle = '#3F3F46';
  ctx.font = '400 27px "Gowun Batang", Georgia, serif';
  const maxBodyLines = entry.imageUrl ? 9 : 16;
  const bodyLines = wrapKoreanLines(ctx, entry.content, innerWidth, maxBodyLines);
  for (const line of bodyLines) {
    ctx.fillText(line, innerX, cursorY);
    cursorY += 46;
  }

  // Bottom reflection quote anchored near card bottom
  const footerTop = height - pad - 210;
  ctx.strokeStyle = '#EAEAE4';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(innerX, footerTop);
  ctx.lineTo(innerX + innerWidth, footerTop);
  ctx.stroke();

  ctx.fillStyle = '#1E3A5F';
  ctx.font = '600 20px "Noto Sans KR", sans-serif';
  ctx.fillText('오늘의 마음 답장', innerX, footerTop + 48);

  ctx.fillStyle = '#27272A';
  ctx.font = '400 25px "Gowun Batang", Georgia, serif';
  const quoteLines = wrapKoreanLines(ctx, `“${entry.reflection.poeticQuote}”`, innerWidth, 2);
  let qY = footerTop + 92;
  for (const qLine of quoteLines) {
    ctx.fillText(qLine, innerX, qY);
    qY += 38;
  }

  ctx.fillStyle = '#71717A';
  ctx.font = '400 18px "Noto Sans KR", sans-serif';
  ctx.fillText('여운 — 오늘의 감동 일기', innerX, height - pad - 34);

  const link = document.createElement('a');
  link.download = `여운_기억카드_${entry.date}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}
