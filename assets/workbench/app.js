/* ==========================================================================
   青禾智服 · app.js
   Vanilla JS, zero dependencies. All data comes from the local Python API.
   ========================================================================== */

(() => {
  "use strict";

  /* ------------------------------------------------------------------------
     Icons (SF Symbols-inspired, inline SVG)
     ------------------------------------------------------------------------ */

  const ICONS = {
    chat: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.5 11.6a8.2 8.2 0 0 1-8.7 8.2 9.3 9.3 0 0 1-3.2-.6L3.5 21l1.7-4.7a8.1 8.1 0 0 1-1.2-4.7A8.2 8.2 0 0 1 12.1 3.4a8.2 8.2 0 0 1 8.4 8.2Z"/></svg>`,
    logs: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="4"/><path d="M8 9h8M8 12.5h8M8 16h5"/></svg>`,
    eval: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.6"/><path d="m8.3 12.1 2.3 2.3 5-5.2"/></svg>`,
    report: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>`,
    book: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H11v17H6.5A2.5 2.5 0 0 0 4 22V5.5Z"/><path d="M20 5.5A2.5 2.5 0 0 0 17.5 3H13v17h4.5A2.5 2.5 0 0 1 20 22V5.5Z"/></svg>`,
    sliders: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="8" cy="17" r="2"/></svg>`,
    refresh: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11a8 8 0 1 0-2.3 6.3"/><path d="M20 5v6h-6"/></svg>`,
    plus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>`,
    arrowUp: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M6 11l6-6 6 6"/></svg>`,
    close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="m6 6 12 12M18 6 6 18"/></svg>`,
    chevron: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>`,
    search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/></svg>`,
    sparkles: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c.6 4.4 2.6 6.4 7 7-4.4.6-6.4 2.6-7 7-.6-4.4-2.6-6.4-7-7 4.4-.6 6.4-2.6 7-7Z"/><path d="M19 16.5c.25 1.8 1.1 2.65 2.9 2.9-1.8.25-2.65 1.1-2.9 2.9-.25-1.8-1.1-2.65-2.9-2.9 1.8-.25 2.65-1.1 2.9-2.9Z"/></svg>`,
    shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 5 6v5.3c0 4.4 2.9 7.6 7 9.7 4.1-2.1 7-5.3 7-9.7V6l-7-3Z"/><path d="m9 12 2 2 4-4"/></svg>`,
    leaf: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 19.5c2.8-9 9-12.7 15-12.5-.7 6.5-4.7 14.2-14 14.5"/><path d="M8 17c1.4-4.2 4.2-7.3 8.3-9.2"/></svg>`,
    play: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.7c0-.8.9-1.3 1.6-.9l9 6.3c.6.4.6 1.3 0 1.7l-9 6.3c-.7.5-1.6 0-1.6-.8V5.7Z"/></svg>`,
    check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 4.5 4.5L19 7"/></svg>`,
    x: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="m6 6 12 12M18 6 6 18"/></svg>`,
    route: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="6" r="2.2"/><circle cx="18" cy="18" r="2.2"/><path d="M8.2 6H13a3 3 0 0 1 3 3v6a3 3 0 0 0 3 3h-1"/></svg>`,
    package: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z"/><path d="m4.3 7.7 7.7 4.4 7.7-4.4M12 12.1V21"/></svg>`,
    clock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="8.6"/><path d="M12 7v5.2l3.2 2"/></svg>`,
    flow: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="6" height="6" rx="1.6"/><rect x="15" y="15" width="6" height="6" rx="1.6"/><path d="M9 6h4a3 3 0 0 1 3 3v6"/></svg>`,
    user: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="3.6"/><path d="M5 20c.7-4 3.3-6 7-6s6.3 2 7 6"/></svg>`,
    tag: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h6.4L20 13.6a2 2 0 0 1 0 2.8l-3.6 3.6a2 2 0 0 1-2.8 0L4 10.4V4Z"/><circle cx="8" cy="8" r="1.2" fill="currentColor" stroke="none"/></svg>`,
    alert: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4 3.5 19h17L12 4Z"/><path d="M12 9v4.2"/><circle cx="12" cy="16.4" r=".9" fill="currentColor" stroke="none"/></svg>`,
    info: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="8.6"/><path d="M12 11v5"/><circle cx="12" cy="7.8" r=".9" fill="currentColor" stroke="none"/></svg>`,
    moon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8.2 8.2 0 0 1 9.5 4 8.4 8.4 0 1 0 20 14.5Z"/></svg>`,
    sun: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4"/></svg>`,
    monitor: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4.5" width="18" height="12" rx="2"/><path d="M9 20h6M12 16.5V20"/></svg>`,
    trend: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m4 16 5-5 4 4 7-8"/><path d="M15 7h5v5"/></svg>`,
    person: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="3.4"/><path d="M5.5 20c.6-3.8 3-5.8 6.5-5.8s5.9 2 6.5 5.8"/></svg>`,
    clockArrow: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12a8 8 0 1 1-2.2-5.5"/><path d="M20 4.5V10h-5.5"/><path d="M12 8v4.4l2.8 1.7"/></svg>`,
  };

  const I = (name) => ICONS[name] || "";
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /* ------------------------------------------------------------------------
     State & constants
     ------------------------------------------------------------------------ */

  const DEFAULT_CTX = {
    sku: "P1", product_type: "normal", order_status: "待发货",
    days_since_sign: null, repeated_48h: false, hour: 14, amount: 129, order_no: "",
  };

  const state = {
    page: "chat",
    sessionId: sessionStorage.getItem("qh_sid") || (crypto.randomUUID ? crypto.randomUUID() : "demo-" + Date.now()),
    ctx: { ...DEFAULT_CTX },
    knowledge: null,
    lastRes: null,
    messages: [],
    logs: [],
    logFilter: "all",
    logQuery: "",
    evalData: null,
    evalFilter: "all",
    report: null,
    kbTab: "faq",
    kbFaqCat: "全部",
    kbFaqQuery: "",
    theme: localStorage.getItem("qh_theme") || "auto",
    busy: false,
  };
  sessionStorage.setItem("qh_sid", state.sessionId);

  const PAGE_META = {
    chat: { title: "对话", sub: "分流 · 意图 · 知识 · 多轮 · 兜底" },
    logs: { title: "会话日志", sub: "分层抽样 · 五类归因 · 思考过程" },
    eval: { title: "效果评估", sub: "正常 / 边界 / 对抗 / 多轮 / 知识 / 长难句 / 长尾" },
    report: { title: "数据周报", sub: "量 · 质 · 体验 · 钱" },
    kb: { title: "知识库", sub: "FAQ · 商品属性 · 售后流程 · 分流规则" },
  };

  const CAT_COLORS = {
    "正常": "green", "知识缺": "orange", "知识过期": "red", "意图错": "purple",
    "话术差": "orange", "该转未转": "red", "待标注": "", "长难句": "purple", "长尾": "purple",
    "实时会话": "blue",
  };

  const ISSUE_LABELS = {
    unreceived: "还没收到",
    signed_not_received: "显示签收没拿到",
    missing_item: "少件/空包",
    damaged_wrong: "破损/错发",
    refund_progress: "退款进度",
  };

  const SCENE_COLORS = {
    presale: "tag-blue", aftersale: "tag-orange", complaint: "tag-red",
    shipping: "tag-green", smalltalk: "tag-purple", general: "",
  };

  const STARTERS = [
    { text: "什么时候发货", icon: "clock", label: "物流时效" },
    { text: "我的快递到哪了", icon: "package", label: "订单查询" },
    { text: "我要退货", icon: "refresh", label: "售后办理" },
    { text: "能开发票吗", icon: "tag", label: "发票政策" },
  ];

  /* ------------------------------------------------------------------------
     Utilities
     ------------------------------------------------------------------------ */

  const esc = (v) => String(v == null ? "" : v)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");

  const pct = (v, digits = 0) => `${(Number(v || 0) * 100).toFixed(digits)}%`;

  const fmtTime = (ts) => {
    if (!ts) return "—";
    const s = String(ts);
    return s.length >= 16 ? `${s.slice(5, 10)} ${s.slice(11, 16)}` : s;
  };

  const pad = (n) => String(n).padStart(2, "0");
  const localDate = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const lastDays = (n) => {
    const out = [];
    const now = new Date();
    for (let i = n - 1; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(now.getDate() - i);
      out.push(localDate(d));
    }
    return out;
  };

  async function api(path, opts = {}) {
    const res = await fetch(path, {
      headers: { "Content-Type": "application/json" },
      ...opts,
    });
    let data = {};
    try { data = await res.json(); } catch (e) { data = {}; }
    if (!res.ok) throw new Error(data.error || `请求失败（${res.status}）`);
    return data;
  }

  let toastTimer = null;
  function toast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2200);
  }

  function svgBlock(name, cls = "") {
    return `<span class="${cls}">${I(name)}</span>`;
  }

  function hydrateIcons(root = document) {
    $$("[data-icon]", root).forEach((el) => {
      if (!el.firstElementChild) el.innerHTML = I(el.dataset.icon);
    });
  }

  function categoryTag(cat, extra = "") {
    const color = CAT_COLORS[cat] || "";
    return `<span class="tag ${color ? "tag-" + color : ""} ${extra}">${esc(cat)}</span>`;
  }

  function routeTag(route) {
    return route === "human"
      ? `<span class="tag tag-orange">转人工</span>`
      : `<span class="tag tag-blue">机器人</span>`;
  }

  /* ------------------------------------------------------------------------
     Theme
     ------------------------------------------------------------------------ */

  function applyTheme(theme) {
    state.theme = theme;
    localStorage.setItem("qh_theme", theme);
    if (theme === "auto") document.documentElement.removeAttribute("data-theme");
    else document.documentElement.setAttribute("data-theme", theme);
    $$("[data-theme-opt]").forEach((b) => b.classList.toggle("active", b.dataset.themeOpt === theme));
    const dark = theme === "dark" || (theme === "auto" && matchMedia("(prefers-color-scheme: dark)").matches);
    document.querySelectorAll('meta[name="theme-color"]').forEach((m) => {
      m.setAttribute("content", dark ? "#000000" : "#f2f2f7");
    });
  }

  /* ------------------------------------------------------------------------
     Navigation
     ------------------------------------------------------------------------ */

  function navigate(page, fromHash = false) {
    if (!PAGE_META[page]) return;
    state.page = page;
    if (!fromHash) history.replaceState(null, "", "#" + page);
    document.body.dataset.page = page;
    $$(".page").forEach((p) => { p.hidden = p.dataset.pageView !== page; });
    $$("[data-nav]").forEach((b) => b.classList.toggle("active", b.dataset.nav === page));
    const meta = PAGE_META[page];
    $("#topTitle").textContent = "客服工作台";
    $("#topSubtitle").textContent = "青禾生活馆 · 演示环境";
    document.title = `${meta.title} · 青禾智服`;
    renderTopActions(page);
    if (page === "logs") loadLogs();
    if (page === "eval") loadEval();
    if (page === "report") loadReport();
    if (page === "kb") renderKb();
    if (page === "chat") setTimeout(() => { const inp = $("#chatInput"); if (inp && innerWidth > 900) inp.focus(); }, 80);
    $("#pageWrap").scrollTop = 0;
  }

  function renderTopActions(page) {
    const box = $("#topActions");
    box.innerHTML = `<a class="top-link" href="qinghe-about.html">项目介绍</a><a class="top-link" href="index.html">作品集</a><span class="top-status"><i></i>规则/LLM · 0 依赖</span>`;
  }

  /* ------------------------------------------------------------------------
     Chat
     ------------------------------------------------------------------------ */

  function renderStarters() {
    const grid = $("#starterGrid");
    grid.innerHTML = STARTERS.map((s) => `
      <button class="starter" type="button" data-say="${esc(s.text)}">
        <span class="starter-icon">${I(s.icon)}</span>
        <span><b>${esc(s.text)}</b></span>
      </button>`).join("");
    $$("[data-say]", grid).forEach((b) => { b.onclick = () => send(b.dataset.say); });
  }

  function renderQuick(list) {
    const row = $("#quickRow");
    const items = (list && list.length)
      ? list
      : ["什么时候发货", "我的快递到哪了", "我要退货", "转人工"];
    row.innerHTML = items.map((q) => `<button class="chip" type="button" data-say="${esc(q)}">${esc(q)}</button>`).join("");
    $$("[data-say]", row).forEach((b) => { b.onclick = () => send(b.dataset.say); });
  }

  function paragraphs(text) {
    const frag = document.createDocumentFragment();
    String(text || "").split(/\n{2,}/).forEach((p) => {
      if (!p.trim()) return;
      const el = document.createElement("p");
      el.textContent = p;
      frag.appendChild(el);
    });
    return frag;
  }

  function addMessage({ role, text, res = null }) {
    const wrap = $("#messages");
    const row = document.createElement("div");
    row.className = `msg-row ${role}`;

    if (role === "bot") {
      const av = document.createElement("div");
      av.className = "msg-avatar";
      av.textContent = "禾";
      row.appendChild(av);
    }

    const stack = document.createElement("div");
    stack.className = "msg-stack";

    const bubble = document.createElement("div");
    bubble.className = "bubble" + (res && res.ask ? " ask" : "");
    bubble.appendChild(paragraphs(text));
    stack.appendChild(bubble);

    if (res) {
      if (res.cards && res.cards.length) {
        const cards = document.createElement("div");
        cards.className = "msg-cards";
        res.cards.forEach((c) => {
          if (c.type === "order") cards.insertAdjacentHTML("beforeend", orderCardHTML(c.order));
          else if (c.type === "aftersale") cards.insertAdjacentHTML("beforeend", aftersaleCardHTML(c));
          else if (c.type === "product") cards.insertAdjacentHTML("beforeend", productCardHTML(c.product));
        });
        stack.appendChild(cards);
        $$(".aftersale-action", cards).forEach((b) => {
          b.onclick = () => toast("已发送「申请退货」卡片（演示环境不产生真实退款）");
        });
        $$(".order-detail-btn", cards).forEach((b) => {
          b.onclick = () => toast("演示环境不接入真实订单详情");
        });
      }
      if (res.handoff) {
        const h = document.createElement("div");
        h.innerHTML = handoffCardHTML(res.handoff);
        stack.appendChild(h.firstElementChild);
      }
      if (res.pending) {
        const tag = document.createElement("div");
        tag.className = "msg-meta";
        tag.innerHTML = `<span class="tag tag-blue">等待补充</span>`;
        stack.appendChild(tag);
      }
    }

    const meta = document.createElement("div");
    meta.className = "msg-meta";
    const now = new Date();
    const time = `${pad(now.getHours())}:${pad(now.getMinutes())}`;
    if (role === "bot" && res && (res.steps?.length || res.trace?.length)) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "trace-link";
      btn.innerHTML = `${I("route")}<span>思考过程</span>`;
      btn.onclick = () => openTrace(res);
      meta.appendChild(btn);
    }
    if (res && res.route === "human") {
      const t = document.createElement("span");
      t.className = "tag tag-orange";
      t.textContent = "已转人工";
      meta.appendChild(t);
    }
    if (res && res.scene_label) {
      const t = document.createElement("span");
      t.className = "tag " + (SCENE_COLORS[res.scene] || "");
      t.textContent = res.scene_label;
      meta.appendChild(t);
    }
    const timeEl = document.createElement("span");
    timeEl.textContent = time;
    meta.appendChild(timeEl);
    stack.appendChild(meta);

    row.appendChild(stack);
    wrap.appendChild(row);
    scrollChat();
    return row;
  }

  function scrollChat() {
    const sc = $("#chatScroll");
    requestAnimationFrame(() => { sc.scrollTop = sc.scrollHeight; });
    setTimeout(() => { sc.scrollTop = sc.scrollHeight; }, 80);
  }

  function showTyping() {
    const wrap = $("#messages");
    const row = document.createElement("div");
    row.className = "msg-row bot";
    row.innerHTML = `<div class="msg-avatar">禾</div><div class="typing"><i></i><i></i><i></i></div>`;
    wrap.appendChild(row);
    scrollChat();
    return row;
  }

  function orderCardHTML(order) {
    if (!order) return "";
    const latest = (order.logistics && order.logistics[0]) || null;
    const statusTag = order.status === "售后中"
      ? `<span class="tag tag-red">售后中</span>`
      : order.status === "已签收"
        ? `<span class="tag tag-green">已签收</span>`
        : order.status === "已发货"
          ? `<span class="tag tag-blue">已发货</span>`
          : `<span class="tag tag-orange">${esc(order.status)}</span>`;
    return `
      <div class="rich-card order-card">
        <div class="order-head">
          <span class="order-no">${esc(order.order_no)}</span>
          ${statusTag}
          <span class="tag">${esc(order.qty)} 件</span>
        </div>
        <div class="order-body">
          <div class="order-item">${esc(order.item)}</div>
          ${latest ? `<div class="order-track"><span class="order-track-dot"></span><p><b>${esc(latest.time)}</b><br>${esc(latest.text)}</p></div>` : ""}
          <div class="order-eta">${esc(order.eta || "")}</div>
          <button class="aftersale-action order-detail-btn" type="button">查看订单详情</button>
        </div>
      </div>`;
  }

  function aftersaleCardHTML(card) {
    return `
      <div class="aftersale-card">
        <div class="aftersale-top">
          <div class="aftersale-icon">${I("refresh")}</div>
          <div><b>${esc(card.title || "售后方案")}</b><span>${esc(card.note || "")}</span></div>
        </div>
        <button class="aftersale-action" type="button">${esc(card.action || "发起申请")}</button>
        <div class="aftersale-note">机器人只发起卡片，不直接退款</div>
      </div>`;
  }

  function productCardHTML(product) {
    if (!product) return "";
    const bg = (product.accent || ["#0a84ff", "#30b0c7"]).join(",");
    return `
      <div class="rich-card product-card">
        <div class="product-thumb" style="background:linear-gradient(145deg,${esc(product.accent?.[0] || "#0a84ff")},${esc(product.accent?.[1] || "#30b0c7")})">${esc(product.initial || product.name?.[0] || "品")}</div>
        <div class="product-body"><b>${esc(product.name)}</b><span>${esc(product.tagline)}</span></div>
        <div class="product-price">¥${esc(product.price)}</div>
      </div>`;
  }

  function handoffCardHTML(h) {
    return `
      <div class="handoff-card">
        <div class="handoff-head">
          <div class="agent-avatar">${esc(h.avatar || "人")}</div>
          <div><b>已转接人工 · ${esc(h.agent || "专员")}</b><span>${esc(h.eta || "约 30 秒")} · 前面 ${esc(h.queue ?? 0)} 位</span></div>
          <span class="handoff-live"></span>
        </div>
        <div class="handoff-context">
          <span>已同步给专员的上下文</span>
          <ul>${(h.summary || []).map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
        </div>
      </div>`;
  }

  function sanitizeCtx(ctx) {
    if (!ctx || typeof ctx !== "object") return state.ctx;
    const out = { ...state.ctx };
    ["sku", "product_type", "order_status", "days_since_sign", "repeated_48h", "hour", "amount", "order_no"].forEach((k) => {
      if (k in ctx) out[k] = ctx[k];
    });
    return out;
  }

  async function send(text) {
    const clean = String(text || "").trim();
    if (!clean || state.busy) return;
    state.busy = true;
    $("#chatIntro").hidden = true;
    addMessage({ role: "user", text: clean });
    const typing = showTyping();
    try {
      const data = await api("/api/chat", {
        method: "POST",
        body: JSON.stringify({ session_id: state.sessionId, text: clean, ctx: state.ctx }),
      });
      typing.remove();
      state.lastRes = data;
      let nextCtx = sanitizeCtx(data.ctx);
      if (data.route === "human") {
        const p = state.knowledge?.products.find((x) => x.sku === nextCtx.sku);
        nextCtx = {
          ...nextCtx,
          order_no: "",
          order_status: "待发货",
          days_since_sign: null,
          amount: p ? p.price : 0,
        };
      }
      state.ctx = nextCtx;
      let answer = data.answer;
      if (!answer && data.ask) answer = data.ask;
      if (!answer && data.route === "human") answer = "已为您转接人工，您刚才的问题和上下文已同步给专员。";
      addMessage({ role: "bot", text: answer || "已收到，正在为您处理。", res: data });
      renderQuick(data.quick_replies);
      renderRail();
    } catch (err) {
      typing.remove();
      addMessage({ role: "bot", text: `连接失败：${err.message}。请确认本地服务仍在运行。`, res: { trace: [], steps: [] } });
      toast("连接本地服务失败");
    } finally {
      state.busy = false;
    }
  }

  async function resetChat() {
    try { await api("/api/session/reset", { method: "POST", body: JSON.stringify({ session_id: state.sessionId }) }); } catch (e) {}
    state.ctx = { ...DEFAULT_CTX };
    state.lastRes = null;
    state.messages = [];
    $("#messages").innerHTML = "";
    $("#chatIntro").hidden = false;
    renderQuick(null);
    renderRail();
    toast("已开始新会话");
    setTimeout(() => { if (innerWidth > 900) $("#chatInput").focus(); }, 60);
  }

  /* ------------------------------------------------------------------------
     Context rail
     ------------------------------------------------------------------------ */

  function renderRail() {
    const kb = state.knowledge;
    if (!kb) return;
    const product = kb.products.find((p) => p.sku === state.ctx.sku) || kb.products[0];
    const accent0 = product?.accent?.[0] || "#0a84ff";
    const accent1 = product?.accent?.[1] || "#30b0c7";
    const c = state.ctx;
    const flags = [];
    if (c.product_type === "custom") flags.push("定制商品");
    if (c.repeated_48h) flags.push("48h 重复进线");
    if (Number(c.amount) > 1000) flags.push("高客单");
    if (c.order_status === "售后中" || c.order_status === "退款中") flags.push("售后中");
    if (c.hour >= 23 || c.hour < 8) flags.push("夜间");

    const handedOff = state.lastRes?.route === "human";
    $("#scenarioCard").innerHTML = `
      <div class="rail-head"><h4>${handedOff ? "下一轮演示场景" : "当前演示场景"}</h4><button type="button" id="railScenario">调整</button></div>
      <div class="scenario-product">
        <div class="scenario-thumb" style="background:linear-gradient(145deg,${esc(accent0)},${esc(accent1)})">${esc(product?.initial || "品")}</div>
        <div><b>${esc(product?.name || "商品")}</b><span>${esc(product?.tagline || "")}</span></div>
      </div>
      <div class="scenario-rows">
        <div class="sc-row"><span>订单状态</span><span>${esc(c.order_status || "未设置")}</span></div>
        <div class="sc-row"><span>签收天数</span><span>${c.days_since_sign == null ? "未设置" : esc(c.days_since_sign) + " 天"}</span></div>
        <div class="sc-row"><span>订单金额</span><span>¥${esc(c.amount ?? 0)}</span></div>
        <div class="sc-row"><span>订单号</span><span>${esc(c.order_no || "未提供")}</span></div>
        <div class="sc-row"><span>时段</span><span>${(c.hour >= 23 || c.hour < 8) ? "夜间 23–08" : "白天 09–22"}</span></div>
      </div>
      <div class="sc-flags">
        ${flags.length ? flags.map((f) => `<span class="sc-flag on">${esc(f)}</span>`).join("") : `<span class="sc-flag">常规场景</span>`}
      </div>
      ${handedOff ? `<div class="sc-note">已转人工 · 上下文已同步给专员</div>` : ""}`;

    const rid = state.lastRes?.rule;
    const rules = kb.policy.routing || [];
    $("#routeCard").innerHTML = `
      <div class="rail-head"><h4>分流优先级</h4><span class="tag tag-blue">命中即止</span></div>
      ${rules.map((r) => `
        <div class="rail-rule ${rid === r.id ? "active" : ""}">
          <span class="dot"></span><span class="rid">${esc(r.id)}</span>
          <span>${esc(r.desc)}</span><span class="ract">${r.action === "human" ? "人工" : "机器人"}</span>
        </div>`).join("")}
      ${state.lastRes ? `<div class="sc-row" style="margin-top:8px;border-top:1px solid var(--separator)"><span>最近一次</span><span>${esc(state.lastRes.rule || "R5")} · ${state.lastRes.route === "human" ? "转人工" : "机器人"}</span></div>` : ""}`;

    const rb = $("#railScenario");
    if (rb) rb.onclick = openScenario;
  }

  /* ------------------------------------------------------------------------
     Scenario sheet
     ------------------------------------------------------------------------ */

  function openScenario() {
    const kb = state.knowledge;
    if (!kb) return;
    const draft = {
      ...DEFAULT_CTX,
      ...state.ctx,
    };
    const products = kb.products;
    const orders = kb.orders || [];
    const statuses = ["待发货", "已发货", "已签收", "售后中"];

    const body = `
      <div class="form-group">
        <div class="form-label">商品 <small>带出 SKU 与商品属性</small></div>
        <div class="form-seg" id="scSku">
          ${products.map((p) => `<button type="button" data-sku="${esc(p.sku)}" class="${draft.sku === p.sku ? "active" : ""}">${esc(p.name)}</button>`).join("")}
        </div>
      </div>
      <div class="form-group">
        <div class="form-label">演示订单 <small>选择后自动带入订单上下文</small></div>
        <label class="form-input" style="padding:0 12px">
          <select id="scOrder" style="flex:1;border:0;background:transparent;font-size:16px;padding:10px 0;outline:0;appearance:none">
            <option value="">不指定订单</option>
            ${orders.map((o) => `<option value="${esc(o.order_no)}" ${draft.order_no === o.order_no ? "selected" : ""}>${esc(o.order_no)} · ${esc(o.item)}</option>`).join("")}
          </select>
          <span style="color:var(--label-3);transform:rotate(90deg)">${I("chevron")}</span>
        </label>
      </div>
      <div class="form-group">
        <div class="form-label">订单状态 <small>售后中/退款中会直接转人工</small></div>
        <div class="form-seg" id="scStatus">
          ${statuses.map((s) => `<button type="button" data-status="${esc(s)}" class="${draft.order_status === s ? "active" : ""}">${esc(s)}</button>`).join("")}
        </div>
      </div>
      <div class="form-group">
        <div class="form-label">签收天数 <small>售后规则的时间条件</small></div>
        <div class="form-switch-row">
          <div><b id="scDaysLabel">${draft.days_since_sign == null ? "未设置" : draft.days_since_sign + " 天"}</b><span>7 天无理由的边界变量</span></div>
          <div class="stepper">
            <button type="button" data-step="-1" aria-label="减少">−</button>
            <span class="stepper-val" id="scDaysVal">${draft.days_since_sign == null ? "—" : draft.days_since_sign}</span>
            <button type="button" data-step="1" aria-label="增加">+</button>
          </div>
        </div>
      </div>
      <div class="form-group">
        <div class="form-switch-row" style="margin-bottom:8px">
          <div><b>48 小时内重复进线</b><span>抖音特有的行为纠错信号</span></div>
          <button type="button" class="switch ${draft.repeated_48h ? "on" : ""}" id="scRepeat" aria-label="切换 48 小时重复进线"></button>
        </div>
        <div class="form-switch-row">
          <div><b>夜间进线</b><span>23:00–08:00 人工不在线</span></div>
          <button type="button" class="switch ${(draft.hour >= 23 || draft.hour < 8) ? "on" : ""}" id="scNight" aria-label="切换夜间"></button>
        </div>
      </div>
      <div class="form-group">
        <div class="form-label">订单金额 <small>> 1000 元自动转人工</small></div>
        <label class="form-input"><span style="color:var(--label-2)">¥</span><input id="scAmount" type="number" inputmode="decimal" value="${esc(draft.amount ?? 0)}"></label>
      </div>
      <div class="form-group">
        <div class="form-label">订单号 <small>也支持在对话里直接补充</small></div>
        <label class="form-input"><input id="scOrderNo" type="text" value="${esc(draft.order_no || "")}" placeholder="例如 DY20261206001" autocapitalize="characters" autocorrect="off"></label>
      </div>
      <div class="sheet-actions">
        <button class="btn btn-ghost" type="button" id="scReset">恢复默认</button>
        <button class="btn btn-primary" type="button" id="scApply">应用到会话</button>
      </div>`;

    openSheet("调整演示场景", body);

    function refresh() {
      $$("#scSku button").forEach((b) => b.classList.toggle("active", b.dataset.sku === draft.sku));
      $$("#scStatus button").forEach((b) => b.classList.toggle("active", b.dataset.status === draft.order_status));
      $("#scDaysVal").textContent = draft.days_since_sign == null ? "—" : draft.days_since_sign;
      $("#scDaysLabel").textContent = draft.days_since_sign == null ? "未设置" : draft.days_since_sign + " 天";
      $("#scRepeat").classList.toggle("on", !!draft.repeated_48h);
      $("#scNight").classList.toggle("on", draft.hour >= 23 || draft.hour < 8);
      $("#scAmount").value = draft.amount ?? 0;
      $("#scOrderNo").value = draft.order_no || "";
      $("#scOrder").value = draft.order_no || "";
    }

    $$("#scSku button").forEach((b) => {
      b.onclick = () => {
        draft.sku = b.dataset.sku;
        const p = products.find((x) => x.sku === draft.sku);
        draft.product_type = p ? p.type : "normal";
        draft.amount = p ? p.price : draft.amount;
        draft.order_no = "";
        refresh();
      };
    });
    $$("#scStatus button").forEach((b) => {
      b.onclick = () => { draft.order_status = b.dataset.status; draft.order_no = ""; refresh(); };
    });
    $$("[data-step]").forEach((b) => {
      b.onclick = () => {
        const step = Number(b.dataset.step);
        let v = draft.days_since_sign == null ? (step > 0 ? 2 : 0) : draft.days_since_sign + step;
        v = Math.max(0, Math.min(30, v));
        draft.days_since_sign = v;
        draft.order_no = "";
        refresh();
      };
    });
    $("#scRepeat").onclick = () => { draft.repeated_48h = !draft.repeated_48h; refresh(); };
    $("#scNight").onclick = () => { draft.hour = (draft.hour >= 23 || draft.hour < 8) ? 14 : 2; refresh(); };
    $("#scOrder").onchange = () => {
      const o = orders.find((x) => x.order_no === $("#scOrder").value);
      if (o) {
        draft.order_no = o.order_no;
        draft.order_status = o.status;
        draft.amount = o.amount;
        draft.sku = o.sku;
        const p = products.find((x) => x.sku === o.sku);
        draft.product_type = p ? p.type : "normal";
        draft.days_since_sign = o.signed_days;
      } else {
        draft.order_no = "";
      }
      refresh();
    };
    $("#scAmount").oninput = () => { draft.amount = Number($("#scAmount").value) || 0; draft.order_no = ""; };
    $("#scOrderNo").oninput = () => { draft.order_no = $("#scOrderNo").value.trim().toUpperCase(); };
    $("#scReset").onclick = () => {
      Object.assign(draft, DEFAULT_CTX);
      refresh();
    };
    $("#scApply").onclick = async () => {
      draft.amount = Number($("#scAmount").value) || 0;
      draft.order_no = $("#scOrderNo").value.trim().toUpperCase();
      draft.days_since_sign = draft.days_since_sign == null ? null : Number(draft.days_since_sign);
      state.ctx = { ...DEFAULT_CTX, ...draft };
      renderRail();
      closeSheet();
      try {
        await api("/api/session/ctx", {
          method: "POST",
          body: JSON.stringify({ session_id: state.sessionId, ctx: state.ctx }),
        });
      } catch (e) {}
      toast("场景已应用到当前会话");
    };
  }

  /* ------------------------------------------------------------------------
     Trace sheet
     ------------------------------------------------------------------------ */

  const STEP_ICON = {
    route: "route", intent: "eval", knowledge: "book", rule: "shield",
    slot: "clock", handoff: "user", fallback: "alert", answer: "check",
    scene: "sparkles",
  };

  function normalizeSteps(res) {
    if (res?.steps?.length) return res.steps;
    return (res?.trace || []).map((line) => {
      let kind = "answer";
      if (/^分流/.test(line)) kind = "route";
      else if (/^意图/.test(line)) kind = "intent";
      else if (/^知识|^订单/.test(line)) kind = "knowledge";
      else if (/^售后规则/.test(line)) kind = "rule";
      else if (/^槽位/.test(line)) kind = "slot";
      else if (/^兜底|^转人工/.test(line)) kind = "handoff";
      else if (/^多意图/.test(line)) kind = "intent";
      return { kind, title: line, detail: "" };
    });
  }

  function timelineHTML(steps) {
    if (!steps.length) return `<div class="empty-state"><div class="empty-icon">${I("route")}</div><b>没有记录到思考步骤</b><p>这条日志可能来自旧版本或演示数据。</p></div>`;
    return `<div class="timeline">${steps.map((s) => `
      <div class="tl-item">
        <div class="tl-icon ${esc(s.kind || "answer")}">${I(STEP_ICON[s.kind] || "info")}</div>
        <div class="tl-main"><b>${esc(s.title || "")}</b>${s.detail ? `<p>${esc(s.detail)}</p>` : ""}</div>
      </div>`).join("")}</div>`;
  }

  function openTrace(res) {
    const steps = normalizeSteps(res);
    const ruleStep = steps.find((s) => s.kind === "rule");
    const knowStep = steps.find((s) => s.kind === "knowledge");
    const intent = res?.intent
      ? `${res.intent.id} · ${res.intent.name}`
      : (ruleStep?.title || knowStep?.title || "规则引擎");
    const scene = res?.scene_label ? ` · ${res.scene_label}` : "";
    const body = `
      <div class="trace-summary">
        <div class="ts-icon">${I(res?.route === "human" ? "user" : "route")}</div>
        <div><b>${res?.route === "human" ? "转接人工" : "机器人独立处理"}</b><span>${esc(res?.rule || "R5")} · ${esc(intent)}${esc(scene)}</span></div>
      </div>
      ${timelineHTML(steps)}
      <div class="trace-foot">所有判断都在本地规则引擎完成：分流命中即止，政策类答案固定不让模型自由生成，涉及资金与承诺的节点留人工口。</div>`;
    openSheet("机器人思考过程", body);
  }

  /* ------------------------------------------------------------------------
     Logs
     ------------------------------------------------------------------------ */

  async function loadLogs() {
    try {
      const data = await api("/api/logs?limit=250");
      state.logs = data.rows || [];
      renderLogStats(data);
      renderLogs();
      const nav = $("#navLogCount");
      if (nav) nav.textContent = data.total ? String(data.total) : "";
    } catch (e) {
      toast("日志加载失败");
    }
  }

  function renderLogStats(data) {
    const box = $("#logStats");
    box.innerHTML = `
      <div class="stat-chip"><span>日志条数</span><b>${esc(data.total ?? 0)}</b></div>
      <div class="stat-chip"><span>转人工率</span><b>${pct(data.handoff_rate)}</b></div>
      <div class="stat-chip"><span>待标注</span><b>${esc(data.unlabeled ?? 0)}</b></div>
      <div class="stat-chip"><span>演示数据</span><b>${esc(data.demo_count ?? 0)}<small> 条</small></b></div>`;
  }

  function filteredLogs() {
    let rows = state.logs.slice();
    if (state.logFilter === "unlabeled") rows = rows.filter((r) => r.category === "待标注" || !r.labeled && r.category === "待标注");
    else if (state.logFilter === "human") rows = rows.filter((r) => r.route === "human");
    else if (state.logFilter === "resolved") rows = rows.filter((r) => r.category === "正常");
    const q = state.logQuery.trim().toLowerCase();
    if (q) {
      rows = rows.filter((r) => [r.text, r.answer, r.reason, r.category, r.rule].some((v) => String(v || "").toLowerCase().includes(q)));
    }
    return rows;
  }

  function renderLogs() {
    const rows = filteredLogs();
    const box = $("#logList");
    if (!rows.length) {
      box.innerHTML = `<div class="empty-state"><div class="empty-icon">${I("logs")}</div><b>没有符合条件的日志</b><p>换一个筛选条件，或先去对话页聊几句。</p></div>`;
      return;
    }
    box.innerHTML = rows.map((r, i) => `
      <button class="log-card" type="button" data-log-index="${i}">
        <div class="log-avatar ${r.route === "human" ? "human" : "bot"}">${r.route === "human" ? "人" : "AI"}</div>
        <div class="log-main">
          <div class="log-top">
            <time>${fmtTime(r.ts)}</time>
            ${routeTag(r.route)}
            ${categoryTag(r.category || "待标注")}
            ${r.source === "eval" ? `<span class="tag tag-purple">评估</span>` : ""}
            ${r.demo ? `<span class="tag">演示</span>` : ""}
          </div>
          <div class="log-text">${esc(r.text || "（空）")}</div>
          <div class="log-sub">${esc(r.answer || r.reason || r.rule || "")}</div>
        </div>
        <span class="log-chev">${I("chevron")}</span>
      </button>`).join("");
    $$("[data-log-index]", box).forEach((b) => {
      b.onclick = () => openLogDetail(rows[Number(b.dataset.logIndex)]);
    });
  }


  function slotKind(t) {
    const s = String(t || "").trim();
    if (/^DY\d{8,}$/i.test(s)) return "订单号";
    if (/^\d{10,}$/.test(s)) return "订单号";
    if (/^\d+\s*天$/.test(s)) return "签收天数";
    if (/^(还没收到|显示签收没拿到|少件\/空包|破损\/错发)$/.test(s)) return "包裹问题";
    return "";
  }

  function userWordsHTML(r) {
    const turns = (Array.isArray(r.turns) && r.turns.length) ? r.turns : [r.text || "—"];
    const spoken = turns.map((t, i) => ({ t, i })).filter((x) => !slotKind(x.t));
    if (!spoken.length) {
      return `<div class="detail-block"><h4>用户说了什么</h4><div class="detail-quote">（本轮只提供了订单号/选项，没有文字诉求）</div></div>`;
    }
    const body = spoken.map((x) => `
      <div class="detail-quote user">${turns.length > 1 ? `<span class="turn-idx">第 ${x.i + 1} 轮</span>` : ""}${esc(x.t)}</div>`).join("");
    return `<div class="detail-block"><h4>用户说了什么</h4><div class="turn-list">${body}</div></div>`;
  }

  function knownInfoHTML(r) {
    const c = r.ctx_snapshot || r.ctx || {};
    const turns = (Array.isArray(r.turns) && r.turns.length) ? r.turns : [r.text || ""];
    const slotItems = turns
      .map((t) => [slotKind(t), String(t || "").trim()])
      .filter(([kind, value]) => kind && value);
    const slotLabels = new Set(slotItems.map(([kind]) => kind));
    const items = slotItems.slice();
    const add = (label, value, dedupe = false) => {
      if (value == null || value === "") return;
      if (dedupe && slotLabels.has(label)) return;
      items.push([label, String(value)]);
    };
    add("订单号", c.order_no, true);
    add("订单状态", c.order_status);
    add("订单金额", c.amount != null ? `¥${c.amount}` : "");
    add("签收天数", c.days_since_sign != null ? `${c.days_since_sign} 天` : "", true);
    if (c.sku) {
      const product = state.knowledge?.products?.find((p) => p.sku === c.sku);
      add("商品", product ? product.name : c.sku);
    }
    if (c.product_type === "custom") add("商品类型", "定制");
    if (c.repeated_48h) add("进线标签", "48 小时内重复");
    if (c.hour != null && (c.hour >= 23 || c.hour < 8)) add("时段", `夜间 ${String(c.hour).padStart(2, "0")}:00`);
    if (c.issue_type) add("包裹问题", ISSUE_LABELS[c.issue_type] || c.issue_type, true);
    if (!items.length) return "";
    return `<div class="detail-block"><h4>已知信息（系统带入，非用户原话）</h4>
      <div class="info-note">订单号、签收天数、订单状态等来自订单或场景面板，也可能是单独填写的字段，不是这句话里的内容。</div>
      <div class="detail-grid">${items.map(([k, v]) => `<div class="detail-item"><span>${esc(k)}</span><b>${esc(v)}</b></div>`).join("")}</div>
    </div>`;
  }

  function openLogDetail(r) {
    if (!r) return;
    const steps = normalizeSteps(r);
    const expectedText = r.expected
      ? `${r.expected.route || ""}${r.expected.contains ? " / " + r.expected.contains : ""}${r.expected.contains_all ? " / " + r.expected.contains_all.join("、") : ""}${r.expected.ask ? " / 追问" : ""}`
      : "";
    const body = `
      <div class="detail-grid">
        <div class="detail-item"><span>时间</span><b>${esc(r.ts || "—")}</b></div>
        <div class="detail-item"><span>来源</span><b>${r.demo ? "演示数据" : esc(r.source || "chat")}</b></div>
        <div class="detail-item"><span>路由</span><b>${esc(r.route || "—")} · ${esc(r.rule || "—")}</b></div>
        <div class="detail-item"><span>归因</span><b>${esc(r.category || "待标注")}${r.labeled ? " · 已人工标注" : ""}</b></div>
      </div>
      ${userWordsHTML(r)}
      ${knownInfoHTML(r)}
      ${r.answer ? `<div class="detail-block"><h4>机器人回复</h4><div class="detail-quote">${esc(r.answer)}</div></div>` : ""}
      ${r.reason ? `<div class="detail-block"><h4>转人工原因</h4><div class="detail-quote human">${esc(r.reason)}</div></div>` : ""}
      ${expectedText ? `<div class="detail-block"><h4>期望 vs 实际</h4><div class="compare"><div><span>期望</span><b>${esc(expectedText)}</b></div><div><span>实际</span><b>${esc(r.actual || r.answer || r.route || "—")}</b></div></div></div>` : ""}
      <div class="detail-block"><h4>思考过程</h4>${timelineHTML(steps)}</div>
      <div class="detail-block">
        <h4>人工归因${r.demo ? "（演示数据只读）" : ""}</h4>
        ${r.demo
          ? `<div class="detail-quote">这是内置演示数据，只读；真实对话与评估日志可以直接标注。</div>`
          : `<div class="label-grid" id="labelGrid">${["意图错", "知识缺", "知识过期", "话术差", "该转未转", "正常", "待标注"].map((c) => `<button class="label-btn ${r.category === c ? "active" : ""}" type="button" data-label="${esc(c)}">${esc(c)}</button>`).join("")}</div>`}
      </div>`;
    openSheet("日志详情", body);
    if (!r.demo) {
      $$("#labelGrid [data-label]").forEach((b) => {
        b.onclick = async () => {
          try {
            await api("/api/label", {
              method: "POST",
              body: JSON.stringify({ id: r.id, category: b.dataset.label, note: "" }),
            });
            toast(`已标注为「${b.dataset.label}」`);
            closeSheet();
            loadLogs();
          } catch (e) { toast("标注失败：" + e.message); }
        };
      });
    }
  }

  /* ------------------------------------------------------------------------
     Evaluation
     ------------------------------------------------------------------------ */

  async function loadEval() {
    try {
      const data = await api("/api/eval");
      state.evalData = data;
      renderEval(data);
    } catch (e) {
      toast("评估结果加载失败");
    }
  }

  function renderEval(data) {
    const evaluated = data.evaluated || 0;
    const passed = data.passed || 0;
    const total = data.total || 0;
    const rate = evaluated ? passed / evaluated : 0;
    const failed = evaluated - passed;
    const ring = $("#evalRing");
    ring.style.setProperty("--p", String(Math.round(rate * 100)));
    ring.style.setProperty("--ring", rate === 1 ? "var(--green)" : rate >= 0.8 ? "var(--orange)" : "var(--red)");
    $("#evalPass").textContent = evaluated ? `${passed}/${evaluated}` : "—";
    const passEl = $("#evalPass");
    passEl.style.fontSize = evaluated >= 1000 ? "22px" : evaluated >= 100 ? "26px" : "";
    $("#evalRate").textContent = evaluated ? `${Math.round(rate * 100)}% 通过` : "尚未运行";
    $("#evalTitle").textContent = !evaluated
      ? "还没有运行过评估"
      : failed === 0
        ? `全部 ${evaluated} 条用例通过`
        : `${failed} 条用例失败，待修`;
    $("#evalDesc").textContent = !evaluated
      ? "点击「重新运行」跑一遍固定用例。失败用例会自动写入会话日志的待标注队列。"
      : failed === 0
        ? "正常、边界、对抗、多轮、知识、长难句、长尾七类全部通过。每次改动后都应重跑，防止修 A 坏 B。"
        : "失败用例已进入会话日志「待标注」，可在日志页查看期望 vs 实际并人工归因。";
    $("#evalFacts").innerHTML = `
      <span class="eval-fact">引擎 <b>${esc(data.engine || "local")}</b></span>
      <span class="eval-fact">用例 <b>${total}</b></span>
      <span class="eval-fact">最近运行 <b>${esc(fmtTime(data.last_run) || "—")}</b></span>
      ${data.live_count ? `<span class="eval-fact">实时会话 <b>${data.live_count}</b> 条待看</span>` : ""}`;
    $("#evalNote").textContent = `共 ${total} 条用例 · ${evaluated} 条有结果${data.live_count ? ` · 实时会话 ${data.live_count} 条待看` : ""}`;

    $("#evalCats").innerHTML = (data.categories || []).map((c) => `
      <div class="cat-card">
        <div class="cat-top"><b>${esc(c.key)}</b><span>${c.passed}/${c.total}</span></div>
        <div class="cat-bar"><i style="width:${Math.round(c.rate * 100)}%;background:${c.rate === 1 ? "var(--green)" : c.rate >= 0.8 ? "var(--orange)" : "var(--red)"}"></i></div>
        <small>${Math.round(c.rate * 100)}% 通过</small>
      </div>`).join("");

    renderEvalList();
  }

  function renderEvalList() {
    const data = state.evalData;
    const box = $("#evalList");
    if (!data) return;
    let rows = data.results || [];
    if (state.evalFilter === "fail") rows = rows.filter((r) => r.passed === false);
    if (!rows.length) {
      box.innerHTML = `<div class="empty-state"><div class="empty-icon">${I("eval")}</div><b>${state.evalFilter === "fail" ? "没有失败用例" : "还没有评估结果"}</b><p>${state.evalFilter === "fail" ? "当前筛选下全部通过。" : "点右上角「运行评估」开始。"}</p></div>`;
      return;
    }
    box.innerHTML = rows.map((r, i) => {
      const stateCls = r.passed === true ? "pass" : r.passed === false ? "fail" : "none";
      const icon = r.passed === true ? "check" : r.passed === false ? "x" : "clock";
      const exp = r.expected
        ? `${r.expected.route || ""}${r.expected.contains ? " · " + r.expected.contains : ""}${r.expected.contains_all ? " · " + r.expected.contains_all.join("、") : ""}${r.expected.ask ? " · 追问" : ""}`
        : "";
      return `
        <button class="eval-row" type="button" data-eval-index="${i}">
          <span class="eval-status ${stateCls}">${I(icon)}</span>
          <div class="eval-row-main">
            <div class="eval-row-top"><span class="eval-id">${esc(r.id)}</span>${categoryTag(r.category)}<span class="tag">${esc(r.expected?.route || "")}</span></div>
            <div class="eval-row-text">${esc(r.text)}</div>
            <div class="eval-row-sub">期望：<b>${esc(exp || "—")}</b> · 实际：${esc(r.actual || r.route || "—")}</div>
          </div>
          <span class="log-chev">${I("chevron")}</span>
        </button>`;
    }).join("");
    $$("[data-eval-index]", box).forEach((b) => {
      b.onclick = () => openEvalDetail(rows[Number(b.dataset.evalIndex)]);
    });
  }

  function openEvalDetail(r) {
    const body = `
      <div class="detail-grid">
        <div class="detail-item"><span>用例</span><b>${esc(r.id)}</b></div>
        <div class="detail-item"><span>类别</span><b>${esc(r.category)}</b></div>
        <div class="detail-item"><span>期望路由</span><b>${esc(r.expected?.route || "—")}</b></div>
        <div class="detail-item"><span>实际路由</span><b>${esc(r.route || "—")}</b></div>
      </div>
      ${userWordsHTML(r)}
      ${knownInfoHTML(r)}
      <div class="detail-block"><h4>期望 vs 实际</h4>
        <div class="compare">
          <div><span>期望</span><b>${esc(JSON.stringify(r.expected || {}))}</b></div>
          <div><span>实际</span><b>${esc(r.actual || "—")}</b></div>
        </div>
      </div>
      <div class="trace-foot">评估失败会自动写入会话日志「待标注」，在日志页可以查看完整思考过程并人工归因。</div>`;
    openSheet("用例详情", body);
  }

  async function runEval() {
    const btn = $("#runEvalBtn") || $("#topRunEval");
    const old = btn ? btn.innerHTML : "";
    if (btn) { btn.disabled = true; btn.innerHTML = `${I("refresh")}运行中…`; }
    try {
      await api("/api/eval", { method: "POST", body: "{}" });
      toast("评估完成，失败用例已写入会话日志");
      await loadEval();
      const data = await api("/api/report");
      updateNavCounts(data);
    } catch (e) {
      toast("评估失败：" + e.message);
    } finally {
      if (btn) { btn.disabled = false; btn.innerHTML = old; }
    }
  }

  /* ------------------------------------------------------------------------
     Report
     ------------------------------------------------------------------------ */

  async function loadReport() {
    try {
      const [data, ev] = await Promise.all([api("/api/report"), api("/api/eval")]);
      state.report = data;
      renderReport(data);
      renderReportEval(ev);
      updateNavCounts(data);
    } catch (e) {
      toast("周报加载失败");
    }
  }

  function renderReportEval(ev) {
    const box = $("#reportEvalCats");
    if (!box) return;
    if (!ev || !ev.evaluated) {
      box.innerHTML = `<div class="muted" style="grid-column:1/-1">还没有运行评估。到「效果评估」页点一次「重新运行」。</div>`;
      const note = $("#reportEvalNote");
      if (note) note.textContent = "";
      return;
    }
    const note = $("#reportEvalNote");
    if (note) note.textContent = `${ev.passed}/${ev.evaluated} · ${pct(ev.rate)}`;
    box.innerHTML = (ev.categories || []).map((c) => `
      <div class="cat-card">
        <div class="cat-top"><b>${esc(c.key)}</b><span>${c.passed}/${c.total}</span></div>
        <div class="cat-bar"><i style="width:${Math.round(c.rate * 100)}%;background:${c.rate === 1 ? "var(--green)" : c.rate >= 0.8 ? "var(--orange)" : "var(--red)"}"></i></div>
        <small>${Math.round(c.rate * 100)}% 通过</small>
      </div>`).join("");
  }

  function updateNavCounts(data) {
    const el = $("#navLogCount");
    if (el) el.textContent = data.total ? String(data.total) : "";
  }

  function renderReport(d) {
    const chat = d.chat_turns || 0;
    const bot = (d.by_route && d.by_route.bot) || 0;
    const botPct = chat ? bot / chat : 0;
    const handoff = d.handoff_rate || 0;
    const effective = d.effective_rate || 0;
    const sat = d.satisfaction;

    const metrics = [
      { label: "智能接待占比", value: pct(botPct), hint: "机器人独立接待", icon: "chat", good: botPct >= 0.68 },
      { label: "转人工率", value: pct(handoff), hint: "越低越省人力", icon: "user", good: handoff <= 0.3 },
      { label: "有效会话率", value: pct(effective), hint: "真解决，不是接得多", icon: "check", good: effective >= 0.8 },
      { label: "满意度", value: sat == null ? "—" : sat.toFixed(1), hint: "样本：演示数据", icon: "sparkles", good: sat == null || sat >= 4.4 },
    ];

    $("#metricGrid").innerHTML = metrics.map((m) => `
      <div class="metric-card">
        <div class="metric-label">${I(m.icon)}${esc(m.label)}</div>
        <div class="metric-value">${esc(m.value)}</div>
        <div class="metric-hint ${m.good ? "good" : "warn"}">${m.good ? "状态良好" : "需要关注"} · ${esc(m.hint)}</div>
      </div>`).join("");

    renderTrend(d.by_day || []);
    renderNarrative(d, botPct, handoff, effective);
    renderBars(d);
    renderActions(d);
  }

  function smoothPath(pts) {
    if (!pts.length) return "";
    if (pts.length === 1) return `M ${pts[0][0]} ${pts[0][1]}`;
    let d = `M ${pts[0][0]} ${pts[0][1]}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i - 1] || pts[i];
      const p1 = pts[i];
      const p2 = pts[i + 1];
      const p3 = pts[i + 2] || p2;
      const c1x = p1[0] + (p2[0] - p0[0]) / 6;
      const c1y = p1[1] + (p2[1] - p0[1]) / 6;
      const c2x = p2[0] - (p3[0] - p1[0]) / 6;
      const c2y = p2[1] - (p3[1] - p1[1]) / 6;
      d += ` C ${c1x} ${c1y}, ${c2x} ${c2y}, ${p2[0]} ${p2[1]}`;
    }
    return d;
  }

  function renderTrend(byDay) {
    const days = lastDays(7);
    const map = {};
    (byDay || []).forEach(([k, v]) => { map[k] = v; });
    const values = days.map((d) => map[d] || 0);
    const total = values.reduce((a, b) => a + b, 0);
    $("#trendTotal").textContent = `合计 ${total} 轮`;
    const w = 640, h = 220, padL = 30, padR = 18, padT = 26, padB = 30;
    const max = Math.max(5, ...values);
    const step = (w - padL - padR) / Math.max(1, days.length - 1);
    const pts = values.map((v, i) => [padL + i * step, padT + (1 - v / max) * (h - padT - padB)]);
    const line = smoothPath(pts);
    const area = `${line} L ${pts[pts.length - 1][0]} ${h - padB} L ${pts[0][0]} ${h - padB} Z`;
    const grid = [0, 0.25, 0.5, 0.75, 1].map((g) => {
      const y = padT + g * (h - padT - padB);
      return `<line x1="${padL}" y1="${y}" x2="${w - padR}" y2="${y}" stroke="var(--separator)" stroke-width="1" stroke-dasharray="3 5"/>`;
    }).join("");
    const labels = days.map((d, i) => `<text x="${pts[i][0]}" y="${h - 8}" text-anchor="middle" font-size="10.5" fill="var(--label-data)">${d.slice(5)}</text>`).join("");
    const dots = pts.map((p, i) => `
      <g>
        <circle cx="${p[0]}" cy="${p[1]}" r="9" fill="transparent"><title>${days[i]} · ${values[i]} 轮</title></circle>
        <circle cx="${p[0]}" cy="${p[1]}" r="3.2" fill="var(--surface)" stroke="var(--blue)" stroke-width="2"/>
        <text x="${p[0]}" y="${p[1] - 10}" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--label-data)">${values[i]}</text>
      </g>`).join("");
    $("#trendChart").innerHTML = `
      <svg viewBox="0 0 ${w} ${h}" role="img" aria-label="近 7 日咨询量趋势">
        <defs>
          <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="var(--blue)" stop-opacity="0.22"/>
            <stop offset="100%" stop-color="var(--blue)" stop-opacity="0"/>
          </linearGradient>
        </defs>
        ${grid}
        <path d="${area}" fill="url(#areaGrad)"/>
        <path d="${line}" fill="none" stroke="var(--blue)" stroke-width="2.5" stroke-linecap="round"/>
        ${dots}
        ${labels}
      </svg>`;
  }

  function topBadCategory(d) {
    const entries = Object.entries(d.by_category || {}).filter(([k]) => !["正常", "待标注"].includes(k));
    entries.sort((a, b) => b[1] - a[1]);
    return entries[0] || ["知识缺", 0];
  }

  function renderNarrative(d, botPct, handoff, effective) {
    const [topCat, topCount] = topBadCategory(d);
    const topReason = (d.top_reasons && d.top_reasons[0] && d.top_reasons[0][0]) || "未能识别意图";
    const lead = `本周机器人接待 ${pct(botPct)}，有效会话率 ${pct(effective)}；<em>「${esc(topCat)}」</em>是当前最大的漏点（${topCount} 条）。`;
    $("#narrative").innerHTML = `
      <div class="narrative-lead">${lead}</div>
      <ul class="narrative-list">
        <li><span class="num">1</span><span><b>数据</b>：${d.chat_turns || 0} 轮对话，转人工率 ${pct(handoff)}，满意度 ${d.satisfaction == null ? "—" : d.satisfaction.toFixed(1)}。</span></li>
        <li><span class="num">2</span><span><b>归因</b>：badcase 集中在「${esc(topCat)}」；转人工首因是「${esc(topReason)}」。</span></li>
        <li><span class="num">3</span><span><b>动作</b>：先补「${esc(topCat)}」对应的知识，再优化「${esc(topReason)}」的转接话术。</span></li>
      </ul>`;
  }

  function barColor(key) {
    if (["知识缺", "话术差"].includes(key)) return "orange";
    if (["知识过期", "该转未转"].includes(key)) return "red";
    if (key === "意图错") return "purple";
    if (key === "正常") return "green";
    return "blue";
  }

  function renderBars(d) {
    const cats = Object.entries(d.by_category || {})
      .filter(([k]) => !["正常", "待标注"].includes(k))
      .sort((a, b) => b[1] - a[1]);
    const maxCat = Math.max(1, ...cats.map((x) => x[1]));
    $("#attrBars").innerHTML = cats.length ? cats.map(([k, v]) => `
      <div class="bar-row">
        <span class="bar-label">${esc(k)}</span>
        <div class="bar-track"><div class="bar-fill ${barColor(k)}" style="width:${Math.round(v / maxCat * 100)}%"></div></div>
        <span class="bar-num">${v}</span>
      </div>`).join("") : `<div class="muted">暂无数据</div>`;

    const reasons = d.top_reasons || [];
    const maxR = Math.max(1, ...reasons.map((x) => x[1]));
    $("#reasonBars").innerHTML = reasons.length ? reasons.map(([k, v]) => `
      <div class="bar-row">
        <span class="bar-label">${esc(k)}</span>
        <div class="bar-track"><div class="bar-fill orange" style="width:${Math.round(v / maxR * 100)}%"></div></div>
        <span class="bar-num">${v}</span>
      </div>`).join("") : `<div class="muted">暂无数据</div>`;
  }

  function renderActions(d) {
    const [topCat] = topBadCategory(d);
    const topReason = (d.top_reasons && d.top_reasons[0] && d.top_reasons[0][0]) || "未能识别意图";
    const actions = [
      { title: `补齐「${topCat}」知识`, desc: `补 FAQ / 商品属性，验收：新增 5 条同类用例全过。` },
      { title: "优化转人工话术", desc: `针对「${topReason}」，验收：用户无需复述问题。` },
      { title: "活动 FAQ 加时效", desc: "所有活动类 FAQ 设 valid_to，验收：过期自动改口。" },
    ];
    $("#nextActions").innerHTML = actions.map((a, i) => `
      <div class="action-item"><div class="a-num">0${i + 1}</div><b>${esc(a.title)}</b><p>${esc(a.desc)}</p></div>`).join("");
  }

  /* ------------------------------------------------------------------------
     Knowledge base
     ------------------------------------------------------------------------ */

  function renderKb() {
    const kb = state.knowledge;
    const box = $("#kbContent");
    if (!kb) { box.innerHTML = `<div class="empty-state"><div class="empty-icon">${I("book")}</div><b>知识库加载中</b><p>请稍候。</p></div>`; return; }
    $$("#kbTabs button").forEach((b) => b.classList.toggle("active", b.dataset.tab === state.kbTab));

    if (state.kbTab === "faq") renderFaqKb(kb, box);
    else if (state.kbTab === "products") renderProductsKb(kb, box);
    else if (state.kbTab === "flows") renderFlowsKb(kb, box);
    else renderPolicyKb(kb, box);
  }

  function filteredFaqRows(kb) {
    const q = state.kbFaqQuery.trim().toLowerCase();
    let rows = kb.faq.slice();
    if (state.kbFaqCat !== "全部") rows = rows.filter((f) => f.category === state.kbFaqCat);
    if (q) rows = rows.filter((f) => [f.standard, f.answer, ...(f.similar || [])].some((v) => String(v).toLowerCase().includes(q)));
    return rows;
  }

  function faqGridHTML(rows) {
    const now = new Date();
    return rows.map((f) => {
      const expired = f.valid_to && new Date(f.valid_to) < now;
      return `
        <article class="faq-card">
          <div class="faq-top">
            <span class="tag tag-blue">${esc(f.id)}</span>
            <span class="tag">${esc(f.category)}</span>
            ${f.valid_to ? `<span class="tag ${expired ? "tag-red" : "tag-green"}">${expired ? "已过期" : "有效至 " + esc(f.valid_to.slice(0, 10))}</span>` : ""}
            ${(f.answers && f.answers.length > 1) ? `<span class="tag tag-purple">多答案 ×${f.answers.length}</span>` : ""}
          </div>
          <h4 class="faq-q">${esc(f.standard)}</h4>
          <div class="faq-similar">${(f.similar || []).slice(0, 5).map((s) => `<span class="faq-sim">${esc(s)}</span>`).join("")}${(f.similar || []).length > 5 ? `<span class="faq-sim">+${f.similar.length - 5}</span>` : ""}</div>
          ${expired
            ? `<p class="faq-a faq-expired">原答案（已停用）：${esc(f.answer)}</p><p class="faq-a faq-live">引擎当前回复：该活动已于 ${esc(f.valid_to.slice(0, 10))} 结束，我帮您看看现在还有哪些优惠～</p>`
            : `<p class="faq-a">${esc(f.answer)}</p>`}
        </article>`;
    }).join("") || `<div class="empty-state" style="grid-column:1/-1"><div class="empty-icon">${I("search")}</div><b>没有匹配的 FAQ</b><p>换一个关键词试试。</p></div>`;
  }

  function renderFaqGrid(kb, box) {
    const grid = $("#kbFaqGrid", box);
    if (grid) grid.innerHTML = faqGridHTML(filteredFaqRows(kb));
  }

  function renderFaqKb(kb, box) {
    const cats = ["全部", ...Array.from(new Set(kb.faq.map((f) => f.category)))];
    box.innerHTML = `
      <div class="toolbar" style="margin-top:0">
        <div class="segmented" id="kbCats">${cats.map((c) => `<button type="button" data-cat="${esc(c)}" class="${state.kbFaqCat === c ? "active" : ""}">${esc(c)}</button>`).join("")}</div>
        <label class="search-box"><span>${I("search")}</span><input id="kbSearch" type="search" placeholder="搜索标准问、相似问、答案" aria-label="搜索 FAQ" value="${esc(state.kbFaqQuery)}"></label>
      </div>
      <div class="kb-faq-grid" id="kbFaqGrid"></div>`;
    renderFaqGrid(kb, box);
    $$("#kbCats [data-cat]").forEach((b) => {
      b.onclick = () => {
        state.kbFaqCat = b.dataset.cat;
        $$("#kbCats [data-cat]").forEach((x) => x.classList.toggle("active", x === b));
        renderFaqGrid(kb, box);
      };
    });
    const input = $("#kbSearch");
    if (input) {
      input.oninput = () => { state.kbFaqQuery = input.value; renderFaqGrid(kb, box); };
    }
  }

  function renderProductsKb(kb, box) {
    box.innerHTML = `<div class="kb-products">${kb.products.map((p) => `
      <article class="product-tile">
        <div class="product-tile-head">
          <div class="product-tile-thumb" style="background:linear-gradient(145deg,${esc(p.accent?.[0])},${esc(p.accent?.[1])})">${esc(p.initial || p.name[0])}</div>
          <div><b>${esc(p.name)}</b><span>${esc(p.tagline)}</span></div>
        </div>
        <div class="product-price-lg">¥${esc(p.price)}</div>
        <div class="attr-grid">${Object.entries(p.attrs).map(([k, v]) => `<div class="attr-item"><span>${esc(k)}</span><b>${esc(v)}</b></div>`).join("")}</div>
        <div class="highlight-row">${(p.highlights || []).map((h) => `<span class="tag tag-green">${esc(h)}</span>`).join("")}<span class="tag">${p.type === "custom" ? "定制商品" : "普通商品"}</span></div>
      </article>`).join("")}</div>
      <div class="keyword-block" style="margin-top:12px">
        <h4>商品知识的检索分工</h4>
        <div class="emerge-grid">
          <div class="emerge-card"><b>SQL · 结构化</b><p>颜色、材质、容量、适用年龄等枚举字段，精确查询。</p></div>
          <div class="emerge-card"><b>RAG · 文案</b><p>详情页描述、卖点、与视频一致性等非结构化问题。</p></div>
          <div class="emerge-card"><b>属性优先</b><p>能放进字段的别留在文案里；属性和详情页必须一致。</p></div>
        </div>
      </div>`;
  }

  function renderFlowsKb(kb, box) {
    box.innerHTML = `<div class="flow-stack">${(kb.after_sales?.flows || []).map((f, idx) => `
      <article class="flow-card">
        <div class="flow-head">
          <div class="flow-index">0${idx + 1}</div>
          <div><b>${esc(f.name)}</b><span>触发：${esc(f.trigger)}</span></div>
          <div class="flow-tags">${(f.tags || []).map((t) => `<span class="tag tag-blue">${esc(t)}</span>`).join("")}</div>
        </div>
        <div class="flow-nodes">
          ${(f.nodes || []).map((n) => `
            <div class="flow-node ${esc(n.type)}">
              <div class="flow-node-icon">${I(n.type === "condition" ? "route" : "check")}</div>
              <b>${esc(n.title)}</b>
              <p>${esc(n.detail)}</p>
              <div class="flow-branches">
                ${n.yes ? `<span class="flow-branch yes">是 · ${esc(n.yes)}</span>` : ""}
                ${n.no ? `<span class="flow-branch no">否 · ${esc(n.no)}</span>` : ""}
                ${n.result ? `<span class="flow-branch">→ ${esc(n.result)}</span>` : ""}
              </div>
            </div>`).join("")}
        </div>
      </article>`).join("")}</div>
      <div class="trace-foot" style="margin-top:12px">设计纪律：涉及钱的节点必须留人工确认口；同一用户不能触发两次（幂等）；每个动作都要有失败路径。机器人可以发起，不能决定。</div>`;
  }

  function formatCond(when) {
    if (!when || !Object.keys(when).length) return ["其余全部"];
    const out = [];
    if (when.order_status_in) out.push("订单状态 ∈ " + when.order_status_in.join("/"));
    if (when.repeated_48h) out.push("48h 重复进线");
    if (when.night) out.push("23:00–08:00");
    if (when.amount_gt != null) out.push("金额 > " + when.amount_gt);
    if (when.product_type_in) out.push("品类 ∈ " + when.product_type_in.join("/"));
    return out.length ? out : ["其余全部"];
  }

  function renderPolicyKb(kb, box) {
    const rules = kb.policy.routing || [];
    box.innerHTML = `
      <div class="policy-stack">
        ${rules.map((r) => `
          <div class="policy-rule">
            <div class="policy-rank">${esc(r.id)}</div>
            <div class="policy-main">
              <b>${esc(r.desc)}</b>
              <div class="policy-cond">${formatCond(r.when).map((c) => `<span>${esc(c)}</span>`).join("")}</div>
              <div class="policy-why">${esc(r.why)}</div>
            </div>
            <div class="policy-action">${r.action === "human" ? `<span class="tag tag-red">人工优先</span>` : `<span class="tag tag-blue">机器人优先</span>`}</div>
          </div>`).join("")}
      </div>
      <div class="keyword-block">
        <h4>转人工触发词</h4>
        <div class="keyword-row">${(kb.policy.handoff_keywords || []).map((k) => `<span class="kw">${esc(k)}</span>`).join("")}</div>
        <p class="muted" style="margin:9px 0 0">「人工」为系统默认识别词，不需要手动添加。情绪类与高风险类触发后，不再解释，直接转。</p>
      </div>
      <div class="keyword-block">
        <h4>应急布防关键词组</h4>
        <div class="emerge-grid">
          ${(kb.policy.keyword_groups || []).map((g) => `
            <div class="emerge-card">
              <b>${esc(g.name)}</b>
              <p>${esc(g.note)}</p>
              <div class="keyword-row">${(g.groups || []).map((grp) => `<span class="kw">${grp.map(esc).join(" + ")}</span>`).join("")}</div>
            </div>`).join("")}
        </div>
        <p class="muted" style="margin:9px 0 0">「+」表示同时命中，避免只提到一个词就误触发；每条布防都应有失效时间。</p>
      </div>
      ${(kb.policy.strategies || []).map((s) => `
        <div class="keyword-block">
          <h4>${esc(s.name)} <span class="tag tag-blue">${esc(s.id)}</span></h4>
          <p class="muted" style="margin:0 0 8px">场景：${esc(s.scene)}</p>
          <ul class="strategy-list">${(s.rules || []).map((r) => `<li>${esc(r)}</li>`).join("")}</ul>
          ${(s.do_not || []).length ? `<p class="muted" style="margin:10px 0 5px">不要这样做</p><ul class="strategy-list strategy-do-not">${s.do_not.map((r) => `<li>${esc(r)}</li>`).join("")}</ul>` : ""}
        </div>`).join("")}`;
  }

  /* ------------------------------------------------------------------------
     Sheet
     ------------------------------------------------------------------------ */

  let sheetTimer = null;
  let sheetKeyHandler = null;
  let lastFocused = null;

  function sheetFocusables() {
    const sheet = $("#sheet");
    return $$('button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])', sheet)
      .filter((el) => el.offsetParent !== null || el === document.activeElement);
  }

  function openSheet(title, bodyHtml) {
    const sheet = $("#sheet");
    const scrim = $("#sheetScrim");
    const app = $("#appShell");
    if (sheetKeyHandler) {
      document.removeEventListener("keydown", sheetKeyHandler);
      sheetKeyHandler = null;
    }
    $("#sheetTitle").textContent = title;
    $("#sheetBody").innerHTML = bodyHtml;
    lastFocused = document.activeElement;
    if (app) app.inert = true;
    sheet.style.transform = "";
    sheet.style.transition = "";
    sheet.hidden = false;
    scrim.hidden = false;
    requestAnimationFrame(() => {
      sheet.classList.add("open");
      scrim.classList.add("open");
    });
    document.body.style.overflow = "hidden";
    clearTimeout(sheetTimer);
    sheet.focus({ preventScroll: true });
    sheetKeyHandler = (e) => {
      if (e.key !== "Tab") return;
      const items = sheetFocusables();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (document.activeElement === sheet) {
        e.preventDefault();
        (e.shiftKey ? last : first).focus();
        return;
      }
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", sheetKeyHandler);
  }

  function closeSheet() {
    const sheet = $("#sheet");
    const scrim = $("#sheetScrim");
    const app = $("#appShell");
    if (sheetKeyHandler) {
      document.removeEventListener("keydown", sheetKeyHandler);
      sheetKeyHandler = null;
    }
    sheet.classList.remove("open");
    scrim.classList.remove("open");
    document.body.style.overflow = "";
    if (app) app.inert = false;
    clearTimeout(sheetTimer);
    sheetTimer = setTimeout(() => {
      sheet.hidden = true;
      scrim.hidden = true;
      sheet.style.transform = "";
      sheet.style.transition = "";
      $("#sheetBody").innerHTML = "";
      if (lastFocused && lastFocused.focus) {
        try { lastFocused.focus({ preventScroll: true }); } catch (e) {}
      }
      lastFocused = null;
    }, 400);
  }

  function bindSheetDrag() {
    const sheet = $("#sheet");
    if (!sheet) return;
    let startY = null;
    let lastY = null;
    let startTime = 0;
    let dragging = false;
    let moved = false;

    sheet.addEventListener("pointerdown", (e) => {
      if (!sheet.classList.contains("open")) return;
      if (e.target.closest("button")) return;
      if (!e.target.closest(".sheet-grabber, .sheet-head")) return;
      startY = e.clientY;
      lastY = e.clientY;
      startTime = performance.now();
      dragging = true;
      moved = false;
      sheet.style.transition = "none";
      try { sheet.setPointerCapture(e.pointerId); } catch (err) {}
    });

    sheet.addEventListener("pointermove", (e) => {
      if (!dragging || startY == null) return;
      const dy = Math.max(0, e.clientY - startY);
      if (dy > 2) moved = true;
      lastY = e.clientY;
      sheet.style.transform = `translate(-50%, ${dy}px)`;
      if (moved) e.preventDefault();
    });

    const end = () => {
      if (!dragging || startY == null) return;
      const dy = Math.max(0, (lastY ?? startY) - startY);
      const dt = Math.max(1, performance.now() - startTime);
      const velocity = dy / dt;
      dragging = false;
      sheet.style.transition = "";
      if (dy > 110 || velocity > 0.55) {
        sheet.style.transform = "translate(-50%, 102%)";
        closeSheet();
      } else {
        sheet.style.transform = "translate(-50%, 0)";
        setTimeout(() => {
          if (!sheet.classList.contains("open")) return;
          sheet.style.transform = "";
        }, 240);
      }
      startY = null;
      lastY = null;
    };

    sheet.addEventListener("pointerup", end);
    sheet.addEventListener("pointercancel", end);
  }

  /* ------------------------------------------------------------------------
     Bootstrap
     ------------------------------------------------------------------------ */

  async function init() {
    applyTheme(state.theme);
    hydrateIcons();

    const params = new URLSearchParams(location.search);
    if (["light", "dark", "auto"].includes(params.get("theme"))) applyTheme(params.get("theme"));
    if (params.get("still")) document.body.classList.add("still");
    const kbTab = params.get("kbtab");
    if (["faq", "products", "flows", "policy"].includes(kbTab)) state.kbTab = kbTab;
    if (params.get("sid")) {
      state.sessionId = params.get("sid");
      sessionStorage.setItem("qh_sid", state.sessionId);
    }

    $$("[data-nav]").forEach((b) => { b.onclick = () => navigate(b.dataset.nav); });
    $$("[data-theme-opt]").forEach((b) => { b.onclick = () => applyTheme(b.dataset.themeOpt); });
    matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change", () => { if (state.theme === "auto") applyTheme("auto"); });

    $("#chatForm").onsubmit = (e) => {
      e.preventDefault();
      const input = $("#chatInput");
      const text = input.value.trim();
      if (!text) return;
      input.value = "";
      send(text);
    };
    $("#resetChatBtn").onclick = resetChat;
    $("#scenarioBtn").onclick = openScenario;
    $("#plusBtn").onclick = () => toast("演示环境：可直接输入问题，或点上方快捷问题");
    $("#storeCard").onclick = () => toast("青禾生活馆 · 演示店铺，不连接真实抖店");
    $("#sheetClose").onclick = closeSheet;
    $("#sheetScrim").onclick = closeSheet;
    bindSheetDrag();
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !$("#sheet").hidden) closeSheet(); });

    $("#logFilters").onclick = (e) => {
      const b = e.target.closest("[data-filter]");
      if (!b) return;
      state.logFilter = b.dataset.filter;
      $$("#logFilters button").forEach((x) => x.classList.toggle("active", x === b));
      renderLogs();
    };
    $("#logSearch").oninput = (e) => { state.logQuery = e.target.value; renderLogs(); };
    $("#refreshLogs").onclick = loadLogs;

    $("#evalFilters").onclick = (e) => {
      const b = e.target.closest("[data-filter]");
      if (!b) return;
      state.evalFilter = b.dataset.filter;
      $$("#evalFilters button").forEach((x) => x.classList.toggle("active", x === b));
      renderEvalList();
    };
    $("#runEvalBtn").onclick = runEval;

    $("#kbTabs").onclick = (e) => {
      const b = e.target.closest("[data-tab]");
      if (!b) return;
      state.kbTab = b.dataset.tab;
      renderKb();
    };

    window.addEventListener("hashchange", () => {
      const p = location.hash.slice(1);
      if (PAGE_META[p] && p !== state.page) navigate(p, true);
    });

    renderStarters();
    renderQuick(null);
    const initial = location.hash.slice(1);
    navigate(PAGE_META[initial] ? initial : "chat", true);

    try {
      state.knowledge = await api("/api/knowledge");
      renderRail();
      renderStarters();
      if (state.page === "kb") renderKb();
    } catch (e) {
      toast("知识库加载失败，请确认服务已启动");
    }

    try {
      const d = await api("/api/report");
      updateNavCounts(d);
      state.report = d;
    } catch (e) {}

    if (params.get("scenario")) setTimeout(() => { if (state.knowledge) openScenario(); }, 500);

    const script = (params.get("say") || "").split("|").map((s) => s.trim()).filter(Boolean);
    if (script.length && state.page === "chat") {
      setTimeout(async () => {
        for (const line of script) {
          await send(line);
          await new Promise((r) => setTimeout(r, 320));
        }
        if (params.get("trace") && state.lastRes) openTrace(state.lastRes);
      }, 420);
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();
