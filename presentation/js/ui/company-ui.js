import { BUILDING_STATUS, COMPANY_IDS } from '@shared/constants.js';
import { formatBuildingStatusLabel, formatCurrency } from '@shared/formatters.js';

export function renderCompanyStrip(container, state) {
  if (!container) return;

  container.innerHTML = COMPANY_IDS.map((id) => {
    const company = state.companies[id];
    const isActive = state.activeCompany === id && state.phase !== 'GAME_OVER' && state.phase !== 'MARKET_CONTROL' && state.phase !== 'MARKET_RESULT';
    const isBankrupt = company.status === BUILDING_STATUS.BANKRUPT;
    const isWinner = state.phase === 'GAME_OVER' && state.winnerId === id;

    return `
      <article
        class="company-card glass status-${company.status} ${isActive ? 'active' : ''} ${isBankrupt ? 'bankrupt' : ''}"
        style="--company-color: ${isWinner ? '#fbbf24' : company.glowColor}"
      >
        <div>
          <div class="company-name">${isWinner ? '👑 ' : ''}${company.shortName}</div>
          <div class="company-status">${formatBuildingStatusLabel(company.status)}</div>
        </div>
        <div class="company-balance">${formatCurrency(company.balance)}</div>
      </article>
    `;
  }).join('');
}
