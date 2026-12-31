/* Màn "Chạm để vào" và nhạc nền. File nhạc khai báo ở nhacNen trong noi-dung.js. */
(() => {
  const nho = (k, v) => {
    try { return v === undefined ? sessionStorage.getItem(k) : sessionStorage.setItem(k, v); } catch { return null; }
  };
  let may = null, nut = null;

  if (D.nhacNen) {
    may = new Audio(D.nhacNen);
    may.loop = true;
    may.preload = "auto";
    nut = el("button", { type: "button", className: "nut-nhac" }, el("i"), el("i"), el("i"));
    nut.setAttribute("aria-label", "Bật hoặc tắt nhạc / Music on or off");
    nut.setAttribute("aria-pressed", "false");
    document.body.append(nut);
    may.addEventListener("play", () => nut.setAttribute("aria-pressed", "true"));
    may.addEventListener("pause", () => nut.setAttribute("aria-pressed", "false"));
    nut.onclick = () => {
      nho("nhac", may.paused ? "bat" : "tat");
      may.paused ? phat() : may.pause();
    };
    /* Sang trang khác thì phát tiếp từ đoạn đang nghe */
    may.addEventListener("loadedmetadata", () => (may.currentTime = Number(nho("nhacGiay")) || 0), { once: true });
    addEventListener("pagehide", () => nho("nhacGiay", may.currentTime));
    if (nho("nhac") === "bat") phat().catch(() => {
      /* Trình duyệt chặn tự phát: chờ lần chạm đầu tiên */
      addEventListener("pointerdown", (e) => !nut.contains(e.target) && nho("nhac") === "bat" && phat(), { once: true });
    });
  }

  /* Nhạc to dần trong khoảng 2 giây (iPhone không cho chỉnh âm lượng, sẽ phát luôn) */
  function phat() {
    may.volume = 0;
    const p = may.play();
    const tang = setInterval(() => {
      may.volume = Math.min(0.7, may.volume + 0.05);
      if (may.volume >= 0.7 || may.paused) clearInterval(tang);
    }, 140);
    return p;
  }

  const chao = document.getElementById("chao");
  if (!chao) return;
  chao.focus();
  const vao = () => {
    nho("daChao", "1");
    document.documentElement.classList.remove("dang-chao");
    chao.classList.add("tat");
    setTimeout(() => chao.remove(), 1000);
    if (may) { nho("nhac", "bat"); phat().catch(() => {}); }
  };
  chao.addEventListener("click", vao, { once: true });
  chao.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); chao.click(); }
  });
})();
