import {
  buildAnimatedCandleSequence,
  createMarketChart,
  createSeedCandles,
  generateRandomMarketRate,
} from '@shared/chart-service.js';
import { GAME_RULES } from '@shared/game-rules.js';
import { formatMarketIndex, formatPercent } from '@shared/formatters.js';

/**
 * Bộ điều khiển biểu đồ nến tương tác Lightweight Charts cho Máy 2 (Admin).
 * Không giới hạn biên độ ±5% và hỗ trợ định giá trước cho vòng hiện tại.
 */
export function initChartController({ container, onPricePreview, onCandleCommitted, onTick }) {
  if (!container) return null;

  let round = 1;
  let pendingSelection = null;
  let timerId = null;
  let remainingSec = GAME_RULES.DEFAULT_ADMIN_PRICE_TIMEOUT_SEC;

  const chart = createMarketChart(container, {
    interactive: true,
    onPriceSelect: (selection) => {
      pendingSelection = selection;
      onPricePreview?.(selection);
    },
  });

  const initialCandles = createSeedCandles(GAME_RULES.INITIAL_MARKET_INDEX, 8);
  chart.setCandles(initialCandles);

  function stopTimer() {
    if (timerId !== null) {
      clearInterval(timerId);
      timerId = null;
    }
    remainingSec = GAME_RULES.DEFAULT_ADMIN_PRICE_TIMEOUT_SEC;
    onTick?.(remainingSec, false);
  }

  function setTargetPercent(pct) {
    const rate = Math.max(-0.999, Number(pct) / 100);
    if (!Number.isFinite(rate)) return null;
    const base = chart.getLastClose();
    const rawPrice = Math.max(GAME_RULES.MIN_MARKET_INDEX, base * (1 + rate));
    const selection = chart.setPreviewPrice(rawPrice);
    pendingSelection = selection;
    onPricePreview?.(selection);
    return selection;
  }

  function commitRate(changeRate, source = 'manual') {
    stopTimer();
    const prevClose = chart.getLastClose();
    const seq = buildAnimatedCandleSequence(prevClose, changeRate, round, 15);
    const finalCandle = seq.candles[seq.candles.length - 1];
    round += 1;
    pendingSelection = null;
    chart.clearPreviewPrice();
    for (const c of seq.candles) {
      chart.appendCandle(c);
    }
    onCandleCommitted?.({
      candle: { ...finalCandle, changeRate: seq.totalChangeRate },
      source,
      previousClose: prevClose,
    });
    return finalCandle;
  }

  function commitSelectedPrice() {
    if (!pendingSelection) {
      return null;
    }
    return commitRate(pendingSelection.changeRate, 'manual-click');
  }

  function commitAutoPrice() {
    const rate = generateRandomMarketRate();
    return commitRate(rate, 'auto-random');
  }

  function toggleCountdown() {
    if (timerId !== null) {
      stopTimer();
      return false;
    }
    remainingSec = GAME_RULES.DEFAULT_ADMIN_PRICE_TIMEOUT_SEC;
    onTick?.(remainingSec, true);

    timerId = setInterval(() => {
      remainingSec -= 1;
      onTick?.(remainingSec, true);
      if (remainingSec <= 0) {
        stopTimer();
        commitRate(generateRandomMarketRate(), 'auto-timeout');
      }
    }, 1000);
    return true;
  }

  return {
    chart,
    getLastClose: () => chart.getLastClose(),
    getPendingSelection: () => pendingSelection,
    setTargetPercent,
    formatSelectionText: (sel) =>
      `${formatMarketIndex(sel.price)} (${formatPercent(sel.changeRate)})`,
    commitSelectedPrice,
    commitAutoPrice,
    toggleCountdown,
    stopTimer,
    destroy: () => {
      stopTimer();
      chart.destroy();
    },
  };
}
