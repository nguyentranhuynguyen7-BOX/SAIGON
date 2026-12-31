import { COMPANY_IDS, DEFAULT_COMPANIES, GAME_PHASES } from '@shared/constants.js';
import { GAME_RULES } from '@shared/game-rules.js';
import { createSeedCandles } from '@shared/chart-service.js';

export function createInitialGameState() {
  return {
    phase: GAME_PHASES.LOBBY,
    paused: false,
    round: 1,
    activeCompany: COMPANY_IDS[0],
    primaryCompany: COMPANY_IDS[0],
    roundQueue: [...COMPANY_IDS],
    roundQuestionIndex: 0,
    currentQuestion: null,
    questionId: null,
    questionAttempts: 0,
    attemptedCompanies: [],
    lastAnswerResult: null,
    pendingTrades: [],
    scheduledMarketRate: null,
    lastMarketResult: null,
    lastMarketCandles: [],
    marketBaseCandles: [],
    winnerId: null,
    history: {
      answers: [],
      transactions: [],
      bankruptcies: [],
    },
    processedEventIds: [],
    market: {
      currentIndex: GAME_RULES.INITIAL_MARKET_INDEX,
      previousIndex: GAME_RULES.INITIAL_MARKET_INDEX,
      pendingIndex: null,
      candles: createSeedCandles(GAME_RULES.INITIAL_MARKET_INDEX, 8),
    },
    companies: structuredClone(DEFAULT_COMPANIES),
  };
}
