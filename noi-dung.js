/* =====================================================================
   Thay tên thương hiệu, liên hệ và ảnh đầu trang ở file này.
   Sửa phần nằm giữa hai dấu nháy "..." rồi lưu lại, tải lại trang là thấy.
   ===================================================================== */
const NOI_DUNG = {
  tenThuongHieu: "KIN",

  // Màu chủ đạo của cả trang: "do" (đỏ nhung) hoặc "tim" (tím phong lan)
  mau: "do",

  // Câu đi cùng tên: hiện ở đầu trang và cuối mọi trang. Dấu \n là chỗ xuống dòng
  cauGioiThieu: {
    vi: "Ngày về chung một nhà,\nchỉ cần nhớ mình đã hạnh phúc.",
    en: "The day you become family,\nall you need to remember is how happy you were.",
  },

  // Câu chuyện của chính bạn: vì sao bắt đầu làm nghề này. Mỗi đoạn một dòng trong ngoặc vuông.
  // Để trống [] thì phần này tự ẩn. Ví dụ: vi: ["Đoạn 1", "Đoạn 2"]
  chuyenCuaMinh: {
    vi: [],
    en: [],
  },

  // Nhạc nền: chép file MP3 vào thư mục của web rồi ghi tên vào đây, ví dụ "nhac.mp3". Để trống "" thì tắt nhạc.
  nhacNen: "nhac.mp3",

  // Ảnh lớn đầu trang: nên dùng ảnh ngang, rộng từ 2000px
  anhDauTrang: "anh/bia-den-nhung.jpg",

  // Hai ảnh kiểu ảnh rửa nằm cạnh phần Giới thiệu: nên là ảnh dọc, có khoảnh khắc
  anhGioiThieu: ["anh/me-va-con.jpg", "anh/du-an/nikko-1.jpg"],

  // Ảnh dọc cạnh phần "Tại sao lại là Kin?": nên chọn khoảnh khắc cảm xúc nhất
  anhLyDo: "anh/ba-va-con.jpg",

  // Đội ngũ: thêm hoặc bớt dòng tùy ý. moTa không hiện trên trang, chỉ dành cho người dùng trình đọc màn hình.
  // Muốn hiện tên dưới ảnh thì thêm: ten: ["Tên", "Name"], vaiTro: ["Vai trò", "Role"]
  doiNgu: [
    { anh: "anh/doi-ngu/chuan-bi.jpg", moTa: ["Chỉnh từng nếp áo trước giờ lễ", "Every last button before the ceremony"] },
    { anh: "anh/doi-ngu/don-le.jpg", moTa: ["Đứng chờ sẵn đón đoàn nhà trai", "Waiting to welcome the groom's party"] },
    { anh: "anh/doi-ngu/cung-dau-re.jpg", moTa: ["Chụp cùng dâu rể trong ngày vui", "With the couple on their big day"] },
    { anh: "anh/doi-ngu/deo-gang.jpg", moTa: ["Giúp cô dâu đeo găng tay", "Helping the bride with her glove"] },
  ],

  // Để trống "" nếu không dùng kênh đó, dòng ấy sẽ tự ẩn
  // (khi tất cả còn trống, trang hiện "Đang cập nhật")
  lienHe: {
    dienThoai: "",  // ví dụ "0901 234 567"
    zalo: "",       // số điện thoại, ví dụ "0901234567"
    facebook: "",   // link đầy đủ, ví dụ "https://facebook.com/tentrang"
    instagram: "",  // link đầy đủ
    email: "",
  },

  // Nội dung từng dự án nằm trong file du-an.js, nội dung gói nằm trong goi-dich-vu.js

  // Số dự án hiện ra trước khi bấm "Xem thêm"
  soDuAnHienTruoc: 9,
};
