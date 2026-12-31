import {
  publishRoomSnapshot,
  serializeRoomSnapshot,
  subscribeRoomCommands,
} from '@shared/sync-adapter.js';

/**
 * Đồng bộ trạng thái phòng từ Máy 1 lên Firebase (hoặc BroadcastChannel khi chưa cấu hình Firebase)
 * và lắng nghe lệnh quản trị gửi đúng vào mã phòng này.
 */
export function startPresentationSync({ roomCode, engine, onCommand }) {
  const createdAt = Date.now();
  const seenCommandIds = new Set();

  const unsubscribeState = engine.subscribe((state) => {
    const snapshot = serializeRoomSnapshot(roomCode, state, { createdAt });
    publishRoomSnapshot(roomCode, snapshot).catch((err) => {
      console.error('Lỗi đồng bộ trạng thái phòng:', err);
    });
  });

  const unsubscribeCommands = subscribeRoomCommands(roomCode, (cmd) => {
    if (!cmd?.eventId || seenCommandIds.has(cmd.eventId)) return;
    seenCommandIds.add(cmd.eventId);
    onCommand?.(cmd);
  });

  return () => {
    unsubscribeState();
    unsubscribeCommands();
  };
}
