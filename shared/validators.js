import {
  ANSWER_KEYS,
  LEVERAGE_OPTIONS,
  QUESTION_TYPES,
  TF_ANSWER_KEYS,
  TRADE_DIRECTIONS,
} from './constants.js';
import { GAME_RULES } from './game-rules.js';

export function getQuestionType(question) {
  return question?.type === QUESTION_TYPES.TF ? QUESTION_TYPES.TF : QUESTION_TYPES.MCQ;
}

export function getQuestionAnswerKeys(question) {
  return ANSWER_KEYS;
}

export function formatTFPattern(correctAnswers) {
  if (!correctAnswers || typeof correctAnswers !== 'object') return '';
  let trueCount = 0;
  let falseCount = 0;
  for (const k of ANSWER_KEYS) {
    if (correctAnswers[k] === true) trueCount += 1;
    else falseCount += 1;
  }
  return `${trueCount}Đ ${falseCount}S`;
}

export function normalizeTFCorrectAnswers(raw) {
  const result = {};
  for (const k of ANSWER_KEYS) {
    result[k] = raw?.[k] === true || raw?.[k] === 'true' || raw?.[k] === 'Đúng' || raw?.[k] === 'D';
  }
  return result;
}

export function isValidAnswerKey(key, question = null) {
  const allowed = question ? getQuestionAnswerKeys(question) : ANSWER_KEYS;
  return allowed.includes(String(key).toUpperCase());
}

export function isValidLeverage(value) {
  return LEVERAGE_OPTIONS.includes(Number(value));
}

export function isValidTradeDirection(direction) {
  return direction === TRADE_DIRECTIONS.BUY || direction === TRADE_DIRECTIONS.SELL;
}

export function clampMarketRate(rate) {
  const num = Number(rate);
  if (!Number.isFinite(num)) return 0;
  // Chỉ đảm bảo không giảm vượt quá -99.9% (để chỉ số luôn dương)
  return Math.max(-0.999, num);
}

export function isValidQuestion(question) {
  if (!question || typeof question !== 'object') return false;
  if (!question.question || typeof question.question !== 'string') return false;
  if (!question.answers || typeof question.answers !== 'object') return false;
  const hasAllAnswers = ANSWER_KEYS.every(
    (k) => typeof question.answers[k] === 'string' && question.answers[k].trim().length > 0,
  );
  if (!hasAllAnswers) return false;

  if (getQuestionType(question) === QUESTION_TYPES.TF) {
    if (!question.correctAnswers || typeof question.correctAnswers !== 'object') return false;
    return ANSWER_KEYS.every((k) => typeof question.correctAnswers[k] === 'boolean');
  }

  return isValidAnswerKey(question.correctAnswer, question);
}
