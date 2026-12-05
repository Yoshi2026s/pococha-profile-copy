'use strict';

const {hasRadioBackground, createRadioBackground} = (() => {
  const width = 1080;
  const height = 1920;
  const titleText = 'ボイス認証枠';
  const thanksBlock = {
    key: 'thanks', lines: ['いつもありがとうございます。'], x: 114, y: 322, w: 708, h: 58, size: 46
  };

  const mincho = '"Yu Mincho", "Hiragino Mincho ProN", "Noto Serif CJK JP", serif';
  const gothic = '"Hiragino Kaku Gothic ProN", "Yu Gothic", Meiryo, sans-serif';
  const rounded = '"Hiragino Maru Gothic ProN", "M PLUS Rounded 1c", "Yu Gothic", Meiryo, sans-serif';
  const emojiFont = '"Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif';

  const finishes = {
    brass: {
      rim: '#fff0bc', rimShade: '#8b5124', reflection: '#ffd69132', grain: '#ffe5b412',
      textLight: '#fffef1', textShade: '#ebb66d', outline: '#1b120a', iconBase: '#302214', blur: 9
    },
    sticker: {
      rim: '#ffffff', rimShade: '#eba9d7', reflection: '#ffffffc4',
      textLight: '#b52c79', textShade: '#4f163e', outline: '#fffcff', iconBase: '#ffe1f4', blur: 8
    },
    banner: {
      rim: '#ffd8a7', rimShade: '#9c492e', reflection: '#ffcd9f24', grain: '#ffeece0b',
      textLight: '#fffaf0', textShade: '#eead79', outline: '#16232f', iconBase: '#14252e', blur: 7
    },
    neon: {
      rim: '#eeffff', rimShade: '#344473', reflection: '#a4d7ff47', grain: '#cce4ff0d',
      textLight: '#fbffff', textShade: '#b6cbff', outline: '#03091e', iconBase: '#090d2a', blur: 14
    }
  };

  // Registration numbers identify artwork even when a display name is edited.
  // Each block defines a caption and its line breaks in artwork coordinates.
  // Keep all captions above the sample stream's gift animation.
  // The first row fits to the left of the event calendar, even with a tall center crop.
  const designs = new Map([
    [161, {
      font: mincho, frame: 'brass', align: 'left',
      palette: {top: '#3b2a1b', middle: '#29231b', bottom: '#161916', edge: '#d3a56b', ink: '#f8e5be', shade: '#220c07aa'},
      title: {top: '#69502c', middle: '#36271c', bottom: '#171612', edge: '#e9b76b', ink: '#f8db95', shade: '#2f160cc7'},
      blocks: [
        {key: 'title', title: true, x: 142, y: 234, w: 501, h: 72, size: 70, icon: '🎙️'},
        {...thanksBlock, icon: '✨'},
        {key: 'box', lines: ['ボックス開封はご自由に'], x: 162, y: 385, w: 552, h: 52, size: 47, icon: '🎁'},
        {key: 'meter', lines: ['E帯にいる間だけ', 'メーターをやっています'], x: 142, y: 442, w: 572, h: 80, size: 49, icon: '📻'},
        {key: 'comments', lines: ['作業中のためコメントに', '対応できません'], x: 148, y: 527, w: 592, h: 80, size: 48, icon: '☕'}
      ]
    }],
    [162, {
      font: rounded, frame: 'sticker', align: 'center',
      palette: {top: '#fffaff', middle: '#fce8f4', bottom: '#f1d0ec', edge: '#dc98c8', ink: '#62244f', shade: '#91558394'},
      title: {top: '#fffafc', middle: '#ffd9ed', bottom: '#f8abdb', edge: '#eb92c0', ink: '#791850', shade: '#a0467ea1'},
      blocks: [
        {key: 'title', title: true, x: 148, y: 234, w: 493, h: 72, size: 71, icon: '💖', endIcon: '🌸', tilt: -0.6},
        {...thanksBlock, icon: '💗'},
        {key: 'box', lines: ['ボックス、開けていいよ！'], x: 170, y: 385, w: 622, h: 51, size: 52, icon: '🍓', tilt: 0.5},
        {key: 'comments', lines: ['いま作業中だから', 'コメントには返せないよ'], x: 146, y: 441, w: 662, h: 80, size: 54, icon: '🐰', tilt: -0.4},
        {key: 'meter', lines: ['メーターをやるのは', 'E帯のときだけだよ'], x: 192, y: 527, w: 621, h: 80, size: 56, icon: '✨', tilt: 0.5}
      ]
    }],
    [163, {
      font: mincho, frame: 'banner', align: 'center',
      palette: {top: '#183e49', middle: '#15303d', bottom: '#0c202c', edge: '#e19765', ink: '#fff1d6', shade: '#061521d9'},
      title: {top: '#664038', middle: '#462a32', bottom: '#251f2f', edge: '#ffbf89', ink: '#ffe0b9', shade: '#35172db8'},
      blocks: [
        {key: 'title', title: true, x: 152, y: 234, w: 488, h: 72, size: 76, icon: '🍁', endIcon: '🍁'},
        {...thanksBlock, icon: '🍵'},
        {key: 'box', lines: ['どなたでもボックス開封歓迎！'], x: 158, y: 385, w: 642, h: 52, size: 48, icon: '🎐'},
        {key: 'meter', lines: ['E帯のときに限り', 'メーターに取り組みます'], x: 185, y: 442, w: 608, h: 80, size: 51, icon: '🌄'},
        {key: 'comments', lines: ['コメントへの返信は', '作業中のためできません'], x: 172, y: 527, w: 634, h: 80, size: 50, icon: '🍂'}
      ]
    }],
    [164, {
      font: gothic, frame: 'neon', align: 'right',
      palette: {top: '#273b68', middle: '#151834', bottom: '#090824', edge: '#5aefff', ink: '#deebff', shade: '#45a0ff88'},
      title: {top: '#373d63', middle: '#202442', bottom: '#090c2b', edge: '#d9ff4d', ink: '#e7ff89', shade: '#a5eb4ca0'},
      blocks: [
        {key: 'title', title: true, x: 145, y: 234, w: 508, h: 69, size: 80, icon: '🎧', tilt: -1},
        {...thanksBlock, icon: '🙌'},
        {key: 'box', lines: ['ボックス開封OK！'], x: 170, y: 383, w: 475, h: 61, size: 46, icon: '💎'},
        {key: 'meter', lines: ['E帯限定で', 'メーターやります'], x: 139, y: 447, w: 658, h: 80, size: 61, icon: '⚡', edge: '#d9ff4d'},
        {key: 'comments', lines: ['コメント対応不可', 'ただいま作業中'], x: 192, y: 529, w: 628, h: 80, size: 57, icon: '🔇', edge: '#dba0ff'}
      ]
    }]
  ]);

  const artwork = new Map();
  const shownTreatments = new Map();
  const unsavedLocks = new Map();
  const lockKey = (id, block) => `pococha-profile-copy:radio-locks:v1:${id}:${block.key}`;
  const presetPrefix = id => `pococha-profile-copy:radio-presets:v1:${id}:`;
  const presetNameKey = (id, signature) => `pococha-profile-copy:radio-preset-names:v1:${id}:${signature}`;
  const presetBlockKeys = ['title', 'box', 'meter', 'comments', 'thanks'];
  const enclosedTreatments = ['sign', 'ribbon', 'speech', 'ticket', 'memo'];
  const openTreatments = ['marker', 'rail', 'direct', 'finder', 'underline'];
  const treatments = [...enclosedTreatments, ...openTreatments];
  const treatmentLabels = {
    sign: '看板', ribbon: 'リボン', speech: '吹き出し', ticket: '半券チケット', memo: 'テープ付きメモ',
    marker: '行ごとのマーカー', rail: '傍線付き字幕', direct: '縁取り直書き',
    finder: 'ファインダー字幕', underline: '手描き風の下線'
  };
  const presetLabels = {
    marker: 'マーカー', rail: '傍線', direct: '直書き',
    ticket: '半券', memo: 'メモ', finder: 'ファインダー', underline: '下線'
  };
  const treatmentAccents = {
    sign: {rays: 3, stars: 3, dots: 0},
    ribbon: {rays: 5, stars: 1, dots: 0},
    speech: {rays: 5, stars: 2, dots: 4},
    ticket: {rays: 0, stars: 3, dots: 4},
    memo: {rays: 2, stars: 1, dots: 6},
    marker: {rays: 3, stars: 1, dots: 6},
    rail: {rays: 5, stars: 1, dots: 0},
    direct: {rays: 4, stars: 3, dots: 3},
    finder: {rays: 4, stars: 1, dots: 5},
    underline: {rays: 2, stars: 3, dots: 2}
  };

  function restoreLocks(id, blocks) {
    return blocks.map(block => {
      const key = lockKey(id, block);
      if (unsavedLocks.has(key)) return unsavedLocks.get(key);
      try {
        const choice = localStorage.getItem(key);
        return treatments.includes(choice) ? choice : null;
      } catch {
        return null;
      }
    });
  }

  function saveLock(id, block, choice) {
    const key = lockKey(id, block);
    try {
      if (choice) localStorage.setItem(key, choice);
      else localStorage.removeItem(key);
      unsavedLocks.delete(key);
      return true;
    } catch {
      unsavedLocks.set(key, choice);
      return false;
    }
  }

  function encodePreset(blocks, choices) {
    const byKey = new Map(blocks.map((block, index) => [block.key, choices[index]]));
    return presetBlockKeys.map(key => byKey.get(key)).join(',');
  }

  function decodePreset(signature, blocks) {
    const saved = signature.split(',');
    const matchesLength = saved.length === presetBlockKeys.length || saved.length === presetBlockKeys.length - 1;
    if (!matchesLength || !saved.every(choice => treatments.includes(choice))) return null;
    return blocks.map(block => saved[presetBlockKeys.indexOf(block.key)] ?? null);
  }

  function storedPresetTime(key) {
    const time = Number(localStorage.getItem(key));
    return Number.isFinite(time) && time > 0 ? time : 0;
  }

  function writePresetName(id, signature, name) {
    const key = presetNameKey(id, signature);
    const trimmed = name.trim();
    if (trimmed) localStorage.setItem(key, trimmed);
    else localStorage.removeItem(key);
  }

  function clearPresetName(id, signature) {
    try {
      localStorage.removeItem(presetNameKey(id, signature));
    } catch {
      // A leftover name is invisible without the entry and is replaced on save.
    }
  }

  function savedPresets(id, blocks) {
    const prefix = presetPrefix(id);
    try {
      const entries = [];
      for (let index = 0; index < localStorage.length; index++) {
        const key = localStorage.key(index);
        if (!key?.startsWith(prefix)) continue;
        const signature = key.slice(prefix.length);
        const choices = decodePreset(signature, blocks);
        const time = storedPresetTime(key);
        if (!choices || !time) continue;
        const label = choices.filter(Boolean).map(choice => presetLabels[choice] ?? treatmentLabels[choice]).join('・');
        const name = localStorage.getItem(presetNameKey(id, signature)) ?? '';
        entries.push({id: signature, label, name, time});
      }
      return entries.sort((a, b) => b.time - a.time || a.id.localeCompare(b.id));
    } catch {
      return [];
    }
  }

  function savePreset(id, signature, name = '') {
    const key = presetPrefix(id) + signature;
    try {
      if (storedPresetTime(key)) return 'exists';
      // Publish the numeric entry last so an unfinished save stays out of the list.
      writePresetName(id, signature, name);
      try {
        localStorage.setItem(key, String(Date.now()));
      } catch {
        if (!storedPresetTime(key)) clearPresetName(id, signature);
        return false;
      }
      return 'saved';
    } catch {
      return false;
    }
  }

  function renamePreset(id, signature, name) {
    const key = presetPrefix(id) + signature;
    try {
      if (!storedPresetTime(key)) return false;
      writePresetName(id, signature, name);
      return true;
    } catch {
      return false;
    }
  }

  function deletePreset(id, signature) {
    try {
      localStorage.removeItem(presetPrefix(id) + signature);
    } catch {
      return false;
    }
    clearPresetName(id, signature);
    return true;
  }

  function chooseTreatments(reserved, previous = []) {
    const available = treatments.filter(choice => !reserved.includes(choice));
    const lastFree = reserved.lastIndexOf(null);
    let hasEnclosed = reserved.some(choice => enclosedTreatments.includes(choice));
    let hasOpen = reserved.some(choice => openTreatments.includes(choice));
    return reserved.map((choice, index) => {
      if (choice) return choice;
      // The last free caption supplies either style family still missing.
      const missing = index === lastFree
        ? (!hasEnclosed ? enclosedTreatments : !hasOpen ? openTreatments : null)
        : null;
      const eligible = available.filter(option => option !== previous[index] && (!missing || missing.includes(option)));
      const selected = eligible[Math.floor(Math.random() * eligible.length)];
      available.splice(available.indexOf(selected), 1);
      hasEnclosed ||= enclosedTreatments.includes(selected);
      hasOpen ||= openTreatments.includes(selected);
      return selected;
    });
  }

  function loadArtwork(id) {
    if (!artwork.has(id)) {
      const image = new Image();
      image.src = './radio-art/' + id + '.webp?v=9';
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
    if (frame === 'banner') {
      const shoulder = Math.max(26 - inset, 9);
      ctx.moveTo(inset + shoulder, inset);
      ctx.lineTo(right - shoulder, inset);
      ctx.lineTo(right - shoulder, inset + 10);
      ctx.lineTo(right, inset + 10);
      ctx.lineTo(right, bottom - 10);
      ctx.lineTo(right - shoulder, bottom - 10);
      ctx.lineTo(right - shoulder, bottom);
      ctx.lineTo(inset + shoulder, bottom);
      ctx.lineTo(inset + shoulder, bottom - 10);
      ctx.lineTo(inset, bottom - 10);
      ctx.lineTo(inset, inset + 10);
      ctx.lineTo(inset + shoulder, inset + 10);
      ctx.closePath();
      return;
    }
    const corner = frame === 'brass' ? 19 : 39;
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

  function panelPaint(ctx, h, palette) {
    const paint = ctx.createLinearGradient(0, 0, 0, h);
    paint.addColorStop(0, palette.top);
    paint.addColorStop(0.47, palette.middle);
    paint.addColorStop(0.5, palette.bottom);
    paint.addColorStop(1, palette.middle);
    return paint;
  }

  function drawFrame(ctx, frame, {w, h}, palette, featured) {
    const finish = finishes[frame];
    ctx.fillStyle = panelPaint(ctx, h, palette);
    ctx.shadowColor = palette.shade;
    ctx.shadowBlur = finish.blur;
    ctx.shadowOffsetY = frame === 'neon' ? 0 : 4;
    traceFrame(ctx, frame, w, h);
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;

    ctx.save();
    ctx.clip();
    const reflection = ctx.createLinearGradient(w * 0.15, 0, w * 0.58, h * 0.75);
    reflection.addColorStop(0, finish.reflection);
    reflection.addColorStop(0.28, '#ffffff00');
    reflection.addColorStop(0.33, finish.reflection);
    reflection.addColorStop(0.39, '#ffffff00');
    reflection.addColorStop(0.61, '#ffffff00');
    reflection.addColorStop(0.67, finish.reflection);
    reflection.addColorStop(0.8, '#ffffff00');
    ctx.fillStyle = reflection;
    ctx.fillRect(0, 0, w, h);
    if (finish.grain) {
      ctx.fillStyle = finish.grain;
      for (let y = 8; y < h; y += 5) ctx.fillRect(0, y, w, 1);
    }
    ctx.restore();

    const rim = ctx.createLinearGradient(0, 0, w * 0.28, h);
    rim.addColorStop(0, finish.rim);
    rim.addColorStop(0.38, palette.edge);
    rim.addColorStop(0.67, finish.rimShade);
    rim.addColorStop(1, palette.edge);
    ctx.strokeStyle = rim;
    ctx.lineWidth = featured ? 8 : 6;
    traceFrame(ctx, frame, w, h, 4);
    ctx.stroke();

    ctx.strokeStyle = frame === 'sticker' ? '#fff9fd' : palette.edge;
    ctx.lineWidth = frame === 'neon' && featured ? 3 : 2;
    traceFrame(ctx, frame, w, h, 12);
    ctx.stroke();
    drawTrim(ctx, frame, w, h, palette.edge, finish.rim);
  }

  function drawTrim(ctx, frame, w, h, edge, highlight) {
    ctx.fillStyle = edge;
    ctx.strokeStyle = highlight;
    ctx.lineWidth = 1.5;
    if (frame === 'brass') {
      for (const x of [24, w - 24]) {
        for (const y of [23, h - 23]) {
          ctx.beginPath();
          ctx.arc(x, y, 4.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
      }
    } else if (frame === 'sticker') {
      ctx.fillStyle = highlight;
      for (const [x, y] of [[h / 4, h * 0.29], [w - h / 4, h * 0.7]]) {
        drawTwinkle(ctx, x, y, 7);
      }
    } else if (frame === 'banner') {
      for (const x of [24, w - 24]) {
        ctx.beginPath();
        ctx.moveTo(x, h / 2 - 6);
        ctx.lineTo(x + 5, h / 2);
        ctx.lineTo(x, h / 2 + 6);
        ctx.lineTo(x - 5, h / 2);
        ctx.closePath();
        ctx.fill();
      }
    } else {
      for (let n = 0; n < 3; n++) {
        ctx.fillRect(53 + n * 13, 12, 9, 3);
        ctx.fillRect(w - 62 - n * 13, h - 15, 9, 3);
      }
    }
  }

  function drawTwinkle(ctx, x, y, radius) {
    ctx.beginPath();
    ctx.moveTo(x, y - radius);
    ctx.quadraticCurveTo(x + 1, y - 1, x + radius, y);
    ctx.quadraticCurveTo(x + 1, y + 1, x, y + radius);
    ctx.quadraticCurveTo(x - 1, y + 1, x - radius, y);
    ctx.quadraticCurveTo(x - 1, y - 1, x, y - radius);
    ctx.fill();
  }

  function drawEffectAccents(ctx, {w, h}, rows, palette, finish, treatment, featured) {
    const {rays, stars, dots} = treatmentAccents[treatment];
    const leftMargin = Math.min(...rows.map(row => row.left));
    const rightMargin = w - Math.max(...rows.map(row => row.left + row.width));
    for (const rightSide of [false, true]) {
      const reach = Math.min(featured ? 94 : 74, (rightSide ? rightMargin : leftMargin) - 5);
      ctx.save();
      if (rightSide) {
        ctx.translate(w, h);
        ctx.rotate(Math.PI);
      }

      // Keep the tapered speed lines and stars in the margins of the lettering.
      const energy = ctx.createLinearGradient(0, 0, reach, 0);
      energy.addColorStop(0, palette.edge + 'ee');
      energy.addColorStop(0.45, palette.edge + '85');
      energy.addColorStop(1, palette.edge + '00');
      ctx.fillStyle = energy;
      ctx.beginPath();
      for (let index = 0; index < rays; index++) {
        const y = h * (0.14 + 0.62 * index / rays);
        const length = reach * (0.55 + (index % 3) * 0.2);
        ctx.moveTo(4 + (index % 2) * 4, y);
        ctx.lineTo(length, y + h * 0.13);
        ctx.lineTo(4 + (index % 2) * 4, y + (featured ? 4 : 3));
        ctx.closePath();
      }
      ctx.fill();

      ctx.fillStyle = palette.edge;
      ctx.globalAlpha = 0.54;
      for (let index = 0; index < dots; index++) {
        const x = 10 + index * 7;
        if (x + 3 > reach) break;
        const y = h - 10 - (index % 2) * 5;
        ctx.beginPath();
        ctx.arc(x, y, 2.4 - index * 0.22, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = featured ? 1 : 0.88;
      ctx.shadowColor = palette.edge;
      ctx.shadowBlur = featured ? 10 : 5;
      ctx.fillStyle = finish.rim;
      for (let index = 0; index < stars; index++) {
        const x = 13 + index * 15;
        const y = 10 + (index % 2) * h * 0.14;
        const radius = (featured ? 9 : 7) - index * 2;
        if (x + radius > reach) break;
        drawTwinkle(ctx, x, y, radius);
      }
      ctx.restore();
    }
  }

  function drawIcon(ctx, icon, x, y, size, palette, finish, badge) {
    const radius = size / 2 + 5;
    if (badge) {
      const material = ctx.createRadialGradient(x - radius / 3, y - radius / 3, 0, x, y, radius);
      material.addColorStop(0, palette.top);
      material.addColorStop(1, finish.iconBase);
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fillStyle = material;
      ctx.fill();
      ctx.strokeStyle = palette.edge;
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
    ctx.textAlign = 'center';
    ctx.font = `${size}px ${emojiFont}`;
    ctx.fillStyle = palette.ink;
    ctx.fillText(icon, x, y);
  }

  function drawLettering(ctx, rows, x, size, palette, finish, featured) {
    const depth = size * (featured ? 0.045 : 0.03);
    ctx.lineJoin = 'round';
    ctx.shadowColor = palette.edge;
    ctx.shadowBlur = featured ? finish.blur * 0.8 : 0;
    ctx.strokeStyle = palette.edge;
    ctx.lineWidth = size * (featured ? 0.15 : 0.12);
    for (const {line, y} of rows) ctx.strokeText(line, x, y + depth);

    ctx.shadowBlur = 0;
    ctx.strokeStyle = finish.outline;
    ctx.lineWidth = size * (featured ? 0.085 : 0.075);
    for (const {line, y} of rows) ctx.strokeText(line, x, y);

    for (const {line, y} of rows) {
      const ink = ctx.createLinearGradient(0, y - size / 2, 0, y + size / 2);
      ink.addColorStop(0, finish.textLight);
      ink.addColorStop(0.28, finish.textLight);
      ink.addColorStop(0.35, palette.ink);
      ink.addColorStop(0.67, palette.ink);
      ink.addColorStop(1, finish.textShade);
      ctx.fillStyle = ink;
      ctx.fillText(line, x, y);
    }
  }

  function drawRibbon(ctx, w, h, palette) {
    const center = h / 2;
    const edge = ctx.createLinearGradient(0, 0, 0, h);
    edge.addColorStop(0, palette.edge);
    edge.addColorStop(1, palette.bottom);
    ctx.fillStyle = edge;
    ctx.beginPath();
    ctx.moveTo(4, 19);
    ctx.lineTo(w - 4, 19);
    ctx.lineTo(w - 17, center);
    ctx.lineTo(w - 4, h - 19);
    ctx.lineTo(4, h - 19);
    ctx.lineTo(17, center);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = panelPaint(ctx, h, palette);
    ctx.fillRect(20, 8, w - 40, h - 16);
    ctx.fillStyle = palette.edge;
    ctx.fillRect(20, 8, w - 40, 3);
    ctx.fillRect(20, h - 11, w - 40, 3);
    ctx.fillStyle = palette.edge + '66';
    ctx.fillRect(24, 13, w - 48, 2);
    ctx.fillRect(24, h - 15, w - 48, 2);
  }

  function drawSpeech(ctx, w, h, palette) {
    const lower = h - 7;
    ctx.beginPath();
    ctx.moveTo(42, 7);
    ctx.lineTo(w - 36, 7);
    ctx.quadraticCurveTo(w - 7, 7, w - 7, 36);
    ctx.lineTo(w - 7, lower - 26);
    ctx.quadraticCurveTo(w - 7, lower, w - 36, lower);
    ctx.lineTo(43, lower);
    ctx.quadraticCurveTo(22, lower, 16, lower - 17);
    ctx.lineTo(5, lower - 13);
    ctx.lineTo(16, lower - 34);
    ctx.lineTo(16, 34);
    ctx.quadraticCurveTo(16, 7, 42, 7);
    ctx.closePath();
    ctx.fillStyle = panelPaint(ctx, h, palette);
    ctx.strokeStyle = palette.edge;
    ctx.lineWidth = 3;
    ctx.fill();
    ctx.stroke();
  }

  function drawTicket(ctx, w, h, palette) {
    const top = 5;
    const bottom = h - 5;
    const left = 5;
    const right = w - 5;
    const center = h / 2;
    const notch = 11;
    ctx.beginPath();
    ctx.moveTo(left, top);
    ctx.lineTo(right, top);
    ctx.lineTo(right, center - notch);
    ctx.arc(right, center, notch, -Math.PI / 2, Math.PI / 2, true);
    ctx.lineTo(right, bottom);
    ctx.lineTo(left, bottom);
    ctx.lineTo(left, center + notch);
    ctx.arc(left, center, notch, Math.PI / 2, -Math.PI / 2, true);
    ctx.closePath();
    ctx.fillStyle = panelPaint(ctx, h, palette);
    ctx.strokeStyle = palette.edge;
    ctx.lineWidth = 3;
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.setLineDash([4, 5]);
    ctx.lineWidth = 2;
    for (const x of [left + 18, right - 18]) {
      ctx.moveTo(x, top + 6);
      ctx.lineTo(x, bottom - 6);
    }
    ctx.stroke();
    ctx.setLineDash([]);
  }

  function drawMemo(ctx, w, h, palette) {
    const right = w - 12;
    const bottom = h - 5;
    const fold = 16;
    ctx.fillStyle = panelPaint(ctx, h, palette);
    ctx.beginPath();
    ctx.moveTo(12, 8);
    ctx.lineTo(right, 8);
    ctx.lineTo(right, bottom - fold);
    ctx.lineTo(right - fold, bottom);
    ctx.lineTo(12, bottom);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = palette.edge;
    ctx.beginPath();
    ctx.moveTo(right - fold, bottom);
    ctx.lineTo(right - fold, bottom - fold);
    ctx.lineTo(right, bottom - fold);
    ctx.fill();

    ctx.save();
    ctx.translate(29, 10);
    ctx.rotate(-0.22);
    ctx.fillStyle = palette.edge + 'e8';
    ctx.fillRect(-24, -5, 48, 11);
    ctx.fillStyle = palette.top + '66';
    for (let x = -20; x < 23; x += 7) ctx.fillRect(x, -5, 2, 11);
    ctx.restore();
  }

  function drawWash(ctx, w, h, color) {
    ctx.save();
    ctx.translate(w / 2, h / 2);
    ctx.scale(w / 2, h / 2);
    const shade = ctx.createRadialGradient(0, 0, 0, 0, 0, 1.12);
    shade.addColorStop(0, color + 'f5');
    shade.addColorStop(0.7, color + 'e9');
    shade.addColorStop(1, color + '00');
    ctx.fillStyle = shade;
    ctx.fillRect(-1, -1, 2, 2);
    ctx.restore();
  }

  function drawTreatment(ctx, treatment, frame, block, palette, rows, size, pad, featured) {
    const {w, h} = block;
    switch (treatment) {
      case 'sign':
        drawFrame(ctx, frame, block, palette, featured);
        break;
      case 'ribbon':
        drawRibbon(ctx, w, h, palette);
        break;
      case 'speech':
        drawSpeech(ctx, w, h, palette);
        break;
      case 'ticket':
        drawTicket(ctx, w, h, palette);
        break;
      case 'memo':
        drawMemo(ctx, w, h, palette);
        break;
      case 'marker': {
        const stripe = size;
        ctx.strokeStyle = palette.edge;
        ctx.lineWidth = featured ? 4 : 2;
        for (const {left, width, y} of rows) {
          const paint = ctx.createLinearGradient(0, y - stripe / 2, 0, y + stripe / 2);
          paint.addColorStop(0, palette.top);
          paint.addColorStop(0.42, palette.middle);
          paint.addColorStop(1, palette.bottom);
          ctx.fillStyle = paint;
          ctx.beginPath();
          ctx.roundRect(left - 8, y - stripe / 2, width + 16, stripe, 7);
          ctx.fill();
          ctx.stroke();
        }
        break;
      }
      case 'rail':
        drawWash(ctx, w, h, palette.bottom);
        ctx.fillStyle = palette.edge;
        ctx.fillRect(pad - 13, h * 0.19, featured ? 7 : 5, h * 0.62);
        ctx.fillStyle = palette.edge + '66';
        ctx.fillRect(pad - 18, h * 0.29, 2, h * 0.42);
        break;
      case 'direct':
        drawWash(ctx, w, h, palette.bottom);
        break;
      case 'finder':
        drawWash(ctx, w, h, palette.bottom);
        ctx.strokeStyle = palette.edge;
        ctx.lineWidth = featured ? 5 : 3;
        ctx.lineCap = 'round';
        ctx.beginPath();
        for (const [x, dx] of [[10, 1], [w - 10, -1]]) {
          for (const [y, dy] of [[9, 1], [h - 9, -1]]) {
            ctx.moveTo(x + dx * 19, y);
            ctx.lineTo(x, y);
            ctx.lineTo(x, y + dy * 12);
          }
        }
        ctx.stroke();
        break;
      case 'underline':
        drawWash(ctx, w, h, palette.bottom);
        ctx.strokeStyle = palette.edge;
        ctx.lineWidth = featured ? 5 : 4;
        ctx.lineCap = 'round';
        ctx.beginPath();
        for (const {left, width, y} of rows) {
          const baseline = Math.min(y + size * 0.52, h - 5);
          ctx.moveTo(left, baseline);
          ctx.quadraticCurveTo(left + width * 0.52, baseline + 3, left + width, baseline - 2);
        }
        ctx.stroke();
        break;
    }
  }

  function drawBlock(ctx, design, block, treatment) {
    const {x, y, w, h, icon, endIcon, title = false, tilt = 0, edge} = block;
    const thanks = block.key === thanksBlock.key;
    const featured = title || thanks;
    const colors = featured ? design.title : design.palette;
    const palette = edge ? {...colors, edge} : colors;
    const finish = finishes[design.frame];
    const lines = title ? [titleText] : block.lines;
    ctx.save();
    ctx.translate(x + w / 2, y + h / 2);
    ctx.rotate(tilt * Math.PI / 180);
    ctx.translate(-w / 2, -h / 2);
    ctx.beginPath();
    ctx.rect(0, 0, w, h);
    ctx.clip();

    const iconSize = thanks ? 27 : title ? Math.min(58, h * 0.4) : 38;
    const pad = thanks ? 26 : design.frame === 'sticker' ? 42 : 34;
    const left = pad + iconSize + (thanks ? 7 : 14);
    const right = w - pad - (endIcon ? iconSize + 14 : 0);
    const align = title && design.frame === 'neon' ? 'center' : design.align;
    const textX = align === 'left' ? left : align === 'right' ? right : (left + right) / 2;
    ctx.textBaseline = 'middle';

    const weight = featured ? 900 : 700;
    ctx.font = `${weight} ${block.size}px ${design.font}`;
    const maxWidth = Math.max(...lines.map(line => ctx.measureText(line).width));
    const verticalPadding = Math.min(27, h * 0.15);
    const size = Math.floor(Math.min(block.size, block.size * (right - left - 5) / maxWidth, (h - verticalPadding) / (lines.length * 1.08)));
    const font = `${weight} ${size}px ${design.font}`;
    ctx.font = font;
    const rows = lines.map((line, index) => {
      const width = ctx.measureText(line).width;
      const inset = align === 'left' ? 0 : align === 'right' ? width : width / 2;
      const y = h / 2 + (index - (lines.length - 1) / 2) * size * 1.08;
      return {line, y, width, left: textX - inset};
    });
    drawTreatment(ctx, treatment, design.frame, block, palette, rows, size, pad, featured);
    drawEffectAccents(ctx, block, rows, palette, finish, treatment, featured);

    const badge = treatment === 'sign';
    drawIcon(ctx, icon, pad + iconSize / 2, h / 2, iconSize, palette, finish, badge);
    if (endIcon) drawIcon(ctx, endIcon, w - pad - iconSize / 2, h / 2, iconSize, palette, finish, badge);
    ctx.font = font;
    ctx.textAlign = align;
    drawLettering(ctx, rows, textX, size, palette, finish, featured);
    ctx.restore();
  }

  const hasRadioBackground = number => designs.has(Number(number));

  async function createRadioBackground(number, receiveOnShown, fixed, preset, captionIndex) {
    const id = Number(number);
    const design = designs.get(id);
    if (!design) throw new Error('Radio background unavailable');
    const requested = preset ? decodePreset(preset, design.blocks) : null;
    if (preset && (!requested || !storedPresetTime(presetPrefix(id) + preset))) {
      throw new Error('Saved combination unavailable');
    }

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d', {alpha: false});
    if (!ctx) throw new Error('Canvas unavailable');
    const image = await loadArtwork(id);
    ctx.drawImage(image, 0, 0, width, height);
    const previous = shownTreatments.get(id);
    const isReroll = Boolean(!requested && fixed && previous);
    const locked = isReroll ? previous.map((choice, index) => fixed[index] ? choice : null)
      : restoreLocks(id, design.blocks);
    let reserved = locked;
    if (requested) {
      reserved = requested.map((choice, index) => choice ?? locked[index]);
    } else if (isReroll && captionIndex !== undefined) {
      reserved = previous.map((choice, index) => index === captionIndex ? locked[index] : choice);
    }
    const choices = chooseTreatments(reserved, previous);
    for (const [index, block] of design.blocks.entries()) drawBlock(ctx, design, block, choices[index]);

    const png = await new Promise((resolve, reject) => {
      canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error('PNG unavailable')), 'image/png');
    });
    if (receiveOnShown) {
      const signature = encodePreset(design.blocks, choices);
      receiveOnShown(
        () => shownTreatments.set(id, choices),
        design.blocks.map((block, index) => ({
          text: block.title ? titleText : block.lines.join(''),
          treatment: treatmentLabels[choices[index]],
          fixed: locked[index] === choices[index]
        })),
        (index, locked) => saveLock(id, design.blocks[index], locked ? choices[index] : null),
        {
          id: signature,
          list: () => savedPresets(id, design.blocks),
          save: name => savePreset(id, signature, name),
          rename: (saved, name) => renamePreset(id, saved, name),
          remove: saved => deletePreset(id, saved)
        }
      );
    }
    return URL.createObjectURL(png);
  }

  return {hasRadioBackground, createRadioBackground};
})();
