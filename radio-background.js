'use strict';

const {hasRadioBackground, createRadioBackground} = (() => {
  const width = 1080;
  const height = 1920;
  const messages = [
    ['音量自由'],
    ['ボックスご自由にどうぞ'],
    ['作業中でコメント対応不可に', 'なります。すいません'],
    ['E帯の時だけプラス狙いで', 'メーターやってますｗ'],
    ['E帯の時だけ、コメ上げ・', 'イイネ・1コイン大募集ですｗ']
  ];

  // Registration numbers also identify artwork when a display name is edited.
  const designs = new Map([
    [161, {
      tile: 0, base: '#102341', ink: '#f3f8ff', accent: '#a4e6ff', font: 'sans-serif', effect: 'waves',
      order: [3, 4, 2, 0, 1], align: 'center', top: 376, gap: 18, shape: 'round',
      headline: 60, short: 53, long: 49, emoji: '🌙', emojiX: 540,
      sign: {x: 150, y: 164, width: 780, height: 152, radius: 20, size: 91, font: 'serif',
        top: '#233f60', bottom: '#0b1c31', edge: '#e6bf77', ink: '#fff1c5', glow: '#dba145'}
    }],
    [162, {
      tile: 1, base: '#e1efe6', ink: '#163b31', accent: '#23725c', font: 'serif', effect: 'folds',
      order: [1, 0, 2, 3, 4], align: 'center', top: 377, gap: 17, shape: 'pills',
      headline: 64, short: 55, long: 52, emoji: '🍡  🍵  🌸', emojiX: 540,
      sign: {x: 143, y: 181, width: 794, height: 135, radius: 68, size: 84, font: 'serif',
        top: '#fff9eb', bottom: '#f4dfdc', edge: '#a56668', ink: '#753b43', glow: '#fff7eb'}
    }],
    [163, {
      tile: 8, base: '#f8d8b7', ink: '#452113', accent: '#9c341e', font: 'sans-serif', effect: 'bars',
      order: [4, 3, 1, 0, 2], align: 'left', top: 399, gap: 14, shape: 'border',
      headline: 55, short: 58, long: 48, emoji: '',
      sign: {x: 104, y: 164, width: 854, height: 159, radius: 5, size: 98, font: 'sans-serif',
        top: '#68291d', bottom: '#341d1a', edge: '#ffb45c', ink: '#fff7da', glow: '#f7792d'}
    }],
    [164, {
      tile: 3, base: '#281044', ink: '#fff3fd', accent: '#ffadec', font: 'monospace', effect: 'pixels',
      order: [0, 1, 3, 4, 2], align: 'right', top: 383, gap: 19, shape: 'cards',
      headline: 77, short: 49, long: 49, emoji: '🎧  ⚡', emojiX: 800,
      sign: {x: 132, y: 166, width: 804, height: 148, radius: 13, size: 93, font: 'monospace',
        top: '#3b1b5e', bottom: '#130d2b', edge: '#57f5ed', ink: '#fff1fc', glow: '#e964f8'}
    }]
  ]);

  // Keep the same artwork for a registration number even when the list is sorted or edited.
  const randomFor = number => {
    let state = Math.imul(number, 0x9e3779b1);
    return () => {
      state ^= state << 13;
      state ^= state >>> 17;
      state ^= state << 5;
      return (state >>> 0) / 0x100000000;
    };
  };

  let textures;
  function loadTextures() {
    if (textures) return textures;
    const image = new Image();
    image.src = './radio-textures.webp';
    textures = image.decode().then(() => image, () => {
      textures = undefined;
      return null;
    });
    return textures;
  }

  function drawBackdrop(ctx, theme, image, random) {
    ctx.fillStyle = theme.base;
    ctx.fillRect(0, 0, width, height);
    if (image) {
      const tile = image.naturalWidth / 3;
      ctx.globalAlpha = 0.72;
      ctx.drawImage(image, (theme.tile % 3) * tile + 4, Math.floor(theme.tile / 3) * tile + 4,
        tile - 8, tile - 8, 0, 0, width, height);
      ctx.globalAlpha = 1;
    }
    const shade = ctx.createLinearGradient(0, 0, 0, height);
    shade.addColorStop(0, theme.base + '22');
    shade.addColorStop(0.55, theme.base + '8c');
    shade.addColorStop(1, theme.base + 'db');
    ctx.fillStyle = shade;
    ctx.fillRect(0, 0, width, height);
    ctx.save();
    ctx.strokeStyle = ctx.fillStyle = theme.accent;
    ctx.lineWidth = 3;
    ctx.globalAlpha = 0.32;
    switch (theme.effect) {
      case 'waves':
        for (let wave = 0; wave < 12; wave++) {
          const y = 1280 + wave * 43;
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.bezierCurveTo(290, y - 150, 670, y + 110, width, y - 65);
          ctx.stroke();
        }
        ctx.fillStyle = theme.sign.edge;
        for (let star = 0; star < 24; star++) {
          const x = 65 + random() * 950;
          const y = 1280 + random() * 555;
          const r = 2 + random() * 5;
          ctx.fillRect(x - r, y - 1, r * 2, 2);
          ctx.fillRect(x - 1, y - r, 2, r * 2);
        }
        break;
      case 'folds':
        for (let fold = 0; fold < 6; fold++) {
          const x = fold * 230 - 260;
          ctx.beginPath();
          ctx.moveTo(x, 1470);
          ctx.lineTo(x + 430, height);
          ctx.lineTo(x - 110, height);
          ctx.fill();
        }
        ctx.fillStyle = theme.sign.edge;
        for (let petal = 0; petal < 15; petal++) {
          const x = 80 + random() * 920;
          const y = 1250 + random() * 575;
          ctx.beginPath();
          ctx.ellipse(x, y, 8, 21, random() * Math.PI, 0, Math.PI * 2);
          ctx.fill();
        }
        break;
      case 'pixels':
        for (let dot = 0; dot < 48; dot++) {
          const size = 3 + random() * 15;
          const y = 1320 + random() * 560;
          const x = random() * width;
          ctx.fillRect(Math.round(x / 24) * 24, Math.round(y / 24) * 24, size, size);
        }
        ctx.strokeStyle = theme.sign.edge;
        for (let signal = 0; signal < 5; signal++) {
          const offset = signal * 65;
          ctx.beginPath();
          ctx.moveTo(550 + offset, 1800);
          ctx.lineTo(890 + offset, 1460);
          ctx.lineTo(width, 1460);
          ctx.stroke();
        }
        break;
      case 'bars':
        for (let bar = 0; bar < 37; bar++) {
          const level = 28 + random() * 280;
          ctx.fillRect(103 + bar * 24, 1520 - level / 2, 11, level);
        }
        for (let stripe = 0; stripe < 5; stripe++) {
          const x = 90 + 65 * stripe;
          ctx.beginPath();
          ctx.moveTo(x, 1760);
          ctx.lineTo(x + 90, 1670);
          ctx.lineTo(x + 122, 1670);
          ctx.lineTo(x + 32, 1760);
          ctx.closePath();
          ctx.fill();
        }
        break;
    }
    ctx.restore();
  }

  function drawSign(ctx, {sign, effect}) {
    const {x, y, width: w, height: h, radius, top, bottom, edge, glow, ink, size, font} = sign;
    const centerX = x + w / 2;
    const centerY = y + h / 2;
    const paint = ctx.createLinearGradient(0, y, 0, y + h);
    paint.addColorStop(0, top);
    paint.addColorStop(1, bottom);

    function traceFrame(inset) {
      const left = x + inset;
      const right = x + w - inset;
      const upper = y + inset;
      const lower = y + h - inset;
      ctx.beginPath();
      if (effect === 'bars') {
        const cut = 39 - inset;
        ctx.moveTo(left + cut, upper);
        ctx.lineTo(right, upper);
        ctx.lineTo(right, lower - cut);
        ctx.lineTo(right - cut, lower);
        ctx.lineTo(left, lower);
        ctx.lineTo(left, upper + cut);
        ctx.closePath();
      } else {
        ctx.roundRect(left, upper, right - left, lower - upper, Math.max(radius - inset, 2));
      }
    }

    ctx.save();
    ctx.shadowColor = glow;
    ctx.shadowBlur = effect === 'pixels' ? 38 : 22;
    ctx.fillStyle = paint;
    ctx.strokeStyle = edge;
    ctx.lineWidth = effect === 'bars' ? 10 : 6;
    traceFrame(0);
    ctx.fill();
    ctx.stroke();
    ctx.shadowBlur = 0;

    ctx.lineWidth = 2;
    traceFrame(13);
    ctx.stroke();
    ctx.fillStyle = edge;
    for (const side of [-1, 1]) {
      const cap = centerX + side * (w / 2 - 47);
      switch (effect) {
        case 'waves':
          ctx.beginPath();
          ctx.moveTo(cap, centerY - 14);
          ctx.lineTo(cap + 8, centerY);
          ctx.lineTo(cap, centerY + 14);
          ctx.lineTo(cap - 8, centerY);
          ctx.closePath();
          ctx.fill();
          break;
        case 'folds':
          for (let petal = 0; petal < 5; petal++) {
            const angle = petal * Math.PI * 2 / 5;
            ctx.beginPath();
            ctx.arc(cap + Math.cos(angle) * 10, centerY + Math.sin(angle) * 10, 6, 0, Math.PI * 2);
            ctx.fill();
          }
          break;
        case 'bars':
          for (let bar = 0; bar < 3; bar++) {
            const length = 20 + bar * 10;
            ctx.fillRect(cap - 18 + bar * 12, centerY - length / 2, 7, length);
          }
          break;
        case 'pixels':
          for (let dot = 0; dot < 3; dot++) {
            ctx.fillRect(cap - 5, centerY - 22 + dot * 18, 10, 10);
          }
          break;
      }
    }
    ctx.shadowColor = glow;
    ctx.shadowBlur = effect === 'pixels' ? 15 : 7;
    drawText(ctx, 'ボイス認証枠', centerX, centerY, {size, font, align: 'center', fill: ink, boost: true});
    ctx.restore();
  }

  function drawText(ctx, text, x, y, {size, font, align, fill, boost = false}) {
    ctx.textAlign = align;
    ctx.textBaseline = 'middle';
    ctx.fillStyle = fill;
    ctx.font = (boost ? 'bold ' : '') + size + 'px ' + font;
    while (ctx.measureText(text).width > 752 && size > 30) {
      size--;
      ctx.font = (boost ? 'bold ' : '') + size + 'px ' + font;
    }
    ctx.fillText(text, x, y);
  }

  const hasRadioBackground = number => designs.has(Number(number));

  async function createRadioBackground(number) {
    const id = Number(number);
    const design = designs.get(id);
    if (!design) throw new Error('Radio background unavailable');

    const {order, align, top, gap, shape, emoji, emojiX} = design;
    const left = 118;
    const panelWidth = width - left * 2;
    const x = align === 'center' ? width / 2 : align === 'right' ? width - left - 42 : left + 42;
    const blockHeights = order.map(key => messages[key].length === 1 ? 102 : 158);
    const bottom = top + blockHeights.reduce((sum, size) => sum + size, 0) + gap * (order.length - 1);

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d', {alpha:false});
    if (!ctx) throw new Error('Canvas unavailable');
    const image = await loadTextures();
    drawBackdrop(ctx, design, image, randomFor(id));
    drawSign(ctx, design);

    const separateCards = shape === 'cards' || shape === 'pills';
    const panel = ctx.createLinearGradient(left, top, width - left, bottom);
    panel.addColorStop(0, design.base + 'fb');
    panel.addColorStop(1, design.base + 'eb');
    ctx.fillStyle = panel;
    ctx.strokeStyle = design.accent + '8c';
    ctx.lineWidth = 3;
    if (!separateCards) {
      ctx.beginPath();
      ctx.roundRect(left, top, panelWidth, bottom - top, shape === 'round' ? 48 : 10);
      ctx.fill();
      ctx.stroke();
    }
    if (emoji) {
      const y = bottom + 52;
      ctx.beginPath();
      ctx.roundRect(emojiX - 122, y - 33, 244, 66, 33);
      ctx.fill();
      ctx.stroke();
      drawText(ctx, emoji, emojiX, y, {size:45, font:'system-ui', align:'center', fill:design.accent});
    }

    let y = top;
    for (const [index, key] of order.entries()) {
      const blockHeight = blockHeights[index];
      if (separateCards) {
        ctx.beginPath();
        ctx.roundRect(left, y, panelWidth, blockHeight, shape === 'pills' ? 50 : 16);
        ctx.fillStyle = panel;
        ctx.fill();
        ctx.stroke();
      } else if (index) {
        ctx.fillStyle = design.accent + '8c';
        ctx.fillRect(left + 45, y - Math.floor(gap / 2), panelWidth - 90, 2);
      }

      const lines = messages[key];
      const featured = index === 0;
      const size = featured ? design.headline : lines.length === 1 ? design.short : design.long;
      const lineGap = size + 9;
      for (const [lineIndex, line] of lines.entries()) {
        const baseline = y + blockHeight / 2 + (lineIndex - (lines.length - 1) / 2) * lineGap;
        drawText(ctx, line, x, baseline, {
          size, font: design.font, align, fill: featured ? design.accent : design.ink, boost: featured
        });
      }
      y += blockHeight + gap;
    }

    return new Promise((resolve, reject) => {
      canvas.toBlob(blob => blob ? resolve(URL.createObjectURL(blob)) : reject(new Error('PNG unavailable')), 'image/png');
    });
  }

  return {hasRadioBackground, createRadioBackground};
})();
