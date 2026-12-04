  /* ---------- 星露谷风像素猫咪牌面 ---------- */
  var CAT_PALETTES = [
    { fur: '#e8a04a', light: '#ffd8a0', dark: '#b76a2a', eye: '#4f8b57' },
    { fur: '#9aa0aa', light: '#d9dde3', dark: '#666e7b', eye: '#d8a94e' },
    { fur: '#f4ead6', light: '#fff8e8', dark: '#c9bca2', eye: '#5aa0c0' },
    { fur: '#40384a', light: '#6b6076', dark: '#241f2f', eye: '#e8c45a' },
    { fur: '#d7b48f', light: '#f2dec3', dark: '#a67c52', eye: '#6fa3a9' },
    { fur: '#b9a3c9', light: '#e6daf0', dark: '#8a6f9e', eye: '#e0a44a' },
    { fur: '#e9cf8c', light: '#fff0bd', dark: '#bb9a50', eye: '#5f8f6b' },
    { fur: '#7fa6a2', light: '#c6ded9', dark: '#52756f', eye: '#d9a25a' },
    { fur: '#e0a9a3', light: '#f6d9d3', dark: '#b87873', eye: '#6b9b7a' },
    { fur: '#adb98e', light: '#dce5bd', dark: '#7c8a60', eye: '#d6a24a' },
    { fur: '#94acc4', light: '#cfdfec', dark: '#657f99', eye: '#e2b85a' },
    { fur: '#c9c3bb', light: '#ece7dd', dark: '#969088', eye: '#7fa86b' }
  ];

  function hashStr(s) {
    var h = 0;
    for (var i = 0; i < s.length; i++) { h = (h * 31 + s.charCodeAt(i)) | 0; }
    return Math.abs(h);
  }

  function suitTint(key) {
    return { wands: '#e07a5f', cups: '#6fa8d0', swords: '#8e93b8', pentacles: '#8fae83' }[key] || '#e9c46a';
  }

  /* 32×32 像素画布工具 */
  function pxNew(w, h) {
    var g = [], y, x;
    for (y = 0; y < h; y++) { g[y] = []; for (x = 0; x < w; x++) g[y][x] = '.'; }
    return g;
  }
  function pxRect(g, x, y, w, h, ch) {
    for (var j = y; j < y + h; j++) {
      if (!g[j]) continue;
      for (var i = x; i < x + w; i++) if (i >= 0 && i < g[j].length) g[j][i] = ch;
    }
  }
  function pxRows(g, rows, ch, dx, dy) {
    dx = dx || 0; dy = dy || 0;
    for (var k = 0; k < rows.length; k++) {
      var r = rows[k];
      pxRect(g, r[1] + dx, r[0] + dy, r[2] - r[1] + 1, 1, ch);
    }
  }
  function pxDots(g, pts, ch, dx, dy) {
    dx = dx || 0; dy = dy || 0;
    for (var k = 0; k < pts.length; k++) {
      var p = pts[k], yy = p[1] + dy, xx = p[0] + dx;
      if (g[yy] && g[yy][xx] !== undefined) g[yy][xx] = ch;
    }
  }
  function insetRows(rows) {
    var out = [];
    rows.forEach(function (r) {
      var w = r[2] - r[1] + 1;
      if (w >= 3) out.push([r[0], r[1] + 1, r[2] - 1]);
    });
    return out;
  }
  function pxSVG(g, colors) {
    var s = '';
    for (var y = 0; y < g.length; y++) {
      var x = 0;
      while (x < g[y].length) {
        var ch = g[y][x], col = colors[ch];
        if (!col) { x++; continue; }
        var x2 = x + 1;
        while (x2 < g[y].length && g[y][x2] === ch) x2++;
        s += '<rect x="' + x + '" y="' + y + '" width="' + (x2 - x) + '" height="1" fill="' + col + '"/>';
        x = x2;
      }
    }
    return s;
  }

  /* ---- 塔罗象征符号：8×8 像素图，用于牌面上方的象征带 ---- */
  // Y金 W白 K黑 R红 B蓝 G绿 P紫 O橙 .透明
  var TAROT_GLYPHS = {
    '0':  ['..RRRR..','.RRRRRR.','.RRYRRR.','..RRRR..','....Y...','....Y...','....Y...','....Y...'],
    'I':  ['........','.YY..YY.','Y..YY..Y','Y..YY..Y','.YY..YY.','........','...YY...','...YY...'],
    'II': ['..YYYY..','.YY..YY.','YY....YY','YY....YY','.YY..YY.','..YYYY..','.K....K.','.K....K.'],
    'III':['Y.Y.Y...','YYYYYYY.','.YYYYY..','..YYY...','...Y....','...Y....','..GYG...','..GYG...'],
    'IV': ['.RRRRRR.','.RR..RR.','.RR..RR.','.RRRRRR.','.RR..RR.','.RR..RR.','.RRRRRR.','RRRRRRRR'],
    'V':  ['..YYY...','.YY.YY..','.YY.YY..','..YYY...','...Y....','...YY...','...Y....','...YY...'],
    'VI': ['.RR..RR.','RRRRRRRR','RRRRRRRR','.RRRRRR.','..RRRR..','...RR...','........','........'],
    'VII':['..YYYY..','.Y....Y.','Y..YY..Y','Y.YKKY.Y','Y.YKKY.Y','Y..YY..Y','.Y....Y.','..YYYY..'],
    'VIII':['..OOOO..','.O....O.','O..OO..O','O.OOOO.O','O..OO..O','.O....O.','..OOOO..','...OO...'],
    'IX': ['...Y....','..YYY...','.Y....Y.','.Y....Y.','.Y.YY.Y.','..YYY...','...Y....','...Y....'],
    'X':  ['..YYYY..','.Y....Y.','Y..YY..Y','Y.YKKY.Y','Y.YKKY.Y','Y..YY..Y','.Y....Y.','..YYYY..'],
    'XI': ['....Y...','....Y...','YYYYYYYY','.Y....Y.','.Y....Y.','YY....YY','........','........'],
    'XII':['...Y....','..YYY...','...Y....','...Y....','..YYY...','.Y.Y.Y..','Y..Y..Y.','........'],
    'XIII':['.....KK.','....K...','...K....','..K.....','.K......','K.......','KKKK....','........'],
    'XIV':['.BBB..BBB','.B.B..B.B','.B.B..B.B','..B....B.','...B..B..','....BB...','.........','.........'],
    'XV': ['K......K','KK....KK','.KK..KK.','..KKKK..','...KK...','..KKKK..','.KK..KK.','........'],
    'XVI':['...Y....','..YY....','.Y......','..BBBB..','..B..B..','..B..B..','..BBBB..','.YYYYYY.'],
    'XVII':['..Y..Y..','...YY...','YYYYYYYY','...YY...','..Y..Y..','........','...YY...','..Y..Y..'],
    'XVIII':['..YYY...','.YY..Y..','YY......','YY......','YY......','.YY..Y..','..YYY...','........'],
    'XIX':['..Y..Y..','...YY...','.YYYYYY.','YY....YY','YY.YY.YY','YY....YY','.YYYYYY.','...YY...'],
    'XX': ['..YYYYY.','.YY.....','YYY.....','.YY.....','..YYYYY.','....Y...','....Y...','........'],
    'XXI':['..GGGG..','.G....G.','G..GG..G','G.G..G.G','G.G..G.G','G..GG..G','.G....G.','..GGGG..']
  };

  // 小牌花色点数（5×5）
  var SUIT_PIPS = {
    wands:     ['..O..','..O..','..O..','..O..','..O..'],
    cups:      ['.B.B.','.B.B.','.BBB.','..B..','.....'],
    swords:    ['..W..','..W..','..W..','.WWW.','.....'],
    pentacles: ['.YYY.','Y.Y.Y','.YYY.','.....','.....']
  };
  // 宫廷牌身份标记（8×8）：侍从/骑士/王后/国王
  var COURT_GLYPHS = {
    'P': ['..Y..','.YYY.','YYYYY','YYYYY','..Y..','..Y..','..Y..','.....'],
    'N': ['.YYY.','YYYYY','Y.K.Y','YYYYY','.YYY.','..Y..','..Y..','.....'],
    'Q': ['Y.Y.Y','YYYYY','.YYY.','YYYYY','.YYY.','..Y..','..Y..','.....'],
    'K': ['Y.Y.Y','YYYYY','.YYY.','YYYYY','.YYY.','..Y..','..Y..','.Y.Y.']
  };

  // 象征符号字符 → 网格颜色键
  var GLYPH_CHAR = { Y: '1', W: '2', K: '3', R: '4', B: '5', G: '6', O: '7' };
  function paintGlyph(g, rows, ox, oy, scale) {
    scale = scale || 1;
    for (var y = 0; y < rows.length; y++) {
      for (var x = 0; x < rows[y].length; x++) {
        var key = GLYPH_CHAR[rows[y][x]];
        if (!key) continue;
        pxRect(g, ox + x * scale, oy + y * scale, scale, scale, key);
      }
    }
  }

  // 牌面上方的塔罗象征带：大牌专属符号 / 数字牌点数 / 宫廷牌身份
  function paintTarotBand(g, card, kind, seed) {
    var isMajor = card.arcana === 'major';
    var bandBg = isMajor ? '8' : (kind === 'wands' ? 'a' : kind === 'cups' ? 'm' : kind === 'swords' ? 'k' : 'j');
    pxRect(g, 0, 0, 32, 11, bandBg);
    pxRect(g, 0, 0, 32, 1, '9');
    pxRect(g, 0, 10, 32, 1, '9');

    if (isMajor) {
      var gl = TAROT_GLYPHS[card.num] || TAROT_GLYPHS['0'];
      var gw = gl[0].length;
      paintGlyph(g, gl, Math.floor((32 - gw) / 2), 2, 1);
    } else if (card.num === 'P' || card.num === 'N' || card.num === 'Q' || card.num === 'K') {
      var cg = COURT_GLYPHS[card.num];
      paintGlyph(g, cg, 12, 1, 1);
    } else {
      var n = card.num === 'A' ? 1 : parseInt(card.num, 10);
      if (isNaN(n) || n < 1) n = 1;
      if (n > 10) n = 10;
      var pip = SUIT_PIPS[kind] || SUIT_PIPS.pentacles;
      var rows = n <= 5 ? [n] : [Math.ceil(n / 2), Math.floor(n / 2)];
      if (rows.length === 1) {
        var total = n * 5 + (n - 1), sx = Math.floor((32 - total) / 2);
        for (var i = 0; i < n; i++) paintGlyph(g, pip, sx + i * 6, 3, 1);
      } else {
        var top = rows[0], bot = rows[1];
        var tw = top * 5 + (top - 1), tx = Math.floor((32 - tw) / 2);
        var bw = bot * 5 + (bot - 1), bx = Math.floor((32 - bw) / 2);
        for (var a = 0; a < top; a++) paintGlyph(g, pip, tx + a * 6, 1, 1);
        for (var b = 0; b < bot; b++) paintGlyph(g, pip, bx + b * 6, 6, 1);
      }
    }
  }

  function sceneColors(kind) {
    if (kind === 'wands') return { sky: '#f3ce8e', hill: '#d2a861', grass: '#82a34e', gd: '#5f8039', soil: '#9b6b3f', sd: '#79502e', star: '#fff1c0', flower: '#e07b50' };
    if (kind === 'cups') return { sky: '#bcdcea', hill: '#8fb8c4', grass: '#6f9e4a', gd: '#527d3a', soil: '#8b623d', sd: '#6b4a2f', star: '#eaf6ff', flower: '#e49bb6' };
    if (kind === 'swords') return { sky: '#c9cedd', hill: '#9aa1b2', grass: '#6f8a5a', gd: '#536b48', soil: '#7d8494', sd: '#5d6474', star: '#a8d8e8', flower: '#c9cedd' };
    if (kind === 'pentacles') return { sky: '#c7e3c0', hill: '#8fbf7a', grass: '#6f9e4a', gd: '#527d3a', soil: '#8b623d', sd: '#6b4a2f', star: '#fff1c0', flower: '#e07b8a' };
    return { sky: '#465278', hill: '#3d5a64', grass: '#6f9e4a', gd: '#527d3a', soil: '#8b623d', sd: '#6b4a2f', star: '#f6e6a8', flower: '#e9a5c0' };
  }

  function paintScene(g, kind, seed, off) {
    off = off || 0;
    var c = sceneColors(kind), night = kind === 'major';
    pxRect(g, 1, 1 + off, 30, 10, night ? 'n' : 's');
    pxRows(g, [[13, 1, 7], [13, 25, 30], [14, 1, 9], [14, 22, 30], [15, 1, 5], [15, 27, 30]], 'h', 0, off - 2);
    pxRect(g, 1, 12 + off, 30, 4, 'g');
    pxRect(g, 1, 16 + off, 30, 32, 't');
    for (var fy = 18; fy <= 41; fy += 2) pxRect(g, 2 + (fy % 3), fy + off, 28, 1, 'T');
    [[2, 13], [4, 14], [6, 12], [26, 13], [29, 14], [3, 15], [28, 15], [5, 15]].forEach(function (p, i) {
      pxRect(g, p[0], p[1] + off, 1, 2, i % 2 ? 'G' : 'v');
    });
    if (night) {
      [[25, 3], [29, 2], [28, 7], [24, 9], [21, 3], [30, 6]].forEach(function (p) { pxRect(g, p[0], p[1] + off, 1, 1, 'S'); });
      pxRect(g, 26, 3 + off, 3, 1, 'q'); pxRect(g, 25, 4 + off, 1, 1, 'q'); pxRect(g, 28, 4 + off, 1, 1, 'q');
    } else {
      pxRect(g, 22, 3 + off, 4, 1, 'q'); pxRect(g, 23, 2 + off, 3, 1, 'q');
      pxRect(g, 28, 6 + off, 3, 1, 'q');
    }
    [[3, 14], [8, 15], [25, 14], [28, 15]].forEach(function (p, i) {
      pxRect(g, p[0], p[1] + off, 1, 1, i % 2 ? 'B' : 'Z');
      pxRect(g, p[0], p[1] + 1 + off, 1, 1, 'v');
    });
    pxRect(g, 0, 0, 32, 1, 'x'); pxRect(g, 0, 42, 32, 1, 'x');
    pxRect(g, 0, 0, 1, 43, 'x'); pxRect(g, 31, 0, 1, 43, 'x');
    [[1, 1], [30, 1], [1, 41], [30, 41]].forEach(function (p) { pxRect(g, p[0], p[1], 1, 1, 'y'); });
    return c;
  }

  var HEAD_ROWS = [[5, 11, 12], [5, 19, 20], [6, 10, 13], [6, 18, 21], [7, 10, 14], [7, 17, 21], [8, 9, 15], [8, 16, 22], [9, 9, 22], [10, 8, 23], [11, 8, 23], [12, 8, 23], [13, 8, 23], [14, 9, 22], [15, 10, 21], [16, 11, 20]];
  var BODY_ROWS = [[17, 12, 19], [18, 11, 20], [19, 10, 21], [20, 10, 21], [21, 9, 22], [22, 9, 22], [23, 8, 23], [24, 8, 23], [25, 8, 23], [26, 8, 23], [27, 7, 24], [28, 7, 24], [29, 7, 24]];
  var TAIL_ROWS = [[18, 23, 26], [19, 25, 28], [20, 27, 29], [21, 28, 29], [22, 28, 29], [23, 27, 29], [24, 26, 28], [25, 24, 26]];

  function paintPattern(g, pattern, dx, dy) {
    if (pattern === 0) {
      pxDots(g, [[12, 9], [13, 10], [18, 9], [19, 10], [11, 20], [12, 21], [20, 20], [21, 21], [14, 8], [15, 9], [16, 8]], 'd', dx, dy);
    } else if (pattern === 1) {
      pxDots(g, [[11, 10], [20, 9], [12, 14], [19, 15], [10, 22], [21, 23], [13, 25], [18, 26]], 'd', dx, dy);
    } else if (pattern === 2) {
      pxRect(g, 14, 19, 4, 9, 'l', dx, dy);
      pxRect(g, 9, 22, 4, 5, 'd', dx, dy);
      pxRect(g, 20, 22, 3, 5, 'd', dx, dy);
    } else if (pattern === 3) {
      pxRect(g, 10, 10, 5, 3, 'd', dx, dy);
      pxRect(g, 19, 22, 5, 4, 'd', dx, dy);
      pxRect(g, 15, 23, 4, 3, 'u', dx, dy);
    } else if (pattern === 4) {
      pxRect(g, 10, 6, 3, 3, 'd', dx, dy);
      pxRect(g, 19, 6, 3, 3, 'd', dx, dy);
      pxRect(g, 9, 12, 2, 3, 'd', dx, dy);
      pxRect(g, 21, 12, 2, 3, 'd', dx, dy);
      pxRect(g, 25, 19, 5, 6, 'd', dx, dy);
    } else {
      pxDots(g, [[15, 9], [14, 10], [16, 10], [15, 11]], 'S', dx, dy);
      pxRect(g, 14, 22, 4, 6, 'l', dx, dy);
    }
  }

  var PROP_SPRITES = {
    star: ['...yy...', '...yy...', 'yyyyyyyy', '.yyyyyy.', '..yyyy..', '.yyy.yy.', 'yy...yy.', '........'],
    moon: ['..yyy...', '.yy..y..', 'yy......', 'yy......', 'yy......', '.yy..y..', '..yyy...', '........'],
    heart: ['.rr..rr.', 'rrrrrrrr', 'rrrrrrrr', '.rrrrrr.', '..rrrr..', '...rr...', '........', '........'],
    key: ['..yyy...', '.yy.yy..', '.yy.yy..', '..yyy...', '...y....', '...yy...', '...y....', '...yy...'],
    wheat: ['....y...', '...y.y..', '..y.y.y.', '..yyyyy.', '...y.y..', '...y.y..', '...y.y..', '...y....'],
    pumpkin: ['........', '...oo...', '.oorroo.', 'orrrrrro', 'orrrrrro', '.oorroo.', '...gg...', '........'],
    can: ['........', '..oooo..', '.obbbbo.', '.obbbbo.', '.obbbbo.', '..oooo.o', '...o...o', '..ooo.oo'],
    fire: ['....y...', '...yry..', '..yryry.', '..rrrrr.', '...rrr..', '....o...', '........', '........'],
    fish: ['........', '..b...b.', '.bbbbbb.', 'bbbbbbbw', '.bbbbbb.', '..b...b.', '........', '........'],
    flower: ['...p....', '..ppp...', '.ppppp..', '..ppp...', '...y....', '..g.g...', '..g.g...', '........'],
    pick: ['....gg..', '...g.g..', '..g..g..', '..oooo..', '...oo...', '...oo...', '...oo...', '........'],
    sword: ['.....A..', '....A...', '...A....', '..A.....', '.Ao.....', 'Aoo.....', 'oo......', '........'],
    gem: ['..bbbb..', '.bwwwwb.', 'bbwwwwbb', '.bbbbbb.', '..bbbb..', '...bb...', '........', '........'],
    coin: ['..yyyy..', '.ywwwwy.', 'ywwyywwy', 'ywywwywy', 'ywywwywy', 'ywwyywwy', '.ywwwwy.', '..yyyy..'],
    carrot: ['..g.g...', '..g.g...', '...r....', '..rr....', '..rrr...', '...rr...', '....r...', '........'],
    mushroom: ['..rrrr..', '.rrrrrr.', 'rrwrrwrr', '.rrrrrr.', '..wwww..', '..wwww..', '..wwww..', '........']
  };
  var SUIT_PROPS = {
    wands: ['wheat', 'pumpkin', 'can', 'fire'],
    cups: ['fish', 'flower', 'heart', 'moon'],
    swords: ['pick', 'sword', 'gem', 'star'],
    pentacles: ['coin', 'carrot', 'mushroom', 'flower']
  };

  function paintProp(g, kind, seed, off) {
    off = off || 0;
    var list = kind === 'major' ? ['star', 'moon', 'heart', 'key'] : (SUIT_PROPS[kind] || SUIT_PROPS.pentacles);
    var rows = PROP_SPRITES[list[seed % list.length]];
    for (var y = 0; y < rows.length; y++) {
      for (var x = 0; x < rows[y].length; x++) {
        var ch = rows[y][x];
        if (ch !== '.' && g[y + 1 + off] && g[y + 1 + off][x + 1] !== undefined) g[y + 1 + off][x + 1] = ch;
      }
    }
  }

  function catArtSVG(card) {
    var seed = hashStr(card.id || card.name || 'cat');
    var p = CAT_PALETTES[seed % CAT_PALETTES.length];
    var pattern = Math.floor(seed / 7) % 6;
    var pose = Math.floor(seed / 13) % 3;
    var mood = Math.floor(seed / 29) % 3;
    var kind = card.arcana === 'major' ? 'major' : (card.suit && card.suit.key) || 'pentacles';
    var tint = card.arcana === 'major' ? '#e9c46a' : suitTint(kind);
    var dx = pose === 1 ? -1 : 0;
    var dy = pose === 2 ? 1 : 0;
    // 顶部 11px 为塔罗象征带，猫咪场景绘制在下方 32px 空间
    var OFF = 11;
    var g = pxNew(32, 43);
    var sc = paintScene(g, kind, seed, OFF);

    pxRows(g, TAIL_ROWS, 'o', 0, OFF + dy); pxRows(g, insetRows(TAIL_ROWS), 'f', 0, OFF + dy);
    pxRows(g, BODY_ROWS, 'o', dx, OFF + dy); pxRows(g, insetRows(BODY_ROWS), 'f', dx, OFF + dy);
    pxRows(g, HEAD_ROWS, 'o', dx, OFF + dy); pxRows(g, insetRows(HEAD_ROWS), 'f', dx, OFF + dy);
    pxRect(g, 11 + dx, 6 + OFF + dy, 1, 2, 'p');
    pxRect(g, 20 + dx, 6 + OFF + dy, 1, 2, 'p');
    pxRect(g, 14 + dx, 20 + OFF + dy, 4, 8, 'l');
    paintPattern(g, pattern, dx, OFF + dy);

    if (mood === 0) {
      pxRect(g, 11 + dx, 11 + OFF + dy, 2, 2, 'e');
      pxRect(g, 19 + dx, 11 + OFF + dy, 2, 2, 'e');
      pxRect(g, 11 + dx, 11 + OFF + dy, 1, 1, 'w');
      pxRect(g, 19 + dx, 11 + OFF + dy, 1, 1, 'w');
    } else if (mood === 1) {
      pxDots(g, [[11, 12], [12, 11], [13, 12], [18, 12], [19, 11], [20, 12]], 'o', dx, OFF + dy);
    } else {
      pxRect(g, 11 + dx, 12 + OFF + dy, 2, 1, 'o');
      pxRect(g, 19 + dx, 12 + OFF + dy, 2, 1, 'o');
      pxDots(g, [[25, 7], [26, 6], [25, 5], [27, 6]], 'Z', dx, OFF + dy);
    }
    pxRect(g, 15 + dx, 13 + OFF + dy, 2, 1, 'p');
    pxDots(g, [[14, 14], [15, 15], [16, 15], [17, 14]], 'o', dx, OFF + dy);
    pxDots(g, [[10, 13], [9, 12], [10, 15], [9, 16], [21, 13], [22, 12], [21, 15], [22, 16]], 'o', dx, OFF + dy);
    pxDots(g, [[10, 14], [21, 14]], 'p', dx, OFF + dy);
    pxRect(g, 12 + dx, 17 + OFF + dy, 8, 1, 'c');
    pxRect(g, 15 + dx, 18 + OFF + dy, 2, 1, 'y');
    if (dy === 0) {
      pxRect(g, 9 + dx, 28 + OFF, 5, 2, 'l');
      pxRect(g, 18 + dx, 28 + OFF, 5, 2, 'l');
      pxDots(g, [[11, 28], [13, 28], [20, 28], [22, 28]], 'd', dx, OFF + dy);
    }
    paintProp(g, kind, seed, OFF);

    // 塔罗象征带覆盖顶部
    paintTarotBand(g, card, kind, seed);

    var colors = {
      n: sc.sky, s: sc.sky, h: sc.hill, g: sc.grass, G: sc.gd, v: sc.gd,
      t: sc.soil, T: sc.sd, S: sc.star, q: '#fff8e0', B: sc.flower, Z: '#b9a3c9',
      x: '#6b4a2f', y: '#f2c94c', u: '#e8a04a', o: '#3b2d2b',
      f: p.fur, l: p.light, d: p.dark, e: p.eye, p: '#e8888e',
      c: tint, b: '#6fa8c8', r: '#d9743b', w: '#fff8e8', A: '#c9cedd',
      '1': '#f2c94c', '2': '#fff8e8', '3': '#3b2d2b', '4': '#e07a5f',
      '5': '#8ec5e8', '6': '#7fa86b', '7': '#e8944a', '8': '#2f3a63',
      '9': '#e9c46a', a: '#8a5a32', m: '#3f6f8a', k: '#4a4a5e', j: '#4a7048'
    };
    return '<svg viewBox="0 0 32 43" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' + pxSVG(g, colors) + '</svg>';
  }

  function pawBackSVG() {
    var O = 5; // 上下各留 5px，让猫爪在竖版牌面居中
    var g = pxNew(32, 43);
    pxRect(g, 0, 0, 32, 43, 'b');
    pxRect(g, 2, 2, 28, 39, 'd');
    pxRect(g, 0, 0, 32, 1, 'x'); pxRect(g, 0, 42, 32, 1, 'x');
    pxRect(g, 0, 0, 1, 43, 'x'); pxRect(g, 31, 0, 1, 43, 'x');
    pxRect(g, 10, 8 + O, 4, 6, 'o'); pxRect(g, 16, 6 + O, 4, 6, 'o');
    pxRect(g, 22, 8 + O, 4, 6, 'o'); pxRect(g, 26, 14 + O, 3, 5, 'o');
    pxRect(g, 11, 16 + O, 14, 10, 'o'); pxRect(g, 9, 18 + O, 18, 7, 'o');
    pxRect(g, 11, 9 + O, 2, 4, 'y'); pxRect(g, 17, 7 + O, 2, 4, 'y');
    pxRect(g, 23, 9 + O, 2, 4, 'y'); pxRect(g, 27, 15 + O, 1, 3, 'y');
    pxRect(g, 12, 17 + O, 12, 8, 'y'); pxRect(g, 10, 19 + O, 16, 5, 'y');
    [[4, 5], [7, 10], [27, 4], [5, 25], [25, 27], [28, 20]].forEach(function (p) { pxRect(g, p[0], p[1] + O, 1, 1, 'q'); });
    [[1, 1], [30, 1], [1, 41], [30, 41]].forEach(function (p) { pxRect(g, p[0], p[1], 1, 1, 'y'); });
    var colors = { b: '#2b2f4a', d: '#232741', x: '#6b4a2f', o: '#a37c3e', y: '#e9c46a', q: '#f6e6a8' };
    return '<svg viewBox="0 0 32 43" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' + pxSVG(g, colors) + '</svg>';
  }

