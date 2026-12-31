import { COMPANY_IDS } from '@shared/constants.js';
import { formatCurrency, formatMarketIndex, formatPercent } from '@shared/formatters.js';

export function renderAnswerResultStage(container, state) {
  const res = state.lastAnswerResult;
  if (!res) return;

  let nextLabel = 'Tiếp tục →';
  if (res.isCorrect) {
    nextLabel = 'Mở bảng giao dịch →';
  } else if (res.canStealNext && res.nextCompanyId) {
    const nextName = state.companies[res.nextCompanyId].shortName;
    nextLabel = `Chuyển quyền cướp câu cho ${nextName} →`;
  } else {
    nextLabel = 'Chuyển câu tiếp theo →';
  }

  const isTF = res.questionType === 'TF';
  const selectedDisplay = isTF && res.selectedLabel ? res.selectedLabel : res.selectedKey;
  const correctDisplay = isTF && res.correctLabel ? res.correctLabel : res.correctAnswer;

  const tfBreakdownHtml =
    isTF && res.questionEnded && Array.isArray(res.tfDetails)
      ? `<div class="tf-result-grid">
          ${res.tfDetails
            .map(
              (d) => `
            <div class="tf-result-item ${d.matched ? 'ok' : 'bad'}">
              <span class="answer-key">${d.key}</span>
              <span class="tf-text">${d.text}</span>
              <span class="tf-result-badge">
                Chọn: <strong>${d.selected ? 'Đúng' : 'Sai'}</strong> · Đáp án: <strong>${d.expected ? 'Đúng' : 'Sai'}</strong>
              </span>
            </div>
          `,
            )
            .join('')}
        </div>`
      : '';

  container.innerHTML = `
    <div class="panel-header">
      <span class="question-company">${res.isSteal ? 'KẾT QUẢ CƯỚP CÂU' : 'KẾT QUẢ CÂU HỎI'} – ${res.companyName}</span>
      <span class="pill ${res.isCorrect ? 'pill-emerald' : 'pill-muted'}">${isTF ? selectedDisplay : `ĐÃ CHỌN: ${selectedDisplay}`}</span>
    </div>
    <div class="result-box ${res.isCorrect ? '' : 'wrong'}">
      <h3>
        ${
          res.isCorrect
            ? '✅ CHÍNH XÁC! Được quyền giao dịch ngay.'
            : `❌ SAI RỒI! Trừ 25% (${formatCurrency(res.penalty)}) → Còn ${formatCurrency(res.newBalance)}`
        }
      </h3>
      ${res.becameBankrupt ? '<p><strong>💥 PHÁ SẢN!</strong> Tòa nhà sụp đổ và công ty bị loại khỏi lượt chơi.</p>' : ''}
      ${
        res.questionEnded
          ? `<p class="result-explanation"><strong>Đáp án đúng: ${correctDisplay}.</strong> ${res.explanation}</p>`
          : '<p class="result-explanation">Chưa công bố đáp án từng ý vì câu hỏi vẫn còn lượt cướp câu.</p>'
      }
      ${tfBreakdownHtml}
    </div>
    <div class="action-row">
      <button type="button" class="btn-primary-game" data-action="proceed-answer">${nextLabel}</button>
      <span class="hint">Hoặc nhấn <kbd>Enter</kbd> / <kbd>Space</kbd></span>
    </div>
  `;
}

export function renderMarketResultStage(container, state) {
  const res = state.lastMarketResult;
  if (!res) return;

  const rows =
    res.settlements.length === 0
      ? '<p class="empty-note">Không có lệnh giao dịch nào trong vòng này.</p>'
      : res.settlements
          .map(
            (s) => `
        <div class="rank-item">
          <div>
            <strong>${state.companies[s.companyId]?.shortName || s.companyId}</strong>
            <div class="empty-note">${s.directionLabel} ×${s.leverage} · ${s.becameBankrupt ? '💥 PHÁ SẢN' : 'Đã chốt'}</div>
          </div>
          <div style="text-align:right">
            <div class="${s.profit >= 0 ? 'positive' : 'negative'}" style="font-weight:800">
              ${s.profit >= 0 ? '+' : ''}${formatCurrency(s.profit)}
            </div>
            <div class="empty-note">Số dư: ${formatCurrency(s.newBalance)}</div>
          </div>
        </div>
      `,
          )
          .join('');

  container.innerHTML = `
    <div class="panel-header">
      <span class="question-company">KẾT QUẢ THỊ TRƯỜNG – ROUND ${String(res.round).padStart(2, '0')}</span>
      <span id="result-rate-badge" class="pill ${res.changeRate >= 0 ? 'pill-emerald' : 'pill-muted'}">
        Đang chạy nến...
      </span>
    </div>
    <div class="live-chart-box">
      <div id="result-market-chart" class="interactive-chart-canvas" style="cursor: default"></div>
    </div>
    <h2 id="result-index-headline" class="question-text">
      ${formatMarketIndex(res.previousIndex)} → <span id="result-live-price">${formatMarketIndex(res.previousIndex)}</span>
    </h2>
    <div id="market-settlements-box" class="rank-list" hidden>${rows}</div>
    <div id="market-next-row" class="action-row" hidden>
      <button type="button" class="btn-primary-game" data-action="next-round">Tiếp tục →</button>
    </div>
  `;
}

export function renderGameOverStage(container, state) {
  const ranking = COMPANY_IDS.map((id) => state.companies[id]).sort((a, b) => b.balance - a.balance);
  const champion = state.winnerId ? state.companies[state.winnerId] : ranking[0];

  container.innerHTML = `
    <div class="panel-header">
      <span class="question-company">KẾT THÚC TRẬN ĐẤU</span>
      <span class="pill pill-gold">CHAMPION</span>
    </div>
    <h2 class="question-text">🏆 ${champion ? champion.name : 'KHÔNG CÓ NHÀ VÔ ĐỊCH'} GIÀNH CHIẾN THẮNG!</h2>
    <div class="rank-list">
      ${ranking
        .map(
          (c, i) => `
        <div class="rank-item ${i === 0 ? 'winner' : ''}">
          <strong>#${i + 1} · ${c.name}</strong>
          <span style="font-weight:800">${formatCurrency(c.balance)}</span>
        </div>
      `,
        )
        .join('')}
    </div>
    <div class="action-row">
      <button type="button" class="btn-primary-game" data-action="start-game">Chơi trận mới</button>
    </div>
  `;
}
