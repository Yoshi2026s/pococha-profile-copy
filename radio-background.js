'use strict';

const {hasRadioBackground, createRadioBackground} = (() => {
  const width = 1080;
  const height = 1920;
  const messages = [
    'ラジオ認証枠',
    'ご自由にボックスどうぞ',
    'E帯の時だけメーターやってます',
    '作業中でコメント対応できません'
  ];

  const mincho = '"Yu Mincho", "Hiragino Mincho ProN", "Noto Serif CJK JP", serif';
  const gothic = '"Hiragino Kaku Gothic ProN", "Yu Gothic", Meiryo, sans-serif';
  const rounded = '"Hiragino Maru Gothic ProN", "M PLUS Rounded 1c", "Yu Gothic", Meiryo, sans-serif';
  const emojiFont = '"Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif';

  // Registration numbers identify artwork even when a display name is edited.
  // Each block places one of the four shared messages in artwork coordinates.
  const designs = new Map([
    [161, {
      font: mincho, frame: 'brass', align: 'left',
      palette: {top: '#342c17f5', bottom: '#171c13f5', edge: '#cb9e53', ink: '#fff2ce', shade: '#120a04'},
      title: {top: '#574322', bottom: '#211707', edge: '#f1ca77', ink: '#fff2cf', shade: '#684024'},
      blocks: [
        {message: 0, x: 70, y: 326, w: 632, h: 157, size: 89, icon: '🎙️'},
        {message: 1, x: 81, y: 557, w: 592, h: 95, size: 47, icon: '🎁'},
        {message: 2, x: 81, y: 680, w: 555, h: 131, size: 52, icon: '📻', split: 6},
        {message: 3, x: 81, y: 843, w: 531, h: 128, size: 48, icon: '☕', split: 8}
      ]
    }],
    [162, {
      font: rounded, frame: 'sticker', align: 'center',
      palette: {top: '#fff9ff', bottom: '#fbe6fafb', edge: '#be6fa0', ink: '#662b56', shade: '#72396a65'},
      title: {top: '#fff9fa', bottom: '#ffcce8', edge: '#de78ac', ink: '#8d255d', shade: '#a0457b85'},
      blocks: [
        {message: 0, x: 103, y: 307, w: 874, h: 160, size: 105, icon: '💖', endIcon: '🌸', tilt: -2},
        {message: 1, x: 191, y: 513, w: 761, h: 107, size: 60, icon: '🍓', tilt: 2},
        {message: 3, x: 92, y: 666, w: 722, h: 144, size: 54, icon: '🐰', split: 8, tilt: -3},
        {message: 2, x: 291, y: 852, w: 683, h: 128, size: 59, icon: '✨', split: 6, tilt: 2}
      ]
    }],
    [163, {
      font: mincho, frame: 'banner', align: 'center',
      palette: {top: '#102e36ec', bottom: '#09212aeb', edge: '#ffb072', ink: '#fff4de', shade: '#071c22cf'},
      title: {top: '#452a2c', bottom: '#221d2b', edge: '#ffc692', ink: '#fff2d6', shade: '#dd71438c'},
      blocks: [
        {message: 0, x: 163, y: 265, w: 754, h: 142, size: 93, icon: '🍁', endIcon: '🍁'},
        {message: 2, x: 127, y: 1150, w: 826, h: 139, size: 53, icon: '🌄', split: 6},
        {message: 1, x: 209, y: 1321, w: 662, h: 96, size: 49, icon: '🎐'},
        {message: 3, x: 103, y: 1450, w: 874, h: 105, size: 48, icon: '🍂'}
      ]
    }],
    [164, {
      font: gothic, frame: 'neon', align: 'right',
      palette: {top: '#191344ef', bottom: '#080524f5', edge: '#5aefff', ink: '#e9fbff', shade: '#3dd7ffac'},
      title: {top: '#302050', bottom: '#0c0926', edge: '#d9ff4d', ink: '#f4ffb7', shade: '#7bf32cc7'},
      blocks: [
        {message: 0, x: 211, y: 561, w: 802, h: 171, size: 112, icon: '🎧', tilt: -4},
        {message: 2, x: 60, y: 799, w: 751, h: 152, size: 64, icon: '⚡', split: 6, edge: '#d9ff4d'},
        {message: 3, x: 225, y: 994, w: 790, h: 138, size: 55, icon: '🔇', split: 8, edge: '#dba0ff'},
        {message: 1, x: 96, y: 1176, w: 745, h: 107, size: 62, icon: '💎'}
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
    const {x, y, w, h, icon, endIcon, split, message, tilt = 0, edge} = block;
    const featured = message === 0;
    const palette = featured ? design.title : design.palette;
    const text = messages[message];
    const lines = split ? [text.slice(0, split), text.slice(split)] : [text];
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
