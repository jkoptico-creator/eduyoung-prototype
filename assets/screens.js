/* EduYoung 2.0 prototype: sample itinerary data + portal phone screens.
   All names, dates and data are fictional samples. No visa statuses, costs, durations or legal wording. */
window.EY = (() => {
  const I = {
    check: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7"/></svg>',
    alert: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M8 4v5M8 12v.01"/></svg>',
    flag: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 14V2.5M4 3h7.5l-1.8 3 1.8 3H4"/></svg>'
  };
  /* Sample student 지민. Nothing here states tuition, entry requirements or intake dates as fact:
     anything that depends on a school is marked for checking. */
  const itinerary = {
    title: "지민 님의 브리즈번 유학 여정표",
    student: "지민",
    goal: "간호학 · 브리즈번 · 2027년 7월 시작 희망",
    summary: "한국에서 대학을 졸업했고, 영어 시험은 아직 보지 않았습니다.",
    facts: [["관심 과정", "간호학"], ["희망 도시", "브리즈번"], ["목표 시기", "2027년 7월"], ["학력", "한국 대학 졸업"], ["영어 시험", "아직 안 봄"]],
    options: ["어학 과정 후 간호학 지원", "간호학 과정에 바로 지원"],
    compare: [
      { q: "7월에 무엇을 시작할 수 있나요?", a: "7월 시작이 가능한 어학 과정을 알아봅니다.", b: "희망 학교에 7월 간호학 입학 회차가 있는지 확인합니다.", check: ["", "학교 확인 필요"] },
      { q: "지금 확인할 것은 무엇인가요?", a: "현재 영어 수준, 예상 어학 기간, 이후 간호학 지원 조건", b: "학교별 영어 성적 요건, 이전 학위 인정 여부, 지원 마감일", check: ["학교 확인 필요", "학교 확인 필요"] },
      { q: "비용은 어떻게 달라지나요?", a: "어학비와 해당 기간의 생활비를 함께 고려합니다.", b: "간호학 학비와 입학 전 영어 시험 등 준비 비용을 확인합니다.", check: ["학비 확인 필요", "학비 확인 필요"] },
      { q: "상담사와 무엇을 의논하나요?", a: "어학 과정을 마친 뒤 희망하는 간호학 입학 시기에 맞출 수 있는지", b: "현재 준비 상황으로 어느 학교의 어느 입학 회차를 목표로 할지", check: ["", ""] }
    ],
    common: ["상담에서 두 경로 중 방향 정하기", "영어 수준 확인", "학교 선택, 입학 신청", "입학 허가", "학생 비자 준비", "출국 준비 (항공 · 숙소 · 보험)", "도착 후 현지 지원"],
    open: ["학교별 영어 요건과 7월 입학 가능 여부", "이전 학위가 간호학 입학에 어떻게 인정되는지", "학생 비자 조건 (개인별 확인)"],
    paths: [
      { key: "A", name: "어학 과정 후 간호학 지원", tag: "7월에 어학 과정으로 시작", steps: [
        { t: "상담에서 방향 정하기" }, { t: "영어 수준 확인" }, { t: "어학원 선택, 입학 신청" }, { t: "입학 허가" },
        { t: "학생 비자 준비" }, { t: "출국 준비" }, { t: "어학 과정 시작" }, { t: "간호학 지원", goal: true }
      ]},
      { key: "B", name: "간호학 과정에 바로 지원", tag: "영어 요건을 갖춰 바로 지원", steps: [
        { t: "상담에서 방향 정하기" }, { t: "영어 시험 준비" }, { t: "학교 선택, 입학 신청" }, { t: "입학 허가" },
        { t: "학생 비자 준비" }, { t: "출국 준비" }, { t: "간호학 시작", goal: true }
      ]}
    ]
  };
  /* Confirmed counsellors. "area" stays empty until the team confirms each person's main areas. */
  const team = [
    { k: "simon", n: "Simon", area: "" }, { k: "jane", n: "Jane", area: "" }, { k: "harry", n: "Harry", area: "" },
    { k: "jimmy", n: "Jimmy", area: "" }, { k: "tevin", n: "Tevin", area: "" }
  ];

  const pathHTML = (p, current = -1) => `
    <div class="itin-path">
      <h4>${p.name}</h4>
      <div class="tag">경로 ${p.key} · ${p.tag}</div>
      <ol>${p.steps.map((s, i) => `
        <li class="${s.who ? "with-person" : ""} ${s.goal ? "goal" : ""} ${i === current ? "is-current" : ""} ${i < current ? "is-done" : ""}">
          <span class="n">${s.goal ? I.flag : i + 1}</span>
          <span>${s.t}${s.who ? `<span class="who">${s.who}</span>` : ""}</span>
        </li>`).join("")}
      </ol>
    </div>`;

  const T = {
    "홈": '<path d="M3.5 9.5L10 4l6.5 5.5V16a1 1 0 0 1-1 1h-3v-4.5h-5V17h-3a1 1 0 0 1-1-1z"/>',
    "여정": '<circle cx="5" cy="5" r="1.8"/><circle cx="15" cy="15" r="1.8"/><path d="M6.8 5H12a2.5 2.5 0 0 1 0 5H8a2.5 2.5 0 0 0 0 5h5.2"/>',
    "서류": '<path d="M5.5 2.8h6l3.5 3.5v10.4a.8.8 0 0 1-.8.8H5.5a.8.8 0 0 1-.8-.8V3.6a.8.8 0 0 1 .8-.8z"/><path d="M11.3 3v3.5h3.5M7.5 10.5h5M7.5 13.5h5"/>',
    "상담": '<path d="M3.5 5.5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H9l-3.5 3v-3h0a2 2 0 0 1-2-2z"/>',
    "유미 AI": '<path d="M6 6.5v4.5a4 4 0 0 0 8 0V6.5"/><circle cx="7" cy="3.3" r=".9" fill="currentColor"/><circle cx="13" cy="3.3" r=".9" fill="currentColor"/>'
  };
  const faces = (keys) => `<span class="mini-faces">${keys.map(k => `<img src="assets/img/team/${k}.jpg" alt="">`).join("")}</span>`;
  const status = `<div class="app-status"><span>9:41</span><span class="sig"><i></i></span></div>`;
  const tabs = (on) => `<nav class="app-tab">${["홈", "여정", "서류", "상담", "유미 AI"].map(n => `<span class="${n === on ? "on" : ""}"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${T[n]}</svg>${n}</span>`).join("")}</nav>`;

  const screens = [
    { id: "home", caption: "지금 어디쯤인지, 한눈에.", html: `
      ${status}
      <div class="app-head"><div><h4>지민 님, 안녕하세요</h4><div class="sub">2027년 7월 출발 목표</div></div><eduyoung-agent state="idle" size="34"></eduyoung-agent></div>
      <div class="app-body">
        <div class="card" style="display:flex;gap:14px;align-items:center">
          <div class="ring" style="--p:.43"><div><div><b>3/7</b><small>단계</small></div></div></div>
          <div><h5 style="font-size:15px">어학원 선택,<br>입학 신청</h5><div class="meta">지금 단계</div><span class="pill teal" style="margin-top:6px">진행 중</span></div>
        </div>
        <div class="card"><h5>졸업 증명서 업로드</h5><div class="meta">다음 할 일</div><div class="meta" style="margin-top:2px">서류 1개 남았어요</div></div>
        <div class="card row"><div style="flex:1"><h5>화요일 오후 3:00 · 화상</h5><div class="meta">예정된 상담</div></div>${faces(["jane", "simon", "harry"])}</div>
      </div>${tabs("홈")}` },

    { id: "journey", caption: "유미 AI와 만든 여정표가 그대로.", html: `
      ${status}
      <div class="app-head"><div><h4>나의 여정표</h4><div class="sub">어학 과정 후 간호학 지원</div></div><span class="badge badge-draft" style="height:22px;font-size:10px">상담사 확인</span></div>
      <div class="app-body">
        <div class="card mini-itin">
          ${itinerary.paths[0].steps.map((s, i) => `
            <div class="row" style="padding:5px 0;${i === 2 ? "font-weight:700;color:var(--ink)" : i > 2 ? "color:#A1A1A6" : ""}">
              <span class="chk ${i < 2 ? "" : i === 2 ? "now" : "todo"}">${i < 2 ? I.check : ""}</span>
              <span style="font-size:12.5px">${s.t}</span>
              ${i === 2 ? `<span class="pill teal" style="margin-left:auto">지금</span>` : ""}
            </div>`).join("")}
        </div>
      </div>${tabs("여정")}` },

    { id: "docs", caption: "필요한 서류, 빠짐없이.", html: `
      ${status}
      <div class="app-head"><div><h4>서류</h4><div class="sub">4개 중 3개 완료</div></div></div>
      <div class="app-body">
        ${[["여권 사본", "확인 완료", 1], ["영어 성적표", "확인 완료", 1], ["최종 학력 증명서", "확인 완료", 1], ["졸업 증명서", "업로드 대기", 0]].map(([n, s, ok]) => `
          <div class="card row"><span class="chk ${ok ? "" : "wait"}">${ok ? I.check : I.alert}</span><div style="flex:1"><h5>${n}</h5><div class="meta">${s}</div></div>${ok ? "" : `<span class="pill coral">올리기</span>`}</div>`).join("")}
        <div class="card" style="border:1.5px dashed #C7C7CC;box-shadow:none;background:transparent;text-align:center;color:var(--muted);font-size:12px">사진을 찍거나 파일을 끌어다 놓으세요</div>
      </div>${tabs("서류")}` },

    { id: "counsel", caption: "담당 상담사와 바로 연결.", html: `
      ${status}
      <div class="app-head"><div class="row" style="gap:10px">${faces(["simon", "jane", "harry", "jimmy", "tevin"])}<div><h4>담당 상담사</h4><div class="sub">에듀영 상담팀</div></div></div><span class="pill teal">온라인</span></div>
      <div class="app-body" style="justify-content:flex-end">
        <div class="bubble them">지민 님, 어학원 두 곳 비교표 올려드렸어요. 편하실 때 보시고 말씀 주세요.</div>
        <div class="bubble me">감사합니다! 두 번째 학교가 더 끌려요.</div>
        <div class="bubble them">좋아요. 화요일 상담 때 같이 정해봐요.</div>
        <div class="card row" style="margin-top:2px"><span class="chk">${I.check}</span><div><h5>상담 예약됨</h5><div class="meta">화요일 오후 3:00 · 화상</div></div></div>
        <div class="input">메시지 보내기</div>
      </div>${tabs("상담")}` },

    { id: "yumi", caption: "궁금할 땐, 언제든.", html: `
      ${status}
      <div class="app-head"><div><h4>유미 AI</h4><div class="sub">에듀영 AI 상담사</div></div><eduyoung-agent state="speaking" size="38"></eduyoung-agent></div>
      <div class="app-body" style="justify-content:flex-end">
        <div class="bubble me">홈스테이랑 셰어하우스는 뭐가 달라요?</div>
        <div class="bubble them">홈스테이는 현지 가정에서 지내는 방식이고, 셰어하우스는 다른 사람들과 집을 나눠 쓰는 방식이에요. 장단점을 정리해 드릴게요.</div>
        <div class="bubble them" style="padding:10px 12px"><b style="color:var(--ink)">더 알아보기</b><br><span style="color:var(--teal-dark)">· 숙소 고르는 순서<br>· 상담사에게 물어보기</span></div>
        <div class="input">유미 AI에게 물어보기</div>
      </div>${tabs("유미 AI")}` },

    { id: "arrival", caption: "떠나기 전 마지막 점검.", html: `
      ${status}
      <div class="app-head"><div><h4>도착 준비</h4><div class="sub">출국 준비</div></div></div>
      <div class="app-body">
        <div class="card" style="background:var(--ink);color:#fff"><div style="font-size:17px;font-weight:700">출발까지 남은 준비 2개</div><div style="font-size:11px;opacity:.9">인천 → 브리즈번</div></div>
        ${[["항공권", 1], ["숙소", 1], ["공항에서 숙소까지", 0], ["첫 주 할 일", 0]].map(([n, ok]) => `
          <div class="card row"><span class="chk ${ok ? "" : "todo"}">${ok ? I.check : ""}</span><h5 style="flex:1">${n}</h5><span class="pill ${ok ? "teal" : ""}">${ok ? "완료" : "준비 중"}</span></div>`).join("")}
      </div>${tabs("홈")}` }
  ];

  function mountPhone(el, { start = 0, all = true } = {}) {
    el.innerHTML = `<div class="island"></div>` + screens.map((s, i) =>
      `<div class="app ${i === start ? "" : "is-hidden"}" data-screen="${s.id}" ${i === start ? "" : 'aria-hidden="true"'}>${s.html}</div>`).join("");
    return {
      show(i) {
        el.querySelectorAll(".app").forEach((a, j) => {
          a.classList.toggle("is-hidden", j !== i);
          a.toggleAttribute("aria-hidden", j !== i);
        });
      }
    };
  }

  return { itinerary, team, pathHTML, screens, mountPhone, I };
})();
