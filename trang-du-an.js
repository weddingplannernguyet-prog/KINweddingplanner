/* ---------- Xem ảnh toàn màn hình ---------- */
const viewer = $("#viewer");
let set = [], at = 0, caption = "";
function show(i) {
  at = (i + set.length) % set.length;
  $("#v-img").src = set[at];
  $("#v-img").alt = caption;
  $("#v-cap").textContent = `${caption ? caption + " · " : ""}${at + 1} / ${set.length}`;
}
function openViewer(photos, i, text) {
  set = photos;
  caption = text;
  $(".v-prev").hidden = $(".v-next").hidden = photos.length < 2;
  show(i);
  viewer.showModal();
  document.documentElement.style.overflow = "hidden";
}
viewer.addEventListener("close", () => (document.documentElement.style.overflow = ""));
$(".v-close").onclick = () => viewer.close();
$(".v-prev").onclick = () => show(at - 1);
$(".v-next").onclick = () => show(at + 1);
viewer.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") show(at - 1);
  if (e.key === "ArrowRight") show(at + 1);
});
let startX = 0;
viewer.addEventListener("touchstart", (e) => (startX = e.touches[0].clientX), { passive: true });
viewer.addEventListener("touchend", (e) => {
  const d = e.changedTouches[0].clientX - startX;
  if (Math.abs(d) > 50) show(at + (d < 0 ? 1 : -1));
});

/* ---------- Nội dung trang dự án (sửa trong du-an.js) ---------- */
const key = document.body.dataset.duAn;
const P = DU_AN[key];

/* Khối "Điểm nhấn" ngay dưới phần mở đầu */
function veDiemNhan(d) {
  $("#diem-nhan")?.remove();
  if (!d) return;
  const kids = [el("p", { className: "label", textContent: t(["Điểm nhấn", "Highlight"]) })];
  if (d.doi) kids.push(el("h2", { textContent: d.doi }));
  kids.push(el("p", { className: "dn-cau", textContent: t(d.cau) }));
  if (d.loi) kids.push(el("blockquote", {}, el("p", { textContent: t(d.loi) }), ...(d.ai ? [el("cite", { textContent: t(d.ai) })] : [])));
  if (d.ekip) kids.push(el("p", { className: "dn-ekip" }, el("span", { textContent: t(["Cùng thực hiện", "Made together with"]) }), d.ekip));
  $(".intro").after(el("section", { id: "diem-nhan", className: "diem-nhan" }, el("div", { className: "wrap" }, ...kids)));
}

function renderPage() {
  document.title = `${t(P.ten)} | ${D.tenThuongHieu}`;
  $("#ten").textContent = t(P.ten);
  $("#mo-dau").textContent = t(P.moDau);
  $("#nhap").hidden = P.daXacNhan;

  // Màu nhấn và bảng màu riêng của tiệc này
  if (P.mau) {
    document.documentElement.style.setProperty("--accent", P.mau.nhan);
    $("#bang-mau").replaceChildren(
      el("p", { className: "label", textContent: t(["Bảng màu của tiệc", "The colours of the day"]) }),
      el("ul", {}, ...P.mau.bang.map(([c, vi, en]) => el("li", {}, el("i", { style: `background:${c}` }), el("span", { textContent: lang === "vi" ? vi : en }), el("small", { textContent: c })))));
  }
  $("#bang-mau").hidden = !P.mau;

  const missing = ["Cần bổ sung", "To be added"];
  const rows = [
    [["Dịch vụ", "Service"], P.loai && [P.loai, P.loai]],
    [["Quy mô", "Size"], P.quyMo],
    [["Địa điểm", "Venue"], P.diaDiem],
    [["Vai trò", "Role"], P.vaiTro],
  ].filter((r) => r[1] || !P.daXacNhan);
  $("#thong-tin").hidden = !rows.length;
  $("#thong-tin").replaceChildren(...rows.map(([k, v]) =>
    el("div", {}, el("dt", { textContent: t(k) }), el("dd", { textContent: t(v || missing), className: v ? "" : "missing" }))));

  const open = (i) => () => openViewer(P.anh, i, t(P.ten));
  const button = (src, i) => {
    const b = el("button", { type: "button", className: "shot", onclick: open(i) }, photo(src, ""));
    b.setAttribute("aria-label", `${lang === "vi" ? "Xem ảnh" : "View photo"} ${i + 1}`);
    return b;
  };
  $("#anh-bia").replaceChildren(button(P.anh[0], 0));
  $("#anh").replaceChildren(...P.anh.slice(1).map((src, i) => button(src, i + 1)));

  veDiemNhan(P.diemNhan);
  if (P.chuyen && $("#cau-chuyen")) $("#cau-chuyen").replaceChildren(...P.chuyen.map((c) => el("div", {}, el("h3", { textContent: t(c.ten) }), el("p", { textContent: t(c.mo) }))));
  $("#viec").closest(".split").hidden = !P.viec.length;
  $("#viec").replaceChildren(list(P.viec));
  $("#goi").href = GOI[P.goi].link;

  const keys = duAnHien();
  const at = keys.indexOf(key);
  $("#khac").replaceChildren(...[1, 2, 3].map((n) => projectCard(DU_AN[keys[(at + n) % keys.length]])));
}
setLang(lang);
