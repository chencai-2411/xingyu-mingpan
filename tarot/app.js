(function () {
  'use strict';

  /* ---------- 塔罗牌数据：22 张大阿尔卡那 ---------- */
  var MAJOR = [
    ['0', '愚者', '✧', ['新的开始', '自由', '信任直觉'], ['鲁莽', '逃避', '方向不明'],
      '一段崭新的旅程正在展开。放下过重的包袱，以开放的心踏出第一步，即使前路未明，尝试本身就带着礼物。',
      '你可能过于冲动，或迟迟不敢出发。先确认自己真正想去的方向，避免漫无目的地消耗能量。'],
    ['I', '魔术师', '✦', ['创造', '资源齐备', '行动力'], ['操纵', '浪费才能', '目标模糊'],
      '你手中已经有了实现目标所需的资源，关键在于把它们组织起来并真正开始。清晰地表达意图，会让机会主动靠近。',
      '能力被分散或用在错误的地方，小心华而不实的承诺；回到最朴素的起点重新整理一次。'],
    ['II', '女祭司', '☾', ['直觉', '内在智慧', '静观'], ['忽视直觉', '困惑', '隐瞒'],
      '答案暂时不在外部。安静下来，留意那些反复出现的感受与梦境，你的内在已经知道方向。',
      '外界的噪音盖过了直觉，或因害怕真相而回避。给自己独处的时间，别急着下结论。'],
    ['III', '女皇', '❀', ['丰盛', '滋养', '感性'], ['过度依赖', '停滞', '自我忽视'],
      '这是一个孕育与生长的阶段。照顾好自己和身边的人，让创造力在松弛的状态里自然流动。',
      '付出过多或滋养不足，都可能让生长停滞。先补足自己的能量，再谈照顾别人。'],
    ['IV', '皇帝', '♜', ['秩序', '责任', '结构'], ['控制欲', '僵化', '缺乏纪律'],
      '建立清晰的规则与边界，会让局面变得可控。承担起该承担的部分，你就拥有推进的底气。',
      '过度控制或缺乏约束都会带来麻烦。把标准定得刚柔并济，关系与事情才有空间。'],
    ['V', '教皇', '✝', ['传统', '指引', '学习'], ['教条', '反叛', '错误建议'],
      '向有经验的人请教，或回到经过验证的方法上，会省下不少弯路。信念此时是你的支点。',
      '别盲从权威，也别为了反对而反对。分辨哪些建议真适合你，再决定要不要听。'],
    ['VI', '恋人', '♡', ['结合', '选择', '价值观一致'], ['失衡', '犹豫', '错误选择'],
      '关于关系或重要选择，这条路指向价值观的一致。诚实地面对自己的心意，选择会变得清晰。',
      '天平有些倾斜，可能是回避了关键对话。先弄清自己真正看重什么，再做决定。'],
    ['VII', '战车', '♞', ['意志', '前进', '胜利'], ['失去方向', '急躁', '内耗'],
      '目标明确时，你的意志力足以突破阻碍。握紧缰绳，把力量朝着一个方向使。',
      '力量正在互相抵消，越急越难前进。先停下来自我校准，再重新出发。'],
    ['VIII', '力量', '∞', ['勇气', '耐心', '温柔的坚定'], ['自我怀疑', '退缩', '情绪失控'],
      '真正的力量不是压制，而是温柔地坚持。用耐心与自己的不安相处，你会发现自己比想象中稳。',
      '情绪开始牵着决定走，自我怀疑也在消耗你。先照顾好状态，再处理事情。'],
    ['IX', '隐者', '✦', ['独处', '内省', '寻求真理'], ['孤立', '逃避', '固执'],
      '暂时退后一步并不是认输。带着问题独处，你会找到更贴近本心的答案。',
      '独处变成了隔绝，或你只在自己的思路里打转。适当向可信的人打开一点门。'],
    ['X', '命运之轮', '☸', ['转机', '循环', '时机'], ['停滞', '抗拒改变', '运势低'],
      '变化的齿轮开始转动，某个等待已久的时机正在靠近。保持弹性，顺势而为。',
      '你可能在抗拒一个必然的变化。越是紧抓旧有模式，越容易感到停滞。'],
    ['XI', '正义', '⚖', ['公平', '真相', '理性决定'], ['偏见', '不公', '逃避责任'],
      '事实会说话。以客观、诚实的方式面对权衡，做出经得起检验的决定。',
      '信息可能不完整，或有情绪在左右判断。先厘清事实与责任，再谈对错。'],
    ['XII', '倒吊人', '⌛', ['换位思考', '暂停', '新视角'], ['无谓等待', '拖延', '固执'],
      '当下的停顿并非浪费。换个角度看，你会发现原本卡住的地方其实有别的出口。',
      '等待已经变成消耗，坚持的也许只是面子。问问自己，这份付出还值得吗？'],
    ['XIII', '死神', '☠', ['结束与转化', '蜕变', '放下'], ['抗拒改变', '停滞', '恐惧失去'],
      '一个阶段正在真正结束。允许它结束，新的生长才有空间。蜕变往往从放手开始。',
      '你正紧紧抓住已经不再适用的东西。面对失去的恐惧，比失去本身更拖住你。'],
    ['XIV', '节制', '♒', ['平衡', '耐心', '调和'], ['失衡', '极端', '急躁'],
      '把节奏放慢，让不同的部分慢慢调和。恰到好处的分寸，比猛烈推进更有效。',
      '生活或情绪出现失衡，容易走向极端。先做一件让节奏回到中间的小事。'],
    ['XV', '恶魔', '♆', ['束缚', '欲望', '执著'], ['挣脱', '觉醒', '面对阴影'],
      '某些习惯或关系正在占用你的能量。看清什么是真正困住你的，才有机会松绑。',
      '锁链正在松动。你已经开始意识到问题所在，下一步是把觉察变成行动。'],
    ['XVI', '高塔', '♜', ['突变', '真相揭露', '瓦解'], ['拖延的危机', '内在崩塌', '回避冲突'],
      '旧的结构正在被真相拆除，虽然冲击不小，但它清掉了不再稳固的部分。',
      '危机被暂时拖延，或内在已经先塌了一角。与其被动等待，不如主动面对。'],
    ['XVII', '星星', '✶', ['希望', '疗愈', '灵感'], ['失望', '信心不足', '迷失'],
      '经历过波动之后，希望重新亮起。保持信念，你正在被温柔地引导着往前走。',
      '信心有些黯淡，暂时看不见远处的光。先照顾好眼前的自己，方向会慢慢回来。'],
    ['XVIII', '月亮', '☽', ['潜意识', '迷雾', '不确定'], ['真相浮现', '焦虑缓解', '迷雾散去'],
      '眼前的信息并不完整，直觉强于逻辑。允许不确定存在，别在迷雾里急着做决定。',
      '迷雾正在散去，隐藏的真相逐渐浮现。焦虑会缓解，但要留意最后一点幻觉。'],
    ['XIX', '太阳', '☀', ['喜悦', '成功', '清晰'], ['短暂阴霾', '过度乐观', '延迟'],
      '清晰与活力回到你身上。坦然表达、享受成果，这份明亮值得被看见。',
      '阳光被云暂时遮住，或你看得太乐观。调整期待，成功只是晚一点到。'],
    ['XX', '审判', '♴', ['觉醒', '召唤', '重生'], ['自我批判', '犹豫', '错失'],
      '一个更真实的自己在召唤你。回应它，做一次诚实的总结，然后重新开始。',
      '过度的自我批判让你不敢回应内心的召唤。允许自己犯错，也允许自己重来。'],
    ['XXI', '世界', '◈', ['完成', '圆满', '整合'], ['未竟之事', '延迟', '缺乏闭环'],
      '一段旅程接近圆满。庆祝已经完成的，也准备好踏入下一个更大的循环。',
      '事情差最后一步没有合上。找出那个未完成的细节，给这段经历一个交代。']
  ];

  /* ---------- 56 张小阿尔卡那 ---------- */
  var SUITS = [
    { key: 'wands', name: '权杖', glyph: '♣', domain: '行动与事业', advice: '想得再多，不如先做一个小动作；行动会带来新的信息与信心。' },
    { key: 'cups', name: '圣杯', glyph: '♥', domain: '情感与关系', advice: '诚实表达感受，也留意对方的真实回应；关系里的细节比猜测更重要。' },
    { key: 'swords', name: '宝剑', glyph: '♠', domain: '思维与沟通', advice: '把事实和情绪分开写下来，沟通前先确认自己真正要说的是什么。' },
    { key: 'pentacles', name: '星币', glyph: '♦', domain: '现实与资源', advice: '回到可计算的部分：时间、金钱与精力，用具体的数字支撑决定。' }
  ];

  var RANKS = [
    { num: 'A', label: '王牌', up: ['新机遇', '灵感迸发', '起点'], rev: ['能量受阻', '时机未到', '想法模糊'],
      upT: '{domain}领域出现一股新鲜的推动力，适合主动开启计划或表达想法。',
      revT: '{domain}上的新念头尚未成熟，先别急着投入，厘清动机再出发。' },
    { num: '2', label: '二', up: ['规划', '抉择', '平衡'], rev: ['犹豫', '目标过多', '缺乏执行'],
      upT: '你正在为{domain}做规划，眼前出现两条路径；结合长期目标做取舍会更清晰。',
      revT: '选择迟迟无法落定，往往是因为想兼顾太多；先定一个优先级会轻松许多。' },
    { num: '3', label: '三', up: ['初步成果', '协作', '扩展'], rev: ['延迟', '沟通不畅', '计划受限'],
      upT: '{domain}有了初步进展，合作与交流会带来新的可能，大胆把想法分享出去。',
      revT: '进展比预期慢，可能是协作节奏不一致；回到基本步骤重新对齐。' },
    { num: '4', label: '四', up: ['稳定', '庆祝', '基础'], rev: ['停滞', '倦怠', '不安'],
      upT: '{domain}进入相对稳定的阶段，适合巩固成果、享受当下并打下更扎实的基础。',
      revT: '表面平静之下有些停滞感，需要一点变化来重新点燃动力。' },
    { num: '5', label: '五', up: ['挑战', '冲突', '竞争'], rev: ['内耗', '回避', '紧张缓解'],
      upT: '{domain}正面临考验，竞争或分歧不可避免，但这也是证明自己的机会。',
      revT: '冲突正在缓慢化解，或你选择暂时退一步；注意别把不满压在心里。' },
    { num: '6', label: '六', up: ['给予', '认可', '平衡'], rev: ['付出失衡', '期待落空', '自我中心'],
      upT: '在{domain}上，付出与认可正在流动；保持开放，也记得接受他人的支持。',
      revT: '付出与回报不太对等，需要重新审视边界，别让善意变成消耗。' },
    { num: '7', label: '七', up: ['坚持', '守护', '立场'], rev: ['疲惫', '放弃', '防守过度'],
      upT: '{domain}中你需要守住立场，虽有些吃力，但坚持会换来更稳固的位置。',
      revT: '长时间防守让你疲惫，评估一下哪些坚持仍值得，哪些可以放下。' },
    { num: '8', label: '八', up: ['快速进展', '调整', '效率'], rev: ['反复', '节奏被打乱', '缺乏耐心'],
      upT: '{domain}的节奏明显加快，保持专注并及时微调方向，就能跟上变化。',
      revT: '事情推进得断断续续，别急着加速；先把卡住的小环节理顺。' },
    { num: '9', label: '九', up: ['坚韧', '接近完成', '独立'], rev: ['疲惫', '担忧', '孤军奋战'],
      upT: '你已走过{domain}的大部分路程，最后阶段靠耐心与自律就能拿下。',
      revT: '接近终点时反而更焦虑，试着寻求支持，不必独自承担所有压力。' },
    { num: '10', label: '十', up: ['阶段完成', '负担', '责任'], rev: ['卸下重担', '拖延', '不堪重负'],
      upT: '{domain}接近一个完整周期，虽有重量，但收获也在眼前；把责任分给可信的人。',
      revT: '肩上的担子已经过重，是时候放下不属于你的部分，给自己喘口气。' },
    { num: 'P', label: '侍从', up: ['新消息', '好奇心', '学习'], rev: ['分心', '消息延迟', '不成熟'],
      upT: '{domain}方面有新消息或新机会冒出来，保持好奇，先从小规模尝试开始。',
      revT: '消息来得慢，或自己有些三分钟热度；把注意力收回到一件事上。' },
    { num: 'N', label: '骑士', up: ['行动', '推进', '热情'], rev: ['急躁', '鲁莽', '停滞'],
      upT: '{domain}需要你迈开步子，主动推进会比等待更有结果。',
      revT: '行动节奏可能过快或过慢，先校准方向再加速，避免白费力气。' },
    { num: 'Q', label: '王后', up: ['包容', '洞察', '成熟'], rev: ['过度付出', '情绪化', '界限模糊'],
      upT: '以成熟与同理心处理{domain}议题，你能兼顾他人感受与自己的目标。',
      revT: '过于照顾别人而忽略自身需求，先把自己的状态稳住。' },
    { num: 'K', label: '国王', up: ['掌控', '决断', '权威'], rev: ['专断', '失控', '逃避责任'],
      upT: '你在{domain}上具备主导能力，果敢做决定并承担结果，会赢得信任。',
      revT: '控制感正在减弱，与其强压，不如重新建立清晰的规则与分工。' }
  ];

  var SPREADS = [
    { id: 'one', name: '单张指引', count: 1, icon: '✦', desc: '一个问题，一张牌的直接回应', positions: ['核心指引'] },
    { id: 'duo', name: '双向视角', count: 2, icon: '☾', desc: '看清现状，也看见下一步建议', positions: ['当前状况', '行动建议'] },
    { id: 'three', name: '时间之流', count: 3, icon: '✧', desc: '过去、现在与未来的脉络', positions: ['过去', '现在', '未来'] },
    { id: 'cross', name: '凯尔特十字', count: 10, icon: '✵', desc: '深度全景，适合复杂议题', positions: ['核心现状', '阻碍与挑战', '潜意识', '过去的影响', '意识目标', '近期未来', '自我态度', '外部环境', '希望与恐惧', '最终结果'] }
  ];

  var HISTORY_KEY = 'tarot_history_v1';

  /* ---------- DOM ---------- */
  function $(id) { return document.getElementById(id); }
  var setupPanel = $('setupPanel'), deckPanel = $('deckPanel'), resultPanel = $('resultPanel');
  var questionInput = $('questionInput'), questionHint = $('questionHint'), charCount = $('charCount');
  var spreadList = $('spreadList'), deckGrid = $('deckGrid'), spreadGrid = $('spreadGrid');
  var pickCount = $('pickCount'), pickTotal = $('pickTotal'), deckHint = $('deckHint');
  var pickedStrip = $('pickedStrip'), deckSwipeHint = $('deckSwipeHint');
  var flipBtn = $('flipBtn'), readingBlock = $('readingBlock'), resultActions = $('resultActions');
  var backToSetupBtn = $('backToSetupBtn');
  var resultMeta = $('resultMeta'), disclaimer = $('disclaimer'), toastEl = $('toast');
  var tapHint = $('tapHint');
  var historyModal = $('historyModal'), historyList = $('historyList');
  var cardModal = $('cardModal'), cardModalBody = $('cardModalBody');

  var CARDS = buildDeck();
  var state = {
    spread: SPREADS[2],
    question: '',
    displayCards: [],
    picked: [],
    chosen: [],
    reading: null,
    shuffling: false,
    flipping: false,
    drawing: false
  };

  /* ---------- 工具函数 ---------- */
  function buildDeck() {
    var list = MAJOR.map(function (m) {
      return { id: 'major-' + m[0], name: m[1], num: m[0], glyph: m[2], up: m[3], rev: m[4], upText: m[5], revText: m[6], arcana: 'major', suit: null };
    });
    SUITS.forEach(function (s) {
      RANKS.forEach(function (r) {
        list.push({
          id: s.key + '-' + r.num,
          name: s.name + r.label,
          num: r.num,
          glyph: s.glyph,
          up: r.up,
          rev: r.rev,
          upText: r.upT.replace(/\{domain\}/g, s.domain),
          revText: r.revT.replace(/\{domain\}/g, s.domain),
          arcana: 'minor',
          suit: s
        });
      });
    });
    return list;
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  var toastTimer = null;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 2200);
  }

  function setStep(n) {
    var steps = document.querySelectorAll('.step');
    for (var i = 0; i < steps.length; i++) {
      var s = Number(steps[i].getAttribute('data-step'));
      steps[i].classList.toggle('active', s === n);
      steps[i].classList.toggle('done', s < n);
    }
  }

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

  function cardHTML(card, faceUp, extraClass, idx) {
    var cls = 'tarot-card' + (faceUp ? ' flipped' : '') + (card.reversed ? ' reversed' : '') + (extraClass ? ' ' + extraClass : '');
    return '<div class="' + cls + '"' + (idx != null ? ' data-idx="' + idx + '"' : '') + ' data-pick="">' +
      '<div class="card-inner">' +
        '<div class="card-back"><span class="back-art">' + pawBackSVG() + '</span></div>' +
        '<div class="card-front">' +
          (card.reversed ? '<span class="orientation-badge">逆</span>' : '') +
          '<div class="face-content">' +
            '<div class="cat-art">' + catArtSVG(card) + '</div>' +
            '<div class="card-name">' + esc(card.name) + '</div>' +
            '<div class="card-num">' + esc(card.num) + '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  /* ---------- 初始化 ---------- */
  function renderSpreads() {
    spreadList.innerHTML = SPREADS.map(function (s) {
      var selected = s.id === state.spread.id;
      return '<button type="button" class="spread-item' + (selected ? ' selected' : '') + '" data-id="' + s.id + '">' +
        '<span class="spread-icon">' + s.icon + '</span>' +
        '<span class="spread-info"><strong>' + esc(s.name) + '</strong><small>' + esc(s.desc) + '</small></span>' +
        '<span class="spread-count">' + s.count + ' 张</span>' +
        '<span class="spread-check">' + (selected ? '●' : '') + '</span>' +
      '</button>';
    }).join('');
  }

  function updateQuestionUI() {
    var len = questionInput.value.length;
    charCount.textContent = len;
    if (len > 0) {
      questionHint.textContent = '问题已记录';
      questionHint.classList.remove('error');
    } else {
      questionHint.textContent = '请写下你想问的问题';
      questionHint.classList.remove('error');
    }
  }

  spreadList.addEventListener('click', function (e) {
    var btn = e.target.closest('.spread-item');
    if (!btn) return;
    var id = btn.getAttribute('data-id');
    state.spread = SPREADS.filter(function (s) { return s.id === id; })[0];
    renderSpreads();
  });

  questionInput.addEventListener('input', updateQuestionUI);

  $('sampleChips').addEventListener('click', function (e) {
    var btn = e.target.closest('button[data-q]');
    if (!btn) return;
    questionInput.value = btn.getAttribute('data-q');
    updateQuestionUI();
    questionInput.focus();
  });

  /* ---------- 洗牌与抽牌 ---------- */
  $('startBtn').addEventListener('click', function () {
    var q = questionInput.value.trim();
    if (!q) {
      questionHint.textContent = '请先写下你想问的问题';
      questionHint.classList.add('error');
      questionInput.focus();
      var box = questionInput.closest('.question-box');
      box.classList.remove('shake');
      void box.offsetWidth;
      box.classList.add('shake');
      return;
    }
    state.question = q;
    setupPanel.classList.add('hidden');
    resultPanel.classList.add('hidden');
    deckPanel.classList.remove('hidden');
    setStep(3);
    reshuffle(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  var FAN_COUNT = 14;
  var shuffleTimer = null;
  var fanSetWidth = 0;
  var cachedBackSVG = null;

  function fanCardHTML(idx, entering, copy) {
    if (!cachedBackSVG) cachedBackSVG = pawBackSVG();
    return '<div class="fan-card' + (entering ? ' entering' : '') + '" data-idx="' + idx + '" data-copy="' + (copy || 0) + '">' +
      '<div class="card-inner"><div class="card-back"><span class="back-art">' + cachedBackSVG + '</span></div></div></div>';
  }

  function rebuildFanIds() {
    state.fanIds = [];
    for (var i = 0; i < state.displayCards.length && state.fanIds.length < FAN_COUNT; i++) {
      if (state.picked.indexOf(i) === -1) state.fanIds.push(i);
    }
  }

  // 牌带弧度：用未变换的布局位置计算，避免 transform 反馈造成弧度漂移
  function fanTransformFor(card, dx, dy, dr) {
    var viewW = deckGrid.clientWidth || 1;
    var cardCenter = card.offsetLeft + card.offsetWidth / 2 - deckGrid.scrollLeft;
    var t = Math.max(-1, Math.min(1, (cardCenter - viewW / 2) / (viewW / 2)));
    var angle = t * 25;
    var y = t * t * 54;
    var scale = 1 - Math.abs(t) * 0.07;
    return 'translateY(' + (y + (dy || 0)).toFixed(1) + 'px) rotate(' + (angle + (dr || 0)).toFixed(1) + 'deg) scale(' + scale.toFixed(3) + ')';
  }

  function measureFanSet() {
    var cards = deckGrid.querySelectorAll('.fan-card');
    var n = state.fanIds.length;
    var w = (n > 0 && cards.length >= n * 2) ? cards[n].offsetLeft - cards[0].offsetLeft : 0;
    fanSetWidth = w > 10 ? w : 0;
  }

  function centerFan() {
    deckGrid.scrollLeft = Math.max(0, (deckGrid.scrollWidth - deckGrid.clientWidth) / 2);
  }

  function normalizeFanScroll() {
    if (!fanSetWidth) measureFanSet();
    if (!fanSetWidth) return;
    var sl = deckGrid.scrollLeft;
    if (sl < fanSetWidth * 0.5) deckGrid.scrollLeft = sl + fanSetWidth;
    else if (sl > fanSetWidth * 2.5) deckGrid.scrollLeft = sl - fanSetWidth;
  }

  function layoutFan(animate) {
    var cards = deckGrid.querySelectorAll('.fan-card');
    if (animate) deckGrid.classList.add('settling');
    var viewCenter = (deckGrid.clientWidth || 1) / 2;
    for (var i = 0; i < cards.length; i++) {
      cards[i].style.transform = fanTransformFor(cards[i]);
      var cardCenter = cards[i].offsetLeft + cards[i].offsetWidth / 2 - deckGrid.scrollLeft;
      cards[i].style.zIndex = String(Math.max(1, 30 - Math.round(Math.abs(cardCenter - viewCenter) / 16)));
    }
    if (animate) {
      setTimeout(function () { deckGrid.classList.remove('settling'); }, 580);
    }
  }

  // 三份相同牌带首尾相接，滑到边缘时无痕跳回中段，实现无限滑动
  function renderDeckFan(enteringIdx, keepScroll) {
    rebuildFanIds();
    var ids = state.fanIds;
    var html = '';
    for (var copy = 0; copy < 3; copy++) {
      for (var i = 0; i < ids.length; i++) {
        html += fanCardHTML(ids[i], ids[i] === enteringIdx && copy === 1, copy);
      }
    }
    deckGrid.innerHTML = html;
    measureFanSet();
    if (keepScroll) normalizeFanScroll(); else centerFan();
    layoutFan();
  }

  function runShuffle(duration) {
    state.shuffling = true;
    var cards = deckGrid.querySelectorAll('.fan-card');
    var start = Date.now();
    if (shuffleTimer) clearInterval(shuffleTimer);
    shuffleTimer = setInterval(function () {
      var strength = Math.max(0, 1 - (Date.now() - start) / duration);
      for (var i = 0; i < cards.length; i++) {
        var dx = (Math.random() * 2 - 1) * 26 * strength;
        var dy = (Math.random() * 2 - 1) * 34 * strength;
        var dr = (Math.random() * 2 - 1) * 26 * strength;
        cards[i].style.transform = fanTransformFor(cards[i], dx, dy, dr);
      }
    }, 85);
    setTimeout(function () {
      if (shuffleTimer) { clearInterval(shuffleTimer); shuffleTimer = null; }
      layoutFan(true);
    }, duration);
  }

  function reshuffle(initial) {
    state.picked = [];
    state.reading = null;
    state.drawing = false;
    state.fanIds = [];
    state.displayCards = shuffle(CARDS).slice(0, 30).map(function (c) {
      var clone = {};
      for (var k in c) { if (Object.prototype.hasOwnProperty.call(c, k)) clone[k] = c[k]; }
      clone.reversed = false;
      return clone;
    });
    renderDeckFan();
    deckHint.textContent = '洗牌中，想着你的问题…';
    deckSwipeHint.textContent = '✦ 正在洗牌，请稍候 ✦';
    pickCount.textContent = '0';
    pickTotal.textContent = state.spread.count;
    pickedStrip.innerHTML = '';
    flipBtn.classList.add('hidden');
    backToSetupBtn.classList.remove('hidden');
    var duration = initial ? 1150 : 820;
    runShuffle(duration);
    setTimeout(function () {
      state.shuffling = false;
      deckHint.textContent = '左右滑动浏览牌组，轻点抽出 ' + state.spread.count + ' 张';
      deckSwipeHint.textContent = '✦ 左右滑动浏览 · 轻点任意一张抽出 ✦';
    }, duration + 200);
  }

  $('reshuffleBtn').addEventListener('click', function () {
    if (state.shuffling || state.drawing) return;
    reshuffle(false);
    toast('已重新洗牌');
  });

  $('undoPickBtn').addEventListener('click', function () {
    if (state.shuffling || state.flipping || state.drawing || !state.picked.length) return;
    state.picked.pop();
    renderDeckFan();
    renderDeckSelection();
    toast('已撤回上一张');
  });

  function renderDeckSelection() {
    pickCount.textContent = state.picked.length;
    pickedStrip.innerHTML = state.picked.map(function (idx, i) {
      return '<span class="picked-mini" style="--i:' + i + '">' + (i + 1) + '</span>';
    }).join('');
    if (state.picked.length === state.spread.count) {
      flipBtn.classList.remove('hidden');
      deckHint.textContent = '选好了，翻开看看牌面吧';
      deckSwipeHint.textContent = '✦ 已抽满 ' + state.spread.count + ' 张牌 ✦';
    } else {
      flipBtn.classList.add('hidden');
      deckHint.textContent = '还需抽取 ' + (state.spread.count - state.picked.length) + ' 张';
      deckSwipeHint.textContent = '✦ 左右滑动浏览 · 轻点任意一张抽出 ✦';
    }
  }

  function drawCard(idx, cardEl) {
    if (state.shuffling || state.flipping || state.drawing) return;
    if (state.picked.length >= state.spread.count) return;
    if (state.picked.indexOf(idx) !== -1) return;
    var card = cardEl || deckGrid.querySelector('.fan-card[data-idx="' + idx + '"]');
    if (!card) return;
    state.drawing = true;
    state.displayCards[idx].reversed = Math.random() < 0.34;
    state.picked.push(idx);
    card.style.setProperty('--fly-rot', (Math.random() < .5 ? -10 : 10) + 'deg');
    card.classList.add('fly-out');
    setTimeout(function () {
      var oldIds = state.fanIds.slice();
      rebuildFanIds();
      var newcomer = null;
      for (var i = 0; i < state.fanIds.length; i++) {
        if (oldIds.indexOf(state.fanIds[i]) === -1) { newcomer = state.fanIds[i]; break; }
      }
      renderDeckFan(newcomer, true);
      state.drawing = false;
      renderDeckSelection();
    }, 400);
  }

  // 左右滑动浏览牌组：滚动时实时更新弧度、层叠，并在边缘无痕循环
  var fanScrollRaf = 0;
  deckGrid.addEventListener('scroll', function () {
    // 循环重置必须同步完成，避免动画帧被节流时滑到边界
    normalizeFanScroll();
    if (fanScrollRaf) return;
    fanScrollRaf = requestAnimationFrame(function () {
      fanScrollRaf = 0;
      layoutFan();
    });
  }, { passive: true });

  // 点击抽牌：轻点任意一张牌即抽出（三份牌带中命中的那一张）
  deckGrid.addEventListener('click', function (e) {
    if (state.shuffling || state.drawing || state.picked.length >= state.spread.count) return;
    var card = e.target.closest('.fan-card');
    if (!card || card.classList.contains('fly-out')) return;
    drawCard(Number(card.getAttribute('data-idx')), card);
  });

  /* ---------- 翻牌与解读 ---------- */
  flipBtn.addEventListener('click', function () {
    if (state.picked.length !== state.spread.count || state.flipping) return;
    state.flipping = true;
    state.chosen = state.picked.map(function (i) { return state.displayCards[i]; });

    deckPanel.classList.add('hidden');
    resultPanel.classList.remove('hidden');
    readingBlock.classList.add('hidden');
    tapHint.classList.add('hidden');
    resultActions.classList.add('hidden');
    disclaimer.classList.add('hidden');
    setStep(4);

    var layout = state.spread.id === 'one' ? 'single' : (state.spread.id === 'duo' ? 'duo' : '');
    spreadGrid.className = 'spread-grid ' + layout;
    spreadGrid.innerHTML = state.chosen.map(function (c, i) {
      return '<div class="slot"><div class="slot-label">' + esc(state.spread.positions[i]) + '</div>' +
        cardHTML(c, false, '', i) + '</div>';
    }).join('');

    var cards = spreadGrid.querySelectorAll('.tarot-card');
    var gap = state.chosen.length > 5 ? 430 : 700;
    var flipMs = 1050;
    resultMeta.textContent = state.spread.name + ' · 正在翻开牌面…';
    for (var i = 0; i < cards.length; i++) {
      (function (el, delay) {
        setTimeout(function () {
          el.classList.add('turning');
          el.classList.add('flipped');
          setTimeout(function () { el.classList.remove('turning'); }, flipMs + 60);
        }, delay);
      })(cards[i], 320 + i * gap);
    }

    var total = 320 + cards.length * gap + 700;
    setTimeout(function () {
      state.reading = buildReading(state.question, state.spread, state.chosen);
      renderReading();
      saveHistory();
      var rev = state.chosen.filter(function (c) { return c.reversed; }).length;
      resultMeta.textContent = state.spread.name + ' · ' + state.chosen.length + ' 张牌 · ' + rev + ' 张逆位';
      readingBlock.classList.remove('hidden');
      tapHint.classList.remove('hidden');
      resultActions.classList.remove('hidden');
      disclaimer.classList.remove('hidden');
      state.flipping = false;
      readingBlock.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, total);
  });

  function shortQuestion(q) {
    return q.length > 26 ? q.slice(0, 26) + '…' : q;
  }

  function contextExplanation(card, position, spreadId, q) {
    var base = card.reversed ? card.revText : card.upText;
    var sq = shortQuestion(q);
    var prefix = '关于「' + sq + '」，这张牌在「' + position + '」位置上提示：';
    var suffix = '';

    if (spreadId === 'one') {
      prefix = '针对「' + sq + '」，这张牌作为唯一指引，直接给出方向：';
      suffix = '把它当作此刻最值得留意的一件事。';
    } else if (spreadId === 'duo') {
      if (position === '当前状况') {
        prefix = '在「' + sq + '」这件事上，这张牌描述的是你当下的真实状态：';
        suffix = '先承认这个现状，才谈得上改变。';
      } else {
        prefix = '针对「' + sq + '」，这张牌给出的行动建议是：';
        suffix = '试着把它落到一件本周可做的小事上。';
      }
    } else if (spreadId === 'three') {
      if (position === '过去') {
        prefix = '回看「' + sq + '」的来路，这张牌说明过去的经验如何影响了现在：';
        suffix = '那段经历仍在你今天的判断里起作用。';
      } else if (position === '现在') {
        prefix = '关于「' + sq + '」，这张牌呈现的是此刻的核心状态：';
        suffix = '你现在的感受与位置，正是下一步的起点。';
      } else {
        prefix = '顺着「' + sq + '」往下走，这张牌提示接下来可能出现的走向：';
        suffix = '它是趋势而非定局，你的选择仍会改变它。';
      }
    } else {
      var crossMap = {
        '核心现状': ['关于「{q}」，这是整件事的核心：', ''],
        '阻碍与挑战': ['在「{q}」中，真正挡在前面的是：', ''],
        '潜意识': ['你未必说出口、却在影响「{q}」的是：', ''],
        '过去的影响': ['过去发生的事，仍在塑造你对「{q}」的判断：', ''],
        '意识目标': ['你意识里真正想要、并用来判断「{q}」的标准是：', ''],
        '近期未来': ['短期内，「{q}」会朝这个方向显化：', ''],
        '自我态度': ['面对「{q}」，你此刻的态度是：', ''],
        '外部环境': ['身边的人和现实条件，正在这样影响「{q}」：', ''],
        '希望与恐惧': ['对「{q}」，你内心最期待也最担心的是：', ''],
        '最终结果': ['如果沿着现在的路走下去，「{q}」倾向于这样的结果：', '结果并非写死，它是当前能量下的投影。']
      };
      var m = crossMap[position];
      if (m) {
        prefix = m[0].replace('{q}', sq);
        suffix = m[1];
      }
    }
    return prefix + base + suffix;
  }

  // 从问题里识别主题，让结论与建议更贴合提问场景
  function detectTopic(q) {
    var topics = [
      { key: '感情关系', label: '感情', words: ['感情','恋爱','爱情','喜欢','表白','复合','分手','暧昧','对象','桃花','婚姻','结婚','相亲','暗恋'] },
      { key: '工作事业', label: '工作', words: ['工作','事业','职场','跳槽','升职','面试','老板','同事','创业','辞职','转行','项目','领导'] },
      { key: '金钱财务', label: '财务', words: ['钱','财','投资','理财','赚钱','收入','生意','开销','债务','买房','奖金'] },
      { key: '学习考试', label: '学业', words: ['考试','学习','学业','成绩','考研','留学','毕业','论文','升学','考证'] },
      { key: '人际家庭', label: '人际', words: ['朋友','人际','家人','父母','孩子','室友','同学','沟通','矛盾'] },
      { key: '身心状态', label: '身心', words: ['健康','身体','生病','失眠','压力','焦虑','情绪','心理','状态'] }
    ];
    for (var i = 0; i < topics.length; i++) {
      for (var j = 0; j < topics[i].words.length; j++) {
        if (q.indexOf(topics[i].words[j]) !== -1) return topics[i];
      }
    }
    return { key: '这件事', label: '这件事', words: [] };
  }

  function tendencyOf(score) {
    if (score >= 0.7) return { label: '明朗向好', tone: 'good', text: '牌面信号相当清晰，条件与时机都在朝有利方向靠拢，值得顺势推进。' };
    if (score >= 0.35) return { label: '温和向好', tone: 'good', text: '整体氛围正往好的方向走，只是节奏不快，稳住步伐就能看到回报。' };
    if (score >= 0) return { label: '吉凶参半', tone: 'mid', text: '有利与不利的因素同时存在，结果走向很大程度取决于你接下来怎么选。' };
    if (score >= -0.4) return { label: '略有阻力', tone: 'bad', text: '牌面提示眼下有卡点，硬推效果有限，先把阻碍理清再谈进展。' };
    return { label: '阻力明显', tone: 'bad', text: '当前能量偏阻滞，强求反而消耗；先处理内外障碍，再谈结果。' };
  }

  function cardTag(c) { return '「' + c.name + (c.reversed ? '·逆位' : '·正位') + '」'; }
  function cardKeys(c, n) { return (c.reversed ? c.rev : c.up).slice(0, n || 2).join('、'); }

  // 所有牌合起来，结合牌阵的整体解析
  function buildCombined(spread, cards, tend, dominant) {
    var c = cards.map(function (x) { return cardTag(x) + '（' + cardKeys(x) + '）'; });
    var s = '';
    if (spread.id === 'one') {
      s = '牌阵只有一张牌，焦点因此非常集中：' + c[0] + '把核心讯息落在「' + cardKeys(cards[0], 3) + '」上。' +
        (cards[0].reversed ? '逆位提醒你留意被自己忽略的那一面，答案往往藏在反面。' : '正位鼓励你顺着这股能量直接行动。');
    } else if (spread.id === 'duo') {
      s = '现状牌' + c[0] + '与建议牌' + c[1] + '彼此呼应：' +
        (cards[1].reversed ? '建议牌逆位，说明此刻不宜贸然出击，先把内在节奏调顺。' : '建议牌正位，给出一个此刻就能着手的方向。') +
        '两张牌合看，' + tend.label + '。';
    } else if (spread.id === 'three') {
      s = '时间线从过去' + c[0] + '，走到现在' + c[1] + '，再指向未来' + c[2] + '。' +
        (cards[2].reversed ? '未来牌逆位，这个走向仍有变数，别把它当成写好的结局。' : '未来牌正位，若维持当前节奏，结果趋于明朗。') +
        '整条脉络' + tend.label + '。';
    } else {
      s = '十张牌铺开一幅全景：核心是' + c[0] + '，阻碍来自' + c[1] + '，潜意识里' + c[2] + '在悄悄发力；' +
        '外部环境' + c[7] + '，最终结果指向' + c[9] + '。' +
        '几张关键牌连起来看，' + tend.label + '，重点是把卡点逐一理顺。';
    }
    if (dominant) {
      var suit = SUITS.filter(function (x) { return x.name === dominant; })[0];
      s += '「' + dominant + '」在牌组中最突出，说明主战场在' + (suit ? suit.domain : '现实层面') + '。';
    }
    return s;
  }

  // 根据问题与牌面给出明确结论
  function buildConclusion(topic, tend, cards) {
    var last = cards[cards.length - 1];
    var lead = topic.label === '这件事' ? '关于这件事' : '在' + topic.label + '上';
    var tail = tend.tone === 'good'
      ? '方向是对的，继续往前走，别在中途自我怀疑。'
      : (tend.tone === 'mid'
        ? '与其急着要答案，不如先把能掌控的部分做到位，局面会跟着清晰。'
        : '当下不宜硬推，先卸掉多余的负担、理清卡点，再重新出发。');
    return lead + '，牌面给出的结论是：' + tend.text +
      '收尾的' + cardTag(last) + '把落点放在「' + cardKeys(last, 3) + '」——' + tail;
  }

  // 根据结果给出建议
  function buildAdvice(topic, tend, dominant, rev, cards) {
    var list = [];
    if (dominant) {
      var suit = SUITS.filter(function (x) { return x.name === dominant; })[0];
      list.push('重心放在「' + (suit ? suit.domain : dominant) + '」：' + (suit ? suit.advice : '从最具体的一环开始推进。'));
    } else {
      list.push('这次全是大阿尔卡那，议题偏阶段性转变。留出时间沉淀，比立刻要结果更重要。');
    }
    if (rev >= Math.ceil(cards.length / 2)) {
      list.push('逆位偏多，先做减法：列出真正能控制的事，其余的暂时放下。');
    } else if (rev > 0) {
      list.push('找到那张逆位牌对应的环节，它往往就是整件事的突破口。');
    } else {
      list.push('牌面顺畅，正适合把握这段推进窗口，把想做的事往前挪一步。');
    }
    if (tend.tone === 'bad') {
      list.push('现在别急着做决定，给自己一个缓冲期，等情绪和事实都稳定下来再定。');
    }
    var last = cards[cards.length - 1];
    list.push('收尾牌' + cardTag(last) + '提醒你：' + (last.reversed ? last.revText : last.upText));
    list.push('最后，把它落成本周就能验证的一个小行动，用现实反馈代替反复猜测。');
    return list;
  }

  function buildReading(q, spread, cards) {
    var rev = cards.filter(function (c) { return c.reversed; }).length;
    var majors = cards.filter(function (c) { return c.arcana === 'major'; }).length;
    var suitCount = {};
    cards.forEach(function (c) {
      if (c.suit) suitCount[c.suit.name] = (suitCount[c.suit.name] || 0) + 1;
    });
    var dominant = null, domCount = 0;
    Object.keys(suitCount).forEach(function (k) {
      if (suitCount[k] > domCount) { domCount = suitCount[k]; dominant = k; }
    });

    var score = cards.reduce(function (s, c) {
      return s + (c.reversed ? -0.55 : 1) + (c.arcana === 'major' ? 0.15 : 0);
    }, 0) / cards.length;
    var tone = score > 0.6 ? '明亮而积极' : (score < 0.15 ? '偏向内省与调整' : '稳步向前');
    var tend = tendencyOf(score);
    var topic = detectTopic(q);

    var majorLine;
    if (majors === 0) {
      majorLine = '牌面全部由小阿尔卡那组成，说明这件事更像日常层面的推进，关键在具体行动与选择。';
    } else if (majors >= Math.ceil(cards.length / 2)) {
      majorLine = '大阿尔卡那占比很高，说明这个议题触及更深层的生命课题，外在结果之外更关乎内在转变。';
    } else {
      majorLine = '大小牌比例均衡，既有现实层面的推进，也有内在课题在同步作用。';
    }
    var revLine;
    if (rev === 0) {
      revLine = '所有牌均为正位，能量流动相对顺畅，可以把握当下的推进窗口。';
    } else if (rev === 1) {
      revLine = '有一张逆位，提示某个环节仍在酝酿，别急着强求结果。';
    } else {
      revLine = '共有 ' + rev + ' 张逆位，说明内部阻力不小；先处理卡点，再谈推进。';
    }

    var summary = '关于「' + q + '」，' + spread.name + '抽出了 ' + cards.length + ' 张牌，其中大阿尔卡那 ' +
      majors + ' 张、逆位 ' + rev + ' 张。' + majorLine + revLine + '牌面整体能量' + tone + '。';

    var details = cards.map(function (c, i) {
      return {
        position: spread.positions[i],
        name: c.name,
        reversed: c.reversed,
        keys: c.reversed ? c.rev : c.up,
        text: c.reversed ? c.revText : c.upText,
        upKeys: c.up,
        revKeys: c.rev,
        upText: c.upText,
        revText: c.revText,
        glyph: c.glyph,
        num: c.num,
        contextText: contextExplanation(c, spread.positions[i], spread.id, q)
      };
    });

    // 1) 单张 + 牌阵解析：逐张结合其所在位置与你的问题
    var singles = details.map(function (d, i) {
      return d.position + '｜' + d.name + (d.reversed ? '（逆位）' : '（正位）') + '：' + d.contextText;
    });

    // 2) 所有牌 + 牌阵解析：把整组牌串起来看
    var combined = buildCombined(spread, cards, tend, dominant);

    // 3) 根据问题给出一段结论
    var conclusion = buildConclusion(topic, tend, cards);

    // 4) 根据结果给建议
    var advice = buildAdvice(topic, tend, dominant, rev, cards);

    return {
      question: q,
      spread: spread.name,
      summary: summary,
      details: details,
      singles: singles,
      combined: combined,
      conclusion: conclusion,
      advice: advice
    };
  }

  function renderReading() {
    var r = state.reading;
    readingBlock.innerHTML =
      // 1) 单张 + 牌阵解析
      '<div class="reading-block"><h3><span class="rb-num">1</span>单张 · 牌阵解析</h3>' + r.details.map(function (d, i) {
        return '<div class="detail-item" data-detail-index="' + i + '" title="点击查看原牌意">' +
          '<div class="detail-head"><span class="detail-pos">' + esc(d.position) + '</span>' +
          '<span class="detail-name">' + esc(d.name) + '</span>' +
          '<span class="detail-orient' + (d.reversed ? ' rev' : '') + '">' + (d.reversed ? '逆位' : '正位') + '</span></div>' +
          '<div class="tag-row">' + d.keys.map(function (k) { return '<span class="tag">' + esc(k) + '</span>'; }).join('') + '</div>' +
          '<p class="detail-text">' + esc(d.contextText) + '</p>' +
        '</div>';
      }).join('') + '</div>' +
      // 2) 所有牌 + 牌阵解析
      '<div class="reading-block"><h3><span class="rb-num">2</span>所有牌 · 牌阵解析</h3>' +
        '<p>' + esc(r.summary) + '</p><p class="rb-para">' + esc(r.combined) + '</p></div>' +
      // 3) 根据问题给出结论
      '<div class="reading-block conclusion"><h3><span class="rb-num">3</span>你的问题 · 结论</h3>' +
        '<p>' + esc(r.conclusion) + '</p></div>' +
      // 4) 根据结果给建议
      '<div class="reading-block"><h3><span class="rb-num">4</span>根据结果 · 建议</h3><ol class="advice-list">' +
        r.advice.map(function (a) { return '<li>' + esc(a) + '</li>'; }).join('') +
      '</ol></div>';
  }

  function readingToText() {
    var r = state.reading;
    if (!r) return '';
    return '【星语塔罗】\n问题：' + r.question + '\n牌阵：' + r.spread + '\n\n' +
      '一、单张 · 牌阵解析：\n' +
      r.details.map(function (d, i) {
        return (i + 1) + '. [' + d.position + '] ' + d.name + '（' + (d.reversed ? '逆位' : '正位') + '）\n' +
          '   关键词：' + d.keys.join('、') + '\n   结合本次：' + d.contextText + '\n   原牌意：' + d.text;
      }).join('\n') +
      '\n\n二、所有牌 · 牌阵解析：\n' + r.summary + '\n' + r.combined +
      '\n\n三、你的问题 · 结论：\n' + r.conclusion +
      '\n\n四、根据结果 · 建议：\n' + r.advice.map(function (a, i) { return (i + 1) + '. ' + a; }).join('\n') +
      '\n\n（塔罗解读仅供自我探索与娱乐参考）';
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () { toast('解读已复制'); }, function () { fallbackCopy(text); });
    } else {
      fallbackCopy(text);
    }
  }
  function fallbackCopy(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      toast('解读已复制');
    } catch (e) {
      toast('复制失败，请长按选择文字');
    }
  }

  $('copyBtn').addEventListener('click', function () { copyText(readingToText()); });

  function resetAll(keepQuestion) {
    if (!keepQuestion) questionInput.value = '';
    deckPanel.classList.add('hidden');
    resultPanel.classList.add('hidden');
    setupPanel.classList.remove('hidden');
    readingBlock.classList.add('hidden');
    tapHint.classList.add('hidden');
    resultActions.classList.add('hidden');
    disclaimer.classList.add('hidden');
    backToSetupBtn.classList.add('hidden');
    state.picked = [];
    state.reading = null;
    state.flipping = false;
    updateQuestionUI();
    setStep(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  $('againBtn').addEventListener('click', function () { resetAll(true); });
  $('backToSetupBtn').addEventListener('click', function () { resetAll(true); });

  /* ---------- 单张牌详解 ---------- */
  function meaningRow(label, keys, text, current) {
    return '<div class="meaning-row' + (current ? ' current' : '') + '">' +
      '<div class="m-head"><span class="m-label">' + label + '</span>' +
      (current ? '<span class="m-flag">本次抽到</span>' : '') + '</div>' +
      '<div class="m-keys">' + esc(keys.join('、')) + '</div>' +
      '<p>' + esc(text) + '</p>' +
    '</div>';
  }

  function cardDetailHTML(d) {
    var mini = cardHTML({ name: d.name, num: d.num, glyph: d.glyph, reversed: d.reversed }, true);
    return '<div class="card-detail-head">' +
        '<div class="mini-card">' + mini + '</div>' +
        '<div class="card-detail-title"><h4>' + esc(d.name) + '</h4>' +
          '<div class="sub">' + esc(state.reading.spread) + ' · <b>' + esc(d.position) + '</b><br>' +
          '本张为 <b>' + (d.reversed ? '逆位' : '正位') + '</b></div></div>' +
      '</div>' +
      '<div class="detail-section"><h5>原牌意</h5>' +
        meaningRow('正位', d.upKeys, d.upText, !d.reversed) +
        meaningRow('逆位', d.revKeys, d.revText, d.reversed) +
      '</div>' +
      '<div class="detail-section"><h5>结合本次解读</h5>' +
        '<div class="context-box">' +
          '<span class="context-q">你的问题：' + esc(state.reading.question) + '　|　牌阵位置：' + esc(d.position) + '</span>' +
          '<p>' + esc(d.contextText) + '</p>' +
        '</div>' +
      '</div>';
  }

  function openCardDetail(index) {
    if (!state.reading || !state.reading.details[index]) return;
    cardModalBody.innerHTML = cardDetailHTML(state.reading.details[index]);
    cardModal.classList.remove('hidden');
  }
  function closeCardDetail() { cardModal.classList.add('hidden'); }

  spreadGrid.addEventListener('click', function (e) {
    var el = e.target.closest('.tarot-card[data-idx]');
    if (!el) return;
    openCardDetail(Number(el.getAttribute('data-idx')));
  });

  readingBlock.addEventListener('click', function (e) {
    var el = e.target.closest('[data-detail-index]');
    if (!el) return;
    openCardDetail(Number(el.getAttribute('data-detail-index')));
  });

  $('closeCardModalBtn').addEventListener('click', closeCardDetail);
  cardModal.addEventListener('click', function (e) {
    if (e.target.getAttribute('data-close-card') === '1') closeCardDetail();
  });

  /* ---------- 历史记录 ---------- */
  function getHistory() {
    try {
      var data = JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]');
      return Array.isArray(data) ? data : [];
    } catch (e) { return []; }
  }

  function saveHistory() {
    var r = state.reading;
    var item = {
      time: Date.now(),
      question: r.question,
      spread: r.spread,
      summary: r.summary,
      conclusion: r.conclusion,
      cards: r.details.map(function (d) {
        return d.position + '｜' + d.name + (d.reversed ? '逆位' : '正位');
      }).join('  ·  ')
    };
    var h = getHistory();
    h.unshift(item);
    try { localStorage.setItem(HISTORY_KEY, JSON.stringify(h.slice(0, 20))); } catch (e) { /* 存储空间不足时忽略 */ }
  }

  function formatTime(ts) {
    var d = new Date(ts);
    return (d.getMonth() + 1) + '月' + d.getDate() + '日 ' +
      String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  }

  function renderHistory() {
    var h = getHistory();
    if (!h.length) {
      historyList.innerHTML = '<div class="empty-history">还没有占卜记录，先抽一次牌吧 ✦</div>';
      $('clearHistoryBtn').classList.add('hidden');
      return;
    }
    $('clearHistoryBtn').classList.remove('hidden');
    historyList.innerHTML = h.map(function (item, i) {
      return '<div class="history-item" data-i="' + i + '">' +
        '<div class="h-top"><span>' + esc(formatTime(item.time)) + '</span><span>' + esc(item.spread) + '</span></div>' +
        '<div class="h-q">' + esc(item.question) + '</div>' +
        '<div class="h-cards">' + esc(item.cards) + '</div>' +
        '<div class="h-summary">' + esc(item.conclusion || item.summary) + '</div>' +
      '</div>';
    }).join('');
  }

  function openHistory() {
    renderHistory();
    historyModal.classList.remove('hidden');
  }
  function closeHistory() { historyModal.classList.add('hidden'); }

  $('historyBtn').addEventListener('click', openHistory);
  $('closeHistoryBtn').addEventListener('click', closeHistory);
  historyModal.addEventListener('click', function (e) {
    if (e.target.getAttribute('data-close') === '1') closeHistory();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeHistory(); closeCardDetail(); }
  });

  historyList.addEventListener('click', function (e) {
    var item = e.target.closest('.history-item');
    if (!item) return;
    var h = getHistory();
    var it = h[Number(item.getAttribute('data-i'))];
    if (!it) return;
    copyText('【星语塔罗 · 历史记录】\n问题：' + it.question + '\n牌阵：' + it.spread +
      '\n\n' + it.summary + '\n牌面：' + it.cards);
  });

  $('clearHistoryBtn').addEventListener('click', function () {
    if (!window.confirm('确定清空所有占卜记录吗？')) return;
    try { localStorage.removeItem(HISTORY_KEY); } catch (e) { /* 忽略 */ }
    renderHistory();
    toast('记录已清空');
  });

  /* ---------- 启动 ---------- */
  renderSpreads();
  updateQuestionUI();
  setStep(1);
})();
