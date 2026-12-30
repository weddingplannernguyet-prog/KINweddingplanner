/* Phần dùng chung cho mọi trang. Mỗi trang tự khai báo hàm renderPage(). */
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const D = NOI_DUNG;
document.documentElement.dataset.mau = D.mau;
let lang = "vi";
try { if (localStorage.getItem("lang") === "en") lang = "en"; } catch {}

function el(tag, props = {}, ...kids) {
  const e = Object.assign(document.createElement(tag), props);
  e.append(...kids);
  return e;
}

/* Dự án có dòng an: true thì không hiện ra trang */
const duAnHien = () => Object.keys(DU_AN).filter((k) => !DU_AN[k].an);

/* Chọn câu theo ngôn ngữ từ cặp ["tiếng Việt", "tiếng Anh"] */
const t = (pair) => pair[lang === "vi" ? 0 : 1];
const list = (items) => el("ul", { className: "list" }, ...items.map((i) => el("li", { textContent: t(i) })));
function photo(src, alt) {
  const img = el("img", { alt, loading: "lazy" });
  img.src = src;
  return el("span", { className: "frame" }, img);
}
/* Năm chấm màu nhỏ của tiệc, lấy từ mau.bang trong du-an.js */
function dots(p) {
  if (!p.mau) return [];
  const row = el("span", { className: "dots" }, ...p.mau.bang.map(([c, vi, en]) => el("i", { title: lang === "vi" ? vi : en, style: `background:${c}` })));
  row.setAttribute("aria-hidden", "true");
  return [row];
}
function projectCard(p) {
  const info = [p.loai, p.diaDiem && t(p.diaDiem), p.quyMo && t(p.quyMo)].filter(Boolean).join(" · ");
  return el("a", { className: "shot", href: p.link }, photo(p.anh[0], ""), el("strong", { textContent: t(p.ten) }), el("small", { textContent: info }), ...dots(p));
}

/* Ảnh và khối chữ hiện dần khi cuộn tới (gọi lại sau mỗi lần vẽ trang) */
document.documentElement.classList.add("js");
const hienDan = "IntersectionObserver" in window && new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); hienDan.unobserve(e.target); } });
}, { rootMargin: "0px 0px -8% 0px" });
function reveal() {
  $$(".shot, .print, .team figure, .services li, .reasons, .promise, .bang-mau, main h2, main .label, .story p:not(.label), .dream, .under, .opening, .facts, .contact").forEach((e) => {
    if (!hienDan) return;
    if (e.classList.contains("reveal")) return;
    e.classList.add("reveal");
    hienDan.observe(e);
  });
}

$$("[data-brand]").forEach((e) => (e.textContent = D.tenThuongHieu));
$("#year").textContent = new Date().getFullYear();
$$("[data-en]").forEach((e) => (e.dataset.vi = e.textContent));

/* ---------- Đổi ngôn ngữ ---------- */
function setLang(next) {
  lang = next;
  try { localStorage.setItem("lang", lang); } catch {}
  document.documentElement.lang = lang;
  $$("[data-en]").forEach((e) => (e.textContent = e.dataset[lang]));
  $$("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.lang === lang));
  $$("[data-tagline]").forEach((e) => (e.textContent = D.cauGioiThieu[lang]));
  renderPage();
  reveal();
}
$$("[data-lang]").forEach((b) => (b.onclick = () => setLang(b.dataset.lang)));

/* ---------- Menu ---------- */
const burger = $(".burger"), menu = $("#menu");
function toggle(open) {
  menu.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", open);
}
burger.onclick = () => toggle(!menu.classList.contains("open"));
menu.addEventListener("click", (e) => e.target.closest("a") && toggle(false));
addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menu.classList.contains("open")) { toggle(false); burger.focus(); }
});

const links = $$("nav a");
const seen = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) links.forEach((a) => a.classList.toggle("on", a.hash === "#" + e.target.id));
  });
}, { rootMargin: "-45% 0px -50% 0px" });
$$("main section[id]").forEach((s) => seen.observe(s));
