import { sendAdminCommand } from '@shared/sync-adapter.js';

/**
 * Gửi lệnh điều khiển trận đấu (Bắt đầu, Tạm dừng, Tiếp tục, Kết thúc, Reset, Chốt giá)
 * tới đúng mã phòng đang chọn kèm eventId duy nhất chống thực thi trùng.
 */
export async function dispatchAdminAction({ roomCode, type, payload = null, adminId = null, onLog }) {
  if (!roomCode) {
    onLog?.('Vui lòng chọn một phòng trong "Danh sách phòng đang có" trước.');
    return null;
  }

  try {
    const command = await sendAdminCommand(roomCode, type, payload, adminId);
    onLog?.(`Đã gửi lệnh [${type}] → ${roomCode} (mã: ${command.eventId.slice(-6)}).`);
    return command;
  } catch (err) {
    onLog?.(`Lỗi gửi lệnh [${type}]: ${err.message}`);
    return null;
  }
}
