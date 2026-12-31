import { formatRound } from '@shared/formatters.js';

export function renderRoomList(container, rooms, selectedRoomCode) {
  if (!container) return;

  if (!rooms || rooms.length === 0) {
    container.innerHTML =
      '<p class="muted">Chưa có phòng nào đang mở. Hãy mở link chơi <code>/presentation/</code> trên một tab hoặc máy khác.</p>';
    return;
  }

  container.innerHTML = rooms
    .map((room) => {
      const code = room.roomCode;
      const status = room.metadata?.status || 'LOBBY';
      const round = room.gameState?.round || 1;
      const phase = room.gameState?.phase || 'LOBBY';
      const lastTime = room.metadata?.lastActiveAt
        ? new Date(room.metadata.lastActiveAt).toLocaleTimeString('vi-VN')
        : '--';
      const isSelected = code === selectedRoomCode;

      return `
        <article class="room-item ${isSelected ? 'selected' : ''}" data-room-code="${code}">
          <div class="room-item-top">
            <span class="room-item-code">${code}</span>
            <span class="badge badge-warn">${status}</span>
          </div>
          <div class="room-item-meta">
            <div>${formatRound(round)} · Phase: <strong>${phase}</strong></div>
            <div>Hoạt động gần nhất: ${lastTime}</div>
          </div>
          <div class="room-item-actions">
            <button type="button" class="btn ${isSelected ? 'btn-primary' : 'btn-secondary'}" data-select-room="${code}">
              ${isSelected ? 'Đang điều khiển' : 'Chọn điều khiển'}
            </button>
            <button type="button" class="btn btn-danger" data-delete-room="${code}" title="Xóa phòng khỏi danh sách">
              Xóa
            </button>
          </div>
        </article>
      `;
    })
    .join('');
}
