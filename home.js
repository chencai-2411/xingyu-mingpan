(function () {
  'use strict';

  var STEMS = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
  var BRANCHES = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];
  var WEEKDAYS = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
  var STARS = ['紫微', '天机', '太阳', '武曲', '天同', '廉贞', '天府', '太阴', '贪狼', '巨门', '天相', '天梁', '七杀', '破军'];
  var STAR_LINES = [
    '统筹与担当，适合定方向、掌大局。', '机敏与谋划，利于调整策略。', '光明与付出，主动表达会被看见。',
    '执行与结果，适合推进落实。', '温和有福，宜放缓节奏、修补关系。', '才艺与情感，需分清好感与责任。',
    '稳重包容，善于守成与管理资源。', '细腻积累，适合长期经营与内在梳理。', '机会与欲望都强，记得设好边界。',
    '专业与深挖，开口前多核实一次。', '协调辅佐，配合他人也能成事。', '贵人与原则，容易得到指点。',
    '果断突破，适合打破僵局。', '破旧立新，关键是做好收尾。'
  ];

  var ZODIACS = [
    { name: '白羊座', symbol: '♈', dates: '3.21–4.19', element: '火', line: '行动力被点亮，适合抢先起步，但记得先想三步再迈步。', career: '主动争取会拿到发言权', love: '直球表达反而更讨喜', money: '别为一时冲动买单' },
    { name: '金牛座', symbol: '♉', dates: '4.20–5.20', element: '土', line: '稳定感来自按部就班，今天的耐心会换来实在回报。', career: '把细节打磨到位就是优势', love: '用陪伴代替猜测', money: '适合做长期规划' },
    { name: '双子座', symbol: '♊', dates: '5.21–6.21', element: '风', line: '信息流动很快，你的联络与表达会成为关键节点。', career: '多线沟通带来新机会', love: '有趣的对话胜过漂亮话', money: '比价之后再下手' },
    { name: '巨蟹座', symbol: '♋', dates: '6.22–7.22', element: '水', line: '直觉与照顾欲同时增强，先照顾好自己的情绪。', career: '团队里你的安抚很珍贵', love: '安全感来自真诚的回应', money: '为家人预留一笔预算' },
    { name: '狮子座', symbol: '♌', dates: '7.23–8.22', element: '火', line: '聚光灯会自动落到你身上，大方展现但不张扬。', career: '主导一个项目会更有成就感', love: '热情要留给值得的人', money: '体面消费适度就好' },
    { name: '处女座', symbol: '♍', dates: '8.23–9.22', element: '土', line: '条理与复盘是你的武器，把复杂的事拆小就顺了。', career: '查漏补缺带来专业口碑', love: '别用挑剔代替关心', money: '记账会让你更安心' },
    { name: '天秤座', symbol: '♎', dates: '9.23–10.23', element: '风', line: '平衡感回归，适合协调关系、做出让各方舒服的选择。', career: '合作谈判容易达成共识', love: '优雅的让步更有魅力', money: '避免为面子超额支出' },
    { name: '天蝎座', symbol: '♏', dates: '10.24–11.22', element: '水', line: '洞察力很强，适合处理需要深挖与专注的事务。', career: '看穿关键点就能一击命中', love: '坦诚比试探更长久', money: '别被情绪带着投资' },
    { name: '射手座', symbol: '♐', dates: '11.23–12.21', element: '火', line: '远方与新知识在召唤，保持好奇但别忽略眼前承诺。', career: '拓展视野带来新方向', love: '给彼此留一点空间', money: '为旅行或学习留预算' },
    { name: '摩羯座', symbol: '♑', dates: '12.22–1.19', element: '土', line: '目标感稳定，今天适合把长期计划往前挪一小步。', career: '踏实推进比空谈更有效', love: '用行动证明可靠', money: '稳健配置更合适' },
    { name: '水瓶座', symbol: '♒', dates: '1.20–2.18', element: '风', line: '独特想法容易被听见，试着把创意落到可执行 step。', career: '新点子会得到支持', love: '保持独立也保持连接', money: '关注新的理财方式' },
    { name: '双鱼座', symbol: '♓', dates: '2.19–3.20', element: '水', line: '感受力细腻，适合创作与疗愈，也要分清想象与现实。', career: '灵感型工作需要安静环境', love: '温柔会收到回响', money: '别因心软而破费' }
  ];
  var ELEMENT_COLORS = { 火: ['朱砂', '琥珀', '暖橙'], 土: ['竹青', '月白', '岩灰'], 风: ['银灰', '黛蓝', '雾白'], 水: ['藕粉', '藤紫', '海蓝'] };
  var ELEMENT_DIRS = { 火: ['南方', '东南'], 土: ['东北', '西南'], 风: ['西方', '西北'], 水: ['北方', '东方'] };
  var YI = ['主动沟通', '整理计划', '学习新知', '整理空间', '与人协作', '出门走动', '复盘过去', '储蓄规划', '表达想法', '早睡休息', '请教他人', '尝试新事物'];
  var JI = ['冲动决定', '过度承诺', '熬夜耗神', '反复试探', '情绪化表达', '盲目消费', '拖延回避', '与人争执'];
  var ZODIAC_KEY = 'xingyu_zodiac_v1';

  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function zodiacIndexByDate(m, d) {
    var cuts = [20, 19, 21, 20, 21, 22, 23, 23, 23, 24, 23, 22]; // 每月进入下一星座的日
    var idx = m - 1;
    if (d >= cuts[idx]) idx = (idx + 1) % 12;
    // idx 0..11 对应 摩羯 起的月序，需映射到 白羊 起
    return (idx + 9) % 12;
  }

  function savedZodiac() {
    try {
      var v = Number(localStorage.getItem(ZODIAC_KEY));
      if (v >= 0 && v < 12) return v;
    } catch (e) { /* 忽略 */ }
    var now = new Date();
    return zodiacIndexByDate(now.getMonth() + 1, now.getDate());
  }

  function renderZodiacPicker(selected) {
    $('zodiacGrid').innerHTML = ZODIACS.map(function (z, i) {
      return '<button type="button" class="zodiac-chip' + (i === selected ? ' active' : '') + '" data-z="' + i + '" aria-pressed="' + (i === selected) + '">' +
        '<span class="z-symbol">' + z.symbol + '</span><span class="z-name">' + z.name.replace('座', '') + '</span></button>';
    }).join('');
    $('zodiacName').textContent = ZODIACS[selected].symbol + ' ' + ZODIACS[selected].name;
    $('zodiacDates').textContent = ZODIACS[selected].dates;
  }

  function buildFortune(zi) {
    var now = new Date();
    var y = now.getFullYear(), m = now.getMonth() + 1, d = now.getDate();
    var dayNum = Math.floor(Date.UTC(y, m - 1, d) / 86400000);
    var yearStem = ((y - 4) % 10 + 10) % 10;
    var yearBranch = ((y - 4) % 12 + 12) % 12;
    var dayStem = ((dayNum + 4) % 10 + 10) % 10;
    var dayBranch = ((dayNum + 4) % 12 + 12) % 12;
    var starIdx = ((dayNum + 5 + zi) % 14 + 14) % 14;
    var z = ZODIACS[zi];
    var seed = dayNum + zi * 17;

    var score = 60 + (seed % 35);
    var career = 50 + ((seed * 7 + zi * 3) % 47);
    var love = 50 + ((seed * 11 + zi * 5) % 47);
    var money = 48 + ((seed * 13 + zi * 2) % 49);

    var level = score >= 88 ? '大吉' : (score >= 78 ? '吉' : (score >= 68 ? '平顺' : '宜守'));
    var starCount = Math.max(1, Math.round(score / 20));
    var stars = '★'.repeat(starCount) + '☆'.repeat(5 - starCount);

    var tone = score >= 85 ? '整体能量明亮，适合把想做的事往前推一步。' :
      (score >= 75 ? '节奏稳中有进，按计划走会有不错的结果。' :
        (score >= 65 ? '整体平顺，适合把精力放在整理与确认上。' : '能量偏内收，先处理手边最确定的那件事。'));
    var summary = '作为' + z.name + '，今日' + STARS[starIdx] + '当值。' + STAR_LINES[starIdx] + z.line + tone +
      ' 事业上' + z.career + '；情感上' + z.love + '；财务上' + z.money + '。';

    var colors = ELEMENT_COLORS[z.element];
    var dirs = ELEMENT_DIRS[z.element];
    return {
      dateText: y + '年' + m + '月' + d + '日 · ' + WEEKDAYS[now.getDay()],
      ganZhi: STEMS[yearStem] + BRANCHES[yearBranch] + '年 · ' + STEMS[dayStem] + BRANCHES[dayBranch] + '日',
      star: STARS[starIdx],
      score: score,
      level: level,
      stars: stars,
      summary: summary,
      career: career,
      love: love,
      money: money,
      color: colors[seed % colors.length],
      number: 1 + ((seed + zi * 3) % 9),
      dir: dirs[seed % dirs.length],
      yi: [YI[seed % YI.length], YI[(seed + 5) % YI.length], YI[(seed + 9) % YI.length]],
      ji: [JI[seed % JI.length], JI[(seed + 3) % JI.length]]
    };
  }

  function render() {
    var zi = savedZodiac();
    renderZodiacPicker(zi);
    var f = buildFortune(zi);
    $('dateText').textContent = f.dateText;
    $('ganZhi').textContent = f.ganZhi;
    $('score').textContent = f.score;
    $('level').textContent = f.level;
    $('stars').textContent = f.stars;
    $('fortuneSummary').textContent = f.summary;
    $('starName').textContent = f.star;

    $('careerBar').style.width = f.career + '%';
    $('loveBar').style.width = f.love + '%';
    $('moneyBar').style.width = f.money + '%';
    $('careerNum').textContent = f.career;
    $('loveNum').textContent = f.love;
    $('moneyNum').textContent = f.money;

    $('luckyColor').textContent = f.color;
    $('luckyNumber').textContent = f.number;
    $('luckyDir').textContent = f.dir;

    $('yiChips').innerHTML = f.yi.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('');
    $('jiChips').innerHTML = f.ji.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('');
  }

  $('zodiacGrid').addEventListener('click', function (e) {
    var btn = e.target.closest('button[data-z]');
    if (!btn) return;
    var zi = Number(btn.getAttribute('data-z'));
    try { localStorage.setItem(ZODIAC_KEY, String(zi)); } catch (err) { /* 忽略 */ }
    render();
  });

  render();
})();
