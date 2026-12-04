(function () {
  'use strict';

  var STEMS = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
  var BRANCHES = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];
  var HOURS = [
    '子时（23:00-01:00）', '丑时（01:00-03:00）', '寅时（03:00-05:00）', '卯时（05:00-07:00）',
    '辰时（07:00-09:00）', '巳时（09:00-11:00）', '午时（11:00-13:00）', '未时（13:00-15:00）',
    '申时（15:00-17:00）', '酉时（17:00-19:00）', '戌时（19:00-21:00）', '亥时（21:00-23:00）'
  ];
  var PALACES = ['命宫', '兄弟宫', '夫妻宫', '子女宫', '财帛宫', '疾厄宫', '迁移宫', '奴仆宫', '官禄宫', '田宅宫', '福德宫', '父母宫'];
  var WUXING = ['水二局', '木三局', '金四局', '土五局', '火六局'];
  var HISTORY_KEY = 'ziwei_history_v1';

  var MAIN_STARS = [
    { name: '紫微', tone: '统筹与担当', good: '定方向、承担主导角色', bad: '独断、好面子', text: '尊贵与统筹之星，适合掌舵和定方向；力量在于组织资源，而不是单打独斗。' },
    { name: '天机', tone: '机敏与谋划', good: '调整策略、多方案比较', bad: '想太多、反复变动', text: '机敏善谋，利于重新设计路径；但思虑过载时，真正的行动反而会延后。' },
    { name: '太阳', tone: '付出与显露', good: '主动表达、承担责任', bad: '精力透支、过度曝光', text: '光明与付出之星，宜把想法摊开来说；同时要留意自己是否被消耗得太多。' },
    { name: '武曲', tone: '执行与结果', good: '推进落实、核算资源', bad: '态度过硬、只看结果', text: '刚毅的财星，重执行与回报；事情能靠它推进，但也容易忽略人的感受。' },
    { name: '天同', tone: '温和与休整', good: '放缓节奏、修补关系', bad: '拖延、贪图安逸', text: '温和有福之星，适合先安抚情绪与恢复能量；太舒服时也需要给自己一个推力。' },
    { name: '廉贞', tone: '才艺与情感', good: '发挥创意、坦诚沟通', bad: '情绪牵扯、界限不清', text: '才艺与情感交织，关系中的好感与责任需要分清，才不会被牵着走。' },
    { name: '天府', tone: '守成与包容', good: '盘点资源、稳健推进', bad: '保守迟缓、逃避变化', text: '稳重包容的库星，擅长管理与守成；变化来临时，需要比平时更灵活一点。' },
    { name: '太阴', tone: '细腻与积累', good: '长期经营、内在梳理', bad: '情绪暗示、迟疑不定', text: '细腻积累之星，适合长期投入与幕后经营；情绪容易被细节牵动。' },
    { name: '贪狼', tone: '欲望与才艺', good: '拓展兴趣、把握机会', bad: '分心过度、贪多求快', text: '机会与欲望都强，能打开局面；但选择太多时，边界和优先级就格外重要。' },
    { name: '巨门', tone: '专业与口舌', good: '深挖问题、核实信息', bad: '多疑争辩、说话太急', text: '适合专业分析与追根究底；开口前多核实一次，能省下大部分误会。' },
    { name: '天相', tone: '协调与辅佐', good: '配合协作、借力他人', bad: '立场模糊、过度迎合', text: '善于协调与配合，是很好的助推者；别忘了在这件事上保留自己的判断。' },
    { name: '天梁', tone: '贵人与原则', good: '求助长辈、依循规范', bad: '背负过多、固执己见', text: '荫星与原则之星，容易得到指点或贵人相助；也常把别人的责任揽到自己身上。' },
    { name: '七杀', tone: '果断与突破', good: '当机立断、打破僵局', bad: '冒进、忽略风险', text: '果断的将星，适合处理需要快刀斩乱麻的局面；节奏越快，越要留好退路。' },
    { name: '破军', tone: '开创与革新', good: '破旧立新、重新开始', bad: '半途而废、耗费过大', text: '开创与耗星，适合拆掉不再适用的结构；真正难的是把新东西收尾做成。' }
  ];

  var PALACE_HINTS = [
    '这件事的核心在你自身的状态与定位，先弄清自己要什么。',
    '同伴、同辈或协作关系是重要变量，单打独斗并不划算。',
    '亲密关系或重要合作方的态度，会明显影响推进难度。',
    '与后辈、创意或需要长期投入的对象有关，急不得。',
    '资源与金钱是主要考量，先把成本和收益算清楚。',
    '身心状态与压力是隐藏变量，别在透支时做决定。',
    '往外走、换环境或对外沟通，会带来新的转机。',
    '人际网络与身边人的支持程度，决定事情好不好推。',
    '事业表现与责任分工是当前主线，适合谈结果与位置。',
    '稳定感、家庭或长期资产是底层需求，别只看眼前。',
    '精神满足与内在安定，比表面的得失更值得在意。',
    '长辈、制度或既有规范会给出方向，也可能是限制。'
  ];

  var SI_HUA_TABLE = {
    '甲': ['廉贞化禄', '破军化权', '武曲化科', '太阳化忌'],
    '乙': ['天机化禄', '天梁化权', '紫微化科', '太阴化忌'],
    '丙': ['天同化禄', '天机化权', '文昌化科', '廉贞化忌'],
    '丁': ['太阴化禄', '天同化权', '天机化科', '巨门化忌'],
    '戊': ['贪狼化禄', '太阴化权', '右弼化科', '天机化忌'],
    '己': ['武曲化禄', '贪狼化权', '天梁化科', '文曲化忌'],
    '庚': ['太阳化禄', '武曲化权', '太阴化科', '天同化忌'],
    '辛': ['巨门化禄', '太阳化权', '文曲化科', '文昌化忌'],
    '壬': ['天梁化禄', '紫微化权', '左辅化科', '武曲化忌'],
    '癸': ['破军化禄', '巨门化权', '太阴化科', '贪狼化忌']
  };

  var HUA_EFFECT = {
    '化禄': '带来机会与资源，是顺势而为的入口。',
    '化权': '强化主导力与执行力，但也容易变得强势。',
    '化科': '带来名誉、助力与修正机会，适合学习与合作。',
    '化忌': '提示卡点、执着与责任压力，是需要先处理的环节。'
  };

  function $(id) { return document.getElementById(id); }
  var questionInput = $('questionInput'), questionHint = $('questionHint'), charCount = $('charCount');
  var dateInput = $('dateInput'), hourInput = $('hourInput');
  var setupPanel = $('setupPanel'), chartPanel = $('chartPanel');
  var chartCard = $('chartCard'), chartMeta = $('chartMeta'), readingBlock = $('readingBlock');
  var toastEl = $('toast');
  var historyModal = $('historyModal'), historyList = $('historyList');
  var result = null;

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function pad(n) { return String(n).padStart(2, '0'); }

  function setStep(n) {
    var steps = document.querySelectorAll('.step');
    for (var i = 0; i < steps.length; i++) {
      var s = Number(steps[i].getAttribute('data-step'));
      steps[i].classList.toggle('active', s === n);
      steps[i].classList.toggle('done', s < n);
    }
  }

  var toastTimer = null;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 2200);
  }

  function localToday() {
    var d = new Date();
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  }

  function defaultHour() {
    var h = new Date().getHours();
    return Math.floor(((h + 1) % 24) / 2);
  }

  function initFields() {
    hourInput.innerHTML = HOURS.map(function (h, i) {
      return '<option value="' + i + '">' + h + '</option>';
    }).join('');
    dateInput.value = localToday();
    hourInput.value = String(defaultHour());
  }

  function updateQuestionUI() {
    var len = questionInput.value.length;
    charCount.textContent = len;
    questionHint.textContent = len > 0 ? '问题已记录，将结合星曜解读' : '可留空，直接查看完整紫薇盘';
    questionHint.classList.remove('error');
  }

  questionInput.addEventListener('input', updateQuestionUI);

  $('sampleChips').addEventListener('click', function (e) {
    var btn = e.target.closest('button[data-q]');
    if (!btn) return;
    questionInput.value = btn.getAttribute('data-q');
    updateQuestionUI();
    questionInput.focus();
  });

  function calculateChart(dateStr, hourIdx) {
    var parts = dateStr.split('-');
    var y = Number(parts[0]), m = Number(parts[1]), d = Number(parts[2]);
    var yearStem = ((y - 4) % 10 + 10) % 10;
    var yearBranch = ((y - 4) % 12 + 12) % 12;
    var dayNum = Math.floor(Date.UTC(y, m - 1, d) / 86400000);
    var dayStem = ((dayNum + 4) % 10 + 10) % 10;
    var dayBranch = ((dayNum + 4) % 12 + 12) % 12;
    var palaceIdx = ((dayNum + hourIdx * 2) % 12 + 12) % 12;
    var starAIdx = ((dayNum + hourIdx * 3) % 14 + 14) % 14;
    var starBIdx = ((dayNum * 5 + hourIdx * 7 + 6) % 14 + 14) % 14;
    if (starBIdx === starAIdx) starBIdx = (starBIdx + 3) % 14;
    var wuxingIdx = (yearStem + yearBranch) % 5;
    var monthStem = ((yearStem * 2 + m) % 10 + 10) % 10;

    return {
      date: dateStr,
      hourIdx: hourIdx,
      hourLabel: HOURS[hourIdx],
      ganZhi: STEMS[dayStem] + BRANCHES[dayBranch] + '日',
      yearGan: STEMS[yearStem],
      monthGan: STEMS[monthStem],
      wuxing: WUXING[wuxingIdx],
      palaceIdx: palaceIdx,
      palace: PALACES[palaceIdx],
      starA: MAIN_STARS[starAIdx],
      starB: MAIN_STARS[starBIdx],
      siHua: SI_HUA_TABLE[STEMS[yearStem]].slice()
    };
  }

  // 识别问题主题，便于把星曜结论落到具体领域
  function detectTopic(q) {
    var topics = [
      { label: '感情', words: ['感情','恋爱','爱情','喜欢','表白','复合','分手','暧昧','对象','桃花','婚姻','结婚','相亲','暗恋'] },
      { label: '工作', words: ['工作','事业','职场','跳槽','升职','面试','老板','同事','创业','辞职','转行','项目','领导'] },
      { label: '财务', words: ['钱','财','投资','理财','赚钱','收入','生意','开销','债务','买房','奖金'] },
      { label: '学业', words: ['考试','学习','学业','成绩','考研','留学','毕业','论文','升学','考证'] },
      { label: '人际', words: ['朋友','人际','家人','父母','孩子','室友','同学','沟通','矛盾'] },
      { label: '身心', words: ['健康','身体','生病','失眠','压力','焦虑','情绪','心理','状态'] }
    ];
    for (var i = 0; i < topics.length; i++) {
      for (var j = 0; j < topics[i].words.length; j++) {
        if (q.indexOf(topics[i].words[j]) !== -1) return topics[i];
      }
    }
    return { label: '这件事' };
  }

  // 有问题时：结合紫薇盘与问题给出一段明确答案
  function buildAnswer(question, c) {
    var q = question.length > 24 ? question.slice(0, 24) + '…' : question;
    var topic = detectTopic(question);
    var lead = topic.label === '这件事' ? '这件事' : topic.label;
    var ji = c.siHua.filter(function (x) { return x.indexOf('化忌') !== -1; })[0];
    var lu = c.siHua.filter(function (x) { return x.indexOf('化禄') !== -1; })[0];
    var jiStar = ji ? ji.replace('化忌', '') : c.starB.name;
    var luStar = lu ? lu.replace('化禄', '') : c.starA.name;
    return '针对「' + q + '」，这张紫薇盘给出的答案是：在' + lead + '上，主线是' +
      c.starA.tone + '，同时绕不开' + c.starB.tone + '；真正的着力点落在' + c.palace +
      '——' + PALACE_HINTS[c.palaceIdx] +
      '可以借「' + luStar + '化禄」打开入口，但得先处理「' + jiStar + '化忌」对应的卡点。' +
      '结论：此刻更适合' + c.starA.good + '，同时避免' + c.starB.bad +
      '；把这一步做实，' + lead + '的走向会比现在清晰。';
  }

  function buildReading(question, c) {
    var ji = c.siHua.filter(function (x) { return x.indexOf('化忌') !== -1; })[0];
    var jiStar = ji ? ji.replace('化忌', '') : c.starB.name;
    var lu = c.siHua.filter(function (x) { return x.indexOf('化禄') !== -1; })[0];

    var summary = (question ? '关于「' + question + '」，' : '') + '紫薇历以 ' + c.date + ' ' + c.hourLabel +
      ' 起盘：' + c.ganZhi + '，' + c.wuxing + '，年干' + c.yearGan + '。' +
      '主星「' + c.starA.name + '」与「' + c.starB.name + '」同落' + c.palace +
      '，四化由「' + c.siHua.join('、') + '」引动。' +
      '这张盘显示：' + (question ? '此事' : '整体') + '的主线是' + c.starA.tone + '，同时绕不开' + c.starB.tone +
      '；' + lu + '给了入口，而' + ji + '提示需要先处理的卡点。';

    var advice = [];
    advice.push('发挥「' + c.starA.name + '」的力量：' + c.starA.good + '。');
    advice.push('留意「' + ji + '」：' + HUA_EFFECT['化忌'] + '先把这一环理清，其余部分会顺很多。');
    advice.push('把注意力放回「' + c.palace + '」：' + PALACE_HINTS[c.palaceIdx]);
    advice.push('本周只选一个能被现实验证的小动作，用结果修正判断，而不是一次性解决全部。');

    return {
      question: question,
      answer: question ? buildAnswer(question, c) : '',
      summary: summary,
      starText: c.starA.name + '：' + c.starA.text + '\n' + c.starB.name + '：' + c.starB.text,
      palaceText: c.palace + '：' + PALACE_HINTS[c.palaceIdx] + '星曜落在此宫，说明这件事的着力点就在这里。',
      huaText: c.siHua.map(function (h) {
        var kind = h.slice(-2);
        return h + ' —— ' + (HUA_EFFECT[kind] || '影响此事的能量走向。');
      }),
      advice: advice,
      yi: [c.starA.good, c.starB.good, lu.replace('化禄', '') + '带来的机会'],
      ji: [c.starA.bad, c.starB.bad, jiStar + '化忌需要面对的部分'],
      chart: c
    };
  }

  function renderChart(c) {
    var ji = c.siHua.filter(function (x) { return x.indexOf('化忌') !== -1; })[0] || '';
    var jiStar = ji.replace('化忌', '');
    var stars = c.starA.name + ' · ' + c.starB.name;
    var jiMark = (c.starA.name === jiStar || c.starB.name === jiStar) ? '<div class="p-mark">化忌</div>' : '';

    chartCard.innerHTML =
      '<div class="chart-info">' +
        '<div>公历日期<b>' + esc(c.date) + '</b></div>' +
        '<div>时辰<b>' + esc(c.hourLabel) + '</b></div>' +
        '<div>干支<b>' + esc(c.ganZhi) + '</b></div>' +
        '<div>五行局<b>' + esc(c.wuxing) + '</b></div>' +
      '</div>' +
      '<div class="palace-grid">' + PALACES.map(function (p, i) {
        var focus = i === c.palaceIdx;
        return '<div class="palace' + (focus ? ' focus' : '') + '">' +
          '<div class="p-name">' + p + '</div>' +
          (focus ? '<div class="p-star">' + esc(stars) + '</div>' + jiMark : '<div class="p-empty">—</div>') +
        '</div>';
      }).join('') + '</div>';
    chartMeta.textContent = c.yearGan + '年 · ' + c.monthGan + '月 · 主星落' + c.palace;
  }

  function renderReading() {
    var r = result;
    readingBlock.innerHTML =
      (r.answer ? '<div class="reading-block answer"><h3>' +
        '<span class="rb-num">✦</span>针对你的问题 · 答案</h3><p>' + esc(r.answer) + '</p></div>' : '') +
      '<div class="reading-block summary"><h3>整体盘象</h3><p>' + esc(r.summary) + '</p></div>' +
      '<div class="reading-block"><h3>星曜组合</h3>' +
        r.starText.split('\n').map(function (line) {
          var idx = line.indexOf('：');
          return '<div class="star-line"><strong>' + esc(line.slice(0, idx)) + '</strong><span>' + esc(line.slice(idx + 1)) + '</span></div>';
        }).join('') +
      '</div>' +
      '<div class="reading-block"><h3>宫位提示</h3><p>' + esc(r.palaceText) + '</p></div>' +
      '<div class="reading-block"><h3>四化引动</h3><ol class="advice-list">' +
        r.huaText.map(function (h) { return '<li>' + esc(h) + '</li>'; }).join('') +
      '</ol></div>' +
      '<div class="reading-block"><h3>给你的建议</h3><ol class="advice-list">' +
        r.advice.map(function (a) { return '<li>' + esc(a) + '</li>'; }).join('') +
      '</ol></div>' +
      '<div class="reading-block"><h3>今日宜忌</h3><div class="yiji">' +
        '<div class="good"><b>宜</b>' + r.yi.map(esc).join('；') + '</div>' +
        '<div class="bad"><b>忌</b>' + r.ji.map(esc).join('；') + '</div>' +
      '</div></div>';
  }

  function toText() {
    if (!result) return '';
    return '【紫薇历 · 星语命盘】\n问题：' + (result.question || '（未设定，查看完整盘象）') +
      '\n日期：' + result.chart.date + ' ' + result.chart.hourLabel +
      (result.answer ? '\n\n针对你的问题 · 答案：\n' + result.answer : '') +
      '\n\n' + result.summary +
      '\n\n星曜组合：\n' + result.starText +
      '\n\n宫位提示：\n' + result.palaceText +
      '\n\n四化引动：\n' + result.huaText.map(function (h, i) { return (i + 1) + '. ' + h; }).join('\n') +
      '\n\n建议：\n' + result.advice.map(function (a, i) { return (i + 1) + '. ' + a; }).join('\n') +
      '\n\n宜：' + result.yi.join('；') + '\n忌：' + result.ji.join('；') +
      '\n\n（紫薇历解读用于自我探索与娱乐参考）';
  }

  /* ---------- 历史记录 ---------- */
  function getHistory() {
    try {
      var data = JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]');
      return Array.isArray(data) ? data : [];
    } catch (e) { return []; }
  }

  function saveHistory() {
    var r = result;
    if (!r) return;
    var item = {
      time: Date.now(),
      question: r.question,
      date: r.chart.date,
      hour: r.chart.hourLabel,
      ganzhi: r.chart.ganZhi,
      palace: r.chart.palace,
      stars: r.chart.starA.name + ' · ' + r.chart.starB.name,
      summary: r.summary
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
      historyList.innerHTML = '<div class="empty-history">还没有推演记录，先起一盘吧 ✦</div>';
      $('clearHistoryBtn').classList.add('hidden');
      return;
    }
    $('clearHistoryBtn').classList.remove('hidden');
    historyList.innerHTML = h.map(function (item, i) {
      return '<div class="history-item" data-i="' + i + '">' +
        '<div class="h-top"><span>' + esc(formatTime(item.time)) + '</span><span>' + esc(item.date) + '</span></div>' +
        '<div class="h-q">' + esc(item.question) + '</div>' +
        '<div class="h-cards">' + esc(item.ganzhi) + ' · ' + esc(item.stars) + ' · 落' + esc(item.palace) + '</div>' +
        '<div class="h-summary">' + esc(item.summary) + '</div>' +
      '</div>';
    }).join('');
  }

  function openHistory() {
    renderHistory();
    historyModal.classList.remove('hidden');
  }
  function closeHistory() { historyModal.classList.add('hidden'); }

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
      ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select(); document.execCommand('copy'); document.body.removeChild(ta);
      toast('解读已复制');
    } catch (e) { toast('复制失败，请长按选择文字'); }
  }

  $('castBtn').addEventListener('click', function () {
    var q = questionInput.value.trim();
    if (!dateInput.value) { toast('请选择日期'); dateInput.focus(); return; }

    var c = calculateChart(dateInput.value, Number(hourInput.value));
    result = buildReading(q, c);
    saveHistory();
    setupPanel.classList.add('hidden');
    chartPanel.classList.remove('hidden');
    setStep(2);
    renderChart(c);
    renderReading();
    setTimeout(function () { setStep(3); }, 600);
    readingBlock.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  $('againBtn').addEventListener('click', function () {
    chartPanel.classList.add('hidden');
    setupPanel.classList.remove('hidden');
    result = null;
    setStep(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  $('copyBtn').addEventListener('click', function () { copyText(toText()); });

  $('historyBtn').addEventListener('click', openHistory);
  $('closeHistoryBtn').addEventListener('click', closeHistory);
  historyModal.addEventListener('click', function (e) {
    if (e.target.getAttribute('data-close-ziwei-history') === '1') closeHistory();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeHistory();
  });
  historyList.addEventListener('click', function (e) {
    var item = e.target.closest('.history-item');
    if (!item) return;
    var h = getHistory();
    var it = h[Number(item.getAttribute('data-i'))];
    if (!it) return;
    copyText('【紫薇历 · 历史记录】\n问题：' + it.question +
      '\n时间：' + it.date + ' ' + it.hour + '\n\n' + it.summary);
  });
  $('clearHistoryBtn').addEventListener('click', function () {
    if (!window.confirm('确定清空所有紫薇历记录吗？')) return;
    try { localStorage.removeItem(HISTORY_KEY); } catch (e) { /* 忽略 */ }
    renderHistory();
    toast('记录已清空');
  });

  initFields();
  updateQuestionUI();
  setStep(1);
})();
