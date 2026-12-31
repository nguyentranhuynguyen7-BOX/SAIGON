# Sài Gòn Stock Exchange

Web game 3D mô phỏng sàn chứng khoán giữa 3 tập đoàn AI (**Gemini**, **ChatGPT**, **Claude**) trong bối cảnh trung tâm TP.HCM giả lập.

## Trạng thái hiện tại: Giai đoạn 1 – Khởi tạo dự án
- Đã dựng đầy đủ cấu trúc thư mục theo đặc tả kỹ thuật.
- Đã cấu hình **Vite** (multi-page: Hub, Presentation, Admin), **Three.js**, và **GSAP**.
- Đã xây dựng lớp dùng chung (`shared/`): hằng số, luật chơi, kiểm tra dữ liệu, định dạng hiển thị.
- Đã tạo giao diện nền tảng cho:
  - **Hub** (`/`): Trang chọn mở nhanh Máy trình chiếu hoặc Máy quản trị.
  - **Presentation** (`/presentation/`): Bố cục sàn chứng khoán 3D (có khung Three.js nền với 3 khối tháp tượng trưng sơ bộ), thanh chỉ số 3 tập đoàn, khu vực câu hỏi và market index.
  - **Admin** (`/admin/`): Bố cục bảng điều hành (header kết nối phòng, sidebar 3 công ty, vùng biểu đồ nến, panel trạng thái & điều khiển).

## Cài đặt & Chạy thử
```bash
npm install
npm run dev
```

> Lưu ý trên Windows PowerShell nếu gặp lỗi `running scripts is disabled`, dùng `npm.cmd`:
> ```powershell
> npm.cmd install
> npm.cmd run dev
> ```

Truy cập:
- Link chơi (Presentation – không có nút chuyển sang Admin): `http://localhost:5173/` (tự chuyển vào `/presentation/`)
- Link quản trị (Admin Control): `http://localhost:5173/admin/`

## Build sản phẩm
```bash
npm run build
npm run preview
```

## Lộ trình tiếp theo
- **Giai đoạn 2**: Game Engine (quản lý lượt, câu hỏi, phím A/B/C/D, cướp câu, giao dịch Mua/Bán, phá sản).
- **Giai đoạn 3**: Biểu đồ nến Lightweight Charts tương tác.
- **Giai đoạn 4**: Đồng bộ 2 máy qua Firebase Realtime Database.
