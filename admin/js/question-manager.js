import { QUESTION_TYPES } from '@shared/constants.js';
import { SAMPLE_QUESTIONS } from '@shared/sample-questions.js';
import { getQuestionType, isValidQuestion, normalizeTFCorrectAnswers } from '@shared/validators.js';

const STORAGE_KEY = 'sgse_question_bank_v1';

function createQuestionId(existing) {
  let maxNum = 0;
  for (const q of existing) {
    const match = /^Q(\d+)$/i.exec(q.id || '');
    if (match) {
      maxNum = Math.max(maxNum, Number(match[1]));
    }
  }
  return `Q${String(maxNum + 1).padStart(3, '0')}`;
}

export function loadQuestions() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch {
    // Fallback to default questions
  }
  return structuredClone(SAMPLE_QUESTIONS);
}

export function saveQuestions(questions) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(questions));
  } catch {
    // Ignore storage quota errors
  }
}

export class QuestionManager {
  constructor() {
    this.questions = loadQuestions();
  }

  getAll() {
    return [...this.questions];
  }

  addOrUpdate(draft) {
    const qType = getQuestionType(draft);
    const isTF = qType === QUESTION_TYPES.TF;
    const answers = {
      A: (draft.answers?.A || '').trim(),
      B: (draft.answers?.B || '').trim(),
      C: (draft.answers?.C || '').trim(),
      D: (draft.answers?.D || '').trim(),
    };

    const normalized = {
      id: draft.id || createQuestionId(this.questions),
      type: qType,
      category: (draft.category || 'Chung').trim(),
      question: (draft.question || '').trim(),
      image: typeof draft.image === 'string' ? draft.image.trim() : '',
      answers,
      ...(isTF
        ? { correctAnswers: normalizeTFCorrectAnswers(draft.correctAnswers) }
        : { correctAnswer: String(draft.correctAnswer || 'A').toUpperCase() }),
      explanation: (draft.explanation || '').trim(),
      used: false,
    };

    if (!isValidQuestion(normalized)) {
      throw new Error(
        isTF
          ? 'Vui lòng nhập nội dung câu hỏi, đủ 4 phát biểu A/B/C/D và chọn Đúng/Sai cho từng ý.'
          : 'Vui lòng nhập đầy đủ câu hỏi, cả 4 đáp án A/B/C/D và đáp án đúng.',
      );
    }

    const idx = this.questions.findIndex((q) => q.id === normalized.id);
    if (idx >= 0) {
      this.questions[idx] = normalized;
    } else {
      this.questions.push(normalized);
    }
    saveQuestions(this.questions);
    return normalized;
  }

  remove(id) {
    this.questions = this.questions.filter((q) => q.id !== id);
    saveQuestions(this.questions);
    return this.getAll();
  }

  resetDefaults() {
    this.questions = structuredClone(SAMPLE_QUESTIONS);
    saveQuestions(this.questions);
    return this.getAll();
  }

  importFromJsonText(jsonText) {
    const parsed = JSON.parse(jsonText);
    if (!Array.isArray(parsed)) {
      throw new Error('File JSON phải là một mảng danh sách câu hỏi [...].');
    }

    const imported = [];
    for (const item of parsed) {
      const qType = getQuestionType(item);
      const isTF = qType === QUESTION_TYPES.TF;
      const candidate = {
        id: item.id || createQuestionId([...this.questions, ...imported]),
        type: qType,
        category: String(item.category || 'Nhập JSON').trim(),
        question: String(item.question || '').trim(),
        image: typeof item.image === 'string' ? item.image.trim() : '',
        answers: {
          A: String(item.answers?.A || '').trim(),
          B: String(item.answers?.B || '').trim(),
          C: String(item.answers?.C || '').trim(),
          D: String(item.answers?.D || '').trim(),
        },
        ...(isTF
          ? { correctAnswers: normalizeTFCorrectAnswers(item.correctAnswers) }
          : { correctAnswer: String(item.correctAnswer || '').toUpperCase() }),
        explanation: String(item.explanation || '').trim(),
        used: false,
      };
      if (!isValidQuestion(candidate)) continue;
      imported.push(candidate);
    }

    if (imported.length === 0) {
      throw new Error('Không tìm thấy câu hỏi hợp lệ nào trong file JSON.');
    }

    const byId = new Map(this.questions.map((q) => [q.id, q]));
    for (const q of imported) {
      byId.set(q.id, q);
    }
    this.questions = Array.from(byId.values());
    saveQuestions(this.questions);
    return { addedCount: imported.length, total: this.questions.length };
  }

  exportJsonText() {
    return JSON.stringify(this.questions, null, 2);
  }
}

export function getSampleQuestions() {
  return structuredClone(SAMPLE_QUESTIONS);
}
