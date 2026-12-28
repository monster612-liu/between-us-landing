// Felt landing — language follows the visitor, price follows language.
// zh → 中文 + 国内价；otherwise English + overseas price. Never both on screen.
const I18N = {
  zh: {
    brandCn: "", navScenes: "场景", navPrice: "价格", topCta: "开始贴", cta: "贴下第一个念头",
    eyebrow: "一 面 真 实 的 墙",
    h1: "把一闪而过的念头，贴住。",
    heroSub: "眼前这面关于时间的墙，是作者亲手织下的 50 张卡。你的下一个念头，也值得被这样贴住。",
    polaCap: "galaxy · 关于时间 —— 作者亲手织下的 50 张卡",
    heroNote: "免费 · 打开就能织 · 不用下载 · 无需信用卡",
    hc1: "凌晨三点，<br>那个画面又回来了", hc2: "海边，风很大",
    hc3: "她说：先别想清楚，<br>先贴上来", hc4: "未命名 · 07",
    wallsH: "念头贴在毛毡上，慢慢漫开。", socialProof: "看看他们怎么用 Felt",
    wallsSub: "不急着定义，先让灵感有地方落下。",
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
    joinH: "别怕散乱，<br>先贴住那一闪。",
    joinSub: "每面墙免费织 30 张卡、20 根绳。<br>织满了，Pro 让它无限生长。",
    joinNote: "Google 一键或邮箱验证码 · 30 秒进墙",
    priceCn: "Pro <b>¥15</b> / 月 · <b>¥98</b> / 年 · 微信 / 支付宝", priceGlobal: "Pro <b>$8</b> / 月 · <b>$64</b> / 年 · <b>$99</b> 买断",
    thoughts: ["一个还没想清楚的念头", "刚才闪过的画面", "这句先记下来", "感觉和它有关", "先贴上来再说", "未命名 · 01", "以后会懂的", "留给明天的我"],
    s1cap:"📸 ❤️ 🌅 🧶",s1h:"恋爱 Felt",s1p:"重要时刻不再散落在相册与聊天记录里。一张张贴住，慢慢叠出你们的温度。",s2cap:"🎬 📖 ✈️ 🏜️",s2h:"探索 Felt",s2p:"贴一部电影，一本书，一次远行。思想像沙子一样涌现成了沙丘。",s3cap:"✨ 🧶 ✨ 🫂",s3h:"碰触 Felt",s3p:"把你散乱的念头摊上去，让它在另一个人那里，也被感受到。不用整理成文，念头碰着念头，感受彼此的回响。",
    copyLink: "复制落地页链接", copied: "已复制，去递给一个人", shareX: "分享到 X", footKeys: "非线性思考 · 灵感捕捉 · 一起织", footIntro: "Felt漫贴是一面非线性的灵感墙（原织思墙）。念头先贴住，不急着定义；卡片、照片与棉绳在墙上共存，关系慢慢漫开。可以一个人贴，也可以留一张空白卡，邀请朋友一起贴。", footSupport: "联系我们", seed: "先贴上来再说",
    title: "Felt漫贴 · 把一闪而过的念头贴住 | 非线性灵感墙"
  },
  en: {
    brandCn: "", navScenes: "Scenes", navPrice: "Pricing", topCta: "Start pinning", cta: "Pin your first thought",
    eyebrow: "A REAL WALL, WOVEN BY HAND",
    h1: "Pin down the thought before it drifts away.",
    heroSub: "This wall about time is real — 50 cards the author wove by hand. Your next thought deserves to be pinned like this.",
    polaCap: "galaxy · on time — 50 cards, woven by hand",
    heroNote: "Free · In your browser · No download · No credit card",
    hc1: "3 a.m. —<br>that image came back", hc2: "the sea, windy",
    hc3: "She said: don't figure it out yet,<br>pin it first", hc4: "untitled · 07",
    wallsH: "Thoughts pinned on felt, slowly spreading.", socialProof: "See how they use Felt",
    wallsSub: "No rush to define. First, give inspiration somewhere to land.",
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
    joinH: "Don't fear the scatter.<br>Pin down that flash first.",
    joinSub: "Every wall weaves 30 cards and 20 threads for free.<br>When it fills up, Pro lets it grow without limits.",
    joinNote: "Google one-tap or email code · In within 30 seconds",
    priceCn: "Pro <b>¥15</b> / month · <b>¥98</b> / year · WeChat / Alipay", priceGlobal: "Pro <b>$8</b> / month · <b>$64</b> / year · <b>$99</b> lifetime",
    thoughts: ["a thought not yet figured out", "that image, just now", "write this down first", "feels related somehow", "pin first, think later", "untitled · 01", "it'll make sense later", "for tomorrow's me"],
    s1cap:"📸 ❤️ 🌅 🧶",s1h:"Love Felt",s1p:"The moments that matter, no longer scattered across albums and chats. Pinned one by one, slowly layering into your warmth.",s2cap:"🎬 📖 ✈️ 🏜️",s2h:"Explore Felt",s2p:"Pin a film, a book, a journey. Thoughts emerge like sand, gathering into dunes.",s3cap:"✨ 🧶 ✨ 🫂",s3h:"Touch Felt",s3p:"Spread your scattered thoughts on the wall, and let them be felt by someone else. No need to write it all out — thought touching thought, feeling each other's echo.",
    copyLink: "Copy this page's link", copied: "Copied — hand it to someone", shareX: "Share on X", footKeys: "Non-linear thinking · Idea capture · Weave together", footIntro: "Felt is a non-linear wall for ideas. Pin a thought down before it drifts away; cards, photos and cotton thread share one wall, and connections slowly emerge. Pin alone, or leave a blank card and invite a friend to pin with you.", footSupport: "Contact us", seed: "pin first, think later",
    title: "Felt · Pin down the thought before it drifts away"
  }
};

// language from browser (or ?lang=), price region from timezone; toggle flips both together
const CN_TZ = ["Asia/Shanghai","Asia/Urumqi","Asia/Chongqing","Asia/Harbin","Asia/Kashgar"];
const tz = (Intl.DateTimeFormat().resolvedOptions().timeZone || "");
const urlLang = new URLSearchParams(location.search).get("lang");
let lang = (urlLang === "zh" || urlLang === "en") ? urlLang
  : localStorage.getItem("felt-landing:lang")
  || ((navigator.language || "").toLowerCase().startsWith("zh") ? "zh" : "en");
let region = localStorage.getItem("felt-landing:region")
  || (CN_TZ.includes(tz) ? "cn" : "global");
if (urlLang) { region = lang === "zh" ? "cn" : "global"; localStorage.setItem("felt-landing:lang", lang); localStorage.setItem("felt-landing:region", region); }

function applyLang() {
  const t = I18N[lang];
  document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  document.title = t.title;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const v = t[el.dataset.i18n];
    if (v !== undefined) el.innerHTML = v;
  });
  document.getElementById("priceLine").innerHTML = region === "cn" ? t.priceCn : t.priceGlobal;
  document.querySelectorAll("[data-lang-set]").forEach(b =>
    b.classList.toggle("active", b.dataset.langSet === lang));
  document.querySelectorAll(".tcard").forEach(c => {
    const i = c.dataset.thought;
    c.lastChild.textContent = i === "seed" ? t.seed : t.thoughts[+i % t.thoughts.length];
  });
}
document.querySelectorAll("[data-lang-set]").forEach(b =>
  b.addEventListener("click", () => {
    lang = b.dataset.langSet;
    region = lang === "zh" ? "cn" : "global";
    localStorage.setItem("felt-landing:lang", lang);
    localStorage.setItem("felt-landing:region", region);
    applyLang();
    if (window.va) va("event", { name: "lang_switch", data: { lang, region } });
  }));
applyLang();

// scroll reveal
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}), { threshold: 0.16 });
document.querySelectorAll(".reveal:not(.in)").forEach(el => io.observe(el));

// try wall: pin thoughts, threads sag between pins
const wall = document.getElementById("tryWall");
if (wall) {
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
  const x = rect.width * 0.2, y = rect.height * 0.64;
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

}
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

// share loop: keep the language the visitor is reading in the shared link
const shareUrl = () => location.origin + location.pathname + "?lang=" + lang;
document.getElementById("copyLink").addEventListener("click", async e => {
  try { await navigator.clipboard.writeText(shareUrl()); } catch (_) {}
  e.target.textContent = I18N[lang].copied;
  if (window.va) va("event", { name: "copy_link" });
});
document.getElementById("shareX").addEventListener("click", e => {
  const text = lang === "zh"
    ? "把一闪而过的念头，贴住。Felt——不是笔记，不是白板，是一面让想法自己长出关系的墙。"
    : "Pin down the thought before it drifts away. Felt — a wall where ideas grow their own connections.";
  e.currentTarget.href = "https://twitter.com/intent/tweet?text=" + encodeURIComponent(text)
    + "&url=" + encodeURIComponent(shareUrl());
  if (window.va) va("event", { name: "share_x" });
});

// CTA funnel events (Vercel Analytics enabled 2026-12-24; insights script in index.html)
document.querySelectorAll("[data-cta]").forEach(a =>
  a.addEventListener("click", () => { if (window.va) va("event", { name: "cta_click", data: { position: a.dataset.cta, lang } }); }));

// channel attribution: forward inbound utm_* to product CTAs so seed posts
// (即刻 / 小红书 / X / 私聊) stay distinguishable after the landing hop.
// utm_content keeps naming the CTA position (hero/top/try/join/sticky).
(() => {
  const inbound = new URLSearchParams(location.search);
  const source = inbound.get("utm_source");
  if (!source) return;
  document.querySelectorAll('a[href*="app.feltpin.com"]').forEach(a => {
    const u = new URL(a.href);
    u.searchParams.set("utm_source", source);
    u.searchParams.set("utm_medium", inbound.get("utm_medium") || "seed");
    u.searchParams.set("utm_campaign", inbound.get("utm_campaign") || "seed");
    a.href = u.toString();
  });
})();


// scene videos: zero download until scrolled near; pause when away.
// Safari (no VP9 WebM) gets the MP4, everyone else the smaller WebM.
(() => {
  const vids = document.querySelectorAll(".scene-video");
  if (!vids.length) return;
  const c = navigator.connection || {};
  if (c.saveData || /2g/.test(c.effectiveType || "") ||
      matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const io = new IntersectionObserver(es => es.forEach(e => {
    const v = e.target;
    if (e.isIntersecting) {
      if (!v.src) {
        const webm = v.canPlayType('video/webm; codecs="vp9"');
        v.src = v.dataset.name + (webm ? ".webm" : ".mp4") + "?v=" + v.dataset.ver;
      }
      v.play && v.play().catch(() => {});
    } else if (!v.paused) v.pause();
  }), { rootMargin: "240px 0px", threshold: 0.12 });
  vids.forEach(v => io.observe(v));
})();
