'use strict';

const createRadioBackground = (() => {
  const width = 1080;
  const height = 1920;
  const messages = [
    [
      '音量はお好みで', '音量自由', '聴きやすい音量でどうぞ', '音量は楽なところで',
      'ボリューム調整はご自由に', 'ミュートでもどうぞ', '音は好きな大きさで', '聞こえ方に合わせて音量調整OK',
      '音量の設定はお任せ', '小さめの音でもどうぞ', '音量は各自でどうぞ', '音は無理なく、お好みで'
    ],
    [
      'ボックスはご自由にどうぞ', 'BOXどうぞ', 'ボックス、ご自由に！', 'ボックスだけでも歓迎',
      'BOXはお好きなタイミングで', 'ボックスは遠慮なく', 'ボックスだけでもお気軽に', 'BOXの受け取りはご自由に',
      'ボックス利用OK', 'ボックス、どうぞお持ち帰りください', 'BOXは気兼ねなくどうぞ', 'ボックスはお好みでどうぞ'
    ],
    [
      ['ただいま作業中', 'コメントにお返事できません。すみません。'],
      ['作業しながら配信中', 'コメ返しはお休みです。ごめんね。'],
      ['作業中につき', 'コメントには対応できません。すみません。'],
      ['手が離せない作業中です', 'コメントに反応できず、ごめんなさい。'],
      ['作業に集中しています', 'コメントのお返事はできません。ごめんなさい。'],
      ['作業中のラジオです', 'コメントにお返しできず、すみません。'],
      ['ただいま手元作業中', 'コメ読みとお返事はお休みです。ごめんね。'],
      ['只今、作業の時間です', 'コメント対応はお休みします。すみません。'],
      ['作業中のため', 'コメントは読めません。ごめんなさい。'],
      ['作業しながら開いてます', 'コメントへの反応はできません。ごめん！'],
      ['いまは作業中です', 'コメントにお答えできず、申し訳ありません。'],
      ['作業中で手が離せません', 'コメント返せないです。すいません。']
    ]
  ];

  const themes = [
    {base:'#102341', ink:'#f3f8ff', accent:'#9be9ff', font:'sans-serif', effect:'waves', emoji:['🌙','🌊','🎧','✦']},
    {base:'#e1efe6', ink:'#163b31', accent:'#23725c', font:'serif', effect:'folds', emoji:['🍃','🫧','🌱','✧']},
    {base:'#37231e', ink:'#fff3de', accent:'#ffce91', font:'serif', effect:'halo', emoji:['☕','🌧️','🕯️','✨']},
    {base:'#281044', ink:'#fff3fd', accent:'#ffa8e9', font:'monospace', effect:'pixels', emoji:['🎮','⚡','💜','✦']},
    {base:'#f5e8d2', ink:'#33231c', accent:'#9b4928', font:'serif', effect:'rules', emoji:['📻','☕','📝','✧']},
    {base:'#e0f3ff', ink:'#13324b', accent:'#146793', font:'sans-serif', effect:'shards', emoji:['❄️','💎','🫧','✦']},
    {base:'#244236', ink:'#f5ffec', accent:'#caef9b', font:'serif', effect:'rings', emoji:['🍵','🌿','🍀','✨']},
    {base:'#221439', ink:'#f8eeff', accent:'#e3c0ff', font:'sans-serif', effect:'stars', emoji:['🌌','⭐','🪐','✨']},
    {base:'#f8d8b7', ink:'#452113', accent:'#9c341e', font:'monospace', effect:'bars', emoji:['📻','🎵','🍊','✦']}
  ];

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

  function drawBackdrop(ctx, theme, image, themeIndex, random) {
    ctx.fillStyle = theme.base;
    ctx.fillRect(0, 0, width, height);
    if (image) {
      const tile = image.naturalWidth / 3;
      ctx.globalAlpha = 0.72;
      ctx.drawImage(image, (themeIndex % 3) * tile + 4, Math.floor(themeIndex / 3) * tile + 4,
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
      case 'halo': {
        const halo = ctx.createRadialGradient(760, 1420, 40, 760, 1420, 500);
        halo.addColorStop(0, theme.accent + 'aa');
        halo.addColorStop(1, theme.accent + '00');
        ctx.fillStyle = halo;
        ctx.fillRect(0, 950, width, 970);
        break;
      }
      case 'pixels':
      case 'stars':
        for (let dot = 0; dot < 48; dot++) {
          const size = 3 + random() * 15;
          const y = 1320 + random() * 560;
          const x = random() * width;
          if (theme.effect === 'pixels') {
            ctx.fillRect(Math.round(x / 24) * 24, Math.round(y / 24) * 24, size, size);
          } else {
            ctx.beginPath();
            ctx.arc(x, y, size / 3, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        break;
      case 'rules':
        ctx.strokeRect(44, 84, width - 88, height - 168);
        ctx.strokeRect(63, 103, width - 126, height - 206);
        break;
      case 'shards':
        for (let shard = 0; shard < 11; shard++) {
          const x = random() * width;
          const y = 1350 + random() * 490;
          ctx.beginPath();
          ctx.moveTo(x, y - 55);
          ctx.lineTo(x + 22, y);
          ctx.lineTo(x, y + 55);
          ctx.lineTo(x - 22, y);
          ctx.closePath();
          ctx.stroke();
        }
        break;
      case 'rings':
        for (let ring = 0; ring < 8; ring++) {
          ctx.beginPath();
          ctx.ellipse(690, 1560, 70 + ring * 63, 38 + ring * 41, -0.25, 0, Math.PI * 2);
          ctx.stroke();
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

  const layouts = [
    {order:[2, 0, 1], align:'center', top:330, shape:'round', gap:27, emoji:'header'},
    {order:[0, 1, 2], align:'left', top:410, shape:'cards', gap:15, emoji:'footer'},
    {order:[1, 2, 0], align:'right', top:370, shape:'square', gap:19, emoji:'header'},
    {order:[2, 1, 0], align:'left', top:335, shape:'cards', gap:23, emoji:'footer'},
    {order:[0, 2, 1], align:'center', top:400, shape:'border', gap:26, emoji:'header'},
    {order:[1, 0, 2], align:'center', top:340, shape:'pills', gap:24, emoji:'footer'}
  ];

  return async number => {
    const id = Number(number);
    const random = randomFor(id);
    const [volumeOptions, boxOptions, workOptions] = messages;
    const slot = id - 1;
    const boxIndex = Math.floor(slot / volumeOptions.length) % boxOptions.length;
    const group = Math.floor(slot / (volumeOptions.length * boxOptions.length));
    const lines = [
      [volumeOptions[slot % volumeOptions.length]],
      [boxOptions[(boxIndex * 5 + slot) % boxOptions.length]],
      workOptions[(slot * 5 + boxIndex + group) % workOptions.length]
    ];
    const themeIndex = Math.floor(random() * themes.length);
    const theme = themes[themeIndex];
    const layout = layouts[Math.floor(random() * layouts.length)];
    const main = 70 + Math.floor(random() * 26);
    const secondary = 60 + Math.floor(random() * 12);
    const small = 43 + Math.floor(random() * 5);
    const emojiCount = Math.floor(random() * (theme.emoji.length + 1));
    const emojiOffset = Math.floor(random() * theme.emoji.length);
    const emoji = Array.from({length: emojiCount}, (_, index) =>
      theme.emoji[(emojiOffset + index) % theme.emoji.length]).join('  ');
    const order = layout.order;
    const left = 118;
    const panelWidth = width - left * 2;
    const align = layout.align;
    const x = align === 'center' ? width / 2 : align === 'right' ? width - left - 39 : left + 39;
    const blockHeights = order.map(key => key === 2 ? 220 : 148);
    const top = layout.top + Math.floor(random() * 60);
    const bottom = top + blockHeights.reduce((sum, size) => sum + size, 0) + layout.gap * (order.length - 1);

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d', {alpha:false});
    if (!ctx) throw new Error('Canvas unavailable');
    const image = await loadTextures();
    drawBackdrop(ctx, theme, image, themeIndex, random);

    ctx.fillStyle = theme.base + 'f7';
    ctx.strokeStyle = theme.accent;
    ctx.lineWidth = 4;
    if (layout.shape !== 'cards' && layout.shape !== 'pills') {
      ctx.beginPath();
      ctx.roundRect(left, top, panelWidth, bottom - top, layout.shape === 'round' ? 48 : 10);
      ctx.fill();
      if (layout.shape === 'border') ctx.stroke();
    }
    if (emoji) {
      const y = layout.emoji === 'header' ? top - 53 : bottom + 57;
      ctx.beginPath();
      ctx.roundRect(width / 2 - 150, y - 35, 300, 70, 35);
      ctx.fill();
      drawText(ctx, emoji, width / 2, y, {size:45, font:'system-ui', align:'center', fill:theme.accent});
    }

    let y = top;
    for (const [index, key] of order.entries()) {
      const blockHeight = blockHeights[index];
      if (layout.shape === 'cards' || layout.shape === 'pills') {
        const radius = layout.shape === 'pills' ? 64 : 16;
        ctx.beginPath();
        ctx.roundRect(left, y, panelWidth, blockHeight, radius);
        ctx.fillStyle = theme.base + 'f7';
        ctx.fill();
      } else if (index) {
        ctx.fillStyle = theme.accent;
        ctx.fillRect(left + 45, y - Math.floor(layout.gap / 2), panelWidth - 90, 2);
      }
      const [label, note] = lines[key];
      const featured = index === 0;
      drawText(ctx, label, x, y + (note ? 76 : blockHeight / 2), {
        size:featured ? main : secondary, font:theme.font, align, fill:featured ? theme.accent : theme.ink, boost:featured
      });
      if (note) {
        drawText(ctx, note, x, y + 156, {size:small, font:'sans-serif', align, fill:theme.ink});
      }
      y += blockHeight + layout.gap;
    }

    return new Promise((resolve, reject) => {
      canvas.toBlob(blob => blob ? resolve(URL.createObjectURL(blob)) : reject(new Error('PNG unavailable')), 'image/png');
    });
  };
})();
