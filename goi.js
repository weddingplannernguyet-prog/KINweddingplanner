/* Trang chi tiết gói: nội dung nằm trong goi-dich-vu.js */
const key = document.body.dataset.goi;
const G = GOI[key];

function renderPage() {
  document.title = `${t(G.ten)} | ${D.tenThuongHieu}`;
  $("#ten").textContent = t(G.ten);
  $("#mo-dau").textContent = t(G.moDau);
  $("#tong-quan").replaceChildren(...G.tongQuan.map(([k, v]) => el("div", {}, el("dt", { textContent: t(k) }), el("dd", { textContent: t(v) }))));
  $("#noi-dung").replaceChildren(...G.noiDung.map((b) => el("div", {}, el("h3", { textContent: t(b.ten) }), list(b.viec))));

  $("#goi-khac").replaceChildren(...Object.entries(GOI).filter(([k]) => k !== key).map(([, g]) =>
    el("li", {}, el("a", { href: g.link },
      el("h3", { textContent: t(g.ten) }),
      el("p", { textContent: t(g.tongQuan[0][1]) }),
      el("span", { className: "crew" }, el("b", { textContent: lang === "vi" ? "Xem chi tiết" : "See full scope" }))))));
}
setLang(lang);
