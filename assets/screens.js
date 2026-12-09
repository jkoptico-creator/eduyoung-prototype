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
    summary: "한국에서 대학을 졸업했고, 영어 시험은 아직 보지 않았어요.",
    facts: [["관심 과정", "간호학"], ["희망 도시", "브리즈번"], ["목표 시기", "2027년 7월"], ["학력", "한국 대학 졸업"], ["영어 시험", "아직 안 봄"]],
    options: ["어학 과정 후 간호학 지원", "간호학 과정에 바로 지원"],
    fields: [["도시", "브리즈번"], ["과정", "간호학"], ["목표 시기", "2027년 7월"]],
    compare: [
      { q: "7월에 시작하는 것", a: "브리즈번 어학원의 영어 과정", b: "간호학 과정 (7월 입학 회차가 있는 학교일 때)", check: ["개강일 확인 필요", "학교 확인 필요"] },
      { q: "추가 비용이 생기는 곳", a: "어학 과정 수업료와 그 기간의 생활비", b: "입학 전 영어 시험 응시료와 준비 비용", check: ["학비 확인 필요", "비용 확인 필요"] },
      { q: "아직 확인할 조건", a: "어학 과정을 마친 뒤 간호학으로 이어지는 조건", b: "학교별 영어 성적 요건, 한국 학위 인정 여부", check: ["학교 확인 필요", "학교 확인 필요"] }
    ],
    ask: "7월에 시작하고 싶은 건 간호학 수업인가요, 호주에서의 영어 준비인가요?",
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


  /* Draft engine: turns the visitor's own question into a first answer and a draft itinerary.
     Rule-based and honest: it only uses what the visitor wrote; anything unknown is shown as unknown,
     and anything that depends on a school stays marked for checking. */
  const hasBatchim = w => { const c = (w || "").trim().slice(-1).charCodeAt(0); return c >= 0xAC00 && c <= 0xD7A3 && (c - 0xAC00) % 28 !== 0; };
  const j = (w, a, b) => w + (hasBatchim(w) ? a : b);
  const CITIES = ["브리즈번", "골드코스트", "시드니", "멜버른", "퍼스", "애들레이드", "케언즈", "호바트", "캔버라", "다윈", "선샤인코스트", "타운즈빌"];
  const FIELDS = [
    [/간호|너싱|nursing/i, "간호학"], [/유아교육|차일드\s?케어|보육/i, "유아교육"], [/요리|셰프|쿠커리|cookery|조리/i, "요리(쿠커리)"],
    [/IT|컴퓨터|프로그래밍|소프트웨어|개발자|데이터/i, "IT"], [/회계|accounting/i, "회계"], [/경영|비즈니스|business|MBA/i, "경영"],
    [/디자인|design/i, "디자인"], [/공학|엔지니어|engineering/i, "공학"], [/미용|헤어|뷰티/i, "미용"], [/호텔|관광|hospitality/i, "호텔·관광"],
    [/사회복지|복지/i, "사회복지"], [/물리치료|약학|의료/i, "보건·의료"], [/교육학|교사|티칭/i, "교육학"], [/심리/i, "심리학"]
  ];
  function buildDraft(q) {
    const text = String(q || "").trim();
    const city = CITIES.find(c => text.includes(c)) || "";
    const tm = text.match(/(내년|올해|후년|\d{4}년)?\s*(\d{1,2})\s*월/);
    const time = tm ? (tm[1] ? tm[1] + " " : "") + tm[2] + "월" : (/(내년|올해|후년)/.exec(text) || [""])[0];
    const child = /자녀|아이|아들|딸|중학생|고등학생|초등학생|중\d|고\d|초\d/.test(text);
    const gm = text.match(/(초등학생|중학생|고등학생|(초|중|고)\s?\d학년|(초|중|고)\d)/);
    const grade = gm ? gm[0] : "";
    let field = ""; for (const [re, name] of FIELDS) if (re.test(text)) { field = name; break; }
    const lang = /어학연수|어학원|영어\s?공부|영어\s?연수/.test(text), wh = /워홀|워킹\s?홀리데이/.test(text);
    const ielts = text.match(/(IELTS|아이엘츠|PTE|토플|TOEFL)\s*([\d.]+)?/i);
    const english = ielts ? ielts[0] : /시험.*(안|아직)|(안|아직).*시험/.test(text) ? "아직 안 봄" : "";
    const kind = child ? "child" : wh ? "wh" : lang && !field ? "lang" : field ? "course" : "open";
    const T = time || "희망 시기", F = field || "희망 과정", C = city || "호주";
    const ask = english ? "" : "최근에 본 영어 시험이 있나요?";
    const reply = {
      course: `${city ? city + "에서 " : ""}${j(F, "을", "를")} ${time ? time + "에 " : ""}시작하는 방법을 두 가지로 나눠 볼게요. 지금 영어 성적으로 바로 지원할 수 있는 과정이 있는지, 영어를 먼저 준비하는 게 나은지에 따라 일정이 달라져요. ${ask || "말씀하신 성적을 기준으로 학교별 요건을 확인할 항목으로 표시해 둘게요."}`,
      child: `${grade ? grade + " " : ""}자녀의 ${city ? city + " " : ""}유학을 생각하고 계시는군요. 현지 학교에 바로 입학하는 방법과, 영어 과정을 거쳐 입학하는 방법을 나눠 볼게요. ${grade ? "자녀의 지금 영어 수준은 어느 정도인가요?" : "자녀의 지금 학년과 영어 수준을 알려주시겠어요?"}`,
      lang: `${city ? city + "에서 " : ""}${time ? time + "부터 " : ""}어학연수를 생각하고 계시는군요. 일반 영어 과정과, 시험이나 진학을 준비하는 영어 과정은 목표와 기간이 달라요. 어학연수를 마친 뒤에 하고 싶은 일이 있나요?`,
      wh: `${city ? city + "에서 " : ""}워킹홀리데이를 생각하고 계시는군요. 바로 출발하는 방법과, 어학 과정을 먼저 듣고 출발하는 방법을 나눠 볼게요. 비자 조건은 개인 상황에 따라 달라서 확인할 항목으로 표시해 둘게요. 지금 영어는 어느 정도 하세요?`,
      open: `${city ? city + "에서 " : ""}${time ? time + " " : ""}유학을 생각하고 계시는군요. 어떤 공부를 하고 싶은지에 따라 살펴볼 학교와 일정이 달라져요. 관심 있는 전공이나 과정이 있나요?`
    }[kind];
    const options = {
      course: [`어학 과정 후 ${F} 지원`, `${F} 과정에 바로 지원`],
      child: ["현지 학교에 바로 입학", "영어 과정을 거쳐 입학"],
      lang: ["일반 영어 과정", "시험·진학 대비 영어 과정"],
      wh: ["워킹홀리데이로 바로 출발", "어학 과정을 먼저 듣고 출발"],
      open: ["어학 과정부터 시작", "희망 과정에 바로 지원"]
    }[kind];
    const N = "학교 확인 필요", P = "학비 확인 필요";
    const compare = kind === "child" ? [
      { q: `${T}에 무엇을 시작할 수 있나요?`, a: "희망 학교의 입학 회차와 학년 배정을 확인해요.", b: "영어 과정 시작일과 이후 학교 입학 시기를 맞춰 봐요.", check: [N, N] },
      { q: "지금 확인할 것은 무엇인가요?", a: "자녀의 학년, 영어 수준, 학교별 입학 조건", b: "영어 과정 기간과 학교로 옮기는 조건", check: [N, N] },
      { q: "비용은 어떻게 달라지나요?", a: "학비와 홈스테이·보호자 관련 비용을 함께 고려해요.", b: "영어 과정비와 이후 학비를 함께 확인해요.", check: [P, P] },
      { q: "상담사와 무엇을 의논하나요?", a: "어느 지역, 어느 학교가 자녀에게 맞을지", b: "영어 과정을 마친 뒤 어느 학년으로 들어갈지", check: ["", ""] }
    ] : kind === "lang" ? [
      { q: `${T}에 무엇을 시작할 수 있나요?`, a: `${T} 시작이 가능한 일반 영어 과정을 알아봐요.`, b: "시험·진학 대비 과정의 개강일을 확인해요.", check: ["개강일 확인 필요", N] },
      { q: "지금 확인할 것은 무엇인가요?", a: "현재 영어 수준과 희망 기간", b: "목표 시험이나 진학 계획, 과정별 입학 수준", check: ["", N] },
      { q: "비용은 어떻게 달라지나요?", a: "주당 수업료와 해당 기간의 생활비를 함께 고려해요.", b: "과정 기간에 따라 수업료와 생활비가 달라져요.", check: [P, P] },
      { q: "상담사와 무엇을 의논하나요?", a: "어느 도시, 어느 어학원이 생활과 공부에 맞을지", b: "어학연수 뒤 진학이나 다음 단계로 이어갈지", check: ["", ""] }
    ] : kind === "wh" ? [
      { q: `${T}에 무엇을 시작할 수 있나요?`, a: "출발 시기와 첫 도시, 숙소를 정해요.", b: `${T} 시작이 가능한 어학 과정을 알아봐요.`, check: ["", ""] },
      { q: "지금 확인할 것은 무엇인가요?", a: "워킹홀리데이 비자 조건 (개인별 확인)", b: "어학 과정 기간과 이후 비자 일정", check: ["비자 확인 필요", "비자 확인 필요"] },
      { q: "비용은 어떻게 달라지나요?", a: "초기 정착 비용과 생활비를 준비해요.", b: "어학비와 해당 기간의 생활비를 함께 고려해요.", check: ["", P] },
      { q: "상담사와 무엇을 의논하나요?", a: "첫 도시와 일자리, 숙소를 어떻게 정할지", b: "어학 과정을 얼마나 듣고 출발할지", check: ["", ""] }
    ] : [
      { q: `${T}에 무엇을 시작할 수 있나요?`, a: `${T} 시작이 가능한 어학 과정을 알아봐요.`, b: `희망 학교에 ${T} ${F} 입학 회차가 있는지 확인해요.`, check: ["개강일 확인 필요", N] },
      { q: "지금 확인할 것은 무엇인가요?", a: `현재 영어 수준, 예상 어학 기간, 이후 ${F} 지원 조건`, b: "학교별 영어 성적 요건, 이전 학력 인정 여부, 지원 마감일", check: [N, N] },
      { q: "비용은 어떻게 달라지나요?", a: "어학비와 해당 기간의 생활비를 함께 고려해요.", b: `${F} 학비와 입학 전 영어 시험 등 준비 비용을 확인해요.`, check: [P, P] },
      { q: "상담사와 무엇을 의논하나요?", a: `어학 과정을 마친 뒤 희망하는 ${F} 입학 시기에 맞출 수 있는지`, b: "현재 준비 상황으로 어느 학교의 어느 입학 회차를 목표로 할지", check: ["", ""] }
    ];
    const facts = (kind === "child"
      ? [["대상", "자녀 유학"], ["학년", grade], ["희망 도시", city], ["목표 시기", time], ["영어 수준", ""]]
      : [["관심 분야", kind === "lang" ? "어학연수" : kind === "wh" ? "워킹홀리데이" : field], ["희망 도시", city], ["목표 시기", time], ["영어 시험", english]]
    ).map(([k, v]) => [k, v || "아직 모름"]);
    const open = kind === "child" ? ["학교별 입학 학년과 회차", "보호자·홈스테이 조건", "학생 비자 조건 (개인별 확인)"]
      : kind === "wh" ? ["워킹홀리데이 비자 조건 (개인별 확인)", "첫 도시의 숙소와 일자리 정보"]
      : kind === "lang" ? ["어학원별 개강일과 반 배정 방식", "학생 비자 조건 (개인별 확인)"]
      : [`학교별 영어 요건과 ${T} 입학 가능 여부`, `이전 학력이 ${F} 입학에 어떻게 인정되는지`, "학생 비자 조건 (개인별 확인)"];
    const common = kind === "child"
      ? ["상담에서 방향 정하기", "자녀의 영어 수준 확인", "학교 선택, 입학 신청", "입학 허가", "학생 비자 준비", "보호자·홈스테이 준비", "출국 준비", "도착 후 현지 지원"]
      : kind === "wh" ? ["상담에서 방향 정하기", "비자 조건 확인", "출국 준비 (항공 · 숙소 · 보험)", "도착 후 현지 지원"]
      : ["상담에서 방향 정하기", "영어 수준 확인", "학교 선택, 입학 신청", "입학 허가", "학생 비자 준비", "출국 준비 (항공 · 숙소 · 보험)", "도착 후 현지 지원"];
    const rows = [compare[0], compare[2], compare[1]].map((r, i) => ({ ...r, q: [`${time || "희망 시기"}에 시작하는 것`, "추가 비용이 생기는 곳", "아직 확인할 조건"][i] }));
    const fields = kind === "child" ? [["도시", city || "아직 모름"], ["대상", grade ? grade + " 자녀" : "자녀"], ["목표 시기", time || "아직 모름"]]
      : [["도시", city || "아직 모름"], ["과정", kind === "lang" ? "어학연수" : kind === "wh" ? "워킹홀리데이" : field || "아직 모름"], ["목표 시기", time || "아직 모름"]];
    const askQ = kind === "child" ? "자녀가 현지 학교에 바로 들어가는 것과 영어 과정을 먼저 듣는 것 중 어느 쪽이 더 편할까요?"
      : kind === "wh" ? "출발 전에 어학 과정을 들을지, 바로 출발할지 먼저 정해 볼까요?"
      : kind === "lang" ? "어학연수를 마친 뒤에 진학까지 생각하고 계신가요?"
      : kind === "open" ? "호주에서 어떤 공부를 해보고 싶으세요?"
      : `${time || "희망 시기"}에 시작하고 싶은 건 ${F} 수업인가요, 호주에서의 영어 준비인가요?`;
    return {
      draft: true, question: text, kind, reply, fields, ask: askQ,
      title: kind === "child" ? `자녀의 ${city || "호주"} 유학 여정표` : kind === "wh" ? `나의 ${city ? city + " " : ""}워킹홀리데이 여정표` : kind === "lang" ? `나의 ${city || "호주"} 어학연수 여정표` : `나의 ${city || "호주"} 유학 여정표`,
      goal: [kind === "child" ? (grade ? grade + " 자녀" : "자녀 유학") : kind === "lang" ? "어학연수" : kind === "wh" ? "워킹홀리데이" : field, city, time ? time + " 시작 희망" : ""].filter(Boolean).join(" · ") || "관심 과정과 시기는 아직 정하지 않았어요",
      summary: `질문하신 내용: “${text}”`,
      facts, options, compare: rows, common, open, asker: "내가"
    };
  }
  const DRAFT_KEY = "ey-draft-v1";
  const saveDraft = d => { try { localStorage.setItem(DRAFT_KEY, JSON.stringify(d)); return true; } catch (e) { return false; } };
  const loadDraft = () => { try { const d = JSON.parse(localStorage.getItem(DRAFT_KEY) || "null"); return d && d.draft ? d : null; } catch (e) { return null; } };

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
    { id: "home", caption: "담당 상담사가 브리즈번 어학원 두 곳의 비교표를 보냈어요.", html: `
      ${status}
      <div class="app-head"><div><h4>지민 님의 여정표</h4><div class="sub">브리즈번 · 간호학 · 2027년 7월</div></div></div>
      <div class="app-body">
        <div class="card"><div class="meta">선택한 경로</div><h5 style="font-size:15px;margin-top:3px">7월 어학 과정 후 간호학 지원</h5><div class="pathbar"><i class="on"></i><i class="on"></i><i class="now"></i><i></i><i></i><i></i><i></i></div><div class="meta">지금 단계 · 어학원 선택</div></div>
        <div class="card"><div class="row" style="gap:8px">${faces(["simon"])}<div class="meta"><b style="color:var(--ink)">Simon</b> · 담당 상담사</div></div><h5 style="margin-top:8px;line-height:1.45">브리즈번 어학원 두 곳의 비교표를 보냈어요.</h5><table class="mini-cmp"><tr><th></th><th>어학원 A</th><th>어학원 B</th></tr><tr><th>7월 개강</th><td>확인 중</td><td>확인 중</td></tr><tr><th>수업료</th><td>확인 중</td><td>확인 중</td></tr><tr><th>위치</th><td>시티</td><td>사우스뱅크</td></tr></table><span class="app-btn">비교표 열기</span></div>
        <div class="card row"><div style="flex:1"><div class="meta">다음 상담</div><h5 style="margin-top:2px">화요일 오후 3:00 · 화상</h5></div><span class="app-btn ghost">일정 확인</span></div>
      </div>${tabs("홈")}` },

    { id: "journey", caption: "7월 어학 과정 시작까지 남은 단계가 표시됩니다.", html: `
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

    { id: "docs", caption: "졸업 증명서 한 장만 더 올리면 서류 준비가 끝납니다.", html: `
      ${status}
      <div class="app-head"><div><h4>서류</h4><div class="sub">4개 중 3개 완료</div></div></div>
      <div class="app-body">
        ${[["여권 사본", "확인 완료", 1], ["영어 성적표", "확인 완료", 1], ["최종 학력 증명서", "확인 완료", 1], ["졸업 증명서", "업로드 대기", 0]].map(([n, s, ok]) => `
          <div class="card row"><span class="chk ${ok ? "" : "wait"}">${ok ? I.check : I.alert}</span><div style="flex:1"><h5>${n}</h5><div class="meta">${s}</div></div>${ok ? "" : `<span class="pill coral">올리기</span>`}</div>`).join("")}
        <div class="card" style="border:1.5px dashed #C7C7CC;box-shadow:none;background:transparent;text-align:center;color:var(--muted);font-size:12px">사진을 찍거나 파일을 끌어다 놓으세요</div>
      </div>${tabs("서류")}` },

    { id: "counsel", caption: "담당 상담사와 화요일 오후 3시 화상 상담이 잡혔습니다.", html: `
      ${status}
      <div class="app-head"><div class="row" style="gap:10px">${faces(["simon", "jane", "harry", "jimmy", "tevin"])}<div><h4>담당 상담사</h4><div class="sub">에듀영 상담팀</div></div></div><span class="pill teal">온라인</span></div>
      <div class="app-body" style="justify-content:flex-end">
        <div class="bubble them">지민 님, 어학원 두 곳 비교표 올려드렸어요. 편하실 때 보시고 말씀 주세요.</div>
        <div class="bubble me">감사합니다! 두 번째 학교가 더 끌려요.</div>
        <div class="bubble them">좋아요. 화요일 상담 때 같이 정해봐요.</div>
        <div class="card row" style="margin-top:2px"><span class="chk">${I.check}</span><div><h5>상담 예약됨</h5><div class="meta">화요일 오후 3:00 · 화상</div></div></div>
        <div class="input">메시지 보내기</div>
      </div>${tabs("상담")}` },

    { id: "yumi", caption: "숙소가 궁금해 유미 AI에게 홈스테이와 셰어하우스의 차이를 물었습니다.", html: `
      ${status}
      <div class="app-head"><div><h4>유미 AI</h4><div class="sub">에듀영 AI 상담사</div></div><eduyoung-agent state="speaking" size="38"></eduyoung-agent></div>
      <div class="app-body" style="justify-content:flex-end">
        <div class="bubble me">홈스테이랑 셰어하우스는 뭐가 달라요?</div>
        <div class="bubble them">홈스테이는 현지 가정에서 지내는 방식이고, 셰어하우스는 다른 사람들과 집을 나눠 쓰는 방식이에요. 장단점을 정리해 드릴게요.</div>
        <div class="bubble them" style="padding:10px 12px"><b style="color:var(--ink)">더 알아보기</b><br><span style="color:var(--teal-dark)">· 숙소 고르는 순서<br>· 상담사에게 물어보기</span></div>
        <div class="input">유미 AI에게 물어보기</div>
      </div>${tabs("유미 AI")}` },

    { id: "arrival", caption: "출국 전에 공항에서 숙소까지 가는 방법을 확인해요.", html: `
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

  return { itinerary, team, pathHTML, screens, mountPhone, I, buildDraft, saveDraft, loadDraft };
})();
