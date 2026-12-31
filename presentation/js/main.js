import gsap from 'gsap';
import { ANSWER_KEYS, GAME_PHASES, QUESTION_TYPES, TRADE_DIRECTIONS } from '@shared/constants.js';
import { getQuestionType } from '@shared/validators.js';
import { GAME_RULES, calculateTradeResult } from '@shared/game-rules.js';
import { formatCurrency, formatMarketIndex, formatPercent } from '@shared/formatters.js';
import { createMarketChart, generateRandomMarketRate } from '@shared/chart-service.js';
import { getFirebaseStatus } from './services/firebase.js';
import { ensureDefaultRoomCode } from './services/room-service.js';
import { startPresentationSync } from './services/sync-service.js';
import { soundEngine } from './services/sound.js';
import { GameEngine } from './game/game-engine.js';
import { bindAnswerKeyboard, bindFullscreenKey } from './game/keyboard.js';
import { CAMERA_MODES, initScene } from './3d/scene.js';
import { renderCompanyStrip } from './ui/company-ui.js';
import { renderLobbyStage, renderQuestionStage } from './ui/question-ui.js';
import { renderMarketPanel } from './ui/market-ui.js';
import {
  renderAnswerResultStage,
  renderGameOverStage,
  renderMarketResultStage,
} from './ui/result-ui.js';
import { renderMarketControlStage, renderTradingStage } from './ui/trading-ui.js';

const canvas = document.getElementById('scene-canvas');
const companyStrip = document.getElementById('company-strip');
const stagePanel = document.getElementById('stage-panel');
const resetTopBtn = document.getElementById('btn-reset-top');
const sideChartContainer = document.getElementById('side-market-chart');
const roomCodePill = document.getElementById('room-code-pill');
const syncModePill = document.getElementById('sync-mode-pill');
const pauseOverlay = document.getElementById('pause-overlay');

const marketEls = {
  indexEl: document.getElementById('market-index'),
  deltaEl: document.getElementById('market-delta'),
  roundEl: document.getElementById('round-label'),
  phaseEl: document.getElementById('phase-badge'),
  pendingCountEl: document.getElementById('pending-count'),
  pendingListEl: document.getElementById('pending-trades-list'),
};

const sceneController = initScene(canvas);
const engine = new GameEngine();
const sideChart = sideChartContainer ? createMarketChart(sideChartContainer, { interactive: false }) : null;

let stageChart = null;
let candleAnimTimerId = null;
let lastAnimatedResultId = null;

const tradeDraft = {
  direction: TRADE_DIRECTIONS.BUY,
  leverage: 1,
  simRate: 0.04,
};

let tfDraft = { A: null, B: null, C: null, D: null };
let lastQuestionRenderKey = null;

function resetTfDraft() {
  tfDraft = { A: null, B: null, C: null, D: null };
}

let lastPhase = null;
let lastAnswerEventId = null;
let lastMarketRoundSettled = null;

function destroyStageChart() {
  if (stageChart) {
    stageChart.destroy();
    stageChart = null;
  }
}

function stopCandleAnimation() {
  if (candleAnimTimerId !== null) {
    clearTimeout(candleAnimTimerId);
    candleAnimTimerId = null;
  }
}

function mountReadOnlyControlChart(state) {
  destroyStageChart();
  const container = document.getElementById('stage-market-chart');
  if (!container) return;

  stageChart = createMarketChart(container, { interactive: false });
  stageChart.setCandles(state.market.candles);
}

function revealMarketResultSummary(res) {
  const badgeEl = document.getElementById('result-rate-badge');
  const livePriceEl = document.getElementById('result-live-price');
  const settlementsBox = document.getElementById('market-settlements-box');
  const nextRow = document.getElementById('market-next-row');

  if (badgeEl) {
    badgeEl.textContent = formatPercent(res.changeRate);
    badgeEl.className = `pill ${res.changeRate >= 0 ? 'pill-emerald' : 'pill-muted'}`;
  }
  if (livePriceEl) {
    livePriceEl.textContent = formatMarketIndex(res.newIndex);
  }
  if (settlementsBox) {
    settlementsBox.hidden = false;
  }
  if (nextRow) {
    nextRow.hidden = false;
  }
}

function playMarketResultCandleRun(state) {
  destroyStageChart();
  stopCandleAnimation();

  const res = state.lastMarketResult;
  const container = document.getElementById('result-market-chart');
  if (!res || !container) return;

  const baseCandles = Array.isArray(state.marketBaseCandles) ? state.marketBaseCandles : [];
  const runCandles = Array.isArray(state.lastMarketCandles) ? state.lastMarketCandles : [];

  stageChart = createMarketChart(container, { interactive: false });

  // Nếu đã chạy animation cho kết quả này rồi (ví dụ re-render khi nhận update) thì hiển thị ngay
  if (lastAnimatedResultId === res.eventId || runCandles.length === 0) {
    stageChart.setCandles(state.market.candles);
    revealMarketResultSummary(res);
    return;
  }

  lastAnimatedResultId = res.eventId;
  stageChart.setCandles(baseCandles);

  const livePriceEl = document.getElementById('result-live-price');
  let stepIdx = 0;

  function stepNext() {
    if (!stageChart || engine.getState().phase !== GAME_PHASES.MARKET_RESULT) return;

    if (stepIdx >= runCandles.length) {
      revealMarketResultSummary(res);
      if (res.newBankruptcies?.length > 0) {
        // Ẩn nhẹ bảng trung tâm để khán giả xem trọn cảnh camera bay đến trước tòa nhà & sụp đổ 3D
        stagePanel?.classList.add('bankruptcy-cinematic');
        sceneController.triggerBankruptcySequence(res.newBankruptcies, {
          onCollapseStart: () => {
            soundEngine.playBankrupt();
          },
          onComplete: () => {
            stagePanel?.classList.remove('bankruptcy-cinematic');
            sceneController.setCameraMode(CAMERA_MODES.CITY);
          },
        });
      } else {
        soundEngine.playMarketSettle(res.changeRate >= 0);
      }
      return;
    }

    const candle = runCandles[stepIdx];
    stageChart.appendCandle(candle);
    if (livePriceEl) {
      livePriceEl.textContent = formatMarketIndex(candle.close);
    }
    stepIdx += 1;
    candleAnimTimerId = setTimeout(stepNext, 250);
  }

  candleAnimTimerId = setTimeout(stepNext, 220);
}

function renderStage(state) {
  if (!stagePanel) return;

  if (state.phase !== GAME_PHASES.MARKET_CONTROL && state.phase !== GAME_PHASES.MARKET_RESULT) {
    destroyStageChart();
    stopCandleAnimation();
  }

  switch (state.phase) {
    case GAME_PHASES.LOBBY:
      renderLobbyStage(stagePanel);
      break;
    case GAME_PHASES.QUESTION: {
      const renderKey = `${state.round}-${state.activeCompany}-${state.questionId}-${state.questionAttempts}`;
      if (renderKey !== lastQuestionRenderKey) {
        lastQuestionRenderKey = renderKey;
        resetTfDraft();
      }
      renderQuestionStage(stagePanel, state, tfDraft);
      break;
    }
    case GAME_PHASES.ANSWER_RESULT:
      renderAnswerResultStage(stagePanel, state);
      break;
    case GAME_PHASES.TRADING:
      renderTradingStage(stagePanel, state, tradeDraft);
      break;
    case GAME_PHASES.MARKET_CONTROL:
      renderMarketControlStage(stagePanel, state);
      mountReadOnlyControlChart(state);
      break;
    case GAME_PHASES.MARKET_RESULT:
      renderMarketResultStage(stagePanel, state);
      playMarketResultCandleRun(state);
      break;
    case GAME_PHASES.GAME_OVER:
      renderGameOverStage(stagePanel, state);
      break;
    default:
      renderLobbyStage(stagePanel);
  }
}

engine.subscribe((state) => {
  const pendingMarketBankruptcies =
    state.phase === GAME_PHASES.MARKET_RESULT &&
    state.lastMarketResult?.eventId !== lastAnimatedResultId
      ? state.lastMarketResult?.newBankruptcies || []
      : [];
  const pendingAnswerBankruptcy =
    state.phase === GAME_PHASES.ANSWER_RESULT &&
    state.lastAnswerResult?.becameBankrupt &&
    state.lastAnswerResult?.eventId !== lastAnswerEventId
      ? [state.lastAnswerResult.companyId]
      : [];
  const deferredBankruptIds = [...pendingMarketBankruptcies, ...pendingAnswerBankruptcy];

  renderCompanyStrip(companyStrip, state);
  renderMarketPanel(marketEls, state, sideChart);
  renderStage(state);
  sceneController.updateBuildingStatuses(state.companies, deferredBankruptIds);

  if (state.phase !== GAME_PHASES.MARKET_RESULT && state.phase !== GAME_PHASES.ANSWER_RESULT) {
    stagePanel?.classList.remove('bankruptcy-cinematic');
  }

  if (state.phase === GAME_PHASES.LOBBY || state.phase === GAME_PHASES.INTRO) {
    sceneController.setCameraMode(CAMERA_MODES.CINEMATIC);
  } else if (state.phase === GAME_PHASES.TRADING) {
    sceneController.setCameraMode(CAMERA_MODES.COMPANY, state.activeCompany);
  } else if (state.phase === GAME_PHASES.GAME_OVER) {
    sceneController.setCameraMode(CAMERA_MODES.CHAMPION, state.winnerId);
    if (lastPhase !== GAME_PHASES.GAME_OVER) {
      soundEngine.playChampion();
      sceneController.triggerChampionEffect(state.winnerId);
    }
  } else if (pendingAnswerBankruptcy.length === 0) {
    sceneController.setCameraMode(CAMERA_MODES.CITY);
  }

  // Chỉ phát âm thanh câu hỏi ở đây; âm thanh chốt giá/phá sản phát sau khi chạy xong chuỗi nến
  if (state.phase === GAME_PHASES.ANSWER_RESULT && state.lastAnswerResult?.eventId !== lastAnswerEventId) {
    lastAnswerEventId = state.lastAnswerResult?.eventId || null;
    if (state.lastAnswerResult?.becameBankrupt) {
      stagePanel?.classList.add('bankruptcy-cinematic');
      sceneController.triggerBankruptcySequence([state.lastAnswerResult.companyId], {
        onCollapseStart: () => {
          soundEngine.playBankrupt();
        },
        onComplete: () => {
          stagePanel?.classList.remove('bankruptcy-cinematic');
          sceneController.setCameraMode(CAMERA_MODES.CITY);
        },
      });
    } else if (state.lastAnswerResult?.isCorrect) {
      soundEngine.playCorrect();
    } else {
      soundEngine.playWrong();
    }
  }

  if (state.phase === GAME_PHASES.MARKET_RESULT) {
    lastMarketRoundSettled = state.lastMarketResult?.round ?? null;
  }

  lastPhase = state.phase;

  if (pauseOverlay) {
    pauseOverlay.hidden = !state.paused;
  }
});

// Tự động tạo mã phòng mặc định khi mở máy chơi & đồng bộ thời gian thực
const roomCode = ensureDefaultRoomCode();
const fbStatus = getFirebaseStatus();
if (roomCodePill) {
  roomCodePill.textContent = `PHÒNG: ${roomCode}`;
}
if (syncModePill) {
  syncModePill.textContent = fbStatus.configured ? 'FIREBASE LIVE' : 'LOCAL SYNC';
  syncModePill.className = `pill ${fbStatus.configured ? 'pill-emerald' : 'pill-cyan'}`;
}

startPresentationSync({
  roomCode,
  engine,
  onCommand: (cmd) => {
    switch (cmd.type) {
      case 'START':
        engine.startGame(cmd.eventId);
        break;
      case 'PAUSE':
        engine.setPaused(true, cmd.eventId);
        break;
      case 'RESUME':
        engine.setPaused(false, cmd.eventId);
        break;
      case 'END':
        engine.endGameNow(cmd.eventId);
        break;
      case 'RESET':
        engine.resetGame();
        break;
      case 'PRESET_MARKET_RATE': {
        const rate = Number(cmd.payload?.changeRate);
        if (Number.isFinite(rate)) {
          engine.setScheduledMarketRate(rate, cmd.eventId);
        }
        break;
      }
      case 'SETTLE_MARKET': {
        const rate = Number(cmd.payload?.changeRate);
        if (Number.isFinite(rate)) {
          stopCandleAnimation();
          engine.settleMarket(rate, cmd.eventId);
        }
        break;
      }
      case 'AUTO_MARKET': {
        const rate = generateRandomMarketRate();
        stopCandleAnimation();
        engine.settleMarket(rate, cmd.eventId);
        break;
      }
      case 'UPDATE_COMPANIES':
        engine.updateCompaniesInfo(cmd.payload?.companies, cmd.eventId);
        break;
      case 'UPDATE_QUESTIONS':
        engine.setQuestionBank(cmd.payload?.questions, cmd.eventId);
        break;
      default:
        break;
    }
  },
});

gsap.from('.topbar, .company-card, .panel', {
  y: 14,
  opacity: 0,
  duration: 0.55,
  stagger: 0.05,
  ease: 'power2.out',
  clearProps: 'opacity,transform',
});

stagePanel?.addEventListener('click', (event) => {
  const tfBtn = event.target.closest('[data-tf-key]');
  if (tfBtn) {
    const key = tfBtn.dataset.tfKey;
    const val = tfBtn.dataset.tfVal === 'true';
    tfDraft[key] = val;
    renderQuestionStage(stagePanel, engine.getState(), tfDraft);
    return;
  }

  const answerBtn = event.target.closest('[data-answer]');
  if (answerBtn) {
    engine.submitAnswer(answerBtn.dataset.answer);
    return;
  }

  const dirBtn = event.target.closest('[data-trade-dir]');
  if (dirBtn) {
    tradeDraft.direction = Number(dirBtn.dataset.tradeDir);
    renderTradingStage(stagePanel, engine.getState(), tradeDraft);
    return;
  }

  const levBtn = event.target.closest('[data-trade-lev]');
  if (levBtn) {
    tradeDraft.leverage = Number(levBtn.dataset.tradeLev);
    renderTradingStage(stagePanel, engine.getState(), tradeDraft);
    return;
  }

  const actionBtn = event.target.closest('[data-action]');
  if (!actionBtn) return;

  switch (actionBtn.dataset.action) {
    case 'start-game':
      lastAnimatedResultId = null;
      engine.startGame();
      break;
    case 'submit-tf':
      if (ANSWER_KEYS.every((k) => typeof tfDraft[k] === 'boolean')) {
        engine.submitAnswer({ ...tfDraft });
      }
      break;
    case 'proceed-answer':
      engine.proceedAfterAnswerResult();
      break;
    case 'confirm-trade': {
      const tradingCompanyId = engine.getState().activeCompany;
      const isBuy = tradeDraft.direction === TRADE_DIRECTIONS.BUY;
      soundEngine.playTrade();
      sceneController.triggerTradeEffect(tradingCompanyId, isBuy);
      engine.confirmTrade({
        direction: tradeDraft.direction,
        leverage: tradeDraft.leverage,
      });
      tradeDraft.direction = TRADE_DIRECTIONS.BUY;
      tradeDraft.leverage = 1;
      break;
    }
    case 'next-round':
      engine.startNextRound();
      break;
    default:
      break;
  }
});

stagePanel?.addEventListener('input', (event) => {
  if (event.target.id === 'sim-rate-slider') {
    tradeDraft.simRate = Number(event.target.value) / 100;
    const state = engine.getState();
    const company = state.companies[state.activeCompany];
    const { profit, newBalance } = calculateTradeResult({
      capital: company.balance,
      leverage: tradeDraft.leverage,
      marketChangeRate: tradeDraft.simRate,
      direction: tradeDraft.direction,
    });
    const labelEl = document.getElementById('sim-rate-label');
    const profitEl = document.getElementById('preview-profit');
    const balanceEl = document.getElementById('preview-balance');
    if (labelEl) labelEl.textContent = formatPercent(tradeDraft.simRate);
    if (profitEl) {
      profitEl.textContent = `${profit >= 0 ? '+' : ''}${formatCurrency(profit)}`;
      profitEl.className = `metric-value ${profit >= 0 ? 'positive' : 'negative'}`;
    }
    if (balanceEl) balanceEl.textContent = formatCurrency(newBalance);
  }
});

resetTopBtn?.addEventListener('click', () => {
  stopCandleAnimation();
  lastAnimatedResultId = null;
  engine.resetGame();
});

bindAnswerKeyboard((key) => {
  const state = engine.getState();
  if (state.phase !== GAME_PHASES.QUESTION) return;
  if (getQuestionType(state.currentQuestion) === QUESTION_TYPES.TF) return;
  engine.submitAnswer(key);
});

bindFullscreenKey();

window.addEventListener('keydown', (event) => {
  if (event.ctrlKey || event.altKey || event.metaKey) return;
  if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) return;
  if (event.key.toUpperCase() === 'M') {
    soundEngine.toggleMute();
  }
});

window.addEventListener('keydown', (event) => {
  if (event.key !== 'Enter' && event.key !== ' ') return;
  if (event.target instanceof HTMLButtonElement || event.target instanceof HTMLInputElement) return;
  const state = engine.getState();
  if (state.phase === GAME_PHASES.ANSWER_RESULT) {
    event.preventDefault();
    engine.proceedAfterAnswerResult();
  } else if (
    event.key === 'Enter' &&
    state.phase === GAME_PHASES.QUESTION &&
    getQuestionType(state.currentQuestion) === QUESTION_TYPES.TF &&
    ANSWER_KEYS.every((k) => typeof tfDraft[k] === 'boolean')
  ) {
    event.preventDefault();
    engine.submitAnswer({ ...tfDraft });
  }
});
