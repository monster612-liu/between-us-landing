// Felt landing — language follows the visitor, price follows language.
// zh → 中文 + 国内价；otherwise English + overseas price. Never both on screen.
const I18N = {
  zh: {
    brandCn: "织思墙", topCta: "开始织", cta: "开始织",
    eyebrow: "非 线 性 思 考 墙",
    h1: "把一闪而过的念头，<br>贴住。",
    heroSub: "不是笔记，不是白板。<br>是一面让想法自己长出关系的墙。",
    heroNote: "免费 · 打开就能织 · 不用下载 · 无需信用卡",
    hc1: "凌晨三点，<br>那个画面又回来了", hc2: "海边，风很大",
    hc3: "她说：先别想清楚，<br>先贴上来", hc4: "未命名 · 07",
    wallsH: "先让碎片共存，<br>关系会自己浮现。",
    wallsSub: "不用先想清楚结构。贴上来，用一根棉绳系住「感觉有关」。",
    w1a: "主角的房间<br>永远留一盏灯", w1b: "第三幕的雨", w1c: "那封没寄出的信",
    w1h: "故事的墙", w1p: "人物、场景、没想通的结，先共存。",
    w2a: "黄昏的配色", w2b: "留白，<br>再留白一点", w2c: "光落在纸上",
    w2h: "创作的墙", w2p: "参考、情绪、半成品，互相照亮。",
    w3a: "下次去看海", w3b: "我带胶片机", w3stamp: "她织的", w3c: "说好不赶路",
    w3h: "两个人的墙", w3p: "把墙递给一个人，留一道缝让他也织。",
    tryH: "不用听我说，点一下试试。",
    tryHint: "在墙上任意处点一下，贴住一个念头。",
    tryEmpty: "这面墙，在等你的第一个念头",
    tryDone: "就是这种感觉。", tryDoneCta: "去真正的墙上继续织 →",
    joinH: "免费开始，<br>织满了再说。",
    joinSub: "每面墙免费织 30 张卡、20 根绳。<br>织满了，Pro 让它无限生长。",
    joinNote: "Google 一键或邮箱验证码 · 30 秒进墙",
    price: "Pro <b>¥15</b> / 月 · <b>¥98</b> / 年 · 微信 / 支付宝",
    thoughts: ["一个还没想清楚的念头", "刚才闪过的画面", "这句先记下来", "感觉和它有关", "先贴上来再说", "未命名 · 01", "以后会懂的", "留给明天的我"],
    demoEntry: "或先走进一面真的墙", demoWallTheme: "关于时间", veilTitle: "这面墙，只递给一个人。", veilSub: "galaxy · 50 张卡 · 30 根绳，关于时间。<br>这是作者真实织下的一面墙，只读呈现，慢慢看。", veilPassLabel: "访问口令", veilCopy: "复制", veilCopied: "已复制", veilEnter: "揭开面纱", veilNote: "口令已备好，粘贴即可进入",
    copyLink: "复制落地页链接", copied: "已复制，去递给一个人", shareX: "分享到 X", footKeys: "非线性思考 · 灵感捕捉 · 一起织", seed: "先贴上来再说",
    title: "Felt 织思墙 · 把一闪而过的念头贴住 | 非线性思考与灵感捕捉"
  },
  en: {
    brandCn: "", topCta: "Start weaving", cta: "Start weaving",
    eyebrow: "A NON-LINEAR THINKING WALL",
    h1: "Pin down the thought<br>before it drifts away.",
    heroSub: "Not notes. Not a whiteboard.<br>A wall where ideas grow their own connections.",
    heroNote: "Free · In your browser · No download · No credit card",
    hc1: "3 a.m. —<br>that image came back", hc2: "the sea, windy",
    hc3: "She said: don't figure it out yet,<br>pin it first", hc4: "untitled · 07",
    wallsH: "Let fragments coexist first.<br>Connections surface on their own.",
    wallsSub: "No structure required. Pin it up, tie a thread to whatever feels related.",
    w1a: "Her room always<br>keeps one light on", w1b: "rain in act three", w1c: "the unsent letter",
    w1h: "A wall for a story", w1p: "Characters, scenes, knots you haven't untied — coexisting.",
    w2a: "dusk palette", w2b: "more whitespace,<br>a little more", w2c: "light on paper",
    w2h: "A wall for making", w2p: "References, moods, half-finished things, lighting each other up.",
    w3a: "the sea, next time", w3b: "I'll bring the film camera", w3stamp: "woven by her", w3c: "no rushing, agreed",
    w3h: "A wall for two", w3p: "Hand your wall to someone. Leave a seam for them to weave too.",
    tryH: "Don't take my word for it. Click.",
    tryHint: "Click anywhere on the wall to pin a thought.",
    tryEmpty: "This wall is waiting for your first thought",
    tryDone: "That's the feeling.", tryDoneCta: "Keep weaving on the real wall →",
    joinH: "Start free.<br>Upgrade when it's full.",
    joinSub: "Every wall weaves 30 cards and 20 threads for free.<br>When it fills up, Pro lets it grow without limits.",
    joinNote: "Google one-tap or email code · In within 30 seconds",
    price: "Pro <b>$8</b> / month · <b>$64</b> / year · <b>$99</b> lifetime",
    thoughts: ["a thought not yet figured out", "that image, just now", "write this down first", "feels related somehow", "pin first, think later", "untitled · 01", "it'll make sense later", "for tomorrow's me"],
    demoEntry: "Or step inside a real wall first", demoWallTheme: "on time", veilTitle: "This wall is handed to one person.", veilSub: "galaxy · 50 cards · 30 threads, on time.<br>A real wall the author wove. Read-only — take your time.", veilPassLabel: "Passcode", veilCopy: "Copy", veilCopied: "Copied", veilEnter: "Lift the veil", veilNote: "Passcode ready — just paste it in",
    copyLink: "Copy this page's link", copied: "Copied — hand it to someone", shareX: "Share on X", footKeys: "Non-linear thinking · Idea capture · Weave together", seed: "pin first, think later",
    title: "Felt · Pin down the thought before it drifts away"
  }
};

let lang = localStorage.getItem("felt-landing:lang")
  || ((navigator.language || "").toLowerCase().startsWith("zh") ? "zh" : "en");

function applyLang() {
  const t = I18N[lang];
  document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  document.title = t.title;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const v = t[el.dataset.i18n];
    if (v !== undefined) el.innerHTML = v;
  });
  document.getElementById("priceLine").innerHTML = t.price;
  document.getElementById("langToggle").textContent = lang === "zh" ? "EN" : "中文";
  document.querySelectorAll(".tcard").forEach(c => {
    const i = c.dataset.thought;
    c.lastChild.textContent = i === "seed" ? t.seed : t.thoughts[+i % t.thoughts.length];
  });
}
document.getElementById("langToggle").addEventListener("click", () => {
  lang = lang === "zh" ? "en" : "zh";
  localStorage.setItem("felt-landing:lang", lang);
  applyLang();
});
applyLang();

// scroll reveal
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}), { threshold: 0.16 });
document.querySelectorAll(".reveal:not(.in)").forEach(el => io.observe(el));

// try wall: pin thoughts, threads sag between pins
const wall = document.getElementById("tryWall");
const threads = document.getElementById("tryThreads");
const empty = document.getElementById("tryEmpty");
const done = document.getElementById("tryDone");
let pins = [], thoughtIdx = 0, userPins = 0;

function pinAt(x, y) {
  const rect = wall.getBoundingClientRect();
  x = Math.max(70, Math.min(rect.width - 70, x));
  y = Math.max(26, Math.min(rect.height - 86, y));
  const thoughts = I18N[lang].thoughts;
  const card = document.createElement("figure");
  card.className = "tcard";
  card.style.left = x + "px";
  card.style.top = y + "px";
  card.style.setProperty("--r", (Math.random() * 5 - 2.5).toFixed(1) + "deg");
  const ti = thoughtIdx++;
  card.dataset.thought = ti;
  card.innerHTML = "<i></i>" + thoughts[ti % thoughts.length];
  wall.appendChild(card);
  empty.style.opacity = "0";

  const prev = pins[pins.length - 1];
  if (prev) {
    const mx = (prev.x + x) / 2, my = Math.max(prev.y, y) + 34 + Math.abs(x - prev.x) * 0.08;
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", `M ${prev.x} ${prev.y + 4} Q ${mx} ${my} ${x} ${y + 4}`);
    threads.appendChild(path);
    const len = path.getTotalLength();
    path.style.strokeDasharray = len;
    path.style.strokeDashoffset = len;
    path.getBoundingClientRect();
    path.style.transition = "stroke-dashoffset .7s ease";
    path.style.strokeDashoffset = "0";
  }
  pins.push({ x, y });
  if (++userPins >= 2) done.hidden = false;
}
// seed one card so the first click already weaves a thread
requestAnimationFrame(() => {
  const rect = wall.getBoundingClientRect();
  const x = rect.width * 0.3, y = rect.height * 0.34;
  const card = document.createElement("figure");
  card.className = "tcard"; card.dataset.thought = "seed";
  card.style.left = x + "px"; card.style.top = y + "px";
  card.style.setProperty("--r", "-2deg");
  card.innerHTML = "<i></i>" + I18N[lang].seed;
  wall.appendChild(card);
  pins.push({ x, y });
});
wall.addEventListener("click", e => {
  const rect = wall.getBoundingClientRect();
  pinAt(e.clientX - rect.left, e.clientY - rect.top);
});
wall.addEventListener("keydown", e => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    const rect = wall.getBoundingClientRect();
    pinAt(rect.width * (0.25 + Math.random() * 0.5), rect.height * (0.25 + Math.random() * 0.4));
  }
});

// hero light follows the cursor, barely
const leaves = document.querySelectorAll(".leaves");
addEventListener("pointermove", e => {
  const dx = (e.clientX / innerWidth - 0.5) * 14, dy = (e.clientY / innerHeight - 0.5) * 10;
  leaves.forEach((l, i) => l.style.translate = `${dx * (i ? -1 : 1)}px ${dy}px`);
}, { passive: true });

// sticky mobile CTA: appears after hero, hides at conversion section
const sticky = document.getElementById("stickyCta");
const joinSec = document.querySelector(".join");
addEventListener("scroll", () => {
  const past = scrollY > innerHeight * 0.85;
  const atJoin = joinSec.getBoundingClientRect().top < innerHeight * 0.7;
  sticky.classList.toggle("show", past && !atJoin);
}, { passive: true });

// share loop
document.getElementById("copyLink").addEventListener("click", async e => {
  try { await navigator.clipboard.writeText(location.href.split("?")[0]); } catch (_) {}
  e.target.textContent = I18N[lang].copied;
  if (window.va) va("event", { name: "copy_link" });
});
document.getElementById("shareX").addEventListener("click", e => {
  const text = lang === "zh"
    ? "把一闪而过的念头，贴住。Felt 织思墙——不是笔记，不是白板，是一面让想法自己长出关系的墙。"
    : "Pin down the thought before it drifts away. Felt — a wall where ideas grow their own connections.";
  e.currentTarget.href = "https://twitter.com/intent/tweet?text=" + encodeURIComponent(text)
    + "&url=" + encodeURIComponent(location.href.split("?")[0]);
  if (window.va) va("event", { name: "share_x" });
});

// CTA funnel events (Vercel Analytics, queued until enabled)
document.querySelectorAll("[data-cta]").forEach(a =>
  a.addEventListener("click", () => { if (window.va) va("event", { name: "cta_click", data: { position: a.dataset.cta, lang } }); }));

// demo wall: a real private-share wall behind a veil. Swap url/passcode here when rotating.
const DEMO_WALL = {
  url: "https://between-us.top/#private-share=af4586cdd2924493",
  passcode: "微风云端74"
};
const veil = document.getElementById("demoVeil");
document.getElementById("veilPass").textContent = DEMO_WALL.passcode;
document.getElementById("veilEnter").href = DEMO_WALL.url;
function openVeil() {
  veil.hidden = false;
  requestAnimationFrame(() => veil.classList.add("show"));
  document.getElementById("veilClose").focus();
  if (window.va) va("event", { name: "demo_wall_open" });
}
function closeVeil() {
  veil.classList.remove("show");
  setTimeout(() => veil.hidden = true, 320);
}
document.getElementById("demoEntry").addEventListener("click", openVeil);
document.getElementById("veilClose").addEventListener("click", closeVeil);
veil.addEventListener("click", e => { if (e.target === veil) closeVeil(); });
addEventListener("keydown", e => { if (e.key === "Escape" && !veil.hidden) closeVeil(); });
document.getElementById("veilCopy").addEventListener("click", async e => {
  try { await navigator.clipboard.writeText(DEMO_WALL.passcode); } catch (_) {}
  e.target.textContent = I18N[lang].veilCopied;
  setTimeout(() => e.target.textContent = I18N[lang].veilCopy, 1800);
});
document.getElementById("veilEnter").addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(DEMO_WALL.passcode); } catch (_) {}
  if (window.va) va("event", { name: "demo_wall_enter" });
});
