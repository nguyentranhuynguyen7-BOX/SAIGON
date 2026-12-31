import { BUILDING_STATUS } from './constants.js';

export const GAME_RULES = Object.freeze({
  INITIAL_CAPITAL: 1000,
  INITIAL_MARKET_INDEX: 1000,
  MAX_MARKET_CHANGE_PCT: null, // Không giới hạn biên độ, Admin có thể tăng/giảm tùy thích
  MIN_MARKET_INDEX: 1, // Giữ chỉ số thị trường luôn dương (> 0)
  WRONG_ANSWER_PENALTY_PCT: 0.25, // -25% tài sản hiện tại
  MAX_QUESTION_ATTEMPTS: 3,
  QUESTIONS_PER_ROUND: 3,
  DEFAULT_ADMIN_PRICE_TIMEOUT_SEC: 20,
});

/**
 * Xác định trạng thái tòa nhà dựa theo số dư tài sản.
 * @param {number} balance
 * @returns {string}
 */
export function getBuildingStatus(balance) {
  if (balance <= 0) return BUILDING_STATUS.BANKRUPT;
  if (balance < 100) return BUILDING_STATUS.CRISIS;
  if (balance < 400) return BUILDING_STATUS.DANGER;
  if (balance <= 700) return BUILDING_STATUS.WARNING_1;
  return BUILDING_STATUS.NORMAL;
}

/**
 * Tính lãi/lỗ theo công thức chính thức: P = V * H * R * D
 * @param {object} params
 * @param {number} params.capital - Số vốn hiện có (V)
 * @param {number} params.leverage - Hệ số giao dịch (H)
 * @param {number} params.marketChangeRate - Tỷ lệ biến động thị trường (R), VD: 0.04 cho +4%
 * @param {number} params.direction - Hướng giao dịch (D): Mua = 1, Bán = -1
 * @returns {{ profit: number, newBalance: number }}
 */
export function calculateTradeResult({ capital, leverage, marketChangeRate, direction }) {
  const rate = Number.isFinite(Number(marketChangeRate)) ? Number(marketChangeRate) : 0;
  const profit = Math.round(capital * leverage * rate * direction);
  const newBalance = Math.max(0, Math.round(capital + profit));
  return { profit, newBalance };
}

/**
 * Tính tài sản sau khi trả lời sai (-25% tài sản hiện tại).
 * @param {number} capital
 * @returns {{ penalty: number, newBalance: number }}
 */
export function calculateWrongAnswerPenalty(capital) {
  const penalty = Math.round(capital * GAME_RULES.WRONG_ANSWER_PENALTY_PCT);
  const newBalance = Math.max(0, capital - penalty);
  return { penalty, newBalance };
}
