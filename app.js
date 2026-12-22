/* 3D NAND 가이드 v2 — 하이브리드 기능: 카테고리 칩 + 학습 진도 + 발표 모드
   (index.html과 분리해 업로드 크기 제한 회피) */
(function () {
  'use strict';

  /* ---------- 1) 스타일 주입 ---------- */
  var css = [
    '.chips-row{display:flex; gap:10px; flex-wrap:wrap; margin:20px 0 6px; align-items:center;}',
    '.fchip{font-family:inherit; font-size:13px; padding:7px 16px; border-radius:20px; border:1.5px solid #2874a6; background:#fff; color:#2874a6; cursor:pointer; transition:all .15s;}',
    '.fchip:hover{background:#2874a6; color:#fff;}',
    '.fchip.on{background:#1a5276; border-color:#1a5276; color:#fff;}',
    '.filter-note{display:none; font-size:13px; background:#fef9e7; border:1px solid #b7950b; border-radius:8px; padding:8px 14px; margin-bottom:14px;}',
    'body[data-filter] .filter-note{display:block;}',
    'nav .myprog{background:rgba(255,255,255,.08); border:1px solid #2c4a63; border-radius:10px; padding:10px 12px; margin-bottom:12px;}',
    'nav .myprog b{font-size:12px; color:#f1c40f; display:block; margin-bottom:6px;}',
    'nav .myprog .bar{height:6px; background:#1d3c55; border-radius:4px; overflow:hidden;}',
    'nav .myprog .bar i{display:block; height:100%; width:0%; background:#58d68d; transition:width .4s;}',
    'nav .myprog span{font-size:11px; color:#d6eaf8; display:block; margin-top:5px;}',
    'nav a .ck{margin-left:auto; font-size:11px; color:#58d68d; opacity:0; font-weight:bold;}',
    'nav a.done .ck{opacity:1;}',
    '.ptools{display:flex; gap:8px; margin-bottom:12px;}',
    '.pbtn{font-family:inherit; font-size:12.5px; padding:6px 14px; border-radius:8px; cursor:pointer; border:1.5px solid #2874a6; background:#fff; color:#2874a6; transition:all .15s;}',
    '.pbtn:hover{background:#2874a6; color:#fff;}',
    '.pbtn.done-btn.is-done{background:#16a085; border-color:#16a085; color:#fff;}',
    '#presWrap{display:none; position:fixed; inset:0; z-index:200; background:#101b26; color:#fff; flex-direction:column;}',
    '#presWrap.on{display:flex;}',
    '#presWrap .p-top{display:flex; align-items:center; gap:16px; padding:14px 28px; background:#12283a; border-bottom:1px solid #2c4a63;}',
    '#presWrap .p-top h2{font-size:16px; flex:1; color:#fff; line-height:1.4; font-weight:bold;}',
    '#presWrap .p-top .cnt{font-size:13px; color:#f1c40f; white-space:nowrap;}',
    '#presWrap .p-close{font-family:inherit; cursor:pointer; background:none; color:#d6eaf8; border:1px solid #3d5a75; border-radius:8px; padding:6px 16px; font-size:13px;}',
    '#presWrap .p-close:hover{background:#1d3c55; color:#fff;}',
    '#presWrap .p-slide{flex:1; overflow-y:auto; padding:30px 40px; display:flex; gap:34px; align-items:flex-start;}',
    '#presWrap .p-fig{flex:5; min-width:0;}',
    '#presWrap .p-fig img{width:100%; border-radius:12px; background:#fff;}',
    '#presWrap .p-fig .cap{font-size:12px; color:#85c1e5; text-align:center; margin-top:8px;}',
    '#presWrap .p-txt{flex:4; min-width:0;}',
    '#presWrap .p-txt .badge{display:inline-block; font-size:12px; border-radius:6px; padding:3px 12px; margin-bottom:12px; color:#fff;}',
    '#presWrap .p-txt h3{font-size:22px; line-height:1.4; margin-bottom:8px; color:#fff;}',
    '#presWrap .p-txt .meta{font-size:12.5px; color:#85c1e5; margin-bottom:16px;}',
    '#presWrap .p-txt .oneline{background:rgba(241,196,15,.12); border-left:4px solid #f1c40f; padding:12px 16px; border-radius:0 8px 8px 0; font-size:15px; margin-bottom:16px; color:#fdfefe;}',
    '#presWrap .p-txt .oneline b{color:#f1c40f;}',
    '#presWrap .p-txt ul{padding-left:20px; font-size:14px; line-height:1.9; color:#e8f1f8;}',
    '#presWrap .p-txt .analogy{margin-top:18px; background:rgba(22,160,133,.14); border:1px dashed #16a085; border-radius:10px; padding:12px 16px; font-size:13.5px; color:#d4f0e8;}',
    '#presWrap .p-foot{display:flex; align-items:center; justify-content:space-between; padding:14px 28px; background:#12283a; border-top:1px solid #2c4a63;}',
    '#presWrap .p-nav{font-family:inherit; cursor:pointer; border:1px solid #3d5a75; background:none; color:#d6eaf8; border-radius:10px; padding:10px 24px; font-size:14px;}',
    '#presWrap .p-nav:hover{background:#2874a6; color:#fff; border-color:#2874a6;}',
    '#presWrap .p-keys{font-size:12px; color:#7fa8c9;}',
    '@media (max-width:960px){ #presWrap .p-slide{flex-direction:column; padding:18px;} }'
  ].join('\n');
  var styleEl = document.createElement('style');
  styleEl.textContent = css;
  document.head.append(styleEl);

  /* ---------- 2) 데이터 ---------- */
  var PAPERS = [
    {id:'p1', f:'overview'}, {id:'p2', f:'overview'},
    {id:'p3', f:'gate'}, {id:'p4', f:'gate'}, {id:'p5', f:'gate'},
    {id:'p6', f:'struct'}, {id:'p7', f:'struct'},
    {id:'p8', f:'wire'}, {id:'p9', f:'wire'}, {id:'p10', f:'wire'}
  ];
  var KEY = 'nand-guide-done-v1';
  var doneSet;
  try { doneSet = new Set(JSON.parse(localStorage.getItem(KEY) || '[]')); }
  catch (e) { doneSet = new Set(); }

  /* ---------- 3) 카테고리 칩 행 삽입 ---------- */
  var hero = document.querySelector('header.hero');
  var chipsRow = document.createElement('div');
  chipsRow.className = 'chips-row';
  chipsRow.id = 'chipsRow';
  var chipDefs = [
    ['', '전체 보기'], ['overview', '개요 · 용어'], ['gate', '게이트 형성 (③④⑤)'],
    ['struct', '구조 개선 (⑥⑦)'], ['wire', '배선 · 하판 (⑧⑨⑩)']
  ];
  chipDefs.forEach(function (d, idx) {
    var b = document.createElement('button');
    b.className = 'fchip' + (idx === 0 ? ' on' : '');
    b.dataset.f = d[0];
    b.textContent = d[1];
    chipsRow.append(b);
  });
  var presStart = document.createElement('button');
  presStart.className = 'pbtn';
  presStart.id = 'presStart';
  presStart.style.marginLeft = 'auto';
  presStart.textContent = '▶ 발표 모드로 전체 보기';
  chipsRow.append(presStart);
  hero.after(chipsRow);
  var filterNote = document.createElement('div');
  filterNote.className = 'filter-note';
  filterNote.id = 'filterNote';
  chipsRow.after(filterNote);

  /* ---------- 4) 사이드바 진도 위젯 ---------- */
  var navEl = document.getElementById('nav');
  var progBox = document.createElement('div');
  progBox.className = 'myprog';
  progBox.innerHTML = '<b>나의 학습 진도</b><div class="bar"><i></i></div><span></span>';
  navEl.insertBefore(progBox, navEl.querySelector('.group'));

  /* ---------- 5) 논문별 툴바 + 사이드바 체크 ---------- */
  PAPERS.forEach(function (p) {
    var sec = document.getElementById(p.id);
    if (!sec) return;
    sec.classList.add('f-' + p.f);
    var art = sec.querySelector('article.paper');
    var tools = document.createElement('div');
    tools.className = 'ptools';
    var bPres = document.createElement('button');
    bPres.className = 'pbtn';
    bPres.textContent = '발표 모드';
    var bDone = document.createElement('button');
    bDone.className = 'pbtn done-btn';
    bDone._sync = function () {
      var on = doneSet.has(p.id);
      bDone.textContent = on ? '학습 완료 ✓' : '학습 완료';
      bDone.classList.toggle('is-done', on);
    };
    bDone.onclick = function () {
      if (doneSet.has(p.id)) doneSet.delete(p.id); else doneSet.add(p.id);
      try { localStorage.setItem(KEY, JSON.stringify(Array.from(doneSet))); } catch (e) {}
      updAll();
    };
    bPres.onclick = function () {
      var i = 0;
      for (var k = 0; k < PAPERS.length; k++) if (PAPERS[k].id === p.id) i = k;
      openPres(i);
    };
    tools.append(bPres, bDone);
    art.prepend(tools);
    bDone._sync();
    var link = document.querySelector('nav a[href="#' + p.id + '"]');
    if (link) {
      var ck = document.createElement('span');
      ck.className = 'ck';
      ck.textContent = '✓';
      link.append(ck);
      p._link = link;
    }
  });

  function updAll() {
    var n = doneSet.size, pct = n * 10;
    progBox.querySelector('i').style.width = pct + '%';
    progBox.querySelector('span').textContent = n + ' / 10 편 완료 (' + pct + '%)';
    PAPERS.forEach(function (p) {
      if (p._link) p._link.classList.toggle('done', doneSet.has(p.id));
    });
    document.querySelectorAll('.pbtn.done-btn').forEach(function (b) { if (b._sync) b._sync(); });
  }

  /* ---------- 6) 칩 필터 ---------- */
  var chips = Array.prototype.slice.call(document.querySelectorAll('.fchip'));
  var introSec = document.getElementById('intro');
  var summarySec = document.getElementById('summary');
  var paperSecs = PAPERS.map(function (p) { return document.getElementById(p.id); }).filter(Boolean);
  var fNames = {overview: '개요·용어', gate: '게이트 형성', struct: '구조 개선', wire: '배선·하판'};
  chips.forEach(function (c) {
    c.onclick = function () {
      chips.forEach(function (x) { x.classList.remove('on'); });
      c.classList.add('on');
      var f = c.dataset.f;
      if (f) {
        document.body.setAttribute('data-filter', f);
        if (introSec) introSec.style.display = 'none';
        if (summarySec) summarySec.style.display = 'none';
        var first = null;
        paperSecs.forEach(function (s) {
          var show = s.classList.contains('f-' + f);
          s.style.display = show ? '' : 'none';
          if (show && !first) first = s;
        });
        filterNote.innerHTML = '필터 중: <b>' + fNames[f] + '</b> — 다른 주제는 숨겨져 있습니다.';
        if (first) first.scrollIntoView({behavior: 'smooth'});
      } else {
        document.body.removeAttribute('data-filter');
        if (introSec) introSec.style.display = '';
        if (summarySec) summarySec.style.display = '';
        paperSecs.forEach(function (s) { s.style.display = ''; });
        filterNote.innerHTML = '';
      }
    };
  });

  /* ---------- 7) 발표 모드 ---------- */
  var presWrap = document.createElement('div');
  presWrap.id = 'presWrap';
  presWrap.innerHTML =
    '<div class="p-top"><h2 id="prT"></h2><span class="cnt" id="prC"></span>' +
    '<button class="p-close">닫기 (Esc)</button></div>' +
    '<div class="p-slide"><div class="p-fig"><img id="prI" alt=""><div class="cap" id="prCap"></div></div>' +
    '<div class="p-txt"><span class="badge" id="prB"></span><h3 id="prH"></h3>' +
    '<div class="meta" id="prM"></div><div class="oneline" id="prO"></div>' +
    '<ul id="prU"></ul><div class="analogy" id="prA"></div></div></div>' +
    '<div class="p-foot"><button class="p-nav" id="prPrev">← 이전 논문</button>' +
    '<span class="p-keys">← → 키로 넘기기 · Esc 닫기</span>' +
    '<button class="p-nav" id="prNext">다음 논문 →</button></div>';
  document.body.append(presWrap);

  var pi = 0;
  function fillPres(i) {
    pi = ((i % 10) + 10) % 10;
    var art = document.getElementById(PAPERS[pi].id).querySelector('article.paper');
    var tier = art.querySelector('.tier');
    var badge = document.getElementById('prB');
    badge.textContent = tier.textContent;
    badge.style.background = getComputedStyle(tier).backgroundColor;
    document.getElementById('prH').textContent = art.querySelector('h4').textContent;
    document.getElementById('prT').textContent = art.querySelector('h4').textContent;
    document.getElementById('prM').textContent = art.querySelector('.meta').textContent;
    document.getElementById('prO').innerHTML = art.querySelector('.oneline').innerHTML;
    var ul = document.getElementById('prU');
    ul.innerHTML = '';
    var srcUl = art.querySelector('h5 + ul');
    if (srcUl) {
      srcUl.querySelectorAll('li').forEach(function (li) {
        var li2 = document.createElement('li');
        li2.textContent = li.textContent;
        ul.append(li2);
      });
    }
    var fig = art.querySelector('figure img');
    var img = document.getElementById('prI');
    if (fig) {
      img.src = fig.src;
      img.style.display = '';
      document.getElementById('prCap').textContent = art.querySelector('figcaption').textContent;
    } else {
      img.style.display = 'none';
      document.getElementById('prCap').textContent = '';
    }
    var ana = art.querySelector('.analogy');
    document.getElementById('prA').textContent = ana ? ana.textContent : '';
    document.getElementById('prC').textContent = (pi + 1) + ' / 10';
  }
  function openPres(i) {
    fillPres(i);
    presWrap.classList.add('on');
    document.body.style.overflow = 'hidden';
  }
  function closePres() {
    presWrap.classList.remove('on');
    document.body.style.overflow = '';
  }
  presStart.onclick = function () { openPres(0); };
  presWrap.querySelector('.p-close').onclick = closePres;
  document.getElementById('prPrev').onclick = function () { fillPres(pi - 1); };
  document.getElementById('prNext').onclick = function () { fillPres(pi + 1); };
  addEventListener('keydown', function (e) {
    if (!presWrap.classList.contains('on')) return;
    if (e.key === 'Escape') closePres();
    if (e.key === 'ArrowRight') fillPres(pi + 1);
    if (e.key === 'ArrowLeft') fillPres(pi - 1);
  });

  updAll();
})();
