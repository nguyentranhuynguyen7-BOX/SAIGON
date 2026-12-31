import { QUESTION_TYPES } from '@shared/constants.js';
import { GAME_RULES } from '@shared/game-rules.js';
import { getQuestionAnswerKeys, getQuestionType } from '@shared/validators.js';

function escapeAttr(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function renderLobbyStage(container) {
  container.innerHTML = `
    <div class="panel-header">
      <span class="question-company">CHUẨN BỊ TRẬN ĐẤU</span>
      <span class="pill pill-cyan">V1.0 CORE GAME</span>
    </div>
    <h2 class="question-text">Sẵn sàng khởi động cuộc chiến sàn chứng khoán giữa ba tập đoàn AI!</h2>
    <p class="lobby-copy">
      Mỗi công ty bắt đầu với <strong>1.000 đ</strong>. Mỗi lượt thị trường có tối đa
      <strong>${GAME_RULES.QUESTIONS_PER_ROUND} câu hỏi chính</strong> (không đếm ngược).
      Hỗ trợ cả <strong>Trắc nghiệm 4 đáp án</strong> và <strong>Đúng / Sai</strong> (có thể kèm hình ảnh minh họa).
      Trả lời sai bị trừ <strong>25% tài sản hiện tại</strong> và chuyển quyền cướp câu cho công ty kế tiếp.
      Trả lời đúng được đặt lệnh <strong>MUA / BÁN</strong> với đòn bẩy <strong>×1, ×2, ×5, ×10</strong>.
    </p>
    <div class="action-row">
      <button type="button" class="btn-primary-game" data-action="start-game">
        Bắt đầu trận đấu →
      </button>
    </div>
  `;
}

export function renderQuestionStage(container, state, tfDraft = null) {
  const q = state.currentQuestion;
  const company = state.companies[state.activeCompany];
  const isSteal = state.activeCompany !== state.primaryCompany;
  const qNum = Math.min(state.roundQuestionIndex + 1, state.roundQueue.length);
  const qType = getQuestionType(q);
  const isTF = qType === QUESTION_TYPES.TF;
  const keys = getQuestionAnswerKeys(q);
  const hasImage = typeof q.image === 'string' && q.image.trim().length > 0;

  let answersHtml = '';
  let hintHtml = '';

  if (isTF) {
    const selections = tfDraft || {};
    const selectedCount = keys.filter((k) => typeof selections[k] === 'boolean').length;
    const allSelected = selectedCount === keys.length;

    answersHtml = `
      <div class="tf-list">
        ${keys
          .map((key) => {
            const val = selections[key];
            const trueActive = val === true ? 'active-true' : '';
            const falseActive = val === false ? 'active-false' : '';
            return `
              <div class="tf-row">
                <span class="answer-key">${key}</span>
                <span class="tf-text">${q.answers[key]}</span>
                <div class="tf-toggle-group">
                  <button type="button" class="tf-toggle-btn ${trueActive}" data-tf-key="${key}" data-tf-val="true">Đúng</button>
                  <button type="button" class="tf-toggle-btn ${falseActive}" data-tf-key="${key}" data-tf-val="false">Sai</button>
                </div>
              </div>
            `;
          })
          .join('')}
      </div>
      <div class="action-row" style="justify-content: space-between;">
        <span class="hint">Đã chọn <strong>${selectedCount}/${keys.length}</strong> ý · Chọn Đúng hoặc Sai cho cả 4 ý</span>
        <button type="button" class="btn-primary-game" data-action="submit-tf" ${allSelected ? '' : 'disabled'}>
          Chốt đáp án →
        </button>
      </div>
    `;
    hintHtml = 'Click <strong>Đúng</strong> / <strong>Sai</strong> cho từng ý A, B, C, D rồi nhấn <strong>Chốt đáp án</strong> (hoặc <kbd>Enter</kbd>)';
  } else {
    answersHtml = `
      <div class="answer-grid">
        ${keys
          .map(
            (key) => `
          <button type="button" class="answer-btn" data-answer="${key}">
            <span class="answer-key">${key}</span>
            <span class="answer-label">${q.answers[key]}</span>
          </button>
        `,
          )
          .join('')}
      </div>
    `;
    hintHtml = 'Bấm phím <kbd>A</kbd> / <kbd>B</kbd> / <kbd>C</kbd> / <kbd>D</kbd> hoặc click đáp án · Không có đồng hồ đếm ngược';
  }

  container.innerHTML = `
    <div class="panel-header">
      <span class="question-company ${isSteal ? 'steal' : ''}">
        ${isSteal ? '⚡ CƯỚP CÂU' : 'CÂU HỎI'} – ${company.name}
      </span>
      <div class="action-row">
        <span class="pill ${isTF ? 'pill-emerald' : 'pill-cyan'}">${isTF ? 'ĐÚNG / SAI (4 Ý)' : 'TRẮC NGHIỆM'}</span>
        <span class="pill pill-muted">${q.category}</span>
        <span class="pill pill-gold">Câu ${qNum}/${state.roundQueue.length}</span>
        <span class="pill pill-cyan">Lần ${state.questionAttempts + 1}/${GAME_RULES.MAX_QUESTION_ATTEMPTS}</span>
      </div>
    </div>
    <h2 class="question-text">${q.question}</h2>
    ${
      hasImage
        ? `<div class="question-media"><img src="${escapeAttr(q.image.trim())}" alt="Hình minh họa câu hỏi" loading="lazy" /></div>`
        : ''
    }
    ${answersHtml}
    <p class="hint">${hintHtml}</p>
  `;
}
