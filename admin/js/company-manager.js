import { COMPANY_IDS, DEFAULT_COMPANIES } from '@shared/constants.js';

const STORAGE_KEY = 'sgse_companies_config_v1';

export function getCompaniesConfig() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      const merged = structuredClone(DEFAULT_COMPANIES);
      for (const id of COMPANY_IDS) {
        if (parsed[id]) {
          merged[id].name = String(parsed[id].name || merged[id].name).trim();
          merged[id].shortName = String(parsed[id].shortName || merged[id].shortName).trim();
        }
      }
      return merged;
    }
  } catch {
    // Fallback to defaults
  }
  return structuredClone(DEFAULT_COMPANIES);
}

export function saveCompaniesConfig(updates) {
  const current = getCompaniesConfig();
  for (const id of COMPANY_IDS) {
    if (!updates[id]) continue;
    const name = String(updates[id].name || '').trim();
    const shortName = String(updates[id].shortName || '').trim();
    if (name) current[id].name = name;
    if (shortName) current[id].shortName = shortName;
  }
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(current));
  } catch {
    // Ignore storage quota errors
  }
  return current;
}
