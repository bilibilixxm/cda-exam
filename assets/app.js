/* ============================================================
   CDA Level I 模拟考试平台
   纯前端、无第三方依赖，直接打开 index.html 即可使用
   ============================================================ */
(function () {
  "use strict";

  const BANK = window.CDA_BANK;
  const APP = document.getElementById("app");
  const LS_EXAM = "cda_l1_exam_v2";
  const LS_HISTORY = "cda_l1_history_v2";
  const PASS = (BANK && BANK.meta.passScore) || 60;
  const CASE_Q = BANK && BANK.stats.caseGroups
    ? Math.round(BANK.stats.caseQuestions / BANK.stats.caseGroups)
    : 4;

  if (!BANK) {
    APP.innerHTML = '<div style="padding:60px;text-align:center;font-family:sans-serif">题库数据加载失败，请检查 data 目录下的脚本是否完整。</div>';
    return;
  }

  /* ---------------- 工具 ---------------- */
  const $ = (sel) => document.querySelector(sel);
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));
  const fmt = (s) => esc(s)
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\n/g, "<br>");
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const pad2 = (n) => String(n).padStart(2, "0");
  const partById = (id) => BANK.parts.find((p) => p.id === id) || { name: "", short: "", color: "#1d4ed8", weight: 0 };
  const partStyle = (id) => `--part-color:${partById(id).color}`;
  const letters = "ABCDEFGH";
  const answerText = (q, arr) => {
    if (!arr || !arr.length) return "未作答";
    return [...arr].sort((a, b) => a - b).map((i) => letters[i]).join("、");
  };
  const sameAnswer = (a, b) => {
    if (!a || !b || a.length !== b.length) return false;
    const x = [...a].sort((m, n) => m - n);
    const y = [...b].sort((m, n) => m - n);
    return x.every((v, i) => v === y[i]);
  };
  const fmtTime = (ms) => {
    const total = Math.max(0, Math.floor(ms / 1000));
    const h = Math.floor(total / 3600);
    const m = Math.floor((total % 3600) / 60);
    const s = total % 60;
    return h > 0 ? `${h}:${pad2(m)}:${pad2(s)}` : `${pad2(m)}:${pad2(s)}`;
  };
  const fmtDate = (iso) => {
    try {
      return new Date(iso).toLocaleString("zh-CN", { month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" });
    } catch (e) { return ""; }
  };
  const difficultyLabel = (d) => ({ 1: "基础", 2: "进阶", 3: "挑战" }[d] || "基础");

  const ICONS = {
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    flag: '<path d="M4 21V4m0 0h13l-2.5 4L17 12H4"/>',
    grid: '<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7l1-8z"/>',
    flame: '<path d="M12 22c4.4 0 7-2.8 7-6.5 0-3.2-2.2-5.4-4-7.5-1-1.2-1.8-2.5-2-4-2.3 1.3-4.4 3.4-5.2 6.1-.5 1.7-.3 3.4.5 4.7.5-1.2 1.2-2 2.2-2.8-.2 2.1.7 3.4 1.7 4.3.6.5 1.2.8 1.8 1.1"/>',
    chart: '<path d="M4 20V10m6 10V4m6 16v-7m6 7V7"/>',
    home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1V10z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    refresh: '<path d="M20 11a8 8 0 0 0-14.9-4M4 4v5h5M4 13a8 8 0 0 0 14.9 4M20 20v-5h-5"/>',
    play: '<path d="m8 5 11 7-11 7V5z"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5 9-5z"/><path d="m3 13 9 5 9-5"/><path d="m3 18 9 5 9-5"/>',
    alert: '<path d="M12 9v4m0 4h.01M10.3 3.7 2.6 17a2 2 0 0 0 1.7 3h15.4a2 2 0 0 0 1.7-3L13.7 3.7a2 2 0 0 0-3.4 0z"/>',
    chevronDown: '<path d="m6 9 6 6 6-6"/>',
    chevronLeft: '<path d="m15 18-6-6 6-6"/>',
    chevronRight: '<path d="m9 18 6-6-6-6"/>',
    arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    arrowLeft: '<path d="M19 12H5M11 18l-6-6 6-6"/>',
    database: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
    award: '<circle cx="12" cy="8" r="5"/><path d="m8.5 12.5-1 9 4.5-3 4.5 3-1-9"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
    close: '<path d="M18 6 6 18M6 6l12 12"/>',
    sparkles: '<path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"/><path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15z"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/>',
    eye: '<path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12z"/><circle cx="12" cy="12" r="2.5"/>',
    eyeOff: '<path d="m3 3 18 18M10.6 6.3A10.8 10.8 0 0 1 12 6c6.5 0 10 6 10 6a17 17 0 0 1-3.2 3.7M6.6 6.7A17 17 0 0 0 2 12s3.5 6 10 6c1.5 0 2.8-.3 4-.8"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/>',
    arrowUp: '<path d="M12 19V5M6 11l6-6 6 6"/>',
    arrowDown: '<path d="M12 5v14M6 13l6 6 6-6"/>'
  };
  function icon(name, cls) {
    return `<svg class="${cls || ""}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ""}</svg>`;
  }

  /* ---------------- 状态与存储 ---------------- */
  const defaultConfig = { single: 60, multiple: 20, caseGroups: 0, duration: 90 };
  const state = {
    view: "home",
    preset: "standard",
    config: { ...defaultConfig },
    exam: null,
    result: null,
    saved: null,
    history: [],
    browse: { part: "all", type: "all", q: "", limit: 20, open: new Set() },
    ui: { palette: false, confirm: false, reviewFilter: "all", material: {} }
  };
  let timerId = null;

  function readHistory() {
    try {
      const raw = localStorage.getItem(LS_HISTORY);
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (e) { return []; }
  }
  function writeHistory() {
    try { localStorage.setItem(LS_HISTORY, JSON.stringify(state.history.slice(0, 8))); } catch (e) { /* ignore */ }
  }
  function loadSaved() {
    try {
      const raw = localStorage.getItem(LS_EXAM);
      if (!raw) return;
      const s = JSON.parse(raw);
      if (!s || !s.paper || !s.paper.items || !s.endsAt) return;
      if (s.endsAt <= Date.now()) { localStorage.removeItem(LS_EXAM); return; }
      state.saved = s;
    } catch (e) { state.saved = null; }
  }
  function saveExam() {
    if (!state.exam) return;
    const e = state.exam;
    try {
      localStorage.setItem(LS_EXAM, JSON.stringify({
        paper: e.paper,
        answers: e.answers,
        flags: e.flags,
        current: e.current,
        startedAt: e.startedAt,
        endsAt: e.endsAt,
        config: e.config
      }));
    } catch (e2) { /* 超出配额时静默失败，考试仍可进行 */ }
  }
  function clearSaved() {
    try { localStorage.removeItem(LS_EXAM); } catch (e) { /* ignore */ }
    state.saved = null;
  }

  /* ---------------- 随机组卷 ---------------- */
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  function sampleN(arr, n) {
    if (n <= 0) return [];
    if (n >= arr.length) return shuffle(arr);
    return shuffle(arr).slice(0, n);
  }
  function allocateByPart(pool, total) {
    const groups = BANK.parts
      .map((p) => ({ part: p, items: pool.filter((q) => q.part === p.id) }))
      .filter((g) => g.items.length > 0);
    const capacity = groups.reduce((n, g) => n + g.items.length, 0);
    const target = Math.min(total, capacity);
    const exact = groups.map((g) => target * g.part.weight / 100);
    const counts = exact.map((v, i) => Math.min(Math.floor(v), groups[i].items.length));
    let left = target - counts.reduce((a, b) => a + b, 0);
    while (left > 0) {
      let best = -1;
      let bestDeficit = -Infinity;
      groups.forEach((g, i) => {
        if (counts[i] < g.items.length) {
          const deficit = exact[i] - counts[i];
          if (deficit > bestDeficit) { bestDeficit = deficit; best = i; }
        }
      });
      if (best < 0) break;
      counts[best] += 1;
      left -= 1;
    }
    return groups.flatMap((g, i) => sampleN(g.items, counts[i]));
  }
  function sampleCases(n) {
    const pool = BANK.cases.slice();
    const need = Math.min(n, pool.length);
    const weighted = pool.map((c) => {
      const w = Math.max(0.01, partById(c.part).weight);
      return { c, key: Math.pow(Math.random(), 1 / w) };
    }).sort((a, b) => b.key - a.key);
    return weighted.slice(0, need).map((x) => x.c).sort((a, b) => a.part - b.part);
  }
  function buildPaper(config) {
    const singles = allocateByPart(BANK.questions.filter((q) => q.type === "single"), config.single)
      .sort((a, b) => a.part - b.part);
    const multiples = allocateByPart(BANK.questions.filter((q) => q.type === "multiple"), config.multiple)
      .sort((a, b) => a.part - b.part);
    const cases = sampleCases(config.caseGroups);
    const items = [];
    singles.forEach((q) => items.push({ q, section: "single" }));
    multiples.forEach((q) => items.push({ q, section: "multiple" }));
    cases.forEach((c) => c.questions.forEach((q) => items.push({ q, section: "case", case: c })));
    return {
      items,
      config,
      singleCount: singles.length,
      multipleCount: multiples.length,
      caseCount: cases.reduce((n, c) => n + c.questions.length, 0),
      caseGroups: cases.length,
      maxScore: singles.length + multiples.length * 2 + cases.reduce((n, c) => n + c.questions.length, 0)
    };
  }
  function readConfig() {
    const toInt = (v, lo, hi, fallback) => {
      const n = parseInt(v, 10);
      return Number.isFinite(n) ? clamp(n, lo, hi) : fallback;
    };
    const c = {
      single: toInt(state.config.single, 0, BANK.stats.single, defaultConfig.single),
      multiple: toInt(state.config.multiple, 0, BANK.stats.multiple, defaultConfig.multiple),
      caseGroups: toInt(state.config.caseGroups, 0, BANK.stats.caseGroups, defaultConfig.caseGroups),
      duration: toInt(state.config.duration, 10, 240, defaultConfig.duration)
    };
    if (c.single + c.multiple + c.caseGroups * CASE_Q < 5) {
      toast("题目数量太少，请至少选择 5 道题");
      return null;
    }
    return c;
  }

  /* ---------------- 计时器 ---------------- */
  function updateTimerText() {
    const el = document.getElementById("timerText");
    const wrap = document.getElementById("timer");
    if (!el || !state.exam) return;
    const left = Math.max(0, state.exam.endsAt - Date.now());
    el.textContent = fmtTime(left);
    if (wrap) wrap.classList.toggle("warn", left <= 5 * 60 * 1000);
  }
  function startTimer() {
    if (timerId) clearInterval(timerId);
    updateTimerText();
    timerId = setInterval(() => {
      if (state.view !== "exam" || !state.exam) {
        clearInterval(timerId); timerId = null; return;
      }
      updateTimerText();
      if (Date.now() >= state.exam.endsAt && !state.exam.submitted) finishExam("timeout");
    }, 500);
  }
  function stopTimer() {
    if (timerId) { clearInterval(timerId); timerId = null; }
  }

  /* ---------------- 评分 ---------------- */
  function finishExam(reason) {
    const e = state.exam;
    if (!e || e.submitted || state.view !== "exam") return;
    e.submitted = true;
    stopTimer();
    const items = e.paper.items;
    const partMap = new Map();
    let correct = 0, earned = 0, max = 0, unanswered = 0;
    items.forEach((it) => {
      const q = it.q;
      const ans = e.answers[q.id] || [];
      const ok = sameAnswer(ans, q.answer);
      const pts = it.section === "multiple" ? 2 : 1;
      max += pts;
      if (!ans.length) unanswered += 1;
      if (ok) { correct += 1; earned += pts; }
      const pid = q.part;
      if (!partMap.has(pid)) partMap.set(pid, { part: pid, total: 0, correct: 0, earned: 0, max: 0 });
      const ps = partMap.get(pid);
      ps.total += 1; ps.max += pts;
      if (ok) { ps.correct += 1; ps.earned += pts; }
    });
    const total = items.length;
    const score = max > 0 ? Math.round((earned / max) * 1000) / 10 : 0;
    const result = {
      paper: e.paper,
      answers: e.answers,
      flags: e.flags,
      config: e.config,
      startedAt: e.startedAt,
      finishedAt: Date.now(),
      durationUsed: Math.max(1, Math.round((Date.now() - e.startedAt) / 1000)),
      total, correct, unanswered,
      wrong: total - correct - unanswered,
      earned, max, score,
      partStats: [...partMap.values()].sort((a, b) => a.part - b.part),
      reason: reason || "manual"
    };
    state.result = result;
    state.exam = null;
    state.view = "result";
    state.ui.palette = false;
    state.ui.confirm = false;
    clearSaved();
    const record = {
      id: Date.now(),
      date: new Date().toISOString(),
      score,
      correct,
      total,
      durationUsed: result.durationUsed,
      config: { ...e.config },
      caseGroups: e.paper.caseGroups
    };
    state.history.unshift(record);
    state.history = state.history.slice(0, 8);
    writeHistory();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (reason === "timeout") toast("考试时间到，已自动交卷");
  }

  /* ---------------- 通用渲染片段 ---------------- */
  function partBadge(pid) {
    const p = partById(pid);
    return `<span class="badge badge-part" style="${partStyle(pid)}"><i class="badge-dot"></i>${esc(p.short || p.name)}</span>`;
  }
  function typeBadge(type) {
    return type === "multiple"
      ? `<span class="badge badge-multiple">多选</span>`
      : `<span class="badge badge-single">单选</span>`;
  }
  function diffBadge(d) {
    return `<span class="badge ${d >= 3 ? "badge-hard" : ""}">${difficultyLabel(d)}</span>`;
  }
  function mediaHTML(q, compact) {
    const imgs = q.images || [];
    if (!imgs.length) return "";
    return `<div class="q-media ${compact ? "compact" : ""}">
      <div class="q-media-head">${icon("chart")} 图表材料${imgs.length > 1 ? ` · 共 ${imgs.length} 张` : ""}<span>点击图片可放大查看</span></div>
      <div class="q-media-grid">
        ${imgs.map((src, i) => `<button type="button" class="q-media-item" data-action="zoom-image" data-src="${esc(src)}" aria-label="放大查看图表 ${i + 1}"><img src="${esc(src)}" alt="题目图表 ${i + 1}" loading="lazy"></button>`).join("")}
      </div>
    </div>`;
  }
  function openLightbox(src) {
    const d = document.createElement("div");
    d.className = "lightbox";
    d.innerHTML = `<button type="button" class="lightbox-close" aria-label="关闭">${icon("close")}</button><img src="${esc(src)}" alt="图表放大图">`;
    d.addEventListener("click", (ev) => {
      if (ev.target === d || ev.target.closest(".lightbox-close")) {
        d.remove();
        document.body.style.overflow = "";
      }
    });
    document.body.style.overflow = "hidden";
    document.body.appendChild(d);
  }
  function optionList(q, selected, action, review) {    return `<div class="options">${q.options.map((opt, i) => {
      const on = selected.includes(i);
      let cls = "option";
      if (on) cls += " selected";
      if (q.type === "multiple") cls += " is-multi";
      if (review) {
        if (q.answer.includes(i)) cls += " review-correct";
        if (on && !q.answer.includes(i)) cls += " review-wrong";
      }
      return `<button type="button" class="${cls}" data-action="${action}" data-index="${i}" ${review ? "disabled" : ""}>
        <span class="option-key">${letters[i]}</span>
        <span class="option-text">${fmt(opt)}</span>
      </button>`;
    }).join("")}</div>`;
  }

  /* ---------------- 首页 ---------------- */
  function homeHTML() {
    const s = BANK.stats;
    const topParts = [...BANK.parts].sort((a, b) => b.weight - a.weight).slice(0, 5);
    const visibleParts = BANK.parts.filter((p) => (s.byPart[p.id] && s.byPart[p.id].total) > 0);
    const emptyParts = BANK.parts.filter((p) => !(s.byPart[p.id] && s.byPart[p.id].total));
    const standard = BANK.meta.presets.find((p) => p.id === "standard") || BANK.meta.presets[0];
    const stdTotal = standard.single + standard.multiple + standard.caseGroups * CASE_Q;
    const saved = state.saved;
    return `
    <header class="site-head">
      <div class="wrap site-head-inner">
        <button class="brand" data-action="home" aria-label="返回首页">
          <span class="logo-mark">CDA</span>
          <span><span class="brand-name">CDA Level I</span><br><span class="brand-sub">Exam Studio</span></span>
        </button>
        <nav class="head-nav">
          <button class="nav-link" data-action="scroll" data-target="exam-config">模拟考试</button>
          <button class="nav-link" data-action="scroll" data-target="modules">知识模块</button>
          <button class="nav-link" data-action="browse">题库浏览</button>
        </nav>
        <div class="head-actions">
          <span class="head-count">${icon("database")} 题库 <strong>${s.total}</strong> 题</span>
          <button class="btn btn-ghost btn-sm" data-action="browse">${icon("book")} 题库浏览</button>
        </div>
      </div>
    </header>

    <section class="hero">
      <div class="wrap hero-inner">
        <div>
          <div class="eyebrow">CDA LEVEL I · 2025 考试大纲</div>
          <h1>把考纲变成<br><span class="accent">可练习的每一道题</span></h1>
          <p class="hero-sub">基于 3 套 CDA LEVEL I 模拟题整理而成的随机组卷平台。按 13 个知识模块组织，保留原题中的图表、表格与 E-R 图材料；每次开考都从 ${s.total} 道题中重新抽题。</p>
          <div class="hero-actions">
            <button class="btn btn-primary btn-lg" data-action="scroll" data-target="exam-config">${icon("play")} 开始模拟考试</button>
            <button class="btn btn-ghost btn-lg" data-action="browse">${icon("book")} 浏览题库</button>
          </div>
          <div class="hero-note">
            <span>${icon("check")} 按大纲权重抽题</span>
            <span>${icon("check")} 自动评分与解析</span>
            <span>${icon("check")} 进度本地保存</span>
          </div>
        </div>
        <aside class="hero-panel" aria-label="题库概览">
          <div class="hero-panel-title"><span>题库概览 / QUESTION BANK</span><span class="live-dot"></span></div>
          <div class="hero-metrics">
            <div class="hero-metric"><strong>${s.total}</strong><span>题库总题量</span></div>
            <div class="hero-metric"><strong>${visibleParts.length}</strong><span>有题模块 / 13</span></div>
            <div class="hero-metric"><strong>${s.sourceCount || 3}</strong><span>套模拟题</span></div>
            <div class="hero-metric"><strong>${stdTotal}</strong><span>标准卷题量</span></div>
          </div>
          <div class="hero-weight">
            <div class="hero-weight-label"><span>考纲权重分布</span><span>合计 100%</span></div>
            <div class="weight-strip">
              ${BANK.parts.map((p) => `<i style="flex:${p.weight};background:${p.color}" title="${esc(p.name)} ${p.weight}%"></i>`).join("")}
            </div>
            <div class="hero-weight-legend">
              ${topParts.map((p) => `<span><b style="background:${p.color}"></b>${esc(p.short)} ${p.weight}%</span>`).join("")}
            </div>
          </div>
        </aside>
      </div>
    </section>

    <main class="home-main">
      <div class="wrap">
        ${saved ? `<div class="card" style="padding:16px 20px;margin-bottom:22px;display:flex;align-items:center;gap:16px;flex-wrap:wrap;border-color:#bfdbfe;background:linear-gradient(90deg,#eff6ff,#fff)">
          <div class="stat-icon blue" style="flex:none">${icon("clock")}</div>
          <div style="flex:1;min-width:200px"><div style="font-weight:800;font-size:14px">检测到未完成的考试</div><div class="small muted" style="margin-top:2px">开始于 ${fmtDate(new Date(saved.startedAt).toISOString())}，剩余 ${fmtTime(saved.endsAt - Date.now())}，作答进度已保存。</div></div>
          <div style="display:flex;gap:8px"><button class="btn btn-primary btn-sm" data-action="resume">继续考试</button><button class="btn btn-ghost btn-sm" data-action="discard-saved">放弃</button></div>
        </div>` : ""}

        <section class="section" id="exam-config">
          <div class="sec-head">
            <div><div class="sec-kicker">Mock Exam</div><h2 class="sec-title">选择一套模拟卷</h2><p class="sec-desc">系统会按大纲权重从各知识模块抽题；题目与选项顺序每次重新生成。</p></div>
          </div>
          <div class="preset-grid">
            ${BANK.meta.presets.map((p) => {
              const total = p.single + p.multiple + p.caseGroups * CASE_Q;
              return `<button class="preset-card ${state.preset === p.id ? "active" : ""}" data-action="preset" data-preset="${p.id}">
                <div class="preset-top">
                  <span class="preset-icon">${icon(p.icon)}</span>
                  <span class="preset-check">${state.preset === p.id ? icon("check") : ""}</span>
                </div>
                <div class="preset-name">${esc(p.name)}</div>
                <div class="preset-desc">${esc(p.desc)}</div>
                <div class="preset-meta"><span>${total} 题</span><span>${p.duration} 分钟</span><span>${p.single} 单选</span><span>${p.multiple} 多选</span>${p.caseGroups ? `<span>${p.caseGroups} 组案例</span>` : ""}</div>
              </button>`;
            }).join("")}
          </div>

          <div class="card config-card">
            <div class="config-grid ${s.caseGroups ? "" : "three"}">
              <div class="field"><label>单选题 <em>1 分/题</em></label><div class="input-wrap"><input type="number" min="0" max="${s.single}" step="1" value="${state.config.single}" data-config="single" aria-label="单选题数量"><span class="input-suffix">题</span></div></div>
              <div class="field"><label>多选题 <em>2 分/题</em></label><div class="input-wrap"><input type="number" min="0" max="${s.multiple}" step="1" value="${state.config.multiple}" data-config="multiple" aria-label="多选题数量"><span class="input-suffix">题</span></div></div>
              ${s.caseGroups ? `<div class="field"><label>案例组 <em>每组 ${CASE_Q} 题</em></label><div class="input-wrap"><input type="number" min="0" max="${s.caseGroups}" step="1" value="${state.config.caseGroups}" data-config="caseGroups" aria-label="案例组数量"><span class="input-suffix">组</span></div></div>` : ""}
              <div class="field"><label>考试时长 <em>10–240</em></label><div class="input-wrap"><input type="number" min="10" max="240" step="5" value="${state.config.duration}" data-config="duration" aria-label="考试时长"><span class="input-suffix">分钟</span></div></div>
            </div>
            <div class="config-foot">
              <div class="config-note">${icon("info")}<span>抽题会优先覆盖有题模块，并按大纲占比分配题量。标准模拟卷共 ${stdTotal} 题，满分 100 分，60 分及格。每次考试的题目与顺序都会重新生成。</span></div>
              <div class="start-block">
                <div class="start-summary" id="startSummary">${summaryHTML()}</div>
                <button class="btn btn-primary btn-lg" data-action="start">开始考试 ${icon("arrowRight")}</button>
              </div>
            </div>
          </div>
        </section>

        <section class="section" id="modules">
          <div class="sec-head">
            <div><div class="sec-kicker">Syllabus Map</div><h2 class="sec-title">知识模块</h2><p class="sec-desc">当前题库覆盖 ${visibleParts.length} 个有题模块${emptyParts.length ? `；${emptyParts.map(p => p.name).join("、")}暂未涉及` : ""}。点击模块可浏览该模块全部题目与解析。</p></div>
            <button class="btn btn-ghost btn-sm" data-action="browse">${icon("layers")} 全部题目</button>
          </div>
          <div class="module-grid">
            ${visibleParts.map((p) => {
              const c = s.byPart[p.id] || { total: 0, single: 0, multiple: 0, case: 0 };
              return `<button class="module-card" style="${partStyle(p.id)}" data-action="goto-part" data-part="${p.id}">
                <span class="module-dot"></span>
                <span class="module-info"><span class="module-name">${esc(p.name)}</span><span class="module-meta">${c.total} 题 · 单选 ${c.single} / 多选 ${c.multiple}${c.case ? ` / 案例 ${c.case}` : ""}</span></span>
                <span class="module-weight">${p.weight}%</span>
              </button>`;
            }).join("")}
          </div>
        </section>

        <section class="section">
          <div class="sec-head">
            <div><div class="sec-kicker">History</div><h2 class="sec-title">最近练习</h2><p class="sec-desc">成绩保存在当前浏览器中，不会上传任何数据。</p></div>
          </div>
          <div class="card history-card">
            ${state.history.length ? state.history.slice(0, 5).map((h) => `<div class="history-item">
              <div class="history-score ${h.score < PASS ? "fail" : ""}">${h.score}</div>
              <div class="history-main"><div class="history-title">${h.config.single} 单选 · ${h.config.multiple} 多选${(h.caseGroups || h.config.caseGroups) ? ` · ${h.caseGroups || h.config.caseGroups} 组案例` : ""}</div><div class="history-meta">${fmtDate(h.date)} · 正确 ${h.correct}/${h.total} · 用时 ${Math.floor(h.durationUsed / 60)} 分 ${h.durationUsed % 60} 秒</div></div>
              <span class="badge ${h.score >= PASS ? "badge-single" : "badge-hard"}">${h.score >= PASS ? "通过" : "未通过"}</span>
            </div>`).join("") : `<div class="history-empty">还没有练习记录，选择一套试卷开始吧。</div>`}
          </div>
        </section>
      </div>
    </main>

    <footer class="site-foot"><div class="wrap site-foot-inner"><span>CDA Level I 模拟考试平台 · 题库由 3 套 CDA LEVEL I 模拟题 PDF 导入</span><span>仅供学习练习，不代表官方考试题目</span></div></footer>`;
  }

  function summaryHTML() {
    const c = state.config;
    const single = parseInt(c.single, 10) || 0;
    const multiple = parseInt(c.multiple, 10) || 0;
    const groups = parseInt(c.caseGroups, 10) || 0;
    const total = single + multiple + groups * CASE_Q;
    const max = single + multiple * 2 + groups * CASE_Q;
    return `<strong>${total} 题 · ${c.duration || 0} 分钟</strong>满分 ${max} 分（按百分比折算）`;
  }
  function updateSummary() {
    const el = document.getElementById("startSummary");
    if (el) el.innerHTML = summaryHTML();
  }

  /* ---------------- 考试页 ---------------- */
  function currentItem() {
    return state.exam && state.exam.paper.items[state.exam.current];
  }
  function isAnswered(qid) {
    return !!(state.exam && state.exam.answers[qid] && state.exam.answers[qid].length);
  }
  function answeredCount() {
    if (!state.exam) return 0;
    return Object.keys(state.exam.answers).filter((k) => state.exam.answers[k] && state.exam.answers[k].length).length;
  }
  function sectionMeta(section) {
    if (section === "single") return { no: "01", title: "第一部分 · 单项选择题", desc: "每题 1 分" };
    if (section === "multiple") return { no: "02", title: "第二部分 · 多项选择题", desc: "每题 2 分，少选、错选不得分" };
    return { no: "03", title: "第三部分 · 案例材料题", desc: "每组材料 4 题，每题 1 分" };
  }
  function isSectionStart(index) {
    const items = state.exam.paper.items;
    if (index === 0) return true;
    const prev = items[index - 1], cur = items[index];
    if (prev.section !== cur.section) return true;
    if (cur.section === "case" && prev.case && cur.case && prev.case.id !== cur.case.id) return true;
    return false;
  }
  function caseOpen(caseId) {
    return state.ui.material[caseId] !== false;
  }
  function examHTML() {
    const e = state.exam;
    const item = currentItem();
    const idx = e.current;
    const total = e.paper.items.length;
    const q = item.q;
    const selected = e.answers[q.id] || [];
    const flagged = e.flags.includes(q.id);
    const sm = sectionMeta(item.section);
    const showBanner = isSectionStart(idx);
    const answered = answeredCount();
    const isLast = idx === total - 1;

    return `
    <div class="exam-shell">
      <header class="exam-top">
        <div class="exam-top-inner">
          <div class="exam-brand"><span class="logo-mark">CDA</span><span class="exam-brand-text">CDA Level I 模拟考试</span></div>
          <div class="exam-top-mid">
            <div class="timer" id="timer">${icon("clock")}<span id="timerText">${fmtTime(Math.max(0, e.endsAt - Date.now()))}</span></div>
            <div class="exam-progress-text">已答 <strong id="answeredCount">${answered}</strong> / ${total}</div>
          </div>
          <div class="exam-top-actions">
            <button class="btn btn-ghost btn-sm" data-action="palette-open">${icon("grid")} 答题卡</button>
            <button class="btn btn-dark btn-submit" data-action="submit">交卷</button>
          </div>
        </div>
      </header>

      <main class="exam-main">
        <div class="exam-content">
          ${showBanner ? `<div class="section-banner"><span class="num">${sm.no}</span><b>${sm.title}</b><span class="line"></span><span>${sm.desc}</span></div>` : ""}
          ${item.section === "case" ? caseHTML(item.case) : ""}
          <section class="card q-card">
            <div class="q-head">
              <div class="q-head-left">
                <span class="q-index">第 ${idx + 1} / ${total} 题</span>
                <div class="q-badges">${typeBadge(q.type)}${partBadge(q.part)}${diffBadge(q.difficulty)}</div>
              </div>
              <button class="q-flag ${flagged ? "active" : ""}" data-action="flag">${icon("flag")} ${flagged ? "已标记" : "标记"}</button>
            </div>
            <div class="q-stem">${fmt(q.stem)}</div>
            ${mediaHTML(q)}
            ${q.type === "multiple" ? `<div class="q-hint">${icon("info")} 多选题：请选择所有正确选项，少选、错选均不得分。</div>` : ""}
            ${optionList(q, selected, "option", false)}
            <div class="qnav">
              <div class="qnav-left">
                <button class="btn btn-ghost" data-action="prev" ${idx === 0 ? "disabled" : ""}>${icon("arrowLeft")} 上一题</button>
              </div>
              <span class="qnav-mid">${answered} / ${total} 已作答</span>
              <div class="qnav-right">
                ${isLast
                  ? `<button class="btn btn-primary" data-action="submit">检查并交卷 ${icon("check")}</button>`
                  : `<button class="btn btn-primary" data-action="next">下一题 ${icon("arrowRight")}</button>`}
              </div>
            </div>
          </section>
        </div>

        <aside class="palette">${paletteHTML()}</aside>
      </main>

      <button class="palette-fab" data-action="palette-open">${icon("grid")} 答题卡</button>
      ${state.ui.palette ? `<div class="palette-overlay" data-action="palette-close"><div class="palette-drawer" data-action="modal">${paletteHTML()}</div></div>` : ""}
      ${state.ui.confirm ? confirmHTML(answered, total) : ""}
    </div>`;
  }
  function caseHTML(c) {
    const open = caseOpen(c.id);
    return `<div class="case-card">
      <div class="case-top">
        <span class="case-label">案例材料</span>
        <span class="case-title">${esc(c.title)}</span>
        <button class="case-toggle ${open ? "open" : ""}" data-action="toggle-case" data-case="${c.id}">${open ? "收起" : "展开"} ${icon("chevronDown")}</button>
      </div>
      <div class="case-material ${open ? "" : "collapsed"}">${fmt(c.material)}</div>
      ${open ? "" : `<div class="case-collapsed">${icon("info")} 材料已收起，点击右上角“展开”查看完整案例。</div>`}
    </div>`;
  }
  function paletteHTML() {
    const e = state.exam;
    if (!e) return "";
    const items = e.paper.items;
    const groups = [
      { label: "单项选择题", section: "single" },
      { label: "多项选择题", section: "multiple" },
      { label: "案例材料题", section: "case" }
    ];
    const answered = answeredCount();
    return `<div class="palette-card card">
      <div class="palette-head"><span class="palette-title">答题卡</span><span class="palette-count"><strong>${answered}</strong> / ${items.length}</span></div>
      <div class="palette-progress"><i style="width:${items.length ? Math.round(answered / items.length * 100) : 0}%"></i></div>
      ${groups.map((g) => {
        const idxs = items.map((it, i) => it.section === g.section ? i : -1).filter((i) => i >= 0);
        if (!idxs.length) return "";
        return `<div class="palette-section"><div class="palette-label"><span>${g.label}</span><span>${idxs.length} 题</span></div><div class="palette-grid">
          ${idxs.map((i) => {
            const it = items[i];
            const cls = ["palette-btn"];
            if (isAnswered(it.q.id)) cls.push("answered");
            if (i === e.current) cls.push("current");
            if (e.flags.includes(it.q.id)) cls.push("flagged");
            if (it.section === "case") cls.push("case");
            return `<button class="${cls.join(" ")}" data-action="goto" data-index="${i}" title="第 ${i + 1} 题 · ${esc(it.q.topic || "")}">${i + 1}</button>`;
          }).join("")}
        </div></div>`;
      }).join("")}
      <div class="palette-legend">
        <span><i class="legend-dot answered"></i>已答</span>
        <span><i class="legend-dot current"></i>当前</span>
        <span><i class="legend-dot flagged"></i>标记</span>
        <span><i class="legend-dot"></i>未答</span>
      </div>
      <div class="palette-foot"><button class="btn btn-dark" data-action="submit">${icon("check")} 交卷并查看成绩</button><div class="palette-tip">交卷后将立即评分并显示解析</div></div>
    </div>`;
  }
  function confirmHTML(answered, total) {
    const flagged = state.exam ? state.exam.flags.length : 0;
    return `<div class="modal-backdrop" data-action="cancel-submit">
      <div class="modal" data-action="modal" role="dialog" aria-modal="true" aria-labelledby="confirmTitle">
        <div class="modal-icon">${icon("alert")}</div>
        <h3 id="confirmTitle">确认交卷？</h3>
        <p>交卷后将立即评分，不能再修改答案。请确认已完成所有题目。</p>
        <div class="modal-stats">
          <div class="modal-stat"><strong>${answered}</strong><span>已作答</span></div>
          <div class="modal-stat"><strong>${total - answered}</strong><span>未作答</span></div>
          <div class="modal-stat"><strong>${flagged}</strong><span>已标记</span></div>
        </div>
        <div class="modal-actions"><button class="btn btn-ghost" data-action="cancel-submit">继续答题</button><button class="btn btn-primary" data-action="confirm-submit">确认交卷</button></div>
      </div>
    </div>`;
  }

  /* ---------------- 成绩报告 ---------------- */
  function resultHTML() {
    const r = state.result;
    if (!r) return homeHTML();
    const passed = r.score >= PASS;
    const C = 2 * Math.PI * 68;
    const offset = C * (1 - clamp(r.score, 0, 100) / 100);
    const accuracy = r.total ? Math.round(r.correct / r.total * 100) : 0;
    const mins = Math.floor(r.durationUsed / 60);
    const secs = r.durationUsed % 60;
    const filters = [
      { id: "all", label: `全部 ${r.total}` },
      { id: "wrong", label: `错题/未答 ${r.total - r.correct}` },
      { id: "flagged", label: `标记 ${r.flags.length}` }
    ];
    const filtered = r.paper.items.filter((it) => {
      if (state.ui.reviewFilter === "wrong") return !sameAnswer(r.answers[it.q.id] || [], it.q.answer);
      if (state.ui.reviewFilter === "flagged") return r.flags.includes(it.q.id);
      return true;
    });
    return `
    <header class="site-head">
      <div class="wrap site-head-inner">
        <button class="brand" data-action="home"><span class="logo-mark">CDA</span><span><span class="brand-name">CDA Level I</span><br><span class="brand-sub">Exam Studio</span></span></button>
        <div class="head-actions"><button class="btn btn-ghost btn-sm" data-action="home">${icon("home")} 返回首页</button></div>
      </div>
    </header>
    <main class="result-main">
      <div class="result-top">
        <div><div class="eyebrow" style="color:#1d4ed8">Exam Report</div><h1 class="result-title">考试报告</h1><p class="result-sub">${r.paper.singleCount} 单选 · ${r.paper.multipleCount} 多选${r.paper.caseGroups ? ` · ${r.paper.caseGroups} 组案例` : ""} · 用时 ${mins} 分 ${secs} 秒${r.reason === "timeout" ? " · 超时自动交卷" : ""}</p></div>
        <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn btn-ghost btn-sm" data-action="new-exam">${icon("refresh")} 重新选卷</button><button class="btn btn-primary btn-sm" data-action="retry">${icon("play")} 同配置再来一套</button></div>
      </div>

      <section class="card result-hero">
        <div class="score-panel">
          <div class="score-ring">
            <svg viewBox="0 0 160 160">
              <defs><linearGradient id="scoreGradient" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#60a5fa"/><stop offset="100%" stop-color="#5eead4"/></linearGradient></defs>
              <circle class="track" cx="80" cy="80" r="68"></circle>
              <circle class="bar" cx="80" cy="80" r="68" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}"></circle>
            </svg>
            <div class="score-center"><div class="score-value">${r.score}<small>分</small></div><div class="score-label">百分制得分</div></div>
          </div>
          <div class="score-status ${passed ? "" : "fail"}">${icon(passed ? "award" : "alert")} ${passed ? "达到及格线" : "未达到及格线"}</div>
          <div class="tiny" style="color:#94a3b8;margin-top:8px">及格线 ${PASS} 分 · 得分 ${r.earned} / ${r.max}</div>
        </div>
        <div class="result-stats">
          <div class="stat-box"><div class="stat-icon green">${icon("check")}</div><div><div class="stat-val">${r.correct}<small>题</small></div><div class="stat-label">答对</div></div></div>
          <div class="stat-box"><div class="stat-icon red">${icon("x")}</div><div><div class="stat-val">${r.wrong}<small>题</small></div><div class="stat-label">答错</div></div></div>
          <div class="stat-box"><div class="stat-icon amber">${icon("flag")}</div><div><div class="stat-val">${r.unanswered}<small>题</small></div><div class="stat-label">未作答</div></div></div>
          <div class="stat-box"><div class="stat-icon blue">${icon("target")}</div><div><div class="stat-val">${accuracy}<small>%</small></div><div class="stat-label">整体正确率</div></div></div>
        </div>
      </section>

      <div class="result-body">
        <section class="card part-card">
          <div class="card-title">模块得分分布 <span>按知识模块</span></div>
          <div class="part-bars">
            ${r.partStats.map((ps) => {
              const p = partById(ps.part);
              const pct = ps.total ? Math.round(ps.correct / ps.total * 100) : 0;
              return `<div class="part-row" style="${partStyle(ps.part)}">
                <div class="part-row-top"><span class="part-row-name">${esc(p.name)}</span><span class="part-row-num">${ps.correct}/${ps.total} · ${pct}%</span></div>
                <div class="bar-track"><div class="bar-fill" style="width:${pct}%;background:${p.color}"></div></div>
              </div>`;
            }).join("")}
          </div>
        </section>

        <section class="card review-card">
          <div class="review-head-bar">
            <div class="card-title">逐题解析</div>
            <div class="filter-chips">${filters.map((f) => `<button class="chip ${state.ui.reviewFilter === f.id ? "active" : ""}" data-action="review-filter" data-filter="${f.id}">${f.label}</button>`).join("")}</div>
          </div>
          <div class="review-list">
            ${filtered.length ? filtered.map((it) => reviewItemHTML(it, r)).join("") : `<div class="review-empty">当前筛选条件下没有题目。</div>`}
          </div>
        </section>
      </div>

      <div class="result-actions">
        <button class="btn btn-ghost" data-action="home">${icon("home")} 返回首页</button>
        <button class="btn btn-ghost" data-action="new-exam">${icon("layers")} 重新选卷</button>
        <button class="btn btn-primary" data-action="retry">${icon("refresh")} 同配置再来一套</button>
      </div>
    </main>`;
  }
  function reviewItemHTML(it, r) {
    const q = it.q;
    const ans = r.answers[q.id] || [];
    const ok = sameAnswer(ans, q.answer);
    const status = ok ? "ok" : (ans.length ? "bad" : "miss");
    const statusIcon = ok ? "check" : (ans.length ? "x" : "flag");
    const statusText = ok ? "正确" : (ans.length ? "错误" : "未作答");
    return `<div class="review-item">
      <div class="review-item-head">
        <span class="review-status ${status}">${icon(statusIcon)}</span>
        ${typeBadge(q.type)}${partBadge(q.part)}
        ${it.section === "case" ? `<span class="badge badge-case">案例 · ${esc(it.case.title)}</span>` : ""}
        <span class="badge">${statusText}</span>
      </div>
      <div class="review-q">${fmt(q.stem)}</div>
      ${mediaHTML(q, true)}
      <div class="review-options">${q.options.map((opt, i) => {
        let cls = "review-opt";
        if (q.answer.includes(i)) cls += " correct";
        else if (ans.includes(i)) cls += " wrong";
        return `<div class="${cls}"><span class="k">${letters[i]}</span><span>${fmt(opt)}</span></div>`;
      }).join("")}</div>
      <div class="answer-line"><span>你的答案：<b class="${ok ? "ok" : "bad"}">${answerText(q, ans)}</b></span><span>正确答案：<b class="ok">${answerText(q, q.answer)}</b></span></div>
      <div class="explain"><b>解析：</b>${fmt(q.explanation)}</div>
    </div>`;
  }

  /* ---------------- 题库浏览 ---------------- */
  function browsePool() {
    const caseQs = BANK.cases.flatMap((c) => c.questions.map((q) => ({ ...q, case: c })));
    return [...BANK.questions, ...caseQs];
  }
  function browseFiltered() {
    const q = state.browse.q.trim().toLowerCase();
    return browsePool().filter((item) => {
      if (state.browse.part !== "all" && item.part !== Number(state.browse.part)) return false;
      if (state.browse.type !== "all" && item.type !== state.browse.type) return false;
      if (!q) return true;
      const hay = [item.stem, item.topic, item.explanation, ...(item.options || [])].join(" ").toLowerCase();
      return hay.includes(q);
    }).sort((a, b) => a.part - b.part || String(a.id).localeCompare(String(b.id)));
  }
  function browseHTML() {
    const all = browseFiltered();
    const shown = all.slice(0, state.browse.limit);
    return `
    <header class="site-head">
      <div class="wrap site-head-inner">
        <button class="brand" data-action="home"><span class="logo-mark">CDA</span><span><span class="brand-name">CDA Level I</span><br><span class="brand-sub">Question Bank</span></span></button>
        <div class="head-actions"><button class="btn btn-ghost btn-sm" data-action="home">${icon("home")} 返回首页</button></div>
      </div>
    </header>
    <main class="browse-main">
      <div class="browse-top">
        <div><div class="eyebrow" style="color:#1d4ed8">Question Bank</div><h1 class="result-title">题库浏览</h1><p class="result-sub">共 ${BANK.stats.total} 题，可筛选模块、题型并搜索关键词；答案默认隐藏，点击“查看答案”展开。</p></div>
      </div>
      <div class="card browse-toolbar">
        <div class="search-box">${icon("search")}<input id="browseSearch" type="search" placeholder="搜索题干、选项、解析或知识点…" value="${esc(state.browse.q)}" aria-label="搜索题库"></div>
        <select id="browsePart" aria-label="按模块筛选">
          <option value="all">全部模块</option>
          ${BANK.parts.map((p) => `<option value="${p.id}" ${String(state.browse.part) === String(p.id) ? "selected" : ""}>${p.id}. ${esc(p.name)}</option>`).join("")}
        </select>
        <div class="filter-chips">
          <button class="chip ${state.browse.type === "all" ? "active" : ""}" data-action="browse-type" data-type="all">全部</button>
          <button class="chip ${state.browse.type === "single" ? "active" : ""}" data-action="browse-type" data-type="single">单选</button>
          <button class="chip ${state.browse.type === "multiple" ? "active" : ""}" data-action="browse-type" data-type="multiple">多选</button>
        </div>
      </div>
      <div class="browse-count" id="browseCount">共 ${all.length} 题${state.browse.q ? `，匹配“${esc(state.browse.q)}”` : ""}</div>
      <div class="browse-list" id="browseList">
        ${shown.length ? shown.map(browseCardHTML).join("") : `<div class="card empty"><div class="empty-icon">${icon("search")}</div><h3>没有找到匹配的题目</h3><p>试试更换关键词或筛选条件。</p></div>`}
      </div>
      ${all.length > shown.length ? `<div class="load-more"><button class="btn btn-ghost" data-action="load-more">加载更多（剩余 ${all.length - shown.length} 题）</button></div>` : ""}
    </main>`;
  }
  function browseCardHTML(q) {
    const open = state.browse.open.has(q.id);
    return `<article class="card browse-card">
      <div class="browse-head">${typeBadge(q.type)}${partBadge(q.part)}<span class="badge">${difficultyLabel(q.difficulty)}</span>${q.case ? `<span class="badge badge-case">案例 · ${esc(q.case.title)}</span>` : ""}<span class="badge">${esc(q.topic || "")}</span></div>
      <div class="browse-q">${fmt(q.stem)}</div>
      ${mediaHTML(q, true)}
      <div class="browse-options">${q.options.map((opt, i) => `<div class="browse-option ${open && q.answer.includes(i) ? "correct" : ""}"><span class="k">${letters[i]}</span><span>${fmt(opt)}</span></div>`).join("")}</div>
      <div class="browse-reveal"><button class="btn btn-soft btn-sm" data-action="browse-reveal" data-id="${q.id}">${open ? icon("eyeOff") + " 收起答案" : icon("eye") + " 查看答案"}</button></div>
      ${open ? `<div class="browse-answer"><b>正确答案：</b>${answerText(q, q.answer)}<br><b>解析：</b>${fmt(q.explanation)}${q.case ? `<br><b>案例材料：</b>${fmt(q.case.material)}` : ""}</div>` : ""}
    </article>`;
  }

  /* ---------------- 事件 ---------------- */
  function render() {
    if (state.view === "home") APP.innerHTML = homeHTML();
    else if (state.view === "exam") {
      if (!state.exam) { state.view = "home"; return render(); }
      APP.innerHTML = examHTML();
    } else if (state.view === "result") APP.innerHTML = resultHTML();
    else if (state.view === "browse") APP.innerHTML = browseHTML();
    if (state.view !== "exam") stopTimer();
    if (state.view === "exam") updateTimerText();
  }

  function goIndex(i) {
    if (!state.exam) return;
    const total = state.exam.paper.items.length;
    state.exam.current = clamp(i, 0, total - 1);
    state.ui.palette = false;
    saveExam();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function chooseOption(i) {
    const e = state.exam;
    if (!e) return;
    const q = currentItem().q;
    if (i < 0 || i >= q.options.length) return;
    let arr = e.answers[q.id] ? e.answers[q.id].slice() : [];
    if (q.type === "single") arr = [i];
    else arr = arr.includes(i) ? arr.filter((x) => x !== i) : [...arr, i].sort((a, b) => a - b);
    e.answers[q.id] = arr;
    saveExam();
    const y = window.scrollY;
    render();
    window.scrollTo(0, y);
  }
  function startExam() {
    const c = readConfig();
    if (!c) return;
    const paper = buildPaper(c);
    if (!paper.items.length) { toast("没有抽到题目，请调整配置"); return; }
    state.exam = {
      paper,
      answers: {},
      flags: [],
      current: 0,
      startedAt: Date.now(),
      endsAt: Date.now() + c.duration * 60 * 1000,
      config: c,
      submitted: false
    };
    state.view = "exam";
    state.ui = { palette: false, confirm: false, reviewFilter: "all", material: {} };
    saveExam();
    render();
    startTimer();
    window.scrollTo(0, 0);
  }
  function resumeExam() {
    if (!state.saved) return;
    if (state.saved.endsAt <= Date.now()) { clearSaved(); toast("该场考试已超时"); render(); return; }
    state.exam = { ...state.saved, submitted: false };
    state.saved = null;
    state.view = "exam";
    state.ui = { palette: false, confirm: false, reviewFilter: "all", material: {} };
    render();
    startTimer();
  }
  function toast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.remove("show"), 2200);
  }

  APP.addEventListener("click", (ev) => {
    const el = ev.target.closest("[data-action]");
    if (!el) return;
    const action = el.dataset.action;
    if (action === "modal") return;
    switch (action) {
      case "home":
        state.view = "home"; state.result = null; state.exam = null; stopTimer(); render(); window.scrollTo(0, 0); break;
      case "scroll": {
        const target = document.getElementById(el.dataset.target);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
        break;
      }
      case "browse":
        state.view = "browse"; state.browse.part = "all"; state.browse.type = "all"; state.browse.q = ""; state.browse.limit = 20; render(); window.scrollTo(0, 0); break;
      case "goto-part":
        state.view = "browse"; state.browse.part = Number(el.dataset.part); state.browse.type = "all"; state.browse.q = ""; state.browse.limit = 20; render(); window.scrollTo(0, 0); break;
      case "preset": {
        const p = BANK.meta.presets.find((x) => x.id === el.dataset.preset);
        if (!p) break;
        state.preset = p.id;
        state.config = { single: p.single, multiple: p.multiple, caseGroups: p.caseGroups, duration: p.duration };
        render();
        break;
      }
      case "start":
        startExam(); break;
      case "resume":
        resumeExam(); break;
      case "discard-saved":
        clearSaved(); render(); toast("已放弃上次考试"); break;
      case "option": {
        const i = Number(el.dataset.index);
        chooseOption(i);
        break;
      }
      case "prev":
        if (state.exam) goIndex(state.exam.current - 1);
        break;
      case "next":
        if (state.exam) goIndex(state.exam.current + 1);
        break;
      case "flag": {
        if (!state.exam) break;
        const id = currentItem().q.id;
        state.exam.flags = state.exam.flags.includes(id) ? state.exam.flags.filter((x) => x !== id) : [...state.exam.flags, id];
        saveExam(); render();
        break;
      }
      case "goto":
        goIndex(Number(el.dataset.index)); break;
      case "toggle-case": {
        const id = el.dataset.case;
        state.ui.material[id] = !caseOpen(id);
        render();
        break;
      }
      case "palette-open":
        state.ui.palette = true; render(); break;
      case "palette-close":
        state.ui.palette = false; render(); break;
      case "submit":
        state.ui.confirm = true; render(); break;
      case "cancel-submit":
        state.ui.confirm = false; render(); break;
      case "confirm-submit":
        finishExam("manual"); break;
      case "review-filter":
        state.ui.reviewFilter = el.dataset.filter; render(); break;
      case "retry": {
        const cfg = state.result ? state.result.config : state.config;
        state.config = { ...cfg };
        state.preset = "";
        state.view = "home";
        state.result = null;
        render();
        startExam();
        break;
      }
      case "new-exam":
        state.view = "home"; state.result = null; render(); window.scrollTo(0, 0); break;
      case "browse-type":
        state.browse.type = el.dataset.type; state.browse.limit = 20; render(); break;
      case "browse-reveal": {
        const id = el.dataset.id;
        if (state.browse.open.has(id)) state.browse.open.delete(id);
        else state.browse.open.add(id);
        render();
        break;
      }
      case "load-more":
        state.browse.limit += 20; render(); break;
      case "zoom-image":
        openLightbox(el.dataset.src); break;
      default:
        break;
    }
  });

  APP.addEventListener("change", (ev) => {
    const el = ev.target;
    if (el.id === "browsePart") {
      state.browse.part = el.value;
      state.browse.limit = 20;
      render();
    }
  });

  APP.addEventListener("input", (ev) => {
    const el = ev.target;
    if (el.dataset && el.dataset.config) {
      const key = el.dataset.config;
      const v = parseInt(el.value, 10);
      state.config[key] = Number.isFinite(v) ? v : 0;
      state.preset = "";
      updateSummary();
      return;
    }
    if (el.id === "browseSearch") {
      const pos = el.selectionStart;
      state.browse.q = el.value;
      state.browse.limit = 20;
      render();
      const next = document.getElementById("browseSearch");
      if (next) { next.focus(); try { next.setSelectionRange(pos, pos); } catch (e) { /* ignore */ } }
    }
  });

  document.addEventListener("keydown", (ev) => {
    if (ev.target && /^(INPUT|TEXTAREA|SELECT)$/.test(ev.target.tagName)) return;
    if (state.view !== "exam" || !state.exam) return;
    if (state.ui.confirm) {
      if (ev.key === "Escape") { state.ui.confirm = false; render(); }
      return;
    }
    if (ev.key === "ArrowRight" || ev.key === "Enter") {
      ev.preventDefault();
      if (state.exam.current < state.exam.paper.items.length - 1) goIndex(state.exam.current + 1);
    } else if (ev.key === "ArrowLeft") {
      ev.preventDefault();
      if (state.exam.current > 0) goIndex(state.exam.current - 1);
    } else if (/^[1-8]$/.test(ev.key)) {
      ev.preventDefault();
      chooseOption(Number(ev.key) - 1);
    } else if (ev.key.toLowerCase() === "f") {
      const id = currentItem().q.id;
      state.exam.flags = state.exam.flags.includes(id) ? state.exam.flags.filter((x) => x !== id) : [...state.exam.flags, id];
      saveExam(); render();
    }
  });

  window.addEventListener("beforeunload", (ev) => {
    if (state.view === "exam" && state.exam && !state.exam.submitted) {
      ev.preventDefault();
      ev.returnValue = "";
    }
  });

  /* ---------------- 启动 ---------------- */
  state.history = readHistory();
  loadSaved();
  render();
})();
