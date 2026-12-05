'use strict';

const {hasRadioBackground, createRadioBackground} = (() => {
  const width = 1080;
  const height = 1920;
  const titleText = 'ボイス認証枠';

  const mincho = '"Yu Mincho", "Hiragino Mincho ProN", "Noto Serif CJK JP", serif';
  const gothic = '"Hiragino Kaku Gothic ProN", "Yu Gothic", Meiryo, sans-serif';
  const rounded = '"Hiragino Maru Gothic ProN", "M PLUS Rounded 1c", "Yu Gothic", Meiryo, sans-serif';
  const emojiFont = '"Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif';

  // Registration numbers identify artwork even when a display name is edited.
  // Each block defines a sign and its line breaks in artwork coordinates.
  // Leave space for the stream header, right-side events and box, and comments below.
  // Keep signs inset for tall screens that crop the background at the sides.
  const designs = new Map([
    [161, {
      font: mincho, frame: 'brass', align: 'left',
      palette: {top: '#342c17f5', bottom: '#171c13f5', edge: '#cb9e53', ink: '#fff2ce', shade: '#120a04'},
      title: {top: '#574322', bottom: '#211707', edge: '#f1ca77', ink: '#fff2cf', shade: '#684024'},
      blocks: [
        {title: true, x: 130, y: 337, w: 602, h: 134, size: 87, icon: '🎙️'},
        {lines: ['ボックスはご自由に'], x: 142, y: 489, w: 555, h: 92, size: 47, icon: '🎁'},
        {lines: ['E帯にいる間だけ', 'メーターをやっています'], x: 142, y: 605, w: 548, h: 122, size: 51, icon: '📻'},
        {lines: ['作業中のためコメントに', '対応できません'], x: 142, y: 751, w: 532, h: 125, size: 48, icon: '☕'}
      ]
    }],
    [162, {
      font: rounded, frame: 'sticker', align: 'center',
      palette: {top: '#fff9ff', bottom: '#fbe6fafb', edge: '#be6fa0', ink: '#662b56', shade: '#72396a65'},
      title: {top: '#fff9fa', bottom: '#ffcce8', edge: '#de78ac', ink: '#8d255d', shade: '#a0457b85'},
      blocks: [
        {title: true, x: 142, y: 340, w: 654, h: 120, size: 88, icon: '💖', endIcon: '🌸', tilt: -2},
        {lines: ['ボックス、自由に使ってね！'], x: 161, y: 489, w: 629, h: 105, size: 52, icon: '🍓', tilt: 2},
        {lines: ['いま作業中だから', 'コメントには返せないよ'], x: 137, y: 635, w: 676, h: 124, size: 54, icon: '🐰', tilt: -3},
        {lines: ['メーターをやるのは', 'E帯のときだけだよ'], x: 193, y: 808, w: 622, h: 125, size: 56, icon: '✨', tilt: 2}
      ]
    }],
    [163, {
      font: mincho, frame: 'banner', align: 'center',
      palette: {top: '#102e36ec', bottom: '#09212aeb', edge: '#ffb072', ink: '#fff4de', shade: '#071c22cf'},
      title: {top: '#452a2c', bottom: '#221d2b', edge: '#ffc692', ink: '#fff2d6', shade: '#dd71438c'},
      blocks: [
        {title: true, x: 153, y: 337, w: 648, h: 126, size: 87, icon: '🍁', endIcon: '🍁'},
        {lines: ['E帯のときに限り', 'メーターに取り組みます'], x: 194, y: 482, w: 596, h: 114, size: 51, icon: '🌄'},
        {lines: ['どなたでもボックスをどうぞ'], x: 155, y: 616, w: 643, h: 90, size: 48, icon: '🎐'},
        {lines: ['コメントへの返信は', '作業中のためできません'], x: 162, y: 795, w: 654, h: 122, size: 50, icon: '🍂'}
      ]
    }],
    [164, {
      font: gothic, frame: 'neon', align: 'right',
      palette: {top: '#191344ef', bottom: '#080524f5', edge: '#5aefff', ink: '#e9fbff', shade: '#3dd7ffac'},
      title: {top: '#302050', bottom: '#0c0926', edge: '#d9ff4d', ink: '#f4ffb7', shade: '#7bf32cc7'},
      blocks: [
        {title: true, x: 155, y: 416, w: 637, h: 139, size: 95, icon: '🎧', tilt: -4},
        {lines: ['E帯限定で', 'メーターやります'], x: 133, y: 578, w: 662, h: 121, size: 61, icon: '⚡', edge: '#d9ff4d'},
        {lines: ['コメント対応不可', 'ただいま作業中'], x: 199, y: 720, w: 621, h: 116, size: 57, icon: '🔇', edge: '#dba0ff'},
        {lines: ['ボックス利用は自由'], x: 153, y: 857, w: 668, h: 98, size: 60, icon: '💎'}
      ]
    }]
  ]);

  const artwork = new Map();

  function loadArtwork(id) {
    if (!artwork.has(id)) {
      const image = new Image();
      image.src = './radio-art/' + id + '.webp?v=5';
      artwork.set(id, image.decode().then(() => image).catch(error => {
        artwork.delete(id);
        throw error;
      }));
    }
    return artwork.get(id);
  }

  function traceFrame(ctx, frame, w, h, inset = 0) {
    ctx.beginPath();
    const right = w - inset;
    const bottom = h - inset;
    if (frame === 'sticker') {
      ctx.roundRect(inset, inset, w - inset * 2, h - inset * 2, (bottom - inset) / 2);
      return;
    }
    const corner = frame === 'brass' ? 14 : frame === 'banner' ? 24 : 39;
    const cut = Math.max(corner - inset, 3);
    ctx.moveTo(inset + cut, inset);
    ctx.lineTo(frame === 'neon' ? right - cut : right - cut / 2, inset);
    ctx.lineTo(right, inset + cut);
    ctx.lineTo(right, bottom - cut);
    ctx.lineTo(right - cut, bottom);
    ctx.lineTo(inset + cut, bottom);
    ctx.lineTo(inset, bottom - cut);
    ctx.lineTo(inset, inset + cut);
    ctx.closePath();
  }

  function drawFrame(ctx, {frame}, {w, h}, palette, featured) {
    const paint = ctx.createLinearGradient(0, 0, 0, h);
    paint.addColorStop(0, palette.top);
    paint.addColorStop(1, palette.bottom);
    ctx.fillStyle = paint;
    ctx.strokeStyle = palette.edge;
    ctx.lineWidth = frame === 'sticker' ? 8 : featured ? 7 : 4;
    ctx.shadowColor = palette.shade;
    ctx.shadowBlur = frame === 'neon' ? 30 : 17;
    ctx.shadowOffsetY = frame === 'sticker' ? 8 : 0;
    traceFrame(ctx, frame, w, h);
    ctx.fill();
    ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;

    if (frame === 'sticker') ctx.strokeStyle = '#fff9fe';
    if (frame === 'banner') ctx.setLineDash([3, 6]);
    ctx.lineWidth = frame === 'sticker' ? 4 : 2;
    traceFrame(ctx, frame, w, h, frame === 'neon' ? 14 : 11);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  function drawBlock(ctx, design, block) {
    const {x, y, w, h, icon, endIcon, title: featured = false, tilt = 0, edge} = block;
    const palette = featured ? design.title : design.palette;
    const lines = featured ? [titleText] : block.lines;
    ctx.save();
    ctx.translate(x + w / 2, y + h / 2);
    ctx.rotate(tilt * Math.PI / 180);
    ctx.translate(-w / 2, -h / 2);
    drawFrame(ctx, design, block, edge ? {...palette, edge} : palette, featured);

    const iconSize = featured ? Math.min(58, h * 0.4) : 38;
    const pad = design.frame === 'sticker' ? 42 : 34;
    const left = pad + iconSize + 14;
    const right = w - pad - (endIcon ? iconSize + 14 : 0);
    const align = featured && design.frame === 'neon' ? 'center' : design.align;
    const textX = align === 'left' ? left : align === 'right' ? right : (left + right) / 2;
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'center';
    ctx.fillStyle = palette.ink;
    ctx.font = `${iconSize}px ${emojiFont}`;
    ctx.fillText(icon, pad + iconSize / 2, h / 2);
    if (endIcon) ctx.fillText(endIcon, w - pad - iconSize / 2, h / 2);

    const weight = featured ? 900 : 700;
    ctx.font = `${weight} ${block.size}px ${design.font}`;
    const maxWidth = Math.max(...lines.map(line => ctx.measureText(line).width));
    const size = Math.floor(Math.min(block.size, block.size * (right - left) / maxWidth, (h - 28) / (lines.length * 1.05)));
    ctx.font = `${weight} ${size}px ${design.font}`;
    ctx.textAlign = align;
    if (featured && design.frame === 'neon') {
      ctx.shadowColor = palette.shade;
      ctx.shadowBlur = 21;
    }
    for (const [index, line] of lines.entries()) {
      const offset = (index - (lines.length - 1) / 2) * size * 1.07;
      ctx.fillText(line, textX, h / 2 + offset);
    }
    ctx.restore();
  }

  const hasRadioBackground = number => designs.has(Number(number));

  async function createRadioBackground(number) {
    const id = Number(number);
    const design = designs.get(id);
    if (!design) throw new Error('Radio background unavailable');

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d', {alpha: false});
    if (!ctx) throw new Error('Canvas unavailable');
    const image = await loadArtwork(id);
    ctx.drawImage(image, 0, 0, width, height);
    for (const block of design.blocks) drawBlock(ctx, design, block);

    return new Promise((resolve, reject) => {
      canvas.toBlob(blob => blob ? resolve(URL.createObjectURL(blob)) : reject(new Error('PNG unavailable')), 'image/png');
    });
  }

  return {hasRadioBackground, createRadioBackground};
})();
