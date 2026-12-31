import { getSyncMode } from '@shared/sync-adapter.js';

export function getFirebaseStatus() {
  const mode = getSyncMode();
  return {
    configured: mode === 'firebase',
    mode,
  };
}
