/* 북한산 안심 산행 허브 대시보드: 오른쪽 목차 줄을 누르면 가운데 미리보기와 오른쪽 아래 세부 칸이 바뀌어요.
   글과 수치는 모두 시뮬레이션(simulation.html)과 팀 포스터에 적힌 것에서 가져왔어요.
   기록은 남기지 않아요(저장소 · 추적 없음). 스크립트가 없으면 HTML 에 적어 둔 「자동 시연」이 그대로 보여요. */
(function () {
  'use strict';

  var SIM = 'simulation.html';
  var ROWS = [
    {
      feat: '안심 산행 허브란? · 설계 소개',
      view: 'text',
      paras: [
        '정릉 등산로 아래 빈 카페(9.5 × 14.5 m)를 북한산에서 길을 잃은 등산객을 찾는 허브로 바꾸는 설계예요.',
        '가입한 등산객만 태그를 빌려 LTE-M으로 위치를 보내요. 코스를 벗어나거나 오래 멈추거나 넘어지면 등록한 번호로 전화하고, 응답이 없으면 열화상 드론이 마지막 위치로 가요. 위험하면 모든 정보를 119에 한 번에 넘겨요.',
        '등산로에 카메라를 두지 않고, 가입한 사람만 지도 위의 점으로 봐요.'
      ],
      list: [['1', '셔틀 베이'], ['2', '관제실'], ['3', '드론 데크']],
      cap: '허브의 세 구역',
      tags: '가입한 사람만 • 카메라 없음 • 지도 위의 점',
      links: [[SIM, '시뮬레이션 열기 →']],
      head: 'SYSTEM (장비)',
      rows: [['태그', 'GPS · 기압고도계 · 자이로'], ['통신', 'LTE-M · 저전력 비콘'], ['수색', '열화상 드론 · AI 사람 찾기'], ['공간', '빈 카페 9.5 × 14.5 m']],
      foot: '휴대폰 LTE는 안 되고 LTE-M은 되는 곳이 있어요 · 관제실의 「전파 음영 지역」에서 나눠 볼 수 있어요'
    },
    {
      feat: '자동 시연 · 회원 한 명의 낙상 구조',
      view: 'demo',
      tags: '3D 디지털 트윈 • 정릉 탐방로 • 태그 · LTE-M · 열화상 드론',
      links: [[SIM + '#room', '관제실', 'ghost'], [SIM + '#results', '결과', 'ghost'], [SIM, '시뮬레이션 열기 →']],
      head: 'MODES (시뮬레이션 모드)',
      rows: [['자동 시연', '처음 열면 재생'], ['관제실', '회원 보기 · 사고 일으키기'], ['결과', '가상 사고 1,000건 비교'], ['허브 안에서 보기', '관제실 안을 둘러보기']],
      foot: '주소에 # 없이 열면 자동 시연부터 재생돼요 · 오른쪽 위에서 English로 바꿀 수 있어요'
    },
    {
      feat: '관제실 · 산에 있는 회원과 대응 단계',
      view: 'shot', img: 'assets/img/sim-room.webp', alt: '관제실 모드: 왼쪽 회원 목록, 가운데 3D 지도, 오른쪽 대응 단계와 허브 경보 규칙',
      tags: '회원 목록 • 대응 단계 • 경보 규칙 • 직접 사고 일으키기',
      links: [[SIM + '#room', '관제실 열기 →']],
      head: 'CONTROL ROOM (관제실)',
      rows: [['대응 단계', '경보 → 전화 → 드론 → 119'], ['경보 규칙', '이탈 · 정지 · 충격 · 무응답'], ['직접 해 보기', '추락 · 쓰러짐 일으키기'], ['전파 음영 지역', '휴대폰 LTE · LTE-M 나눠 보기']],
      foot: '한 회원을 골라 사고를 일으키면 허브가 어떻게 대응하는지 볼 수 있어요'
    },
    {
      feat: '결과 · 정릉 탐방로 가상 사고 1,000건',
      view: 'shot', img: 'assets/img/sim-results.webp', alt: '결과 모드: 허브가 있을 때와 없을 때 119가 위치를 받기까지 걸린 시간 누적 그래프와 핵심 수치',
      tags: '같은 사고 • 같은 무작위 값 • 허브만 다름',
      links: [[SIM + '#results', '결과 열기 →']],
      head: 'RESULTS (시드 2026 · 허브 있음 / 없음)',
      rows: [['30분 안에 신고 · 허브 있음', '99.6%', 99.6], ['30분 안에 신고 · 허브 없음', '70.7%', 70.7], ['도움 요청 못 하는 회원 · 중간값', '10.0분 / 7.2시간'], ['전체 · 중간값', '2.4분 / 4.8분']],
      foot: '사고가 난 순간부터 119가 정확한 위치를 받기까지 걸린 시간이에요 · 시뮬레이션 결과예요'
    },
    {
      feat: '포스터 발표 · 팀 BMI',
      view: 'poster', img: 'assets/img/poster.jpg', alt: '북한산 Safe-Hike Hub 포스터(A1 가로): 소개 · 결과(세 구역 평면도) · 방법(참여 · 시스템 · 경보 규칙 · 허브 3D 모형) · 결론(시뮬레이션) · 참고 문헌',
      para: '정릉 등산로 아래 빈 카페를 북한산에서 길을 잃은 등산객을 찾는 허브로 바꾸는 설계를 A1 포스터 한 장으로 정리했어요. 셔틀 베이 · 관제실 · 드론 데크 세 구역의 평면도와 모의 실험 결과를 담았어요. 가상 사고 1,000건 가운데 스스로 도움을 요청하지 못하는 회원의 경우, 119가 위치를 알기까지 걸린 시간(중간값)이 허브가 있으면 10.0분, 없으면 7.2시간이었어요.',
      list: [['01', '소개 · 왜 북한산인가 · 목적'], ['02', '결과 · 세 구역 평면도'], ['03', '방법 · 참여 · 시스템 · 경보 규칙 · 허브 3D 모형'], ['04', '결론 · 시뮬레이션 · 효과 근거'], ['05', '참고 문헌']],
      tags: '팀 BMI 포스터 발표 • 2026-12',
      links: [['files/bmi-safe-hike-hub-poster.pdf', 'PDF 받기 · 5.5MB', '', '북한산 Safe-Hike Hub 포스터.pdf']],
      head: 'POSTER (포스터)',
      rows: [['판', 'A1 가로 · 1쪽'], ['담은 것', '소개 · 결과 · 방법 · 결론 · 참고 문헌'], ['발표', '2026-12 · 팀 BMI 4명'], ['그룹 포트폴리오', '수업 워크북 양식이라 받기 없음']],
      foot: '포스터의 그림 일부와 시뮬레이션은 Claude로 만들었고, 포스터에 그렇게 표기했어요'
    }
  ];

  var sel = 1;
  var shown = '';
  var mqWide = window.matchMedia('(min-width: 900px)');
  var mqCalm = window.matchMedia('(prefers-reduced-motion: reduce)');
  var mqFine = window.matchMedia('(hover: hover) and (pointer: fine)');

  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  /* 시뮬레이션은 주소에 # 없이 열면 자동 시연으로 시작해요. 무거운 3D 쪽이라 마우스가 있는 넓은 화면에서만 끼워 넣고,
     좁은 화면 · 손가락 화면 · 움직임 줄이기 · 데이터 절약에서는 정지 화면을 보여요(KUCE26 · Right Guard와 같은 규칙). */
  function liveDemo() {
    var saver = navigator.connection && navigator.connection.saveData;
    return mqWide.matches && mqFine.matches && !mqCalm.matches && !saver;
  }
  /* 목차가 미리보기 아래로 내려가 있는지(기둥이 쌓인 화면). 화면 폭이 아니라 실제 놓인 자리로 판단해요 */
  function listBelowFeatured() {
    var c = document.querySelector('.col-c'), r = document.querySelector('.col-r');
    return !!(c && r) && r.getBoundingClientRect().top >= c.getBoundingClientRect().bottom - 1;
  }
  function docList(list) {
    return '<div class="doc-list">' + list.map(function (x) {
      return '<div><span class="n">' + esc(x[0]) + '</span><span class="t">' + esc(x[1]) + '</span></div>';
    }).join('') + '</div>';
  }

  var VIEWS = {
    shot: function (g) {
      return '<div class="shot"><img src="' + esc(g.img) + '" width="960" height="480" alt="' + esc(g.alt) + '"></div>';
    },
    demo: function () {
      var live = liveDemo();
      return '<div class="demo' + (live ? ' live' : '') + '"><img src="assets/img/sim-demo.webp" width="960" height="480" alt="북한산 정릉 쪽 3D 지형 위의 탐방로와 회원 태그 점, 안심 산행 허브 위치">' +
        (live ? '<iframe src="' + SIM + '" title="북한산 안심 산행 허브 자동 시연" loading="lazy" tabindex="-1" aria-hidden="true"></iframe>' : '') +
        '<span class="demo-pill"><i aria-hidden="true"></i>' + (live ? '자동 시연 재생 중' : '시연 화면') + '</span></div>';
    },
    text: function (g) {
      return '<div class="view">' + g.paras.map(function (p) { return '<p class="para">' + esc(p) + '</p>'; }).join('') +
        '<span class="cap">' + esc(g.cap) + '</span>' + docList(g.list) + '</div>';
    },
    /* 포스터: 가로 포스터를 위에, 발표 설명 · QR · 절 목록을 아래에 */
    poster: function (g) {
      return '<div class="poster-wide"><img src="' + esc(g.img) + '" width="1200" height="847" alt="' + esc(g.alt) + '">' +
        '<div class="view"><p class="para">' + esc(g.para) + '</p>' +
        '<div class="qr"><img src="assets/img/qr-simulation.png" width="64" height="64" alt="3D 시뮬레이션 QR 코드(포스터에 인쇄된 것)"><span>포스터에 인쇄된 QR이에요. 휴대폰으로 찍으면 3D 시뮬레이션이 열려요.</span></div>' +
        '<span class="cap">포스터 구성</span>' + docList(g.list) + '</div></div>';
    }
  };

  function render() {
    var g = ROWS[sel];
    var rows = document.querySelectorAll('#toc-rows .row');
    for (var i = 0; i < rows.length; i++) rows[i].setAttribute('aria-pressed', String(i === sel));
    $('feat-title').textContent = g.feat;
    var key = sel + '|' + (g.view === 'demo' ? liveDemo() : '');
    if (key !== shown) {
      shown = key;
      var box = $('feat-view');
      box.className = 'well' + (g.view === 'text' || g.view === 'poster' ? ' text' : '');
      box.innerHTML = VIEWS[g.view](g);
    }
    $('feat-tags').textContent = g.tags;
    $('feat-action').innerHTML = g.links.map(function (l) {
      return '<a class="btn-link' + (l[2] ? ' ' + l[2] : '') + '" href="' + esc(l[0]) + '"' + (l[3] ? ' download="' + esc(l[3]) + '"' : '') + '>' + esc(l[1]) + '</a>';
    }).join('');
    $('detail-head').textContent = g.head;
    $('detail-rows').innerHTML = g.rows.map(function (r) {
      return '<div class="kv"><div class="kv-line"><span class="k">' + esc(r[0]) + '</span><b class="v">' + esc(r[1]) + '</b></div>' +
        (r.length > 2 ? '<div class="kv-bar"><i style="width: ' + r[2] + '%"></i></div>' : '<div class="kv-hair"></div>') + '</div>';
    }).join('');
    $('detail-foot').textContent = g.foot;
  }

  function start() {
    var list = $('toc-rows');
    if (!list || !$('feat-view')) return;
    list.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('button[data-i]') : null;
      if (!b) return;
      var i = parseInt(b.getAttribute('data-i'), 10);
      if (!(i >= 0 && i < ROWS.length)) return;
      sel = i;
      render();
      /* 줄 단추는 다시 만들지 않으니 키보드 위치는 그대로예요. 목차가 미리보기 아래에 놓인 화면에서는 바뀐 미리보기가 보이게 올려 줘요 */
      if (listBelowFeatured()) {
        var top = $('featured').getBoundingClientRect().top;
        if (top < 0 || top > window.innerHeight * 0.5) {
          $('featured').scrollIntoView({ behavior: mqCalm.matches ? 'auto' : 'smooth', block: 'start' });
        }
      }
    });
    var redraw = function () { render(); };
    if (mqWide.addEventListener) { mqWide.addEventListener('change', redraw); mqCalm.addEventListener('change', redraw); mqFine.addEventListener('change', redraw); }
    render();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
