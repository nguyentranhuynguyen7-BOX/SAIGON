export const GAME_PHASES = Object.freeze({
  LOBBY: 'LOBBY',
  INTRO: 'INTRO',
  QUESTION: 'QUESTION',
  ANSWER_RESULT: 'ANSWER_RESULT',
  TRADING: 'TRADING',
  NEXT_QUESTION: 'NEXT_QUESTION',
  MARKET_CONTROL: 'MARKET_CONTROL',
  MARKET_RESULT: 'MARKET_RESULT',
  BANKRUPTCY_CHECK: 'BANKRUPTCY_CHECK',
  GAME_OVER: 'GAME_OVER',
});

export const COMPANY_IDS = Object.freeze(['gemini', 'chatgpt', 'claude']);

export const DEFAULT_COMPANIES = Object.freeze({
  gemini: {
    id: 'gemini',
    name: 'GEMINI CORPORATION',
    shortName: 'GEMINI',
    color: '#2563eb',
    glowColor: '#22d3ee',
    architecture: 'Twin Glass Towers',
    balance: 1000,
    status: 'NORMAL',
  },
  chatgpt: {
    id: 'chatgpt',
    name: 'CHATGPT CORPORATION',
    shortName: 'CHATGPT',
    color: '#10b981',
    glowColor: '#5eead4',
    architecture: 'Twisted Modern Tower',
    balance: 1000,
    status: 'NORMAL',
  },
  claude: {
    id: 'claude',
    name: 'CLAUDE CORPORATION',
    shortName: 'CLAUDE',
    color: '#ea580c',
    glowColor: '#fbbf24',
    architecture: 'Stepped Monolith Blocks',
    balance: 1000,
    status: 'NORMAL',
  },
});

export const BUILDING_STATUS = Object.freeze({
  NORMAL: 'NORMAL',       // > 700
  WARNING_1: 'WARNING_1', // 400 - 700
  DANGER: 'DANGER',       // 100 - 399
  CRISIS: 'CRISIS',       // 1 - 99
  BANKRUPT: 'BANKRUPT',   // 0
});

export const ANSWER_KEYS = Object.freeze(['A', 'B', 'C', 'D']);

export const QUESTION_TYPES = Object.freeze({
  MCQ: 'MCQ',
  TF: 'TF',
});

export const TF_ANSWER_KEYS = Object.freeze(['A', 'B']);

export const LEVERAGE_OPTIONS = Object.freeze([1, 2, 5, 10]);

export const TRADE_DIRECTIONS = Object.freeze({
  BUY: 1,
  SELL: -1,
});
