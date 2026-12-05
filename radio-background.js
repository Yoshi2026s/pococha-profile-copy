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
      tile: 0, base: '#102341', ink: '#f3f8ff', accent: '#9be9ff', font: 'sans-serif', effect: 'waves',
      order: [3, 4, 2, 0, 1], align: 'center', top: 332, gap: 18, shape: 'round',
      headline: 60, short: 53, long: 48, emoji: '🌙', emojiPosition: 'header'
    }],
    [162, {
      tile: 1, base: '#e1efe6', ink: '#163b31', accent: '#23725c', font: 'serif', effect: 'folds',
      order: [1, 0, 2, 3, 4], align: 'center', top: 308, gap: 18, shape: 'pills',
      headline: 67, short: 54, long: 51, emoji: '🍡  🍵  🌸', emojiPosition: 'footer'
    }],
    [163, {
      tile: 8, base: '#f8d8b7', ink: '#452113', accent: '#9c341e', font: 'sans-serif', effect: 'bars',
      order: [4, 3, 1, 0, 2], align: 'left', top: 379, gap: 14, shape: 'border',
      headline: 55, short: 58, long: 47, emoji: '', emojiPosition: 'header'
    }],
    [164, {
      tile: 3, base: '#281044', ink: '#fff3fd', accent: '#ffa8e9', font: 'monospace', effect: 'pixels',
      order: [0, 1, 3, 4, 2], align: 'right', top: 345, gap: 18, shape: 'cards',
      headline: 77, short: 49, long: 46, emoji: '🎧  ⚡', emojiPosition: 'header'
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
    shade.addColorStop(0.58, theme.base + '99');
    shade.addColorStop(1, theme.base);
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
        break;
      case 'pixels':
        for (let dot = 0; dot < 48; dot++) {
          const size = 3 + random() * 15;
          const y = 1320 + random() * 560;
          const x = random() * width;
          ctx.fillRect(Math.round(x / 24) * 24, Math.round(y / 24) * 24, size, size);
        }
        break;
      case 'bars':
        for (let bar = 0; bar < 37; bar++) {
          const level = 28 + random() * 280;
          ctx.fillRect(103 + bar * 24, 1520 - level / 2, 11, level);
        }
        break;
    }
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

    const {order, align, top, gap, shape, emoji} = design;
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

    const separateCards = shape === 'cards' || shape === 'pills';
    ctx.fillStyle = design.base + 'f7';
    ctx.strokeStyle = design.accent;
    ctx.lineWidth = 4;
    if (!separateCards) {
      ctx.beginPath();
      ctx.roundRect(left, top, panelWidth, bottom - top, shape === 'round' ? 48 : 10);
      ctx.fill();
      if (shape === 'border') ctx.stroke();
    }
    if (emoji) {
      const y = design.emojiPosition === 'header' ? top - 52 : bottom + 52;
      ctx.beginPath();
      ctx.roundRect(width / 2 - 150, y - 35, 300, 70, 35);
      ctx.fill();
      drawText(ctx, emoji, width / 2, y, {size:45, font:'system-ui', align:'center', fill:design.accent});
    }

    let y = top;
    for (const [index, key] of order.entries()) {
      const blockHeight = blockHeights[index];
      if (separateCards) {
        ctx.beginPath();
        ctx.roundRect(left, y, panelWidth, blockHeight, shape === 'pills' ? 50 : 16);
        ctx.fillStyle = design.base + 'f7';
        ctx.fill();
      } else if (index) {
        ctx.fillStyle = design.accent;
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
