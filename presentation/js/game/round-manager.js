import { BUILDING_STATUS, COMPANY_IDS } from '@shared/constants.js';

/**
 * Trả về danh sách công ty còn hoạt động (chưa phá sản).
 */
export function getActiveCompanyIds(companies) {
  return COMPANY_IDS.filter(
    (id) => companies[id] && companies[id].status !== BUILDING_STATUS.BANKRUPT,
  );
}

/**
 * Tìm công ty kế tiếp còn hoạt động để chuyển quyền cướp câu.
 * Bỏ qua các công ty đã phá sản hoặc đã trả lời câu hỏi hiện tại.
 */
export function getNextStealCompanyId(currentId, companies, attemptedIds = []) {
  const startIdx = COMPANY_IDS.indexOf(currentId);
  const safeStart = startIdx === -1 ? 0 : startIdx;

  for (let offset = 1; offset < COMPANY_IDS.length; offset += 1) {
    const candidateId = COMPANY_IDS[(safeStart + offset) % COMPANY_IDS.length];
    const company = companies[candidateId];
    if (!company) continue;
    if (company.status === BUILDING_STATUS.BANKRUPT) continue;
    if (attemptedIds.includes(candidateId)) continue;
    return candidateId;
  }

  return null;
}

/**
 * Tạo danh sách lượt câu hỏi chính cho một vòng (mỗi công ty còn sống 1 lượt).
 */
export function buildRoundQueue(companies) {
  return getActiveCompanyIds(companies);
}

export function getNextCompanyId(currentId) {
  const idx = COMPANY_IDS.indexOf(currentId);
  if (idx === -1) return COMPANY_IDS[0];
  return COMPANY_IDS[(idx + 1) % COMPANY_IDS.length];
}
