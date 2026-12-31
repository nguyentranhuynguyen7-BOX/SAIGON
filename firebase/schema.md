# Firebase Realtime Database Schema (Giai đoạn 4)

Khi một máy mở `/presentation/`, hệ thống tự tạo một mã phòng mặc định (VD: `SG-4821`) và đăng ký vào `rooms/`.
Trang `/admin/` lắng nghe toàn bộ `rooms/` để hiển thị **Danh sách phòng đang có** theo thời gian thực.

```
rooms/
  SG-4821/
    metadata/
      roomCode: "SG-4821"
      status: "LOBBY" | "ACTIVE" | "PAUSED" | "FINISHED"
      createdAt: timestamp
      lastActiveAt: timestamp
      adminId: uid | null
    companies/
      gemini/ { id, name, shortName, balance, status, ... }
      chatgpt/ { id, name, shortName, balance, status, ... }
      claude/ { id, name, shortName, balance, status, ... }
    gameState/
      phase: string
      round: number
      activeCompany: "gemini" | "chatgpt" | "claude"
      primaryCompany: "gemini" | "chatgpt" | "claude"
      paused: boolean
      questionId: string | null
      questionAttempts: number
      winnerId: string | null
    market/
      currentIndex: number
      previousIndex: number
      candles: Array<{ round, open, high, low, close, changeRate }>
    pendingTrades: Array<{ eventId, companyId, direction, leverage, ... }>
    history/
      answers/
      transactions/
      bankruptcies/
    commands/
      lastCommand/
        eventId: string          # Chống thực thi lệnh trùng
        type: "START" | "PAUSE" | "RESUME" | "END" | "RESET" | "SETTLE_MARKET" | "AUTO_MARKET"
        payload: object | null
        sentAt: timestamp
        adminId: uid | null
```
