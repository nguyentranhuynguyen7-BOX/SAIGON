import { BUILDING_STATUS } from './constants.js';

const vndFormatter = new Intl.NumberFormat('vi-VN');
const indexFormatter = new Intl.NumberFormat('en-US', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function formatCurrency(amount) {
  return `${vndFormatter.format(Math.round(amount))} đ`;
}

export function formatMarketIndex(value) {
  return indexFormatter.format(Number(value) || 0);
}

export function formatPercent(rate) {
  const pct = (Number(rate) || 0) * 100;
  const sign = pct > 0 ? '+' : '';
  return `${sign}${pct.toFixed(2)}%`;
}

export function formatRound(round) {
  return `ROUND ${String(Math.max(1, Number(round) || 1)).padStart(2, '0')}`;
}

export function formatBuildingStatusLabel(status) {
  switch (status) {
    case BUILDING_STATUS.NORMAL:
      return 'Hoạt động bình thường';
    case BUILDING_STATUS.WARNING_1:
      return 'Cảnh báo cấp 1';
    case BUILDING_STATUS.DANGER:
      return 'Cảnh báo nguy hiểm';
    case BUILDING_STATUS.CRISIS:
      return 'Khủng hoảng';
    case BUILDING_STATUS.BANKRUPT:
      return 'Phá sản';
    default:
      return 'Không xác định';
  }
}
