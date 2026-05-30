const app = document.querySelector("#app");

const STORAGE_KEY = "mbti-test-state-v1";
const RESULT_KEY = "mbti-test-result-v1";

const axisMeta = {
  EI: { left: "E", right: "I", label: "能量来源", leftName: "外向", rightName: "内向" },
  SN: { left: "S", right: "N", label: "信息获取", leftName: "实感", rightName: "直觉" },
  TF: { left: "T", right: "F", label: "决策偏好", leftName: "思考", rightName: "情感" },
  JP: { left: "J", right: "P", label: "生活节奏", leftName: "判断", rightName: "知觉" }
};

const options = [
  { value: -2, title: "非常不同意", hint: "几乎不像我" },
  { value: -1, title: "比较不同意", hint: "偶尔会这样" },
  { value: 0, title: "不确定", hint: "两种情况都可能" },
  { value: 1, title: "比较同意", hint: "多数时候像我" },
  { value: 2, title: "非常同意", hint: "非常符合我" }
];

const typeProfiles = {
  ISTJ: ["沉稳秩序者", "重视事实、责任和稳定节奏，擅长把复杂事务整理成可靠流程。"],
  ISFJ: ["温和守护者", "细致体贴，重视承诺和关系中的安全感，常能注意到他人的真实需要。"],
  INFJ: ["深层洞察者", "关注意义、长期影响和人的内在动机，适合处理需要同理与远见的问题。"],
  INTJ: ["战略构想者", "喜欢建立系统和长期策略，善于从混乱信息中提炼结构与方向。"],
  ISTP: ["冷静实践者", "独立、务实，偏好直接观察和动手解决问题，面对变化时反应灵活。"],
  ISFP: ["感性观察者", "重视真实体验和个人价值，温和敏锐，常以行动表达审美与关怀。"],
  INFP: ["理想主义探索者", "重视内在价值和真实表达，擅长从细腻感受中发现人的可能性。"],
  INTP: ["逻辑建构者", "好奇、分析性强，喜欢追问原理并构建自洽的解释模型。"],
  ESTP: ["即兴行动者", "反应快，喜欢真实场景中的挑战，擅长在行动中寻找突破口。"],
  ESFP: ["活力体验者", "外放、亲切，重视当下体验，善于带动氛围并捕捉现场情绪。"],
  ENFP: ["灵感连接者", "热情、有想象力，擅长连接人和想法，在开放环境中更容易发光。"],
  ENTP: ["创新辩论者", "喜欢探索可能性和挑战惯性思路，常通过讨论推动新想法成形。"],
  ESTJ: ["高效组织者", "目标清晰，重视规则与执行，擅长把计划推进成可衡量的结果。"],
  ESFJ: ["关系协调者", "重视群体氛围和实际照顾，善于维护秩序并让合作更顺畅。"],
  ENFJ: ["温暖引导者", "关注人的成长与共识，擅长鼓舞团队并推动共同目标。"],
  ENTJ: ["目标统筹者", "果断、有组织力，擅长设定方向、整合资源并推进高难度任务。"]
};

const allQuestions = [
  { id: "ei01", d: "EI", dir: "E", text: "和别人交流后，我通常会感到能量被补充。" },
  { id: "ei02", d: "EI", dir: "I", text: "连续社交之后，我更需要独处来恢复状态。" },
  { id: "ei03", d: "EI", dir: "E", text: "遇到新环境时，我会比较自然地先开口建立连接。" },
  { id: "ei04", d: "EI", dir: "I", text: "重要想法出现时，我倾向先在心里整理清楚。" },
  { id: "ei05", d: "EI", dir: "E", text: "我经常在说出来的过程中把想法理顺。" },
  { id: "ei06", d: "EI", dir: "I", text: "我更喜欢少数深入的谈话，而不是频繁的多人互动。" },
  { id: "ei07", d: "EI", dir: "E", text: "团队讨论能让我更快进入状态。" },
  { id: "ei08", d: "EI", dir: "I", text: "在公开表达前，我通常希望有充分准备。" },
  { id: "ei09", d: "EI", dir: "E", text: "我容易被热闹的场景带动起来。" },
  { id: "ei10", d: "EI", dir: "I", text: "我更愿意把精力投入到安静且可控的环境。" },
  { id: "ei11", d: "EI", dir: "E", text: "认识新朋友对我来说通常不是负担。" },
  { id: "ei12", d: "EI", dir: "I", text: "我会刻意保留一部分私人空间，不希望所有安排都被社交填满。" },
  { id: "ei13", d: "EI", dir: "E", text: "当气氛沉默时，我常会主动打破僵局。" },
  { id: "ei14", d: "EI", dir: "I", text: "我在观察一段时间后再参与，会感觉更自然。" },
  { id: "ei15", d: "EI", dir: "E", text: "我喜欢通过外部反馈确认自己的想法。" },
  { id: "ei16", d: "EI", dir: "I", text: "我对自己的内在节奏比较敏感，太多打扰会让我分心。" },
  { id: "ei17", d: "EI", dir: "E", text: "我更容易在开放交流中找到下一步行动。" },
  { id: "ei18", d: "EI", dir: "I", text: "我享受长时间专注在自己的兴趣或任务里。" },

  { id: "sn01", d: "SN", dir: "S", text: "做判断时，我更信任已经发生过的事实和经验。" },
  { id: "sn02", d: "SN", dir: "N", text: "我常会先关注一件事背后的可能性和趋势。" },
  { id: "sn03", d: "SN", dir: "S", text: "清晰的步骤和具体细节会让我更安心。" },
  { id: "sn04", d: "SN", dir: "N", text: "我喜欢从抽象概念中寻找新的连接。" },
  { id: "sn05", d: "SN", dir: "S", text: "我倾向先解决眼前可验证的问题。" },
  { id: "sn06", d: "SN", dir: "N", text: "我经常想到现在还不存在、但未来可能出现的方案。" },
  { id: "sn07", d: "SN", dir: "S", text: "我注意力容易落在实际材料、数字和具体证据上。" },
  { id: "sn08", d: "SN", dir: "N", text: "比起复述事实，我更喜欢解释模式和意义。" },
  { id: "sn09", d: "SN", dir: "S", text: "我喜欢把想法落到可执行、可检查的行动。" },
  { id: "sn10", d: "SN", dir: "N", text: "我对隐喻、象征和开放式问题很感兴趣。" },
  { id: "sn11", d: "SN", dir: "S", text: "学习新东西时，我希望先看到实例和操作方法。" },
  { id: "sn12", d: "SN", dir: "N", text: "我常会跳出当前问题，思考它和更大系统的关系。" },
  { id: "sn13", d: "SN", dir: "S", text: "我更容易记住现实场景中的细节。" },
  { id: "sn14", d: "SN", dir: "N", text: "我喜欢探索看似无关的想法之间的联系。" },
  { id: "sn15", d: "SN", dir: "S", text: "我通常会先确认信息是否准确，再继续推论。" },
  { id: "sn16", d: "SN", dir: "N", text: "我容易被一个新设想激发，即使它暂时还不成熟。" },
  { id: "sn17", d: "SN", dir: "S", text: "过于空泛的愿景如果没有细节，会让我难以投入。" },
  { id: "sn18", d: "SN", dir: "N", text: "我更在意方向是否有启发性，而不是一开始就完美落地。" },

  { id: "tf01", d: "TF", dir: "T", text: "面对分歧时，我会优先分析哪种方案更合理。" },
  { id: "tf02", d: "TF", dir: "F", text: "做决定时，我会认真考虑相关人的感受和处境。" },
  { id: "tf03", d: "TF", dir: "T", text: "我更容易被清晰的逻辑和证据说服。" },
  { id: "tf04", d: "TF", dir: "F", text: "我希望自己的选择能尽量减少对他人的伤害。" },
  { id: "tf05", d: "TF", dir: "T", text: "即使观点不舒服，我也愿意直面问题本身。" },
  { id: "tf06", d: "TF", dir: "F", text: "我能很快察觉谈话中的情绪变化。" },
  { id: "tf07", d: "TF", dir: "T", text: "我倾向用标准、原则和一致性来评价事情。" },
  { id: "tf08", d: "TF", dir: "F", text: "我会根据具体关系和情境调整表达方式。" },
  { id: "tf09", d: "TF", dir: "T", text: "我欣赏直接指出问题的人。" },
  { id: "tf10", d: "TF", dir: "F", text: "我欣赏能照顾人际氛围的人。" },
  { id: "tf11", d: "TF", dir: "T", text: "当团队意见混乱时，我会先梳理判断标准。" },
  { id: "tf12", d: "TF", dir: "F", text: "当团队情绪紧张时，我会先稳定关系和感受。" },
  { id: "tf13", d: "TF", dir: "T", text: "我认为诚实的反馈比短暂的舒服更重要。" },
  { id: "tf14", d: "TF", dir: "F", text: "我认为被理解和被尊重会影响一个决定是否可持续。" },
  { id: "tf15", d: "TF", dir: "T", text: "我会把人和问题分开讨论，避免情绪影响判断。" },
  { id: "tf16", d: "TF", dir: "F", text: "我很难忽略一个决定对关系造成的影响。" },
  { id: "tf17", d: "TF", dir: "T", text: "我喜欢先问“这是否有效”。" },
  { id: "tf18", d: "TF", dir: "F", text: "我喜欢先问“这是否合适”。" },

  { id: "jp01", d: "JP", dir: "J", text: "我喜欢提前安排好计划，并按节奏推进。" },
  { id: "jp02", d: "JP", dir: "P", text: "我更喜欢保留弹性，根据变化调整安排。" },
  { id: "jp03", d: "JP", dir: "J", text: "待办事项完成后，我会明显感到轻松。" },
  { id: "jp04", d: "JP", dir: "P", text: "临近截止日期反而能激发我的效率。" },
  { id: "jp05", d: "JP", dir: "J", text: "我倾向尽早做决定，减少悬而未决的状态。" },
  { id: "jp06", d: "JP", dir: "P", text: "我不喜欢过早定死选择，因为新信息可能改变判断。" },
  { id: "jp07", d: "JP", dir: "J", text: "清楚的规则和边界能让我表现更稳定。" },
  { id: "jp08", d: "JP", dir: "P", text: "开放的空间和自主探索能让我更有创造力。" },
  { id: "jp09", d: "JP", dir: "J", text: "我会主动把混乱的事情整理成结构。" },
  { id: "jp10", d: "JP", dir: "P", text: "我能接受边走边看，不需要一开始就有完整方案。" },
  { id: "jp11", d: "JP", dir: "J", text: "我更喜欢稳定预期，而不是频繁改变安排。" },
  { id: "jp12", d: "JP", dir: "P", text: "我对临时机会和突发灵感比较开放。" },
  { id: "jp13", d: "JP", dir: "J", text: "我习惯把时间、资源和优先级提前排好。" },
  { id: "jp14", d: "JP", dir: "P", text: "我常在行动中逐渐看清真正想要的方向。" },
  { id: "jp15", d: "JP", dir: "J", text: "当事情没有结论时，我会感到消耗。" },
  { id: "jp16", d: "JP", dir: "P", text: "当选择被过早限制时，我会感到不自在。" },
  { id: "jp17", d: "JP", dir: "J", text: "我喜欢把生活维持在相对有序的状态。" },
  { id: "jp18", d: "JP", dir: "P", text: "我更享受可以随机应变的生活节奏。" }
];

const lightIds = [
  "ei01", "ei02", "ei03", "ei04", "ei05",
  "sn01", "sn02", "sn03", "sn04", "sn05",
  "tf01", "tf02", "tf03", "tf04", "tf05",
  "jp01", "jp02", "jp03", "jp04", "jp05"
];

let state = getInitialState();

function getInitialState() {
  const modeFromUrl = readModeFromUrl();
  if (modeFromUrl) {
    return { view: "test", mode: modeFromUrl, index: 0, answers: {} };
  }
  return restoreState() || {
    view: "home",
    mode: null,
    index: 0,
    answers: {}
  };
}

function readModeFromUrl() {
  try {
    const search = window.location?.search || "";
    const mode = new URLSearchParams(search).get("mode");
    return mode === "light" || mode === "full" ? mode : null;
  } catch {
    return null;
  }
}

function persist() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function restoreState() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY));
  } catch {
    return null;
  }
}

function getQuestions(mode = state.mode) {
  if (mode === "light") {
    return lightIds.map((id) => allQuestions.find((q) => q.id === id));
  }
  return allQuestions;
}

function opposite(letter) {
  return { E: "I", I: "E", S: "N", N: "S", T: "F", F: "T", J: "P", P: "J" }[letter];
}

function startTest(mode) {
  state = { view: "test", mode, index: 0, answers: {} };
  persist();
  render();
}

function answerCurrent(value) {
  const q = getQuestions()[state.index];
  state.answers[q.id] = value;
  persist();
  render();
}

function nextQuestion() {
  const questions = getQuestions();
  const q = questions[state.index];
  if (state.answers[q.id] === undefined) {
    toast("请选择一个更接近你的选项");
    return;
  }
  if (state.index < questions.length - 1) {
    state.index += 1;
    persist();
    render();
    return;
  }
  state.view = "analysis";
  persist();
  render();
  window.setTimeout(() => {
    const result = scoreResult();
    localStorage.setItem(RESULT_KEY, JSON.stringify(result));
    state.view = "result";
    persist();
    render();
  }, 900);
}

function prevQuestion() {
  if (state.index > 0) {
    state.index -= 1;
    persist();
    render();
  } else {
    state.view = "home";
    persist();
    render();
  }
}

function scoreResult() {
  const questions = getQuestions();
  const totals = {};
  Object.keys(axisMeta).forEach((dimension) => {
    const meta = axisMeta[dimension];
    totals[dimension] = { [meta.left]: 0, [meta.right]: 0, max: 0, neutral: 0 };
  });

  questions.forEach((q) => {
    const answer = Number(state.answers[q.id] ?? 0);
    const target = q.dir;
    const actualDirection = answer >= 0 ? target : opposite(target);
    totals[q.d][actualDirection] += Math.abs(answer);
    totals[q.d].max += 2;
    if (answer === 0) totals[q.d].neutral += 1;
  });

  const dimensions = {};
  let type = "";
  let totalMargin = 0;
  let totalNeutral = 0;
  Object.entries(axisMeta).forEach(([key, meta]) => {
    const leftScore = totals[key][meta.left];
    const rightScore = totals[key][meta.right];
    const total = leftScore + rightScore;
    const leftPct = total === 0 ? 50 : Math.round((leftScore / total) * 100);
    const rightPct = 100 - leftPct;
    const winner = leftPct >= rightPct ? meta.left : meta.right;
    type += winner;
    const margin = Math.abs(leftPct - rightPct);
    totalMargin += margin;
    totalNeutral += totals[key].neutral;
    dimensions[key] = {
      left: meta.left,
      right: meta.right,
      leftName: meta.leftName,
      rightName: meta.rightName,
      leftPct,
      rightPct,
      winner,
      margin,
      boundary: margin < 8
    };
  });

  const averageMargin = totalMargin / 4;
  const neutralRate = totalNeutral / questions.length;
  const base = state.mode === "full" ? 58 : 50;
  const confidence = clamp(Math.round(base + averageMargin * 0.42 - neutralRate * 18), 48, state.mode === "full" ? 96 : 88);
  const stability = averageMargin >= 34 ? "高" : averageMargin >= 20 ? "中" : "偏低";
  const consistency = neutralRate <= 0.16 ? "高" : neutralRate <= 0.28 ? "中" : "需复测";
  const profile = typeProfiles[type];

  return {
    mode: state.mode,
    type,
    name: profile[0],
    summary: profile[1],
    dimensions,
    confidence,
    stability,
    consistency,
    neutralRate: Math.round(neutralRate * 100),
    generatedAt: new Date().toISOString()
  };
}

function clamp(num, min, max) {
  return Math.max(min, Math.min(max, num));
}

function resetAll() {
  localStorage.removeItem(STORAGE_KEY);
  state = { view: "home", mode: null, index: 0, answers: {} };
  render();
}

function saveResult() {
  const result = JSON.parse(localStorage.getItem(RESULT_KEY) || "null");
  if (!result) return;
  const text = `我的 MBTI 人格偏好：${result.type} ${result.name}，置信度 ${result.confidence}%`;
  navigator.clipboard?.writeText(text);
  toast("结果摘要已保存到剪贴板");
}

function render() {
  const view = state.view || "home";
  if (view === "home") renderHome();
  if (view === "test") renderTest();
  if (view === "analysis") renderAnalysis();
  if (view === "result") renderResult();
  if (view === "library") renderLibrary();
}

function renderHome() {
  app.innerHTML = `
    <section class="screen home">
      <div class="topbar">
        <div class="brand"><span class="brand-mark">MB</span><span>人格图谱</span></div>
        <button class="ghost-button" type="button" data-view="library" aria-label="查看类型库">16型</button>
      </div>
      <div class="hero">
        <span class="eyebrow">E/I · S/N · T/F · J/P</span>
        <h1>MBTI 人格偏好测试</h1>
        <p>从能量、信息、决策和节奏四个维度，生成一份更贴近你的性格报告。</p>
      </div>
      <div class="compass" aria-label="MBTI 四维度">
        ${Object.values(axisMeta).map((axis) => `<div class="axis-chip"><strong>${axis.left}/${axis.right}</strong><span>${axis.label}</span></div>`).join("")}
      </div>
      <div class="mode-panel">
        <a class="mode-card" href="?mode=light" data-start="light" role="button">
          <span class="mode-head">
            <span><h2>轻度测试</h2><p>20 题，适合快速了解当下人格倾向。</p></span>
            <span class="badge">3-5分钟</span>
          </span>
          <span class="primary-button">开始轻度测试</span>
        </a>
        <a class="mode-card featured" href="?mode=full" data-start="full" role="button">
          <span class="mode-head">
            <span><h2>完整测试</h2><p>72 题，维度覆盖更均衡，报告更细致。</p></span>
            <span class="badge teal">推荐</span>
          </span>
          <span class="primary-button teal">开始完整测试</span>
        </a>
        <p class="note">结果仅用于自我探索，不作为医学、职业或关系决策的唯一依据。</p>
      </div>
    </section>
  `;
  bindGlobal();
}

function renderTest() {
  const questions = getQuestions();
  const q = questions[state.index];
  const currentValue = state.answers[q.id];
  const progress = Math.round(((state.index + 1) / questions.length) * 100);
  const meta = axisMeta[q.d];
  app.innerHTML = `
    <section class="screen test-screen light">
      <div class="topbar">
        <button class="icon-button" type="button" data-back aria-label="返回">←</button>
        <div class="brand"><span>${state.mode === "full" ? "完整测试" : "轻度测试"}</span></div>
        <button class="ghost-button" type="button" data-reset>重置</button>
      </div>
      <div class="test-progress">
        <div class="progress-meta"><span>第 ${state.index + 1} 题</span><span>${questions.length} 题</span></div>
        <div class="progress-track"><div class="progress-fill" style="width:${progress}%"></div></div>
      </div>
      <div class="question-zone">
        <article class="question-card">
          <span class="dimension-tag">${meta.left}/${meta.right} · ${meta.label}</span>
          <h1>${q.text}</h1>
        </article>
        <div class="scale-list">
          ${options.map((option) => `
            <button class="scale-option ${currentValue === option.value ? "active" : ""}" type="button" data-answer="${option.value}">
              <span class="radio-dot"></span>
              <span><strong>${option.title}</strong><span>${option.hint}</span></span>
            </button>
          `).join("")}
        </div>
      </div>
      <div class="test-nav">
        <button class="secondary-button" type="button" data-prev>${state.index === 0 ? "返回首页" : "上一题"}</button>
        <button class="primary-button teal" type="button" data-next>${state.index === questions.length - 1 ? "生成结果" : "下一题"}</button>
      </div>
    </section>
  `;
  bindGlobal();
}

function renderAnalysis() {
  app.innerHTML = `
    <section class="screen analysis-screen">
      <div class="analysis-orbit"></div>
      <div>
        <h1>正在分析人格偏好</h1>
        <p>四组维度正在汇总，结果会结合倾向强度与作答稳定性呈现。</p>
      </div>
    </section>
  `;
}

function renderResult() {
  const result = JSON.parse(localStorage.getItem(RESULT_KEY) || "null") || scoreResult();
  const insights = buildInsights(result);
  app.innerHTML = `
    <section class="screen result-screen light">
      <div class="topbar">
        <button class="icon-button" type="button" data-home aria-label="首页">←</button>
        <div class="brand"><span>人格报告</span></div>
        <button class="ghost-button" type="button" data-view="library">16型</button>
      </div>
      <article class="result-hero">
        <div class="result-main">
          <div>
            <span class="eyebrow">${result.mode === "full" ? "完整测试" : "轻度测试"}</span>
            <div class="type-code">${result.type}</div>
            <div class="type-name">${result.name}</div>
          </div>
          <div class="confidence"><div><strong>${result.confidence}%</strong><span>置信度</span></div></div>
        </div>
        <p>${result.summary}</p>
      </article>
      <section class="section">
        <h2>四维度倾向</h2>
        <div class="dimension-bars">
          ${Object.entries(result.dimensions).map(([key, item]) => dimensionBar(key, item)).join("")}
        </div>
      </section>
      <section class="section">
        <h2>结果稳定性</h2>
        <div class="metric-grid">
          <div class="metric"><strong>${result.stability}</strong><span>稳定性</span></div>
          <div class="metric"><strong>${result.consistency}</strong><span>一致性</span></div>
          <div class="metric"><strong>${result.neutralRate}%</strong><span>中立选择</span></div>
        </div>
      </section>
      <section class="section">
        <h2>人格报告</h2>
        <div class="insight-list">
          ${insights.map((item) => `<div class="insight"><strong>${item.title}</strong><p>${item.text}</p></div>`).join("")}
        </div>
      </section>
      <div class="action-row">
        <button class="secondary-button" type="button" data-reset>重新测试</button>
        <button class="primary-button teal" type="button" data-save>保存结果</button>
      </div>
    </section>
  `;
  bindGlobal();
}

function dimensionBar(key, item) {
  const meta = axisMeta[key];
  return `
    <div class="dimension-row">
      <div class="dimension-label">
        <span>${item.left} ${meta.leftName} ${item.leftPct}%</span>
        <span>${item.rightPct}% ${meta.rightName} ${item.right}</span>
      </div>
      <div class="bar" style="--left:${item.leftPct}%">
        <span class="bar-left"></span>
        <span class="bar-right"></span>
      </div>
      ${item.boundary ? `<div class="note">该维度接近中间值，近期状态可能影响结果。</div>` : ""}
    </div>
  `;
}

function buildInsights(result) {
  const d = result.dimensions;
  const energy = d.EI.winner === "E" ? "你更容易通过交流、现场反馈和外部互动获得动力。" : "你更容易通过独处、沉淀和稳定空间恢复能量。";
  const info = d.SN.winner === "S" ? "你倾向重视事实、经验和可验证的信息。" : "你倾向关注趋势、意义和潜在可能性。";
  const decision = d.TF.winner === "T" ? "你做决定时更看重逻辑一致、效率和清晰标准。" : "你做决定时更重视关系影响、价值感和人的处境。";
  const pace = d.JP.winner === "J" ? "你在明确计划、边界和阶段目标中更容易稳定发挥。" : "你在开放选择、弹性安排和即时调整中更容易释放创造力。";
  return [
    { title: "核心倾向", text: `${energy}${info}` },
    { title: "沟通风格", text: `${decision}表达时保留一点对方接收节奏，会让你的判断更有影响力。` },
    { title: "压力表现", text: `${pace}当环境长期压制你的自然节奏时，容易出现消耗感或拖延。` },
    { title: "成长建议", text: "把你的优势变成可复用的方法，同时为相反偏好预留空间，会让结果更稳定。" }
  ];
}

function renderLibrary() {
  app.innerHTML = `
    <section class="screen library-screen light">
      <div class="topbar">
        <button class="icon-button" type="button" data-home aria-label="返回">←</button>
        <div class="brand"><span>16 型人格</span></div>
        <button class="ghost-button" type="button" data-reset>测试</button>
      </div>
      <section class="section">
        <h2>类型图谱</h2>
        <div class="type-grid">
          ${Object.entries(typeProfiles).map(([type, profile]) => `
            <button class="type-tile" type="button" data-type="${type}">
              <strong>${type}</strong>
              <span>${profile[0]}</span>
              <p>${profile[1]}</p>
            </button>
          `).join("")}
        </div>
      </section>
    </section>
  `;
  bindGlobal();
}

function bindGlobal() {}

app.addEventListener("click", (event) => {
  const eventTarget = event.target;
  const target = eventTarget.closest
    ? eventTarget.closest("button, a")
    : eventTarget.parentElement?.closest("button, a");
  if (!target || !app.contains(target)) return;

  if (target.dataset.start) {
    event.preventDefault();
    startTest(target.dataset.start);
    return;
  }

  if (target.dataset.view) {
    event.preventDefault();
    state.view = target.dataset.view;
    persist();
    render();
    return;
  }

  if (target.dataset.answer) {
    answerCurrent(Number(target.dataset.answer));
    return;
  }

  if (target.dataset.next !== undefined) {
    nextQuestion();
    return;
  }

  if (target.dataset.prev !== undefined || target.dataset.back !== undefined) {
    prevQuestion();
    return;
  }

  if (target.dataset.home !== undefined) {
    state.view = "home";
    persist();
    render();
    return;
  }

  if (target.dataset.reset !== undefined) {
    resetAll();
    return;
  }

  if (target.dataset.save !== undefined) {
    saveResult();
    return;
  }

  if (target.dataset.type) {
    const [name, summary] = typeProfiles[target.dataset.type];
    toast(`${target.dataset.type} · ${name}：${summary}`);
  }
});

function toast(message) {
  const old = document.querySelector(".toast");
  if (old) old.remove();
  const node = document.createElement("div");
  node.className = "toast";
  node.textContent = message;
  document.body.appendChild(node);
  window.setTimeout(() => node.remove(), 2200);
}

render();
