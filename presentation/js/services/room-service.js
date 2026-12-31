import { getOrCreateSessionRoomCode } from '@shared/sync-adapter.js';

/**
 * Khi một máy mở trang chơi, mặc định tự cấp một mã phòng duy nhất cho phiên đó.
 */
export function ensureDefaultRoomCode() {
  return getOrCreateSessionRoomCode();
}
