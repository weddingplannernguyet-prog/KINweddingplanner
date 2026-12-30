/* ---------- Trang chủ ---------- */
$("#hero-img").src = D.anhDauTrang;
$("#anh-gioi-thieu").replaceChildren(...D.anhGioiThieu.map((src) => el("div", { className: "print" }, photo(src, ""))));
$("#anh-ly-do").replaceChildren(photo(D.anhLyDo, ""));

let showAll = false;
function renderProjects() {
  const all = duAnHien().map((k) => DU_AN[k]);
  const list = showAll ? all : all.slice(0, D.soDuAnHienTruoc);
  $("#grid").replaceChildren(...list.map(projectCard));
  $("#more").hidden = list.length === all.length;
}
$("#more").onclick = () => {
  const first = D.soDuAnHienTruoc;
  showAll = true;
  renderProjects();
  $("#grid").children[first].focus();
};

function renderContact() {
  const c = D.lienHe;
  const all = [
    [["Điện thoại", "Phone"], c.dienThoai, "tel:" + c.dienThoai.replace(/[^\d+]/g, "")],
    [["Zalo", "Zalo"], c.zalo, "https://zalo.me/" + c.zalo.replace(/\D/g, "")],
    [["Facebook", "Facebook"], c.facebook, c.facebook],
    [["Instagram", "Instagram"], c.instagram, c.instagram],
    [["Email", "Email"], c.email, "mailto:" + c.email],
  ];
  const rows = all.filter((r) => r[1]);
  const items = rows.map(([name, text, href]) => {
    const a = el("a", { href, textContent: text.replace(/^https?:\/\/(www\.)?/, "") });
    if (href.startsWith("http")) Object.assign(a, { target: "_blank", rel: "noopener" });
    return el("div", {}, el("dt", { textContent: t(name) }), el("dd", {}, a));
  });
  if (!items.length) {
    // Chưa điền gì trong noi-dung.js: hiện sẵn khung các kênh
    items.push(...all.map(([name]) => el("div", {}, el("dt", { textContent: t(name) }), el("dd", { className: "wait", textContent: t(["Đang cập nhật", "Coming soon"]) }))));
  }
  $("#contact").replaceChildren(...items);
}

function renderTeam() {
  $("#doi-ngu").replaceChildren(...D.doiNgu.map((p) => {
    const f = el("figure", {}, photo(p.anh, t(p.moTa || p.ten)));
    if (p.ten) f.append(el("figcaption", {}, el("strong", { textContent: t(p.ten) }), ...(p.vaiTro ? [el("small", { textContent: t(p.vaiTro) })] : [])));
    return f;
  }));
}

function renderPage() {
  renderTeam();
  document.title = `${D.tenThuongHieu} | Wedding Planning & Coordination`;
  const story = D.chuyenCuaMinh[lang].length ? D.chuyenCuaMinh[lang] : D.chuyenCuaMinh.vi;
  $("#chuyen").hidden = !story.length;
  $("#chuyen").replaceChildren(...story.map((p) => el("p", { textContent: p })));
  renderProjects();
  renderContact();
}
setLang(lang);

/* ---------- Dải ảnh tự trôi ngang (rê chuột hoặc chạm thì dừng) ---------- */
const dai = $("#dai-anh"), track = dai.querySelector(".dai-track");
const itSelf = matchMedia("(prefers-reduced-motion: reduce)").matches;
const covers = duAnHien().map((k) => DU_AN[k]);
[...covers, ...covers].forEach((p, i) => {
  const a = el("a", { href: p.link }, photo(p.anh[0], p.ten[0]));
  if (i >= covers.length) { a.tabIndex = -1; a.setAttribute("aria-hidden", "true"); }
  track.append(a);
});
let pos = 0, last = 0, nghiDen = 0, re = false;
const vong = () => track.children[covers.length].offsetLeft - track.children[0].offsetLeft;
function troi(now) {
  const dt = Math.min(now - (last || now), 50);
  last = now;
  if (!re && now > nghiDen && !dai.matches(":focus-within")) {
    pos = (pos + dt * 0.04) % vong();
    track.scrollLeft = pos;
  } else pos = track.scrollLeft % vong();
  requestAnimationFrame(troi);
}
const nghi = () => (nghiDen = performance.now() + 2500);
dai.addEventListener("pointerenter", (e) => e.pointerType === "mouse" && (re = true));
dai.addEventListener("pointerleave", () => (re = false));
["touchstart", "touchmove", "wheel"].forEach((n) => track.addEventListener(n, nghi, { passive: true }));
function nhay(huong) {
  nghi();
  const buoc = track.children[1].offsetLeft - track.children[0].offsetLeft;
  if (huong < 0 && track.scrollLeft < buoc) track.scrollLeft += vong();
  track.scrollBy({ left: huong * buoc, behavior: "smooth" });
}
dai.querySelector(".dai-truoc").onclick = () => nhay(-1);
dai.querySelector(".dai-sau").onclick = () => nhay(1);
if (!itSelf) requestAnimationFrame(troi);

/* ---------- Ảnh đầu trang trượt chậm khi cuộn ---------- */
if (!itSelf) {
  const bia = $("#hero-img");
  addEventListener("scroll", () => {
    if (scrollY < innerHeight) bia.style.translate = `0 ${scrollY * 0.3}px`;
  }, { passive: true });
}
