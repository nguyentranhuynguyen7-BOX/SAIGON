import { COMPANY_IDS, DEFAULT_COMPANIES } from '@shared/constants.js';
import { formatBuildingStatusLabel, formatCurrency } from '@shared/formatters.js';

export function renderAdminCompanies(container, companies = DEFAULT_COMPANIES) {
  if (!container) return;
  container.innerHTML = COMPANY_IDS.map((id) => {
    const c = companies[id];
    return `
      <div class="admin-company-item" style="--c-color: ${c.glowColor}">
        <div class="row">
          <span>${c.shortName}</span>
          <span>${formatCurrency(c.balance)}</span>
        </div>
        <div class="sub">${formatBuildingStatusLabel(c.status)} · ${c.architecture}</div>
      </div>
    `;
  }).join('');
}
