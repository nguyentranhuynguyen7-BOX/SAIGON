import {
  ANSWER_KEYS,
  BUILDING_STATUS,
  GAME_PHASES,
  QUESTION_TYPES,
  TRADE_DIRECTIONS,
} from '@shared/constants.js';
import {
  GAME_RULES,
  calculateTradeResult,
  calculateWrongAnswerPenalty,
  getBuildingStatus,
} from '@shared/game-rules.js';
import { clampMarketRate, getQuestionType, isValidAnswerKey, isValidLeverage, isValidTradeDirection } from '@shared/validators.js';
import { buildAnimatedCandleSequence } from '@shared/chart-service.js';
import { createInitialGameState } from './game-state.js';
import { QuestionEngine } from './question-engine.js';
import {
  buildRoundQueue,
  getActiveCompanyIds,
} from './round-manager.js';

function createEventId(prefix) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export class GameEngine {
  constructor(options = {}) {
    this.questionEngine = new QuestionEngine(options.questions);
    this.state = createInitialGameState();
    this.listeners = new Set();
  }

  getState() {
    return this.state;
  }

  subscribe(listener) {
    this.listeners.add(listener);
    listener(this.state);
    return () => this.listeners.delete(listener);
  }

  emit() {
    for (const listener of this.listeners) {
      listener(this.state);
    }
  }

  markEventProcessed(eventId) {
    if (!eventId) return true;
    if (this.state.processedEventIds.includes(eventId)) return false;
    this.state.processedEventIds.push(eventId);
    if (this.state.processedEventIds.length > 200) {
      this.state.processedEventIds.shift();
    }
    return true;
  }

  resetGame() {
    this.questionEngine.resetPool();
    this.state = createInitialGameState();
    this.emit();
  }

  startGame(eventId = createEventId('start')) {
    if (!this.markEventProcessed(eventId)) return;
    if (this.state.phase !== GAME_PHASES.LOBBY && this.state.phase !== GAME_PHASES.GAME_OVER) {
      return;
    }

    this.questionEngine.resetPool();
    this.state = createInitialGameState();
    this.state.roundQueue = buildRoundQueue(this.state.companies);
    this.state.roundQuestionIndex = 0;
    this.startNextQuestion();
  }

  findNextLivingTurnIndex(fromIndex) {
    for (let i = fromIndex; i < this.state.roundQueue.length; i += 1) {
      const candidateId = this.state.roundQueue[i];
      const candidate = this.state.companies[candidateId];
      if (candidate && candidate.status !== BUILDING_STATUS.BANKRUPT) {
        return i;
      }
    }
    return -1;
  }

  startNextQuestion(reuseCurrentQuestion = false) {
    const active = getActiveCompanyIds(this.state.companies);
    if (active.length <= 1) {
      this.finishGame(active[0] ?? null);
      return;
    }

    // Tìm lượt công ty còn sống tiếp theo trong vòng
    const nextIdx = this.findNextLivingTurnIndex(this.state.roundQuestionIndex);

    // Đã hoàn tất 3 lượt của vòng -> nếu Admin đã định giá trước thì chạy nến ngay,
    // ngược lại chờ Admin chọn giá trên biểu đồ.
    if (nextIdx === -1) {
      this.state.currentQuestion = null;
      this.state.questionId = null;
      this.state.lastAnswerResult = null;
      this.state.phase = GAME_PHASES.MARKET_CONTROL;

      if (this.state.scheduledMarketRate !== null && Number.isFinite(this.state.scheduledMarketRate)) {
        const presetRate = this.state.scheduledMarketRate;
        this.state.scheduledMarketRate = null;
        this.settleMarket(presetRate, createEventId('preset-settle'));
        return;
      }

      this.emit();
      return;
    }

    this.state.roundQuestionIndex = nextIdx;
    const companyId = this.state.roundQueue[nextIdx];

    // Nếu câu hỏi vừa bị sai ở lượt trước thì chuyển nguyên câu đó cho công ty kế tiếp;
    // ngược lại phát một câu hỏi mới.
    const shouldReuse = reuseCurrentQuestion && Boolean(this.state.currentQuestion);
    const question = shouldReuse
      ? this.state.currentQuestion
      : this.questionEngine.nextQuestion();

    this.state.phase = GAME_PHASES.QUESTION;
    this.state.activeCompany = companyId;
    if (!shouldReuse) {
      this.state.primaryCompany = companyId;
      this.state.questionAttempts = 0;
      this.state.attemptedCompanies = [];
    }
    this.state.currentQuestion = question;
    this.state.questionId = question.id;
    this.state.lastAnswerResult = null;
    this.emit();
  }

  submitAnswer(answerPayload, eventId = createEventId('ans')) {
    if (this.state.phase !== GAME_PHASES.QUESTION) return null;
    const question = this.state.currentQuestion;
    if (!question) return null;
    const companyId = this.state.activeCompany;
    const company = this.state.companies[companyId];
    if (!company || company.status === BUILDING_STATUS.BANKRUPT) return null;

    const questionType = getQuestionType(question);
    const isTF = questionType === QUESTION_TYPES.TF;

    let isCorrect = false;
    let normalizedKey = '';
    let selectedLabel = '';
    let correctAnswerDisplay = '';
    let correctLabel = '';
    let tfDetails = null;
    let tfCorrectCount = 0;

    if (isTF) {
      if (!answerPayload || typeof answerPayload !== 'object') return null;
      const allSelected = ANSWER_KEYS.every((k) => typeof answerPayload[k] === 'boolean');
      if (!allSelected) return null;
      if (!this.markEventProcessed(eventId)) return null;

      const check = this.questionEngine.checkTrueFalse(question, answerPayload);
      isCorrect = check.isCorrect;
      tfDetails = check.details;
      tfCorrectCount = check.correctCount;
      normalizedKey = ANSWER_KEYS.map((k) => (answerPayload[k] ? 'Đ' : 'S')).join('-');
      selectedLabel = `Đúng ${tfCorrectCount}/4 ý`;
      correctAnswerDisplay = ANSWER_KEYS.map((k) => (question.correctAnswers?.[k] ? 'Đ' : 'S')).join('-');
      correctLabel = correctAnswerDisplay;
    } else {
      if (!isValidAnswerKey(answerPayload, question)) return null;
      if (!this.markEventProcessed(eventId)) return null;
      normalizedKey = String(answerPayload).toUpperCase();
      selectedLabel = question.answers?.[normalizedKey] || normalizedKey;
      correctAnswerDisplay = question.correctAnswer;
      correctLabel = question.answers?.[question.correctAnswer] || question.correctAnswer;
      isCorrect = this.questionEngine.checkAnswer(question, normalizedKey);
    }

    this.state.questionAttempts += 1;
    this.state.attemptedCompanies.push(companyId);

    if (isCorrect) {
      const result = {
        eventId,
        round: this.state.round,
        questionId: question.id,
        questionType,
        companyId,
        companyName: company.name,
        selectedKey: normalizedKey,
        selectedLabel,
        correctAnswer: correctAnswerDisplay,
        correctLabel,
        tfDetails,
        tfCorrectCount,
        isCorrect: true,
        isSteal: companyId !== this.state.primaryCompany,
        penalty: 0,
        newBalance: company.balance,
        explanation: question.explanation,
        canStealNext: false,
        nextCompanyId: null,
        questionEnded: true,
      };

      this.state.history.answers.unshift(result);
      this.state.lastAnswerResult = result;
      this.state.phase = GAME_PHASES.ANSWER_RESULT;
      this.emit();
      return result;
    }

    // Trả lời sai -> trừ 25% tài sản hiện tại
    const { penalty, newBalance } = calculateWrongAnswerPenalty(company.balance);
    company.balance = newBalance;
    const newStatus = getBuildingStatus(newBalance);
    const becameBankrupt = newStatus === BUILDING_STATUS.BANKRUPT && company.status !== BUILDING_STATUS.BANKRUPT;
    company.status = newStatus;

    if (becameBankrupt) {
      this.recordBankruptcy(companyId, 'Trả lời sai dẫn đến cạn kiệt tài sản');
    }

    const nextTurnIdx = this.findNextLivingTurnIndex(this.state.roundQuestionIndex + 1);
    const nextStealId = nextTurnIdx !== -1 ? this.state.roundQueue[nextTurnIdx] : null;

    const activeAfterPenalty = getActiveCompanyIds(this.state.companies);
    const gameMustEnd = activeAfterPenalty.length <= 1;

    const result = {
      eventId,
      round: this.state.round,
      questionId: question.id,
      questionType,
      companyId,
      companyName: company.name,
      selectedKey: normalizedKey,
      selectedLabel,
      correctAnswer: correctAnswerDisplay,
      correctLabel,
      tfDetails,
      tfCorrectCount,
      isCorrect: false,
      isSteal: companyId !== this.state.primaryCompany,
      penalty,
      newBalance,
      becameBankrupt,
      explanation: question.explanation,
      canStealNext: !gameMustEnd && Boolean(nextStealId),
      nextCompanyId: gameMustEnd ? null : nextStealId,
      questionEnded: gameMustEnd || !nextStealId,
    };

    this.state.history.answers.unshift(result);
    this.state.lastAnswerResult = result;
    this.state.phase = GAME_PHASES.ANSWER_RESULT;
    this.emit();
    return result;
  }

  proceedAfterAnswerResult(eventId = createEventId('next')) {
    if (this.state.phase !== GAME_PHASES.ANSWER_RESULT) return;
    if (!this.markEventProcessed(eventId)) return;

    const last = this.state.lastAnswerResult;
    if (!last) return;

    const active = getActiveCompanyIds(this.state.companies);
    if (active.length <= 1) {
      this.finishGame(active[0] ?? null);
      return;
    }

    if (last.isCorrect) {
      this.state.phase = GAME_PHASES.TRADING;
      this.emit();
      return;
    }

    if (last.canStealNext && last.nextCompanyId) {
      // Sai nhưng vẫn còn công ty kế tiếp trong vòng -> chuyển sang lượt kế và GIỮ câu hỏi vừa sai
      this.state.roundQuestionIndex += 1;
      this.startNextQuestion(true);
      return;
    }

    // Đã hết 3 lượt trong vòng -> chuyển sang biểu đồ chốt giá kết quả
    this.state.roundQuestionIndex += 1;
    this.startNextQuestion(false);
  }

  confirmTrade({ direction, leverage }, eventId = createEventId('trade')) {
    if (this.state.phase !== GAME_PHASES.TRADING) return null;
    if (!isValidTradeDirection(direction) || !isValidLeverage(leverage)) return null;
    if (!this.markEventProcessed(eventId)) return null;

    const companyId = this.state.activeCompany;
    const company = this.state.companies[companyId];
    if (!company || company.status === BUILDING_STATUS.BANKRUPT) return null;

    const trade = {
      eventId,
      round: this.state.round,
      companyId,
      companyName: company.name,
      direction,
      directionLabel: direction === TRADE_DIRECTIONS.BUY ? 'MUA' : 'BÁN',
      leverage: Number(leverage),
      capitalSnapshot: company.balance,
      settled: false,
      profit: 0,
      newBalance: company.balance,
    };

    // Ghi nhận vị thế giao dịch chờ chốt giá cuối vòng
    this.state.pendingTrades.push(trade);
    this.state.roundQuestionIndex += 1;
    this.startNextQuestion();
    return trade;
  }

  setScheduledMarketRate(marketChangeRate, eventId = createEventId('preset')) {
    if (!this.markEventProcessed(eventId)) return null;
    const rate = clampMarketRate(marketChangeRate);
    this.state.scheduledMarketRate = rate;

    // Nếu máy người chơi đang đứng chờ ở biểu đồ thì chốt & chạy nến ngay lập tức
    if (this.state.phase === GAME_PHASES.MARKET_CONTROL) {
      this.state.scheduledMarketRate = null;
      return this.settleMarket(rate, createEventId('preset-now'));
    }

    this.emit();
    return rate;
  }

  settleMarket(marketChangeRate, eventId = createEventId('mkt')) {
    if (this.state.phase !== GAME_PHASES.MARKET_CONTROL) return null;
    if (!this.markEventProcessed(eventId)) return null;

    const rate = clampMarketRate(marketChangeRate);
    const prevIndex = this.state.market.currentIndex;
    const baseCandles = [...this.state.market.candles];
    const sequence = buildAnimatedCandleSequence(prevIndex, rate, this.state.round, 15);
    const newIndex = sequence.targetClose;
    const actualRate = sequence.totalChangeRate;

    this.state.market.previousIndex = prevIndex;
    this.state.market.currentIndex = newIndex;
    this.state.market.pendingIndex = null;
    this.state.marketBaseCandles = baseCandles;
    this.state.lastMarketCandles = sequence.candles;
    this.state.market.candles.push(...sequence.candles);
    this.state.scheduledMarketRate = null;

    const settlements = [];
    const newBankruptcies = [];

    for (const trade of this.state.pendingTrades) {
      const company = this.state.companies[trade.companyId];
      if (!company || company.status === BUILDING_STATUS.BANKRUPT) continue;

      const { profit, newBalance } = calculateTradeResult({
        capital: company.balance,
        leverage: trade.leverage,
        marketChangeRate: actualRate,
        direction: trade.direction,
      });

      company.balance = newBalance;
      const newStatus = getBuildingStatus(newBalance);
      const becameBankrupt = newStatus === BUILDING_STATUS.BANKRUPT;
      company.status = newStatus;

      const settledRecord = {
        ...trade,
        settled: true,
        marketChangeRate: rate,
        profit,
        newBalance,
        becameBankrupt,
      };
      settlements.push(settledRecord);
      this.state.history.transactions.unshift(settledRecord);

      if (becameBankrupt) {
        this.recordBankruptcy(trade.companyId, 'Thua lỗ giao dịch khi chốt giá thị trường');
        newBankruptcies.push(trade.companyId);
      }
    }

    this.state.pendingTrades = [];
    this.state.lastMarketResult = {
      eventId,
      round: this.state.round,
      previousIndex: prevIndex,
      newIndex,
      changeRate: actualRate,
      settlements,
      newBankruptcies,
    };
    this.state.phase = GAME_PHASES.MARKET_RESULT;
    this.emit();
    return this.state.lastMarketResult;
  }

  startNextRound(eventId = createEventId('round')) {
    if (this.state.phase !== GAME_PHASES.MARKET_RESULT) return;
    if (!this.markEventProcessed(eventId)) return;

    const active = getActiveCompanyIds(this.state.companies);
    if (active.length <= 1) {
      this.finishGame(active[0] ?? null);
      return;
    }

    this.state.round += 1;
    this.state.roundQueue = buildRoundQueue(this.state.companies);
    this.state.roundQuestionIndex = 0;
    this.state.lastMarketResult = null;
    this.startNextQuestion();
  }

  recordBankruptcy(companyId, reason) {
    const company = this.state.companies[companyId];
    if (!company) return;
    this.state.history.bankruptcies.unshift({
      round: this.state.round,
      companyId,
      companyName: company.name,
      reason,
      timestamp: Date.now(),
    });
  }

  finishGame(winnerId) {
    this.state.phase = GAME_PHASES.GAME_OVER;
    this.state.winnerId = winnerId;
    this.state.paused = false;
    this.state.currentQuestion = null;
    this.emit();
  }

  setPaused(paused, eventId = createEventId('pause')) {
    if (!this.markEventProcessed(eventId)) return;
    this.state.paused = Boolean(paused);
    this.emit();
  }

  endGameNow(eventId = createEventId('end')) {
    if (!this.markEventProcessed(eventId)) return;
    const active = getActiveCompanyIds(this.state.companies);
    const ranked = [...active].sort(
      (a, b) => (this.state.companies[b]?.balance || 0) - (this.state.companies[a]?.balance || 0),
    );
    this.finishGame(ranked[0] ?? null);
  }

  updateCompaniesInfo(updates, eventId = createEventId('comp')) {
    if (!updates || typeof updates !== 'object') return;
    if (!this.markEventProcessed(eventId)) return;
    for (const [id, info] of Object.entries(updates)) {
      if (!this.state.companies[id] || !info) continue;
      if (info.name && String(info.name).trim()) {
        this.state.companies[id].name = String(info.name).trim();
      }
      if (info.shortName && String(info.shortName).trim()) {
        this.state.companies[id].shortName = String(info.shortName).trim();
      }
    }
    this.emit();
  }

  setQuestionBank(questions, eventId = createEventId('qbank')) {
    if (!Array.isArray(questions) || questions.length === 0) return;
    if (!this.markEventProcessed(eventId)) return;
    this.questionEngine = new QuestionEngine(questions);
    this.emit();
  }
}
