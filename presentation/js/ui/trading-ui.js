import { LEVERAGE_OPTIONS, TRADE_DIRECTIONS } from '@shared/constants.js';
import { calculateTradeResult } from '@shared/game-rules.js';
import { formatCurrency, formatPercent } from '@shared/formatters.js';

export function renderTradingStage(container, state, draft) {
  const company = state.companies[state.activeCompany];
  const { profit, newBalance } = calculateTradeResult({
    capital: company.balance,
    leverage: draft.leverage,
    marketChangeRate: draft.simRate,
    direction: draft.direction,
  });

  container.innerHTML = `
    <div class="panel-header">
      <span class="question-company">BẢNG GIAO DỊCH – ${company.name}</span>
      <span class="pill pill-gold">Vốn hiện có: ${formatCurrency(company.balance)}</span>
    </div>

    <div class="trade-grid">
      <div class="trade-group">
        <label>1. CHỌN LỆNH GIAO DỊCH</label>
        <div class="toggle-row">
          <button type="button" class="toggle-btn ${draft.direction === TRADE_DIRECTIONS.BUY ? 'active-buy' : ''}" data-trade-dir="1">
            MUA (+1)
          </button>
          <button type="button" class="toggle-btn ${draft.direction === TRADE_DIRECTIONS.SELL ? 'active-sell' : ''}" data-trade-dir="-1">
            BÁN (-1)
          </button>
        </div>
      </div>

      <div class="trade-group">
        <label>2. CHỌN HỆ SỐ ĐÒN BẨY</label>
        <div class="toggle-row">
          ${LEVERAGE_OPTIONS.map(
            (lev) => `
            <button type="button" class="toggle-btn ${draft.leverage === lev ? 'active-lev' : ''}" data-trade-lev="${lev}">
              ×${lev}
            </button>
          `,
          ).join('')}
        </div>
      </div>
    </div>

    <div class="preview-card">
      <div class="panel-header">
        <span class="metric-label">BIẾN ĐỘNG GIÁ GIẢ LẬP ĐỂ KIỂM TRA (R)</span>
        <strong id="sim-rate-label">${formatPercent(draft.simRate)}</strong>
      </div>
      <input
        id="sim-rate-slider"
        type="range"
        min="-25"
        max="25"
        step="1"
        value="${(draft.simRate * 100).toFixed(1)}"
      />
      <div class="preview-metrics">
        <div>
          <div class="metric-label">Công thức</div>
          <div class="metric-value" style="font-size:14px">${draft.direction === 1 ? 'MUA' : 'BÁN'} ×${draft.leverage}</div>
        </div>
        <div>
          <div class="metric-label">Lãi / lỗ dự kiến</div>
          <div id="preview-profit" class="metric-value ${profit >= 0 ? 'positive' : 'negative'}">
            ${profit >= 0 ? '+' : ''}${formatCurrency(profit)}
          </div>
        </div>
        <div>
          <div class="metric-label">Số dư dự kiến</div>
          <div id="preview-balance" class="metric-value">${formatCurrency(newBalance)}</div>
        </div>
      </div>
    </div>

    <div class="action-row">
      <button type="button" class="btn-primary-game" data-action="confirm-trade">
        Xác nhận lệnh giao dịch →
      </button>
      <span class="hint">Kết quả thực tế sẽ tính khi chốt giá thị trường cuối vòng.</span>
    </div>
  `;
}

export function renderMarketControlStage(container, state) {
  container.innerHTML = `
    <div class="panel-header">
      <span class="question-company">CHỜ KẾT QUẢ THỊ TRƯỜNG – ROUND ${String(state.round).padStart(2, '0')}</span>
      <span class="pill pill-gold">ADMIN ĐIỀU HÀNH</span>
    </div>
    ${
      state.pendingTrades.length === 0
        ? '<div class="result-box wrong"><h3>Không có giao dịch nào trong vòng này.</h3><p class="result-explanation">Đang chờ Admin định giá thị trường để chạy nến sang vòng tiếp theo.</p></div>'
        : ''
    }
    <div class="live-chart-box">
      <div id="stage-market-chart" class="interactive-chart-canvas" style="cursor: default"></div>
    </div>
    <div class="preview-card">
      <div class="panel-header">
        <span class="metric-label">TRẠNG THÁI</span>
        <strong class="positive">Đang chờ Admin chọn mức giá lên / xuống...</strong>
      </div>
      <p class="hint">Máy người chơi chỉ được xem biểu đồ chạy nến và kết quả lãi / lỗ sau khi Admin chốt giá.</p>
    </div>
  `;
}
