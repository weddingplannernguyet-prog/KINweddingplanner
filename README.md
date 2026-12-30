# KIN | Wedding Planning & Coordination

Website giới thiệu KIN, viết bằng HTML, CSS và JavaScript thuần. Không cần cài đặt: mở `index.html` là xem được.

## Sửa nội dung ở đâu

| Muốn sửa | File |
|---|---|
| Tên, câu giới thiệu, ảnh bìa, ảnh đội ngũ, liên hệ | `noi-dung.js` |
| Dự án: tên, địa điểm, số khách, hình | `du-an.js` |
| Chi tiết các gói dịch vụ | `goi-dich-vu.js` |
| Chữ trên trang chủ | `index.html` |
| Màu, cỡ chữ, bố cục | `style.css` |
| Hình ảnh | thư mục `anh/` |

Mỗi câu có hai bản: tiếng Việt trước, tiếng Anh sau. Trong `index.html`, bản tiếng Anh nằm ở `data-en`.

## Các file còn lại

- `du-an-*.html`: mỗi đám cưới một trang, nội dung lấy từ `du-an.js`
- `goi-*.html`: mỗi gói dịch vụ một trang, nội dung lấy từ `goi-dich-vu.js`
- `chung.js`: menu, đổi ngôn ngữ, phần dùng chung
- `script.js`, `trang-du-an.js`, `goi.js`: phần hiển thị của trang chủ, trang dự án, trang gói

## Đưa lên GitHub Pages

1. Tạo repository công khai, tải toàn bộ nội dung thư mục này lên (`index.html` nằm ở cấp ngoài cùng).
2. Vào **Settings > Pages**, chọn **Deploy from a branch**, nhánh `main`, thư mục `/ (root)`, rồi **Save**.
