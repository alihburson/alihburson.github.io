// ---------- theme ----------
const root = document.documentElement;
const saved = (() => { try { return localStorage.getItem("theme"); } catch (e) { return null; } })();
root.dataset.theme = saved || (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
document.getElementById("theme").onclick = () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
};

// ---------- typed headline ----------
(function () {
  const el = document.getElementById("typed");
  const words = SITE.typed;
  let w = 0, i = 0, del = false;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) { el.textContent = words[0]; return; }
  function tick() {
    const word = words[w];
    i += del ? -1 : 1;
    el.textContent = word.slice(0, i);
    let delay = del ? 35 : 75;
    if (!del && i === word.length) { del = true; delay = 1600; }
    else if (del && i === 0) { del = false; w = (w + 1) % words.length; delay = 300; }
    setTimeout(tick, delay);
  }
  tick();
})();

// ---------- projects ----------
const grid = document.getElementById("grid");
const chips = document.getElementById("chips");
let active = null;

const allTags = [...new Set(PROJECTS.flatMap(p => p.tags))].sort();
function renderChips() {
  chips.innerHTML = "";
  ["All", ...allTags].forEach(t => {
    const b = document.createElement("button");
    b.className = "chip" + ((t === "All" && !active) || t === active ? " on" : "");
    b.textContent = t;
    b.onclick = () => { active = t === "All" || t === active ? null : t; renderChips(); applyFilter(); };
    chips.appendChild(b);
  });
}
function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])); }
PROJECTS.forEach(p => {
  const links = (p.links || []).filter(l => l.url);
  const card = document.createElement("article");
  card.className = "card";
  card.dataset.tags = p.tags.join("|");
  card.innerHTML = `
    <span class="badge ${p.status}">${p.status === "building" ? "in progress" : p.status}</span>
    <h3>${esc(p.title)}</h3>
    <p>${esc(p.blurb)}</p>
    <div class="more"><div>
      <ul>${p.details.map(d => `<li>${esc(d)}</li>`).join("")}</ul>
      ${links.length ? `<div class="plinks">${links.map(l => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} →</a>`).join("")}</div>` : ""}
    </div></div>
    <div class="tags">${p.tags.map(t => `<span>${esc(t)}</span>`).join("")}</div>`;
  card.onclick = e => { if (e.target.tagName !== "A") card.classList.toggle("open"); };
  card.onmousemove = e => {
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", e.clientX - r.left + "px");
    card.style.setProperty("--my", e.clientY - r.top + "px");
  };
  grid.appendChild(card);
});
function applyFilter() {
  grid.querySelectorAll(".card").forEach(c =>
    c.classList.toggle("hide", !!active && !c.dataset.tags.split("|").includes(active)));
}
renderChips();

// ---------- experience / contact ----------
document.getElementById("timeline").innerHTML = EXPERIENCE.map(x =>
  `<li><small>${esc(x.when)}</small><h3>${esc(x.role)} · ${esc(x.org)}</h3><p>${esc(x.text)}</p></li>`).join("");
document.getElementById("contactLinks").innerHTML = [
  ["Email", "mailto:" + SITE.email], ["GitHub", SITE.github], ["LinkedIn", SITE.linkedin]
].map(([l, u]) => `<a class="btn" href="${esc(u)}" target="_blank" rel="noopener">${l}</a>`).join("");
document.getElementById("year").textContent = new Date().getFullYear();

// ---------- background: drifting forecast lines that react to the mouse ----------
(function () {
  const cv = document.getElementById("bg"), ctx = cv.getContext("2d");
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  let W, H, mouse = { x: -999, y: -999 };
  const N = 7, lines = [];
  function size() { W = cv.width = innerWidth; H = cv.height = innerHeight; }
  addEventListener("resize", size); size();
  addEventListener("mousemove", e => { mouse.x = e.clientX; mouse.y = e.clientY; });
  for (let k = 0; k < N; k++) lines.push({ y: H * (0.2 + 0.6 * Math.random()), ph: Math.random() * 9, sp: 0.15 + Math.random() * 0.2, amp: 30 + Math.random() * 50 });
  function color(a) {
    return root.dataset.theme === "light" ? `rgba(13,159,110,${a})` : `rgba(110,231,183,${a})`;
  }
  let t = 0;
  (function frame() {
    t += 0.01;
    ctx.clearRect(0, 0, W, H);
    lines.forEach((L, k) => {
      ctx.beginPath();
      for (let x = 0; x <= W; x += 14) {
        let y = L.y + Math.sin(x * 0.004 + t * L.sp * 4 + L.ph) * L.amp + Math.sin(x * 0.011 + t + k) * 12;
        const dx = x - mouse.x, dy = y - mouse.y, d = Math.hypot(dx, dy);
        if (d < 160) y += (dy / (d || 1)) * (160 - d) * 0.35;
        x ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
      }
      ctx.strokeStyle = color(0.07 + 0.02 * k);
      ctx.lineWidth = 1.5;
      ctx.stroke();
    });
    requestAnimationFrame(frame);
  })();
})();
