import { calculateTradeResult } from '@shared/game-rules.js';

export function simulateTrade(params) {
  return calculateTradeResult(params);
}
