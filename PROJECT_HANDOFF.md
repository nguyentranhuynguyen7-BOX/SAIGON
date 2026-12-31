# PROJECT HANDOFF — SÀI GÒN STOCK EXCHANGE

Tài liệu bàn giao nhanh để mở cuộc thoại mới mà không mất bối cảnh dự án.

## 1. Trạng thái hiện tại
- **Đã hoàn thành:** Giai đoạn **1 → 7** và toàn bộ các điều chỉnh theo yêu cầu.
- **Chưa làm / bước tiếp theo:** **Giai đoạn 8** (kiểm thử toàn diện 2 máy, tối ưu hiệu suất, triển khai hosting) + tùy chọn nâng cấp 3 tòa tháp bằng model `.glb` từ Blender vào `public/models/`.
- **Build gần nhất:** `npm.cmd run build` thành công (Vite v6.4.6, 72 modules, không lỗi).

## 2. Cách chạy dự án
```powershell
cd "D:\project\wed\thuyet_trinh\SAIGON-STOCK-EXCHANGE"
npm.cmd run dev
```
- **Link chơi (Presentation – không có nút sang Admin):** `http://localhost:5173/` (tự redirect vào `/presentation/`)
- **Link quản trị (Admin Control):** `http://localhost:5173/admin/`
- Trên PowerShell nếu gặp lỗi Execution Policy, luôn dùng `npm.cmd` thay vì `npm`.

## 3. Các tùy chỉnh & luật chơi đã chốt
1. **Tách riêng 2 đường dẫn:** Trang chơi không chứa link/nút chuyển sang Admin.
2. **Bố cục Presentation:**
   - **Trái:** 3 thẻ trạng thái công ty (xếp dọc) + **MARKET INDEX** (biểu đồ nến + vị thế chờ chốt giá).
   - **Phải:** Khu vực câu hỏi trắc nghiệm / giao dịch / chờ Admin / kết quả chạy nến.
3. **Phím tắt trên Presentation (không thêm nút):**
   - `A / B / C / D`: Trả lời câu hỏi.
   - `Enter / Space`: Chuyển tiếp sau màn hình kết quả câu hỏi.
   - `F`: Bật/tắt toàn màn hình (Fullscreen).
   - `M`: Bật/tắt âm thanh Web Audio.
4. **Thứ tự trả lời mỗi vòng:**
   - Mỗi vòng, các công ty còn sống trả lời **đúng 1 lượt** theo thứ tự `GEMINI` → `CHATGPT` → `CLAUDE` (không công ty nào trả lời 2 lượt liên tiếp).
   - Đúng → mở giao dịch (`MUA +1` / `BÁN -1`, đòn bẩy `×1 / ×2 / ×5 / ×10`) → công ty kế tiếp nhận **câu hỏi mới**.
   - Sai → trừ **25% tài sản hiện tại**, giấu đáp án nếu còn lượt → công ty kế tiếp nhận **lại đúng câu hỏi vừa sai**.
   - Hết 3 lượt → luôn vào `MARKET_CONTROL` (nếu cả 3 sai thì hiện thông báo *"Không có giao dịch nào trong vòng này."*).
5. **Biểu đồ & điều giá (Lightweight Charts v5):**
   - **Máy người chơi:** Chỉ được **xem** biểu đồ chạy nến & lãi/lỗ (không có thanh trượt/nút chọn giá).
   - **Admin:** Toàn quyền chọn/định giá **không giới hạn ±5%** (click bất kỳ vị trí nào trên biểu đồ hoặc nhập `%` tùy ý, chỉ giữ sàn kỹ thuật `>= 1`).
   - **Định giá trước:** Admin có thể nhấn **Định giá trước cho vòng** (`PRESET_MARKET_RATE`) ngay trong lúc các công ty đang trả lời.
   - **Chạy nhiều nến kịch tính:** 15 cây nến (`~250ms/nến`) chạy theo 3 kịch bản ngẫu nhiên `FAKEOUT`, `OVERSHOOT`, `MULTI_PEAK` (2–3 đỉnh/đáy) rồi dừng chính xác tại mức giá đích.
6. **Đồng bộ 2 máy (Firebase + Fallback):**
   - Mở `/presentation/` tự tạo mã phòng mặc định `SG-XXXX` (lưu `sessionStorage`).
   - `/admin/` hiển thị **Danh sách phòng đang có** theo thời gian thực.
   - Chưa có `.env.local` → tự chạy `LOCAL SYNC` (`BroadcastChannel` + `localStorage`). Có `.env.local` (từ `.env.example`) → tự chuyển sang `FIREBASE LIVE`.
7. **Admin Dashboard:**
   - Modal **Quản lý câu hỏi** (CRUD, import/export JSON, khôi phục mẫu, đồng bộ `UPDATE_QUESTIONS`).
   - Modal **Quản lý công ty** (đổi tên đầy đủ/ngắn, đồng bộ `UPDATE_COMPANIES`).
   - Panel **Lịch sử trận đấu** (3 tab: Giao dịch, Trả lời, Phá sản).
   - Có `try/catch` bảo vệ khởi tạo biểu đồ/đồng bộ và hỗ trợ đóng modal bằng nút `Đóng ✕`, click nền tối, hoặc `Esc`.
8. **3D & Hiệu ứng:**
   - TP.HCM giả lập: Sông Sài Gòn, bờ kè, cầu dây văng, đại lộ, quảng trường, skyline, procedural canvas textures.
   - 3 tòa tháp: Gemini (tháp đôi + 2 cầu kính), ChatGPT (tháp xoắn 8 tầng), Claude (khối xếp tầng cam đồng).
   - 4 chế độ camera GSAP (`CINEMATIC`, `CITY`, `COMPANY`, `CHAMPION`), hiệu ứng sụp đổ + bụi vỡ 3D (`destruction.js`), pháo hoa chiến thắng, âm thanh Web Audio (`sound.js`).

## 4. Cấu trúc file chính
- `shared/`: `constants.js`, `game-rules.js`, `validators.js`, `formatters.js`, `chart-service.js`, `sync-adapter.js`, `sample-questions.js`
- `presentation/js/`: `main.js`, `game/` (`game-engine.js`, `game-state.js`, `question-engine.js`, `round-manager.js`, `keyboard.js`), `3d/` (`scene.js`, `city.js`, `buildings.js`, `camera.js`, `lighting.js`, `textures.js`, `destruction.js`), `ui/` (`company-ui.js`, `question-ui.js`, `trading-ui.js`, `market-ui.js`, `result-ui.js`), `services/` (`firebase.js`, `room-service.js`, `sync-service.js`, `sound.js`)
- `admin/js/`: `main.js`, `dashboard.js`, `room-manager.js`, `question-manager.js`, `company-manager.js`, `chart-controller.js`, `game-controller.js`
- `firebase/`: `config.js`, `database-rules.json`, `schema.md`
- `.env.example`: Mẫu cấu hình Firebase để tạo `.env.local`
