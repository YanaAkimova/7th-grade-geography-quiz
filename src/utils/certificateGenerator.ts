export type CertificateTheme = 'cosmic' | 'ivory';

export interface CertificateData {
  recipientName: string;
  rankTitle: string;
  score: number;
  totalQuestions: number;
  percentage: number;
  bestStreak: number;
  elapsedTimeText: string;
  topDomain: string;
  dateText: string;
  certificateId: string;
  theme: CertificateTheme;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function wrapCenteredText(
  ctx: CanvasRenderingContext2D,
  text: string,
  cx: number,
  startY: number,
  maxWidth: number,
  lineHeight: number
) {
  const words = text.split(' ');
  let line = '';
  let y = startY;
  for (let i = 0; i < words.length; i++) {
    const testLine = line ? `${line} ${words[i]}` : words[i];
    if (ctx.measureText(testLine).width > maxWidth && line) {
      ctx.fillText(line, cx, y);
      line = words[i];
      y += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line) {
    ctx.fillText(line, cx, y);
  }
}

export async function renderCertificateCanvas(
  data: CertificateData
): Promise<HTMLCanvasElement> {
  if (typeof document !== 'undefined' && document.fonts?.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed with fallback fonts
    }
  }

  const W = 2400;
  const H = 1700;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Could not initialize 2D canvas context');
  }

  const isCosmic = data.theme === 'cosmic';

  // Palette
  const palette = isCosmic
    ? {
        bgStart: '#0b1838',
        bgMid: '#071026',
        bgEnd: '#040814',
        outerBorder: '#d4af37',
        innerBorder: 'rgba(56, 189, 248, 0.5)',
        cornerAccent: '#fbbf24',
        watermark: 'rgba(56, 189, 248, 0.065)',
        kicker: '#7dd3fc',
        title: '#ffffff',
        subtitleBg: 'rgba(14, 165, 233, 0.16)',
        subtitleBorder: 'rgba(56, 189, 248, 0.45)',
        subtitleText: '#bae6fd',
        label: '#94a3b8',
        nameColor: '#fef08a',
        nameLine: '#d4af37',
        body: '#cbd5e1',
        rankBg: 'rgba(245, 158, 11, 0.16)',
        rankBorder: 'rgba(251, 191, 36, 0.65)',
        rankText: '#fde68a',
        cardBg: 'rgba(15, 23, 42, 0.72)',
        cardBorder: 'rgba(148, 163, 184, 0.25)',
        cardLabel: '#94a3b8',
        cardValue: '#f8fafc',
        sealOuter: '#f59e0b',
        sealInner: '#0f172a',
        sealRing: '#fde047',
        sealText: '#fef3c7',
        footerText: '#94a3b8',
        sigText: '#f8fafc',
      }
    : {
        bgStart: '#fffdf7',
        bgMid: '#faf6eb',
        bgEnd: '#f1e9d6',
        outerBorder: '#b48a2c',
        innerBorder: 'rgba(30, 58, 138, 0.35)',
        cornerAccent: '#1e3a8a',
        watermark: 'rgba(30, 58, 138, 0.055)',
        kicker: '#0369a1',
        title: '#0f172a',
        subtitleBg: 'rgba(14, 116, 144, 0.1)',
        subtitleBorder: 'rgba(14, 116, 144, 0.3)',
        subtitleText: '#0c4a6e',
        label: '#64748b',
        nameColor: '#0f172a',
        nameLine: '#b48a2c',
        body: '#334155',
        rankBg: 'rgba(180, 138, 44, 0.14)',
        rankBorder: 'rgba(180, 138, 44, 0.65)',
        rankText: '#78350f',
        cardBg: 'rgba(255, 255, 255, 0.85)',
        cardBorder: 'rgba(180, 138, 44, 0.35)',
        cardLabel: '#64748b',
        cardValue: '#0f172a',
        sealOuter: '#b48a2c',
        sealInner: '#1e3a8a',
        sealRing: '#fef08a',
        sealText: '#fffbeb',
        footerText: '#475569',
        sigText: '#0f172a',
      };

  // 1. Background gradient
  const bgGrad = ctx.createRadialGradient(
    W * 0.5,
    H * 0.38,
    120,
    W * 0.5,
    H * 0.5,
    W * 0.72
  );
  bgGrad.addColorStop(0, palette.bgStart);
  bgGrad.addColorStop(0.55, palette.bgMid);
  bgGrad.addColorStop(1, palette.bgEnd);
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, W, H);

  // Cosmic glow & starfield for cosmic theme
  if (isCosmic) {
    const auraLeft = ctx.createRadialGradient(260, 240, 20, 260, 240, 620);
    auraLeft.addColorStop(0, 'rgba(56, 189, 248, 0.14)');
    auraLeft.addColorStop(1, 'rgba(56, 189, 248, 0)');
    ctx.fillStyle = auraLeft;
    ctx.fillRect(0, 0, W, H);

    const auraRight = ctx.createRadialGradient(
      W - 260,
      H - 220,
      20,
      W - 260,
      H - 220,
      640
    );
    auraRight.addColorStop(0, 'rgba(245, 158, 11, 0.12)');
    auraRight.addColorStop(1, 'rgba(245, 158, 11, 0)');
    ctx.fillStyle = auraRight;
    ctx.fillRect(0, 0, W, H);

    for (let i = 0; i < 120; i++) {
      const sx = ((i * 199 + 71) % W);
      const sy = ((i * 313 + 47) % H);
      const sr = 1 + (i % 3) * 0.85;
      ctx.fillStyle = `rgba(226, 232, 240, ${0.15 + (i % 5) * 0.08})`;
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // 2. Cartographic Globe & Compass Rose Watermark in Center
  ctx.save();
  ctx.translate(W / 2, H * 0.52);
  ctx.strokeStyle = palette.watermark;
  ctx.lineWidth = 3;
  const gR = 450;
  ctx.beginPath();
  ctx.arc(0, 0, gR, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, 0, gR * 1.12, 0, Math.PI * 2);
  ctx.stroke();
  // Meridians & parallels
  for (const rx of [0.35, 0.7]) {
    ctx.beginPath();
    ctx.ellipse(0, 0, gR * rx, gR, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  for (const py of [-0.55, 0, 0.55]) {
    const halfW = Math.sqrt(Math.max(0, 1 - py * py)) * gR;
    ctx.beginPath();
    ctx.moveTo(-halfW, py * gR);
    ctx.lineTo(halfW, py * gR);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(0, -gR);
  ctx.lineTo(0, gR);
  ctx.stroke();
  ctx.restore();

  // 3. Ornate Double Borders + Corner Brackets
  ctx.strokeStyle = palette.outerBorder;
  ctx.lineWidth = 8;
  ctx.strokeRect(56, 56, W - 112, H - 112);

  ctx.strokeStyle = palette.innerBorder;
  ctx.lineWidth = 3;
  ctx.strokeRect(82, 82, W - 164, H - 164);

  // Delicate inner dotted frame
  ctx.save();
  ctx.setLineDash([8, 10]);
  ctx.strokeStyle = isCosmic
    ? 'rgba(212, 175, 55, 0.45)'
    : 'rgba(180, 138, 44, 0.45)';
  ctx.lineWidth = 2;
  ctx.strokeRect(102, 102, W - 204, H - 204);
  ctx.restore();

  // Corner flourishes
  const corners: Array<[number, number, number, number]> = [
    [82, 82, 1, 1],
    [W - 82, 82, -1, 1],
    [82, H - 82, 1, -1],
    [W - 82, H - 82, -1, -1],
  ];
  for (const [cx, cy, dx, dy] of corners) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(dx, dy);
    ctx.strokeStyle = palette.outerBorder;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(0, 86);
    ctx.lineTo(0, 0);
    ctx.lineTo(86, 0);
    ctx.stroke();

    ctx.fillStyle = palette.cornerAccent;
    ctx.beginPath();
    ctx.arc(24, 24, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // 4. Header Emblem (Stylized Globe & Compass)
  const emblemX = W / 2;
  const emblemY = 185;
  ctx.save();
  ctx.translate(emblemX, emblemY);
  ctx.strokeStyle = palette.outerBorder;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(0, 0, 42, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(0, 0, 19, 42, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-42, 0);
  ctx.lineTo(42, 0);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-36, -20);
  ctx.lineTo(36, -20);
  ctx.moveTo(-36, 20);
  ctx.lineTo(36, 20);
  ctx.stroke();
  ctx.restore();

  // Kicker
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = palette.kicker;
  ctx.font = '600 26px "JetBrains Mono", "Plus Jakarta Sans", sans-serif';
  ctx.fillText(
    'GEOQUEST  •  GRADE 7 WORLD GEOGRAPHY EXPEDITION',
    W / 2,
    265
  );

  // Main Diploma Title
  ctx.fillStyle = palette.title;
  ctx.font = '700 96px "Playfair Display", Georgia, serif';
  ctx.fillText('Certificate of Achievement', W / 2, 365);

  // Subtitle Pill
  const pillW = 790;
  const pillH = 54;
  drawRoundedRect(ctx, W / 2 - pillW / 2, 434, pillW, pillH, 27);
  ctx.fillStyle = palette.subtitleBg;
  ctx.fill();
  ctx.strokeStyle = palette.subtitleBorder;
  ctx.lineWidth = 2.5;
  ctx.stroke();

  ctx.fillStyle = palette.subtitleText;
  ctx.font = '600 24px "Space Grotesk", "Plus Jakarta Sans", sans-serif';
  ctx.fillText(
    'PLANET EARTH: DAY & NIGHT  •  20-QUESTION MASTERY EDITION',
    W / 2,
    461
  );

  // 5. Recipient Block
  ctx.fillStyle = palette.label;
  ctx.font = '600 24px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('THIS OFFICIAL CERTIFICATE IS PROUDLY AWARDED TO', W / 2, 560);

  // Dynamic font size for student name (Latin or Cyrillic)
  const cleanName = data.recipientName.trim() || 'World Explorer';
  let nameSize = 94;
  ctx.font = `700 ${nameSize}px "Playfair Display", Georgia, sans-serif`;
  while (ctx.measureText(cleanName).width > 1680 && nameSize > 44) {
    nameSize -= 4;
    ctx.font = `700 ${nameSize}px "Playfair Display", Georgia, sans-serif`;
  }
  ctx.fillStyle = palette.nameColor;
  ctx.fillText(cleanName, W / 2, 655);

  // Gold underline below name
  const lineHalf = Math.min(720, Math.max(380, ctx.measureText(cleanName).width * 0.62));
  ctx.strokeStyle = palette.nameLine;
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(W / 2 - lineHalf, 718);
  ctx.lineTo(W / 2 + lineHalf, 718);
  ctx.stroke();

  // Achievement Description
  ctx.fillStyle = palette.body;
  ctx.font = '400 31px "Plus Jakarta Sans", sans-serif';
  wrapCenteredText(
    ctx,
    'for successfully completing the Grade 7 Geography Expedition in English, exploring Earth’s rotation, tectonic landforms, oceans, climate biomes, and world cartography.',
    W / 2,
    785,
    1660,
    46
  );

  // 6. Rank Pill
  const rankText = `EXPLORER RANK:  ${data.rankTitle.toUpperCase()}`;
  ctx.font = '700 30px "Space Grotesk", "Plus Jakarta Sans", sans-serif';
  const rankW = Math.min(1300, ctx.measureText(rankText).width + 110);
  drawRoundedRect(ctx, W / 2 - rankW / 2, 902, rankW, 68, 34);
  ctx.fillStyle = palette.rankBg;
  ctx.fill();
  ctx.strokeStyle = palette.rankBorder;
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = palette.rankText;
  ctx.fillText(rankText, W / 2, 936);

  // 7. 4 Metric Cards Row
  const metrics = [
    { label: 'FINAL SCORE', value: `${data.score} / ${data.totalQuestions}` },
    { label: 'ACCURACY', value: `${data.percentage}%` },
    { label: 'BEST STREAK', value: `${data.bestStreak} in a row` },
    { label: 'TOP DOMAIN', value: data.topDomain },
  ];

  const cardW = 450;
  const cardH = 148;
  const gap = 36;
  const totalRowW = metrics.length * cardW + (metrics.length - 1) * gap;
  const startX = (W - totalRowW) / 2;
  const cardY = 1025;

  metrics.forEach((m, idx) => {
    const cx = startX + idx * (cardW + gap);
    drawRoundedRect(ctx, cx, cardY, cardW, cardH, 22);
    ctx.fillStyle = palette.cardBg;
    ctx.fill();
    ctx.strokeStyle = palette.cardBorder;
    ctx.lineWidth = 2.5;
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = palette.cardLabel;
    ctx.font = '600 22px "JetBrains Mono", "Plus Jakarta Sans", sans-serif';
    ctx.fillText(m.label, cx + cardW / 2, cardY + 46);

    ctx.fillStyle = palette.cardValue;
    let valSize = m.label === 'TOP DOMAIN' ? 28 : 44;
    ctx.font = `700 ${valSize}px "Space Grotesk", "Plus Jakarta Sans", sans-serif`;
    while (ctx.measureText(m.value).width > cardW - 44 && valSize > 20) {
      valSize -= 2;
      ctx.font = `700 ${valSize}px "Space Grotesk", "Plus Jakarta Sans", sans-serif`;
    }
    ctx.fillText(m.value, cx + cardW / 2, cardY + 98);
  });

  // 8. Footer: Signature, Date/Time, and Official Wax/Foil Compass Seal
  const footerY = 1365;

  // Left: Date & Time
  ctx.textAlign = 'left';
  ctx.fillStyle = palette.sigText;
  ctx.font = '600 30px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(data.dateText, 210, footerY - 12);

  ctx.strokeStyle = palette.nameLine;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(210, footerY + 20);
  ctx.lineTo(660, footerY + 20);
  ctx.stroke();

  ctx.fillStyle = palette.footerText;
  ctx.font = '500 22px "JetBrains Mono", "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`DATE ISSUED  •  TIME: ${data.elapsedTimeText}`, 210, footerY + 56);
  ctx.fillText(`CERT ID: ${data.certificateId}`, 210, footerY + 90);

  // Center: Signature
  ctx.textAlign = 'center';
  ctx.fillStyle = palette.sigText;
  ctx.font = 'italic 600 42px "Playfair Display", Georgia, serif';
  ctx.fillText('GeoQuest Planetary Atlas', W / 2, footerY - 14);

  ctx.strokeStyle = palette.nameLine;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(W / 2 - 250, footerY + 20);
  ctx.lineTo(W / 2 + 250, footerY + 20);
  ctx.stroke();

  ctx.fillStyle = palette.footerText;
  ctx.font = '500 22px "JetBrains Mono", "Plus Jakarta Sans", sans-serif';
  ctx.fillText('GRADE 7 GEOGRAPHY PROGRAM', W / 2, footerY + 56);

  // Right: Scalloped Gold & Navy Official Seal
  const sealX = W - 360;
  const sealY = 1378;
  ctx.save();
  ctx.translate(sealX, sealY);

  // Ribbon tails
  ctx.fillStyle = palette.sealOuter;
  ctx.beginPath();
  ctx.moveTo(-45, 65);
  ctx.lineTo(-78, 175);
  ctx.lineTo(-30, 145);
  ctx.lineTo(0, 178);
  ctx.lineTo(0, 65);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(45, 65);
  ctx.lineTo(78, 175);
  ctx.lineTo(30, 145);
  ctx.lineTo(0, 178);
  ctx.lineTo(0, 65);
  ctx.closePath();
  ctx.fill();

  // Scalloped outer badge
  const spikes = 24;
  ctx.fillStyle = palette.sealOuter;
  ctx.beginPath();
  for (let i = 0; i < spikes * 2; i++) {
    const r = i % 2 === 0 ? 118 : 104;
    const angle = (i * Math.PI) / spikes;
    const px = Math.cos(angle) * r;
    const py = Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();

  // Inner seal circle
  ctx.fillStyle = palette.sealInner;
  ctx.beginPath();
  ctx.arc(0, 0, 88, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = palette.sealRing;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, 0, 77, 0, Math.PI * 2);
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.fillStyle = palette.sealRing;
  ctx.font = '700 18px "JetBrains Mono", sans-serif';
  ctx.fillText('OFFICIAL', 0, -40);

  ctx.fillStyle = palette.sealText;
  ctx.font = '700 44px "Space Grotesk", sans-serif';
  ctx.fillText(`${data.percentage}%`, 0, 2);

  ctx.fillStyle = palette.sealRing;
  ctx.font = '700 17px "JetBrains Mono", sans-serif';
  ctx.fillText('GRADE 7', 0, 42);

  ctx.restore();

  return canvas;
}

export async function downloadCertificatePng(data: CertificateData) {
  const canvas = await renderCertificateCanvas(data);
  const blob: Blob = await new Promise((resolve, reject) => {
    canvas.toBlob(
      (b) => (b ? resolve(b) : reject(new Error('PNG export failed'))),
      'image/png'
    );
  });

  const safeName = (data.recipientName.trim() || 'Explorer')
    .replace(/[^\p{L}\p{N}_-]+/gu, '_')
    .replace(/^_+|_+$/g, '');
  const filename = `GeoQuest_Certificate_${safeName || 'Explorer'}.png`;

  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}

/**
 * Generates a valid single-page A4 Landscape PDF embedding the 2400x1700 JPEG stream directly.
 * Zero external PDF libraries required and 100% compatible with Cyrillic & Unicode names.
 */
function buildSingleImagePdf(
  jpegBytes: Uint8Array,
  imgWidth: number,
  imgHeight: number
): Uint8Array {
  const pageW = 841.89; // A4 landscape width in pt
  const pageH = 595.28; // A4 landscape height in pt
  const encoder = new TextEncoder();

  const contentStream = `q\n${pageW.toFixed(2)} 0 0 ${pageH.toFixed(
    2
  )} 0 0 cm\n/Im1 Do\nQ\n`;
  const contentBytes = encoder.encode(contentStream);

  const chunks: Uint8Array[] = [];
  const offsets: number[] = [0];
  let byteLength = 0;

  const pushStr = (s: string) => {
    const b = encoder.encode(s);
    chunks.push(b);
    byteLength += b.length;
  };
  const pushBytes = (b: Uint8Array) => {
    chunks.push(b);
    byteLength += b.length;
  };

  pushStr('%PDF-1.4\n');
  pushBytes(new Uint8Array([0x25, 0xe2, 0xe3, 0xcf, 0xd3, 0x0a]));

  // Object 1: Catalog
  offsets.push(byteLength);
  pushStr('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');

  // Object 2: Pages
  offsets.push(byteLength);
  pushStr('2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n');

  // Object 3: Page
  offsets.push(byteLength);
  pushStr(
    `3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageW.toFixed(
      2
    )} ${pageH.toFixed(
      2
    )}] /Resources << /XObject << /Im1 4 0 R >> >> /Contents 5 0 R >>\nendobj\n`
  );

  // Object 4: JPEG Image XObject
  offsets.push(byteLength);
  pushStr(
    `4 0 obj\n<< /Type /XObject /Subtype /Image /Width ${imgWidth} /Height ${imgHeight} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpegBytes.length} >>\nstream\n`
  );
  pushBytes(jpegBytes);
  pushStr('\nendstream\nendobj\n');

  // Object 5: Content Stream
  offsets.push(byteLength);
  pushStr(
    `5 0 obj\n<< /Length ${contentBytes.length} >>\nstream\n`
  );
  pushBytes(contentBytes);
  pushStr('endstream\nendobj\n');

  // Cross-reference table
  const xrefPos = byteLength;
  pushStr(`xref\n0 ${offsets.length}\n`);
  pushStr('0000000000 65535 f \n');
  for (let i = 1; i < offsets.length; i++) {
    pushStr(`${String(offsets[i]).padStart(10, '0')} 00000 n \n`);
  }

  pushStr(
    `trailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF\n`
  );

  const output = new Uint8Array(byteLength);
  let pos = 0;
  for (const chunk of chunks) {
    output.set(chunk, pos);
    pos += chunk.length;
  }
  return output;
}

export async function downloadCertificatePdf(data: CertificateData) {
  const canvas = await renderCertificateCanvas(data);
  const jpegBlob: Blob = await new Promise((resolve, reject) => {
    canvas.toBlob(
      (b) => (b ? resolve(b) : reject(new Error('JPEG export failed'))),
      'image/jpeg',
      0.94
    );
  });

  const jpegBuffer = await jpegBlob.arrayBuffer();
  const pdfBytes = buildSingleImagePdf(
    new Uint8Array(jpegBuffer),
    canvas.width,
    canvas.height
  );

  const pdfBlob = new Blob([pdfBytes.buffer as ArrayBuffer], {
    type: 'application/pdf',
  });
  const safeName = (data.recipientName.trim() || 'Explorer')
    .replace(/[^\p{L}\p{N}_-]+/gu, '_')
    .replace(/^_+|_+$/g, '');
  const filename = `GeoQuest_Certificate_${safeName || 'Explorer'}.pdf`;

  const url = URL.createObjectURL(pdfBlob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}
