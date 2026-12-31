import { initializeApp, getApps } from 'firebase/app';
import {
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth';
import {
  getDatabase,
  onValue,
  ref,
  remove,
  set,
  update,
} from 'firebase/database';
import { firebaseConfig, isFirebaseConfigured } from '../firebase/config.js';

const LOCAL_STORAGE_KEY = 'sgse_rooms_v1';
const LOCAL_CHANNEL_NAME = 'sgse_realtime_sync_v1';

let cachedApp = null;
let cachedAuth = null;
let cachedDb = null;
let localChannel = null;

export function getSyncMode() {
  return isFirebaseConfigured() ? 'firebase' : 'local';
}

export function generateRoomCode(prefix = 'SG') {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 4; i += 1) {
    suffix += chars[Math.floor(Math.random() * chars.length)];
  }
  return `${prefix}-${suffix}`;
}

export function getOrCreateSessionRoomCode() {
  try {
    const existing = window.sessionStorage.getItem('sgse_room_code');
    if (existing) return existing;
    const code = generateRoomCode();
    window.sessionStorage.setItem('sgse_room_code', code);
    return code;
  } catch {
    return generateRoomCode();
  }
}

export function createCommandId(type = 'CMD') {
  return `${type}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function getFirebaseServices() {
  if (!isFirebaseConfigured()) return null;
  if (!cachedApp) {
    cachedApp = getApps().length > 0 ? getApps()[0] : initializeApp(firebaseConfig);
    cachedAuth = getAuth(cachedApp);
    cachedDb = getDatabase(cachedApp);
  }
  return { app: cachedApp, auth: cachedAuth, db: cachedDb };
}

function getLocalChannel() {
  if (typeof BroadcastChannel === 'undefined') return null;
  if (!localChannel) {
    localChannel = new BroadcastChannel(LOCAL_CHANNEL_NAME);
  }
  return localChannel;
}

function readLocalRooms() {
  try {
    const raw = window.localStorage.getItem(LOCAL_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function writeLocalRooms(rooms) {
  try {
    window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(rooms));
  } catch {
    // Bỏ qua nếu trình duyệt chặn storage
  }
  getLocalChannel()?.postMessage({ type: 'ROOMS_UPDATED', at: Date.now() });
}

function subscribeLocalRoomsChange(callback) {
  const channel = getLocalChannel();
  const handleChannel = (event) => {
    if (event?.data?.type === 'ROOMS_UPDATED') {
      callback(readLocalRooms());
    }
  };
  const handleStorage = (event) => {
    if (event.key === LOCAL_STORAGE_KEY) {
      callback(readLocalRooms());
    }
  };
  channel?.addEventListener('message', handleChannel);
  window.addEventListener('storage', handleStorage);
  callback(readLocalRooms());

  return () => {
    channel?.removeEventListener('message', handleChannel);
    window.removeEventListener('storage', handleStorage);
  };
}

/**
 * Chụp bản state gọn nhẹ từ GameEngine để đồng bộ lên phòng.
 */
export function serializeRoomSnapshot(roomCode, state, existingMetadata = {}) {
  const status = state.paused
    ? 'PAUSED'
    : state.phase === 'LOBBY'
      ? 'LOBBY'
      : state.phase === 'GAME_OVER'
        ? 'FINISHED'
        : 'ACTIVE';

  return {
    metadata: {
      roomCode,
      status,
      createdAt: existingMetadata.createdAt || Date.now(),
      lastActiveAt: Date.now(),
      adminId: existingMetadata.adminId || null,
    },
    companies: state.companies,
    gameState: {
      phase: state.phase,
      round: state.round,
      activeCompany: state.activeCompany,
      primaryCompany: state.primaryCompany,
      paused: Boolean(state.paused),
      questionId: state.questionId,
      questionAttempts: state.questionAttempts,
      scheduledMarketRate: state.scheduledMarketRate ?? null,
      winnerId: state.winnerId,
    },
    market: {
      currentIndex: state.market.currentIndex,
      previousIndex: state.market.previousIndex,
      candles: state.market.candles,
    },
    pendingTrades: state.pendingTrades || [],
    history: {
      answers: (state.history?.answers || []).slice(0, 20),
      transactions: (state.history?.transactions || []).slice(0, 20),
      bankruptcies: (state.history?.bankruptcies || []).slice(0, 10),
    },
  };
}

/**
 * Máy 1 (Presentation): Tạo/cập nhật trạng thái phòng lên Firebase hoặc local sync.
 */
export async function publishRoomSnapshot(roomCode, snapshot) {
  const services = getFirebaseServices();
  if (services) {
    const roomRef = ref(services.db, `rooms/${roomCode}`);
    await update(roomRef, snapshot);
    return;
  }

  const rooms = readLocalRooms();
  const prev = rooms[roomCode] || {};
  rooms[roomCode] = {
    ...prev,
    ...snapshot,
    metadata: {
      ...(prev.metadata || {}),
      ...(snapshot.metadata || {}),
      roomCode,
      lastActiveAt: Date.now(),
    },
  };
  writeLocalRooms(rooms);
}

/**
 * Máy 1 (Presentation): Lắng nghe lệnh quản trị từ Admin cho đúng mã phòng của mình.
 */
export function subscribeRoomCommands(roomCode, onCommand) {
  const services = getFirebaseServices();
  if (services) {
    const cmdRef = ref(services.db, `rooms/${roomCode}/commands/lastCommand`);
    return onValue(cmdRef, (snap) => {
      const cmd = snap.val();
      if (cmd && cmd.eventId) {
        onCommand(cmd);
      }
    });
  }

  let lastSeenId = null;
  return subscribeLocalRoomsChange((rooms) => {
    const cmd = rooms[roomCode]?.commands?.lastCommand;
    if (cmd && cmd.eventId && cmd.eventId !== lastSeenId) {
      lastSeenId = cmd.eventId;
      onCommand(cmd);
    }
  });
}

/**
 * Máy 2 (Admin): Lắng nghe danh sách tất cả phòng đang hoạt động.
 */
export function subscribeRoomList(onRoomsUpdate) {
  const services = getFirebaseServices();
  if (services) {
    const roomsRef = ref(services.db, 'rooms');
    return onValue(roomsRef, (snap) => {
      const raw = snap.val() || {};
      const list = Object.entries(raw)
        .map(([code, data]) => ({
          roomCode: data?.metadata?.roomCode || code,
          ...data,
        }))
        .sort((a, b) => (b.metadata?.lastActiveAt || 0) - (a.metadata?.lastActiveAt || 0));
      onRoomsUpdate(list);
    });
  }

  return subscribeLocalRoomsChange((raw) => {
    const list = Object.entries(raw)
      .map(([code, data]) => ({
        roomCode: data?.metadata?.roomCode || code,
        ...data,
      }))
      .sort((a, b) => (b.metadata?.lastActiveAt || 0) - (a.metadata?.lastActiveAt || 0));
    onRoomsUpdate(list);
  });
}

/**
 * Máy 2 (Admin): Gửi lệnh điều khiển kèm eventId duy nhất (chống thực thi trùng).
 */
export async function sendAdminCommand(roomCode, type, payload = null, adminId = null) {
  const command = {
    eventId: createCommandId(type),
    type,
    payload,
    sentAt: Date.now(),
    adminId,
  };

  const services = getFirebaseServices();
  if (services) {
    const cmdRef = ref(services.db, `rooms/${roomCode}/commands/lastCommand`);
    await set(cmdRef, command);
    return command;
  }

  const rooms = readLocalRooms();
  if (!rooms[roomCode]) {
    rooms[roomCode] = { metadata: { roomCode, status: 'LOBBY', createdAt: Date.now(), lastActiveAt: Date.now() } };
  }
  rooms[roomCode].commands = { lastCommand: command };
  rooms[roomCode].metadata = {
    ...(rooms[roomCode].metadata || {}),
    lastActiveAt: Date.now(),
    adminId: adminId || 'local-admin',
  };
  writeLocalRooms(rooms);
  return command;
}

/**
 * Xóa phòng cũ (dùng cho Admin dọn danh sách phòng).
 */
export async function deleteRoom(roomCode) {
  const services = getFirebaseServices();
  if (services) {
    await remove(ref(services.db, `rooms/${roomCode}`));
    return;
  }
  const rooms = readLocalRooms();
  delete rooms[roomCode];
  writeLocalRooms(rooms);
}

/**
 * Firebase Auth helpers cho Máy 2 (Admin).
 */
export function subscribeAuthState(callback) {
  const services = getFirebaseServices();
  if (!services) {
    callback(null);
    return () => {};
  }
  return onAuthStateChanged(services.auth, callback);
}

export async function signInAdmin(email, password) {
  const services = getFirebaseServices();
  if (!services) {
    throw new Error('Chưa cấu hình Firebase (.env.local).');
  }
  const cred = await signInWithEmailAndPassword(services.auth, email, password);
  return cred.user;
}

export async function signOutAdmin() {
  const services = getFirebaseServices();
  if (!services) return;
  await signOut(services.auth);
}
