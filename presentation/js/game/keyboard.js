import { ANSWER_KEYS } from '@shared/constants.js';

function isEditableTarget(target) {
  return (
    target instanceof HTMLInputElement ||
    target instanceof HTMLTextAreaElement ||
    target instanceof HTMLSelectElement ||
    target?.isContentEditable
  );
}

export function bindAnswerKeyboard(onAnswer) {
  function handler(event) {
    if (event.ctrlKey || event.altKey || event.metaKey) return;
    if (isEditableTarget(event.target)) return;
    const key = event.key.toUpperCase();
    if (!ANSWER_KEYS.includes(key)) return;
    onAnswer(key);
  }

  window.addEventListener('keydown', handler);
  return () => window.removeEventListener('keydown', handler);
}

/**
 * Nhấn phím F để bật / thoát chế độ toàn màn hình (Fullscreen), không cần nút bấm.
 */
export function bindFullscreenKey() {
  async function handler(event) {
    if (event.ctrlKey || event.altKey || event.metaKey) return;
    if (isEditableTarget(event.target)) return;
    if (event.key.toUpperCase() !== 'F') return;

    event.preventDefault();
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Bỏ qua nếu trình duyệt chặn fullscreen API
    }
  }

  window.addEventListener('keydown', handler);
  return () => window.removeEventListener('keydown', handler);
}
