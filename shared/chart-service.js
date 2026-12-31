import { createChart, CandlestickSeries, LineStyle } from 'lightweight-charts';
import { GAME_RULES } from './game-rules.js';

const BASE_TIME = 1767225600; // 2026-01-01T00:00:00Z
const DAY_SEC = 86400;

export function indexToChartTime(index) {
  return BASE_TIME + index * DAY_SEC;
}

/**
 * Sinh dữ liệu nến giả lập ban đầu để biểu đồ có lịch sử trực quan ngay khi mở.
 */
export function createSeedCandles(targetClose = GAME_RULES.INITIAL_MARKET_INDEX, count = 8) {
  const rates = [0.012, -0.008, 0.018, -0.014, 0.009, -0.011, 0.015, -0.006];
  const rawCloses = [targetClose];

  for (let i = count - 2; i >= 0; i -= 1) {
    const r = rates[i % rates.length];
    const prev = rawCloses[0] / (1 + r);
    rawCloses.unshift(Number(prev.toFixed(2)));
  }

  const candles = [];
  for (let i = 0; i < rawCloses.length; i += 1) {
    const close = rawCloses[i];
    const open = i === 0 ? Number((close * 0.994).toFixed(2)) : rawCloses[i - 1];
    const wickPad = Math.max(open, close) * 0.006;
    const changeRate = open > 0 ? (close - open) / open : 0;

    candles.push({
      round: i - (count - 1),
      open,
      high: Number((Math.max(open, close) + wickPad).toFixed(2)),
      low: Number((Math.min(open, close) - wickPad).toFixed(2)),
      close,
      changeRate,
    });
  }

  return candles;
}

/**
 * Tạo 1 cây nến đơn lẻ (không giới hạn biên độ ±5%, chỉ giữ giá >= 1).
 */
export function buildNextCandle(previousClose, changeRate, round) {
  const open = Math.max(GAME_RULES.MIN_MARKET_INDEX, Number(previousClose.toFixed(2)));
  const rawRate = Number.isFinite(Number(changeRate)) ? Number(changeRate) : 0;
  const close = Math.max(GAME_RULES.MIN_MARKET_INDEX, Number((open * (1 + rawRate)).toFixed(2)));
  const actualRate = open > 0 ? (close - open) / open : 0;
  const spread = Math.max(Math.abs(close - open) * 0.35, open * (0.004 + Math.random() * 0.006));

  return {
    round,
    open,
    high: Number((Math.max(open, close) + spread).toFixed(2)),
    low: Math.max(GAME_RULES.MIN_MARKET_INDEX, Number((Math.min(open, close) - spread).toFixed(2))),
    close,
    changeRate: Number(actualRate.toFixed(4)),
  };
}

const DRAMA_PATTERNS = ['FAKEOUT', 'OVERSHOOT', 'MULTI_PEAK'];

/**
 * Nội suy mượt qua các điểm mốc (waypoints) để tạo sóng nến kịch tính có 2-3 đỉnh.
 */
function sampleWaypoints(waypoints, t) {
  const scaled = Math.max(0, Math.min(1, t)) * (waypoints.length - 1);
  const idx = Math.min(waypoints.length - 2, Math.floor(scaled));
  const localT = scaled - idx;
  // Smoothstep để đường chuyển hướng trông như sóng thị trường thật
  const eased = localT * localT * (3 - 2 * localT);
  return waypoints[idx] + (waypoints[idx + 1] - waypoints[idx]) * eased;
}

/**
 * Sinh chuỗi NHIỀU CÂY NẾN kịch tính theo 3 kịch bản:
 * - FAKEOUT: Giả đi ngược hướng ban đầu rồi bất ngờ bứt phá về đích
 * - OVERSHOOT: Vượt quá mức giá đã định rồi mới hạ/kéo lại dừng đúng đích
 * - MULTI_PEAK: Tạo 2–3 đỉnh / đáy nến liên tiếp trước khi chốt tại đích
 */
export function buildAnimatedCandleSequence(previousClose, changeRate, round, steps = 15) {
  const startPrice = Math.max(GAME_RULES.MIN_MARKET_INDEX, Number(previousClose.toFixed(2)));
  const safeRate = Number.isFinite(Number(changeRate)) ? Math.max(-0.999, Number(changeRate)) : 0;
  const targetClose = Math.max(
    GAME_RULES.MIN_MARKET_INDEX,
    Number((startPrice * (1 + safeRate)).toFixed(2)),
  );
  const totalDelta = targetClose - startPrice;
  const direction = totalDelta >= 0 ? 1 : -1;
  // Biên độ sóng tối thiểu để ngay cả khi giá thay đổi ít vẫn tạo được 2-3 đỉnh rõ rệt
  const baseSwing = Math.max(Math.abs(totalDelta), startPrice * 0.045);

  const pattern = DRAMA_PATTERNS[Math.floor(Math.random() * DRAMA_PATTERNS.length)];
  let waypoints;

  if (pattern === 'FAKEOUT') {
    // Đi ngược hướng khá mạnh trước, nảy lại rồi bất ngờ bứt phá mạnh về đích
    waypoints = [
      startPrice,
      startPrice - direction * baseSwing * 0.55,
      startPrice - direction * baseSwing * 0.25,
      startPrice - direction * baseSwing * 0.65,
      startPrice + direction * baseSwing * 0.5,
      targetClose + direction * baseSwing * 0.18,
      targetClose,
    ];
  } else if (pattern === 'OVERSHOOT') {
    // Phóng vọt qua mức đã định, tụt về tạo đáy rồi vượt lại và hạ xuống đúng đích
    waypoints = [
      startPrice,
      startPrice + direction * baseSwing * 0.45,
      startPrice + direction * baseSwing * 0.15,
      targetClose + direction * baseSwing * 0.58,
      targetClose - direction * baseSwing * 0.22,
      targetClose + direction * baseSwing * 0.35,
      targetClose,
    ];
  } else {
    // MULTI_PEAK: 3 đỉnh / đáy rõ ràng (M-shape / W-shape mở rộng) rồi dừng đúng giá đích
    waypoints = [
      startPrice,
      startPrice + direction * baseSwing * 0.68,
      startPrice - direction * baseSwing * 0.28,
      startPrice + direction * baseSwing * 0.92,
      startPrice + direction * baseSwing * 0.08,
      targetClose + direction * baseSwing * 0.48,
      targetClose - direction * baseSwing * 0.16,
      targetClose,
    ];
  }

  const candles = [];
  let prevClose = startPrice;

  for (let i = 1; i <= steps; i += 1) {
    const isFinal = i === steps;
    const t = i / steps;
    let nextClose;

    if (isFinal) {
      nextClose = targetClose;
    } else {
      const guided = sampleWaypoints(waypoints, t);
      const microNoise = (Math.random() - 0.5) * baseSwing * 0.16 * (1 - t * 0.6);
      nextClose = Math.max(GAME_RULES.MIN_MARKET_INDEX, Number((guided + microNoise).toFixed(2)));
    }

    const open = prevClose;
    const body = Math.abs(nextClose - open);
    const wickPad = Math.max(
      body * (0.3 + Math.random() * 0.55),
      startPrice * (0.005 + Math.random() * 0.01),
    );
    const stepRate = open > 0 ? (nextClose - open) / open : 0;

    candles.push({
      round,
      step: i,
      open,
      high: Number((Math.max(open, nextClose) + wickPad).toFixed(2)),
      low: Math.max(GAME_RULES.MIN_MARKET_INDEX, Number((Math.min(open, nextClose) - wickPad).toFixed(2))),
      close: nextClose,
      changeRate: Number(stepRate.toFixed(4)),
    });

    prevClose = nextClose;
  }

  return {
    pattern,
    candles,
    previousClose: startPrice,
    targetClose,
    totalChangeRate: startPrice > 0 ? (targetClose - startPrice) / startPrice : 0,
  };
}

/**
 * Sinh ngẫu nhiên tỷ lệ biến động (mở rộng phạm vi -12% đến +12% khi bỏ giới hạn ±5%).
 */
export function generateRandomMarketRate() {
  const pct = Math.round((Math.random() * 24 - 12) * 2) / 2;
  return Number((pct / 100).toFixed(4));
}

/**
 * Tính giá mục tiêu và tỷ lệ % không giới hạn biên độ (chỉ đảm bảo giá >= 1).
 */
export function clampTargetPrice(previousClose, rawPrice) {
  const base = Math.max(GAME_RULES.MIN_MARKET_INDEX, Number(previousClose) || GAME_RULES.INITIAL_MARKET_INDEX);
  const price = Math.max(GAME_RULES.MIN_MARKET_INDEX, Number(rawPrice) || base);
  const changeRate = (price - base) / base;

  return {
    price: Number(price.toFixed(2)),
    changeRate: Number(changeRate.toFixed(4)),
  };
}

/**
 * Khởi tạo biểu đồ nến Lightweight Charts v5 với giao diện tối Sài Gòn Stock Exchange.
 */
export function createMarketChart(container, { interactive = false, onPriceSelect = null } = {}) {
  const chart = createChart(container, {
    autoSize: true,
    layout: {
      background: { color: 'transparent' },
      textColor: '#94a3b8',
      fontSize: 11,
      attributionLogo: false,
    },
    grid: {
      vertLines: { color: 'rgba(56, 189, 248, 0.08)' },
      horzLines: { color: 'rgba(56, 189, 248, 0.08)' },
    },
    crosshair: {
      mode: interactive ? 0 : 1,
      vertLine: {
        color: 'rgba(34, 211, 238, 0.45)',
        style: LineStyle.Dashed,
      },
      horzLine: {
        color: 'rgba(34, 211, 238, 0.65)',
        style: LineStyle.Dashed,
      },
    },
    rightPriceScale: {
      borderColor: 'rgba(148, 163, 184, 0.2)',
    },
    timeScale: {
      borderColor: 'rgba(148, 163, 184, 0.2)',
      timeVisible: false,
      tickMarkFormatter: (time) => {
        const idx = Math.round((time - BASE_TIME) / DAY_SEC);
        return `N${idx + 1}`;
      },
    },
    handleScroll: true,
    handleScale: true,
  });

  const series = chart.addSeries(CandlestickSeries, {
    upColor: '#10b981',
    downColor: '#ef4444',
    borderUpColor: '#10b981',
    borderDownColor: '#ef4444',
    wickUpColor: '#34d399',
    wickDownColor: '#f87171',
  });

  let candles = [];
  let previewLine = null;

  function setCandles(nextCandles) {
    candles = Array.isArray(nextCandles) ? [...nextCandles] : [];
    const data = candles.map((c, idx) => ({
      time: indexToChartTime(idx),
      open: c.open,
      high: c.high,
      low: c.low,
      close: c.close,
    }));
    series.setData(data);
    chart.timeScale().fitContent();
  }

  function appendCandle(candle) {
    const idx = candles.length;
    candles.push(candle);
    series.update({
      time: indexToChartTime(idx),
      open: candle.open,
      high: candle.high,
      low: candle.low,
      close: candle.close,
    });
    chart.timeScale().fitContent();
  }

  function getLastClose() {
    if (candles.length === 0) return GAME_RULES.INITIAL_MARKET_INDEX;
    return candles[candles.length - 1].close;
  }

  function clearPreviewPrice() {
    if (previewLine) {
      series.removePriceLine(previewLine);
      previewLine = null;
    }
  }

  function setPreviewPrice(rawPrice, labelPrefix = 'Mục tiêu') {
    const base = getLastClose();
    const result = clampTargetPrice(base, rawPrice);
    clearPreviewPrice();

    const sign = result.changeRate >= 0 ? '+' : '';
    previewLine = series.createPriceLine({
      price: result.price,
      color: result.changeRate >= 0 ? '#22d3ee' : '#fbbf24',
      lineWidth: 2,
      lineStyle: LineStyle.Dashed,
      axisLabelVisible: true,
      title: `${labelPrefix} ${sign}${(result.changeRate * 100).toFixed(2)}%`,
    });

    return result;
  }

  if (interactive) {
    chart.subscribeClick((param) => {
      if (!param?.point || candles.length === 0) return;
      const rawPrice = series.coordinateToPrice(param.point.y);
      if (rawPrice === null || !Number.isFinite(rawPrice)) return;
      const selection = setPreviewPrice(rawPrice);
      onPriceSelect?.(selection);
    });
  }

  return {
    chart,
    series,
    setCandles,
    appendCandle,
    getLastClose,
    setPreviewPrice,
    clearPreviewPrice,
    destroy() {
      chart.remove();
    },
  };
}
