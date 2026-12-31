import { COMPANY_IDS, QUESTION_TYPES } from '@shared/constants.js';
import { formatTFPattern, getQuestionType, normalizeTFCorrectAnswers } from '@shared/validators.js';
import {
  formatCurrency,
  formatMarketIndex,
  formatPercent,
  formatRound,
} from '@shared/formatters.js';
import {
  deleteRoom,
  getSyncMode,
  signInAdmin,
  signOutAdmin,
  subscribeAuthState,
  subscribeRoomList,
} from '@shared/sync-adapter.js';
import { renderAdminCompanies } from './dashboard.js';
import { renderRoomList } from './room-manager.js';
import { getCompaniesConfig, saveCompaniesConfig } from './company-manager.js';
import { QuestionManager } from './question-manager.js';
import { initChartController } from './chart-controller.js';
import { dispatchAdminAction } from './game-controller.js';

const companyListEl = document.getElementById('admin-company-list');
const roomCodeEl = document.getElementById('room-code');
const connectionBadgeEl = document.getElementById('connection-badge');
const roomListEl = document.getElementById('admin-room-list');
const roomCountBadgeEl = document.getElementById('room-count-badge');
const logEl = document.getElementById('admin-log');
const chartContainer = document.getElementById('admin-chart-container');
const indexBadgeEl = document.getElementById('admin-index-badge');
const timerBadgeEl = document.getElementById('admin-timer-badge');
const targetLabelEl = document.getElementById('admin-target-label');
const statePhaseEl = document.getElementById('state-phase');
const stateRoundEl = document.getElementById('state-round');
const stateActiveCompanyEl = document.getElementById('state-active-company');
const stateQuestionEl = document.getElementById('state-question');
const stateScheduledPriceEl = document.getElementById('state-scheduled-price');
const customPctInputEl = document.getElementById('admin-custom-pct');
const toggleTimerBtn = document.getElementById('btn-toggle-timer');
const historyListEl = document.getElementById('admin-history-list');

const authToggleBtn = document.getElementById('btn-auth-toggle');
const authBarEl = document.getElementById('admin-auth-bar');
const authEmailEl = document.getElementById('auth-email');
const authPasswordEl = document.getElementById('auth-password');
const authLoginBtn = document.getElementById('btn-auth-login');
const authLogoutBtn = document.getElementById('btn-auth-logout');
const authStatusTextEl = document.getElementById('auth-status-text');

// Modal Question Manager elements
const modalQuestions = document.getElementById('modal-questions');
const qmListEl = document.getElementById('qm-list');
const qmForm = document.getElementById('qm-form');
const qmIdEl = document.getElementById('qm-id');
const qmTypeEl = document.getElementById('qm-type');
const qmCategoryEl = document.getElementById('qm-category');
const qmQuestionEl = document.getElementById('qm-question');
const qmImageEl = document.getElementById('qm-image');
const qmImagePreviewEl = document.getElementById('qm-image-preview');
const qmImagePreviewImgEl = document.getElementById('qm-image-preview-img');
const qmLabelAEl = document.getElementById('qm-label-a');
const qmLabelBEl = document.getElementById('qm-label-b');
const qmRowCEl = document.getElementById('qm-row-c');
const qmRowDEl = document.getElementById('qm-row-d');
const qmAnsAEl = document.getElementById('qm-ans-a');
const qmAnsBEl = document.getElementById('qm-ans-b');
const qmAnsCEl = document.getElementById('qm-ans-c');
const qmAnsDEl = document.getElementById('qm-ans-d');
const qmMcqCorrectRowEl = document.getElementById('qm-mcq-correct-row');
const qmTfCorrectWrapEl = document.getElementById('qm-tf-correct-wrap');
const qmTfAEl = document.getElementById('qm-tf-a');
const qmTfBEl = document.getElementById('qm-tf-b');
const qmTfCEl = document.getElementById('qm-tf-c');
const qmTfDEl = document.getElementById('qm-tf-d');
const qmCorrectEl = document.getElementById('qm-correct');
const qmExplanationEl = document.getElementById('qm-explanation');
const qmDeleteBtn = document.getElementById('btn-qm-delete');

// Modal Company Manager elements
const modalCompanies = document.getElementById('modal-companies');
const cmForm = document.getElementById('cm-form');
const cmFieldsEl = document.getElementById('cm-fields');

const syncMode = getSyncMode();
const questionManager = new QuestionManager();

let currentRooms = [];
let selectedRoomCode = null;
let currentAdminUser = null;
let activeHistoryTab = 'transactions';
let activeQuestionTab = QUESTION_TYPES.MCQ;
let editingQuestionId = null;

if (connectionBadgeEl) {
  connectionBadgeEl.textContent = syncMode === 'firebase' ? 'FIREBASE LIVE' : 'LOCAL SYNC';
}

function escapeHtml(text) {
  return String(text ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function logMessage(message) {
  if (!logEl) return;
  const time = new Date().toLocaleTimeString('vi-VN');
  logEl.textContent = `[${time}] ${message}`;
}

renderAdminCompanies(companyListEl, getCompaniesConfig());

let chartController = null;
try {
  chartController = initChartController({
    container: chartContainer,
    onPricePreview: (selection) => {
      if (targetLabelEl) {
        targetLabelEl.textContent = chartController.formatSelectionText(selection);
        targetLabelEl.style.color = selection.changeRate >= 0 ? '#34d399' : '#fbbf24';
      }
      logMessage(`Đã chọn mức giá mục tiêu ${chartController.formatSelectionText(selection)}.`);
    },
    onCandleCommitted: ({ candle, source }) => {
      if (indexBadgeEl) {
        indexBadgeEl.textContent = formatMarketIndex(candle.close);
      }
      if (targetLabelEl) {
        targetLabelEl.textContent = 'Chưa chọn (click lên biểu đồ để chọn giá mới)';
        targetLabelEl.style.color = '';
      }
      if (toggleTimerBtn) {
        toggleTimerBtn.textContent = 'Bắt đầu đếm ngược 20s';
      }

      if (selectedRoomCode) {
        dispatchAdminAction({
          roomCode: selectedRoomCode,
          type: source === 'manual-click' ? 'SETTLE_MARKET' : 'AUTO_MARKET',
          payload: { changeRate: candle.changeRate },
          adminId: currentAdminUser?.uid || null,
          onLog: logMessage,
        });
      } else {
        logMessage(
          `Đã chốt nến cục bộ (${formatMarketIndex(candle.close)}, ${formatPercent(candle.changeRate)}). Hãy chọn phòng để đồng bộ sang Presentation.`,
        );
      }
    },
    onTick: (sec, active) => {
      if (timerBadgeEl) {
        timerBadgeEl.textContent = `${sec}s`;
      }
      if (toggleTimerBtn) {
        toggleTimerBtn.textContent = active ? `Dừng đếm ngược (${sec}s)` : 'Bắt đầu đếm ngược 20s';
      }
    },
  });
} catch (err) {
  console.error('Lỗi khởi tạo biểu đồ Admin:', err);
  logMessage(`Cảnh báo biểu đồ: ${err.message}`);
}

function renderHistoryPanel(room) {
  if (!historyListEl) return;
  const history = room?.history;
  if (!history) {
    historyListEl.innerHTML = '<p class="muted">Chưa có dữ liệu lịch sử trong phòng đang chọn.</p>';
    return;
  }

  const items = Array.isArray(history[activeHistoryTab]) ? history[activeHistoryTab] : [];
  if (items.length === 0) {
    historyListEl.innerHTML = '<p class="muted">Chưa có bản ghi nào trong mục này.</p>';
    return;
  }

  if (activeHistoryTab === 'transactions') {
    historyListEl.innerHTML = items
      .map((t) => {
        const cls = t.profit >= 0 ? 'text-pos' : 'text-neg';
        const sign = t.profit >= 0 ? '+' : '';
        return `
          <div class="history-row">
            <div>
              <strong>${escapeHtml(t.companyName || t.companyId)}</strong>
              <span class="muted"> · Vòng ${t.round} · ${escapeHtml(t.directionLabel)} ×${t.leverage}</span>
            </div>
            <div class="${cls}">${sign}${formatCurrency(t.profit)}</div>
          </div>
        `;
      })
      .join('');
    return;
  }

  if (activeHistoryTab === 'answers') {
    historyListEl.innerHTML = items
      .map(
        (a) => `
        <div class="history-row">
          <div>
            <strong>${escapeHtml(a.companyName || a.companyId)}</strong>
            <span class="muted"> · ${escapeHtml(a.questionId)} · Chọn ${escapeHtml(a.selectedKey)}</span>
          </div>
          <div class="${a.isCorrect ? 'text-pos' : 'text-neg'}">
            ${a.isCorrect ? 'ĐÚNG' : `SAI (-${formatCurrency(a.penalty)})`}
          </div>
        </div>
      `,
      )
      .join('');
    return;
  }

  historyListEl.innerHTML = items
    .map(
      (b) => `
      <div class="history-row">
        <div>
          <strong>${escapeHtml(b.companyName || b.companyId)}</strong>
          <span class="muted"> · Vòng ${b.round}</span>
        </div>
        <div class="text-neg">${escapeHtml(b.reason || 'Phá sản')}</div>
      </div>
    `,
    )
    .join('');
}

function syncSelectedRoomView() {
  const room = currentRooms.find((r) => r.roomCode === selectedRoomCode);
  if (!room) {
    if (roomCodeEl) roomCodeEl.textContent = 'Chưa chọn phòng';
    renderHistoryPanel(null);
    return;
  }

  if (roomCodeEl) roomCodeEl.textContent = room.roomCode;
  if (room.companies) {
    renderAdminCompanies(companyListEl, room.companies);
  }
  if (room.gameState) {
    if (statePhaseEl) {
      statePhaseEl.textContent = room.gameState.paused ? 'PAUSED' : room.gameState.phase || 'LOBBY';
    }
    if (stateRoundEl) stateRoundEl.textContent = formatRound(room.gameState.round || 1);
    const activeCompany = room.companies?.[room.gameState.activeCompany];
    if (stateActiveCompanyEl) {
      stateActiveCompanyEl.textContent = activeCompany?.name || room.gameState.activeCompany || '--';
    }
    if (stateQuestionEl) {
      stateQuestionEl.textContent = room.gameState.questionId
        ? `${room.gameState.questionId} (lần ${room.gameState.questionAttempts + 1})`
        : 'Chưa có câu hỏi';
    }
    if (stateScheduledPriceEl) {
      const scheduled = room.gameState.scheduledMarketRate;
      if (scheduled !== null && scheduled !== undefined && Number.isFinite(Number(scheduled))) {
        const rate = Number(scheduled);
        stateScheduledPriceEl.textContent = formatPercent(rate);
        stateScheduledPriceEl.style.color = rate >= 0 ? '#34d399' : '#f87171';
      } else {
        stateScheduledPriceEl.textContent = 'Chưa định';
        stateScheduledPriceEl.style.color = '';
      }
    }
  }
  if (room.market?.currentIndex != null && indexBadgeEl) {
    indexBadgeEl.textContent = formatMarketIndex(room.market.currentIndex);
  }
  if (Array.isArray(room.market?.candles) && room.market.candles.length > 0 && chartController) {
    try {
      chartController.chart.setCandles(room.market.candles);
    } catch (err) {
      console.error('Lỗi cập nhật nến phòng:', err);
    }
  }
  renderHistoryPanel(room);
}

// Live room list
try {
  subscribeRoomList((rooms) => {
    currentRooms = rooms;
    if (roomCountBadgeEl) {
      roomCountBadgeEl.textContent = `${rooms.length} phòng`;
    }

    if (rooms.length > 0 && (!selectedRoomCode || !rooms.some((r) => r.roomCode === selectedRoomCode))) {
      selectedRoomCode = rooms[0].roomCode;
      logMessage(`Đã tự động kết nối phòng đang mở: ${selectedRoomCode}`);
    } else if (rooms.length === 0) {
      selectedRoomCode = null;
    }

    renderRoomList(roomListEl, currentRooms, selectedRoomCode);
    syncSelectedRoomView();
  });
} catch (err) {
  console.error('Lỗi lắng nghe danh sách phòng:', err);
  logMessage(`Cảnh báo đồng bộ phòng: ${err.message}`);
}

roomListEl?.addEventListener('click', async (event) => {
  const selectBtn = event.target.closest('[data-select-room]');
  if (selectBtn) {
    selectedRoomCode = selectBtn.dataset.selectRoom;
    renderRoomList(roomListEl, currentRooms, selectedRoomCode);
    syncSelectedRoomView();
    logMessage(`Đã chuyển sang điều khiển phòng ${selectedRoomCode}.`);
    return;
  }

  const deleteBtn = event.target.closest('[data-delete-room]');
  if (deleteBtn) {
    const code = deleteBtn.dataset.deleteRoom;
    await deleteRoom(code);
    logMessage(`Đã xóa phòng ${code} khỏi danh sách.`);
  }
});

// History tabs
document.querySelectorAll('[data-history-tab]').forEach((btn) => {
  btn.addEventListener('click', () => {
    activeHistoryTab = btn.dataset.historyTab;
    document.querySelectorAll('[data-history-tab]').forEach((b) => {
      b.classList.toggle('active-tab', b === btn);
    });
    const room = currentRooms.find((r) => r.roomCode === selectedRoomCode);
    renderHistoryPanel(room);
  });
});

// Firebase Auth for Admin
subscribeAuthState((user) => {
  currentAdminUser = user;
  if (authStatusTextEl) {
    authStatusTextEl.textContent = user
      ? `Đã đăng nhập: ${user.email}`
      : syncMode === 'firebase'
        ? 'Chưa đăng nhập Admin'
        : 'Đang chạy LOCAL SYNC (chưa cấu hình Firebase)';
  }
  if (authLogoutBtn) authLogoutBtn.hidden = !user;
  if (authLoginBtn) authLoginBtn.hidden = Boolean(user);
});

authToggleBtn?.addEventListener('click', () => {
  if (!authBarEl) return;
  authBarEl.hidden = !authBarEl.hidden;
});

authLoginBtn?.addEventListener('click', async () => {
  try {
    const email = authEmailEl?.value?.trim() || '';
    const password = authPasswordEl?.value || '';
    const user = await signInAdmin(email, password);
    logMessage(`Đăng nhập Firebase thành công: ${user.email}`);
  } catch (err) {
    logMessage(`Đăng nhập thất bại: ${err.message}`);
  }
});

authLogoutBtn?.addEventListener('click', async () => {
  await signOutAdmin();
  logMessage('Đã đăng xuất Admin.');
});

// Chart controls
document.getElementById('btn-apply-pct')?.addEventListener('click', () => {
  const raw = customPctInputEl?.value;
  if (raw === '' || raw === undefined) {
    logMessage('Hãy nhập phần trăm tăng/giảm (VD: 15 hoặc -20).');
    return;
  }
  const pct = Number(raw);
  if (!Number.isFinite(pct) || pct <= -100) {
    logMessage('Giá trị % không hợp lệ (cần lớn hơn -100%).');
    return;
  }
  chartController?.setTargetPercent(pct);
});

document.getElementById('btn-preset-price')?.addEventListener('click', () => {
  const sel = chartController?.getPendingSelection();
  if (!sel) {
    logMessage('Hãy click lên biểu đồ hoặc nhập % để chọn giá mục tiêu trước khi định giá trước.');
    return;
  }
  dispatchAdminAction({
    roomCode: selectedRoomCode,
    type: 'PRESET_MARKET_RATE',
    payload: { changeRate: sel.changeRate },
    adminId: currentAdminUser?.uid || null,
    onLog: logMessage,
  });
});

document.getElementById('btn-select-price')?.addEventListener('click', () => {
  const candle = chartController?.commitSelectedPrice();
  if (!candle) {
    logMessage('Hãy click lên vùng biểu đồ hoặc nhập % để chọn giá mục tiêu trước khi chốt.');
  }
});

document.getElementById('btn-auto-price')?.addEventListener('click', () => {
  chartController?.commitAutoPrice();
});

toggleTimerBtn?.addEventListener('click', () => {
  const started = chartController?.toggleCountdown();
  logMessage(started ? 'Đã bật bộ đếm 20 giây tự động chọn giá.' : 'Đã dừng bộ đếm tự động chọn giá.');
});

// Game command buttons
const commandButtons = [
  ['btn-start-game', 'START'],
  ['btn-pause-game', 'PAUSE'],
  ['btn-resume-game', 'RESUME'],
  ['btn-reset-room', 'RESET'],
  ['btn-end-game', 'END'],
];

for (const [id, type] of commandButtons) {
  document.getElementById(id)?.addEventListener('click', () => {
    dispatchAdminAction({
      roomCode: selectedRoomCode,
      type,
      adminId: currentAdminUser?.uid || null,
      onLog: logMessage,
    });
  });
}

// Generic modal close (button, backdrop click, Escape key)
function closeModal(modalEl) {
  if (!modalEl) return;
  modalEl.hidden = true;
  modalEl.setAttribute('hidden', '');
}

function openModal(modalEl) {
  if (!modalEl) return;
  modalEl.hidden = false;
  modalEl.removeAttribute('hidden');
}

document.querySelectorAll('[data-close-modal]').forEach((btn) => {
  btn.addEventListener('click', () => {
    closeModal(document.getElementById(btn.dataset.closeModal));
  });
});

document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
  backdrop.addEventListener('click', (event) => {
    if (event.target === backdrop) closeModal(backdrop);
  });
});

window.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  document.querySelectorAll('.modal-backdrop:not([hidden])').forEach(closeModal);
});

// Nhấn phím F để phóng to toàn màn hình (Fullscreen) trên trang Admin
window.addEventListener('keydown', async (event) => {
  if (event.ctrlKey || event.altKey || event.metaKey) return;
  const target = event.target;
  const isEditable =
    target instanceof HTMLInputElement ||
    target instanceof HTMLTextAreaElement ||
    target instanceof HTMLSelectElement ||
    target?.isContentEditable;
  if (isEditable) return;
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
});

// Question Manager helpers
function updateImagePreview(src) {
  const clean = String(src || '').trim();
  if (!qmImagePreviewEl || !qmImagePreviewImgEl) return;
  if (clean) {
    qmImagePreviewImgEl.src = clean;
    qmImagePreviewEl.hidden = false;
  } else {
    qmImagePreviewImgEl.src = '';
    qmImagePreviewEl.hidden = true;
  }
}

function applyQuestionTypeUI(qType, preferredCorrect = 'A', tfCorrectMap = null) {
  const isTF = qType === QUESTION_TYPES.TF;
  // Luôn hiển thị đủ 4 ý A/B/C/D cho cả MCQ lẫn Đúng/Sai (4 phát biểu)
  if (qmRowCEl) qmRowCEl.hidden = false;
  if (qmRowDEl) qmRowDEl.hidden = false;
  if (qmAnsCEl) qmAnsCEl.required = true;
  if (qmAnsDEl) qmAnsDEl.required = true;
  if (qmLabelAEl) qmLabelAEl.textContent = isTF ? 'Phát biểu A' : 'Đáp án A';
  if (qmLabelBEl) qmLabelBEl.textContent = isTF ? 'Phát biểu B' : 'Đáp án B';
  if (qmRowCEl) {
    const lbl = qmRowCEl.querySelector('label');
    if (lbl) lbl.textContent = isTF ? 'Phát biểu C' : 'Đáp án C';
  }
  if (qmRowDEl) {
    const lbl = qmRowDEl.querySelector('label');
    if (lbl) lbl.textContent = isTF ? 'Phát biểu D' : 'Đáp án D';
  }

  if (qmMcqCorrectRowEl) qmMcqCorrectRowEl.hidden = isTF;
  if (qmTfCorrectWrapEl) qmTfCorrectWrapEl.hidden = !isTF;

  if (isTF) {
    const map = normalizeTFCorrectAnswers(tfCorrectMap);
    if (qmTfAEl) qmTfAEl.value = String(map.A);
    if (qmTfBEl) qmTfBEl.value = String(map.B);
    if (qmTfCEl) qmTfCEl.value = String(map.C);
    if (qmTfDEl) qmTfDEl.value = String(map.D);
  } else if (qmCorrectEl) {
    const valid = ['A', 'B', 'C', 'D'];
    qmCorrectEl.value = valid.includes(preferredCorrect) ? preferredCorrect : 'A';
  }
}

function updateQuestionTabUI() {
  const all = questionManager.getAll();
  const mcqCount = all.filter((q) => getQuestionType(q) === QUESTION_TYPES.MCQ).length;
  const tfCount = all.filter((q) => getQuestionType(q) === QUESTION_TYPES.TF).length;

  const mcqCountEl = document.getElementById('qm-count-mcq');
  const tfCountEl = document.getElementById('qm-count-tf');
  if (mcqCountEl) mcqCountEl.textContent = String(mcqCount);
  if (tfCountEl) tfCountEl.textContent = String(tfCount);

  document.querySelectorAll('[data-qm-tab]').forEach((btn) => {
    btn.classList.toggle('active-tab', btn.dataset.qmTab === activeQuestionTab);
  });
}

function getQuestionsForActiveTab() {
  return questionManager.getAll().filter((q) => getQuestionType(q) === activeQuestionTab);
}

function fillQuestionForm(q = null, defaultType = activeQuestionTab) {
  editingQuestionId = q?.id || null;
  const qType = q ? getQuestionType(q) : defaultType;
  if (qmIdEl) qmIdEl.value = q?.id || '';
  if (qmTypeEl) qmTypeEl.value = qType;
  if (qmCategoryEl) qmCategoryEl.value = q?.category || '';
  if (qmQuestionEl) qmQuestionEl.value = q?.question || '';
  if (qmImageEl) qmImageEl.value = q?.image || '';
  updateImagePreview(q?.image || '');
  if (qmAnsAEl) qmAnsAEl.value = q?.answers?.A || '';
  if (qmAnsBEl) qmAnsBEl.value = q?.answers?.B || '';
  if (qmAnsCEl) qmAnsCEl.value = q?.answers?.C || '';
  if (qmAnsDEl) qmAnsDEl.value = q?.answers?.D || '';
  applyQuestionTypeUI(qType, q?.correctAnswer || 'A', q?.correctAnswers || null);
  if (qmExplanationEl) qmExplanationEl.value = q?.explanation || '';
  if (qmDeleteBtn) qmDeleteBtn.hidden = !q;
}

function renderQuestionList() {
  if (!qmListEl) return;
  updateQuestionTabUI();
  const list = getQuestionsForActiveTab();
  if (list.length === 0) {
    const emptyLabel =
      activeQuestionTab === QUESTION_TYPES.TF
        ? 'Chưa có câu hỏi Đúng / Sai nào.'
        : 'Chưa có câu hỏi Trắc nghiệm 4 đáp án nào.';
    qmListEl.innerHTML = `<p class="muted" style="padding: 8px;">${emptyLabel}</p>`;
    return;
  }
  qmListEl.innerHTML = list
    .map((q) => {
      const isTF = getQuestionType(q) === QUESTION_TYPES.TF;
      const typeLabel = isTF ? `Đ/S · ${formatTFPattern(q.correctAnswers)}` : `MCQ · Đáp án: ${escapeHtml(q.correctAnswer)}`;
      const imgIcon = q.image ? ' · 🖼 Có ảnh' : '';
      return `
      <button type="button" class="qm-item ${q.id === editingQuestionId ? 'active' : ''}" data-qid="${escapeHtml(q.id)}">
        <span class="qm-item-title">${escapeHtml(q.id)} · ${escapeHtml(q.question)}</span>
        <span class="qm-item-meta">[${typeLabel}] ${escapeHtml(q.category)}${imgIcon}</span>
      </button>
    `;
    })
    .join('');
}

document.querySelectorAll('[data-qm-tab]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const nextTab = btn.dataset.qmTab === QUESTION_TYPES.TF ? QUESTION_TYPES.TF : QUESTION_TYPES.MCQ;
    activeQuestionTab = nextTab;
    const list = getQuestionsForActiveTab();
    fillQuestionForm(list[0] || null, activeQuestionTab);
    renderQuestionList();
  });
});

qmTypeEl?.addEventListener('change', () => {
  applyQuestionTypeUI(qmTypeEl.value, qmCorrectEl?.value || 'A', {
    A: qmTfAEl?.value === 'true',
    B: qmTfBEl?.value === 'true',
    C: qmTfCEl?.value === 'true',
    D: qmTfDEl?.value === 'true',
  });
});

qmImageEl?.addEventListener('input', () => {
  updateImagePreview(qmImageEl.value);
});

document.getElementById('input-qm-image')?.addEventListener('change', (event) => {
  const file = event.target.files?.[0];
  if (!file) return;
  if (file.size > 2 * 1024 * 1024) {
    logMessage('Cảnh báo: Ảnh lớn hơn 2MB có thể làm nặng localStorage/Firebase. Nên dùng ảnh nhẹ hơn.');
  }
  const reader = new FileReader();
  reader.onload = () => {
    const dataUrl = String(reader.result || '');
    if (qmImageEl) qmImageEl.value = dataUrl;
    updateImagePreview(dataUrl);
    logMessage(`Đã đính kèm ảnh: ${file.name}`);
  };
  reader.readAsDataURL(file);
  event.target.value = '';
});

document.getElementById('btn-qm-clear-image')?.addEventListener('click', () => {
  if (qmImageEl) qmImageEl.value = '';
  updateImagePreview('');
});

document.getElementById('btn-edit-questions')?.addEventListener('click', () => {
  try {
    const list = getQuestionsForActiveTab();
    fillQuestionForm(list[0] || null, activeQuestionTab);
    renderQuestionList();
    openModal(modalQuestions);
  } catch (err) {
    console.error('Lỗi mở Question Manager:', err);
    logMessage(`Không thể mở Quản lý câu hỏi: ${err.message}`);
  }
});

qmListEl?.addEventListener('click', (event) => {
  const item = event.target.closest('[data-qid]');
  if (!item) return;
  const found = questionManager.getAll().find((q) => q.id === item.dataset.qid);
  if (found) {
    fillQuestionForm(found);
    renderQuestionList();
  }
});

document.getElementById('btn-qm-new')?.addEventListener('click', () => {
  fillQuestionForm(null, activeQuestionTab);
  renderQuestionList();
  qmCategoryEl?.focus();
});

qmForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  try {
    const saved = questionManager.addOrUpdate({
      id: qmIdEl?.value || undefined,
      type: qmTypeEl?.value || activeQuestionTab,
      category: qmCategoryEl?.value,
      question: qmQuestionEl?.value,
      image: qmImageEl?.value || '',
      answers: {
        A: qmAnsAEl?.value,
        B: qmAnsBEl?.value,
        C: qmAnsCEl?.value,
        D: qmAnsDEl?.value,
      },
      correctAnswer: qmCorrectEl?.value,
      correctAnswers: {
        A: qmTfAEl?.value === 'true',
        B: qmTfBEl?.value === 'true',
        C: qmTfCEl?.value === 'true',
        D: qmTfDEl?.value === 'true',
      },
      explanation: qmExplanationEl?.value,
    });
    activeQuestionTab = getQuestionType(saved);
    editingQuestionId = saved.id;
    renderQuestionList();
    if (qmDeleteBtn) qmDeleteBtn.hidden = false;
    logMessage(`Đã lưu câu hỏi ${saved.id} (${questionManager.getAll().length} câu trong ngân hàng).`);
  } catch (err) {
    logMessage(err.message);
  }
});

qmDeleteBtn?.addEventListener('click', () => {
  if (!editingQuestionId) return;
  const removedId = editingQuestionId;
  questionManager.remove(removedId);
  const tabList = getQuestionsForActiveTab();
  fillQuestionForm(tabList[0] || null, activeQuestionTab);
  renderQuestionList();
  logMessage(`Đã xóa câu hỏi ${removedId}.`);
});

document.getElementById('btn-qm-reset')?.addEventListener('click', () => {
  const restored = questionManager.resetDefaults();
  const tabList = getQuestionsForActiveTab();
  fillQuestionForm(tabList[0] || null, activeQuestionTab);
  renderQuestionList();
  logMessage(`Đã khôi phục ${restored.length} câu hỏi mẫu mặc định.`);
});

document.getElementById('btn-qm-export')?.addEventListener('click', () => {
  const blob = new Blob([questionManager.exportJsonText()], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'sgse-questions.json';
  a.click();
  URL.revokeObjectURL(url);
  logMessage('Đã xuất file sgse-questions.json.');
});

document.getElementById('input-qm-import')?.addEventListener('change', async (event) => {
  const file = event.target.files?.[0];
  if (!file) return;
  try {
    const text = await file.text();
    const res = questionManager.importFromJsonText(text);
    renderQuestionList();
    logMessage(`Đã nhập ${res.addedCount} câu hỏi từ JSON (tổng: ${res.total} câu).`);
  } catch (err) {
    logMessage(`Lỗi nhập JSON: ${err.message}`);
  }
  event.target.value = '';
});

document.getElementById('btn-qm-sync')?.addEventListener('click', () => {
  dispatchAdminAction({
    roomCode: selectedRoomCode,
    type: 'UPDATE_QUESTIONS',
    payload: { questions: questionManager.getAll() },
    adminId: currentAdminUser?.uid || null,
    onLog: logMessage,
  });
});

// Company Manager helpers
function renderCompanyManagerFields() {
  if (!cmFieldsEl) return;
  const room = currentRooms.find((r) => r.roomCode === selectedRoomCode);
  const companies = room?.companies || getCompaniesConfig();
  cmFieldsEl.innerHTML = COMPANY_IDS.map((id) => {
    const c = companies[id];
    return `
      <div class="cm-card" style="--c-color: ${c.glowColor}">
        <strong style="color:${c.glowColor}">${id.toUpperCase()}</strong>
        <div class="form-grid-2">
          <div class="form-row">
            <label for="cm-name-${id}">Tên đầy đủ</label>
            <input id="cm-name-${id}" type="text" value="${escapeHtml(c.name)}" required />
          </div>
          <div class="form-row">
            <label for="cm-short-${id}">Tên ngắn</label>
            <input id="cm-short-${id}" type="text" value="${escapeHtml(c.shortName)}" required />
          </div>
        </div>
      </div>
    `;
  }).join('');
}

document.getElementById('btn-manage-companies')?.addEventListener('click', () => {
  try {
    renderCompanyManagerFields();
    openModal(modalCompanies);
  } catch (err) {
    console.error('Lỗi mở Company Manager:', err);
    logMessage(`Không thể mở Quản lý công ty: ${err.message}`);
  }
});

cmForm?.addEventListener('submit', async (event) => {
  event.preventDefault();
  const updates = {};
  for (const id of COMPANY_IDS) {
    updates[id] = {
      name: document.getElementById(`cm-name-${id}`)?.value?.trim() || '',
      shortName: document.getElementById(`cm-short-${id}`)?.value?.trim() || '',
    };
  }
  const saved = saveCompaniesConfig(updates);
  renderAdminCompanies(companyListEl, saved);
  if (modalCompanies) modalCompanies.hidden = true;

  if (selectedRoomCode) {
    await dispatchAdminAction({
      roomCode: selectedRoomCode,
      type: 'UPDATE_COMPANIES',
      payload: { companies: updates },
      adminId: currentAdminUser?.uid || null,
      onLog: logMessage,
    });
  } else {
    logMessage('Đã lưu tên công ty cục bộ. Hãy chọn phòng để đồng bộ sang Presentation.');
  }
});
