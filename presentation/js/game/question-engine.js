import { ANSWER_KEYS, QUESTION_TYPES } from '@shared/constants.js';
import { getQuestionType, normalizeTFCorrectAnswers } from '@shared/validators.js';
import { SAMPLE_QUESTIONS } from './sample-questions.js';

function shuffleArray(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Trộn thứ tự đáp án A/B/C/D cho câu MCQ và giữ nguyên 4 ý A/B/C/D cho câu Đúng/Sai.
 */
export function shuffleOptions(question) {
  if (getQuestionType(question) === QUESTION_TYPES.TF) {
    return {
      ...question,
      type: QUESTION_TYPES.TF,
      answers: {
        A: question.answers?.A || '',
        B: question.answers?.B || '',
        C: question.answers?.C || '',
        D: question.answers?.D || '',
      },
      correctAnswers: normalizeTFCorrectAnswers(question.correctAnswers),
    };
  }

  const entries = ANSWER_KEYS.map((key) => ({
    originalKey: key,
    text: question.answers[key],
  }));
  const shuffled = shuffleArray(entries);

  const answers = {};
  let correctAnswer = 'A';

  ANSWER_KEYS.forEach((newKey, index) => {
    const item = shuffled[index];
    answers[newKey] = item.text;
    if (item.originalKey === question.correctAnswer) {
      correctAnswer = newKey;
    }
  });

  return {
    ...question,
    type: QUESTION_TYPES.MCQ,
    answers,
    correctAnswer,
  };
}

export class QuestionEngine {
  constructor(initialQuestions = SAMPLE_QUESTIONS) {
    this.baseQuestions = initialQuestions.map((q) => ({ ...q, used: false }));
    this.pool = [];
    this.resetPool();
  }

  resetPool() {
    this.pool = shuffleArray(this.baseQuestions).map((q) => ({ ...q, used: false }));
  }

  nextQuestion() {
    let candidate = this.pool.find((q) => !q.used);
    if (!candidate) {
      this.resetPool();
      candidate = this.pool[0];
    }
    candidate.used = true;
    return shuffleOptions(candidate);
  }

  checkAnswer(question, selectedKey) {
    if (!question) return false;
    return String(selectedKey).toUpperCase() === String(question.correctAnswer).toUpperCase();
  }

  checkTrueFalse(question, selections) {
    if (!question || !selections || typeof selections !== 'object') {
      return { isCorrect: false, correctCount: 0, total: ANSWER_KEYS.length, details: [] };
    }
    const correctMap = normalizeTFCorrectAnswers(question.correctAnswers);
    const details = ANSWER_KEYS.map((key) => {
      const selected = Boolean(selections[key]);
      const expected = Boolean(correctMap[key]);
      return {
        key,
        text: question.answers?.[key] || '',
        selected,
        expected,
        matched: selected === expected,
      };
    });
    const correctCount = details.filter((d) => d.matched).length;
    return {
      isCorrect: correctCount === ANSWER_KEYS.length,
      correctCount,
      total: ANSWER_KEYS.length,
      details,
    };
  }
}
