import { formatMarketIndex, formatPercent, formatRound } from '@shared/formatters.js';

export function renderMarketPanel(
  { indexEl, deltaEl, roundEl, phaseEl, pendingCountEl, pendingListEl },
  state,
  sideChart = null,
) {
  if (indexEl) {
    indexEl.textContent = formatMarketIndex(state.market.currentIndex);
  }
  if (deltaEl) {
    const prev = state.market.previousIndex || 1;
    const rate = (state.market.currentIndex - prev) / prev;
    deltaEl.textContent = formatPercent(rate);
    deltaEl.className = `pill ${rate < 0 ? 'pill-muted' : 'pill-emerald'}`;
  }
  if (roundEl) {
    roundEl.textContent = formatRound(state.round);
  }
  if (phaseEl) {
    phaseEl.textContent = state.phase;
  }

  if (sideChart) {
    sideChart.setCandles(state.market.candles);
  }

  if (pendingCountEl) {
    pendingCountEl.textContent = String(state.pendingTrades.length);
  }

  if (pendingListEl) {
    if (state.pendingTrades.length === 0) {
      pendingListEl.innerHTML = '<p class="empty-note">Chưa có giao dịch nào trong vòng này.</p>';
    } else {
      pendingListEl.innerHTML = state.pendingTrades
        .map(
          (t) => `
          <div class="mini-item">
            <strong>${state.companies[t.companyId]?.shortName || t.companyId}</strong>
            <span class="${t.direction === 1 ? 'positive' : 'negative'}">
              ${t.directionLabel} ×${t.leverage}
            </span>
          </div>
        `,
        )
        .join('');
    }
  }
}
