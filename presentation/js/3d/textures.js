import * as THREE from 'three';

/**
 * Tạo texture mặt kính tòa nhà có ô cửa sổ sáng/tối chân thực bằng Canvas.
 */
export function createWindowTexture({
  baseColor = '#0f172a',
  windowColor = '#38bdf8',
  dimColor = '#1e293b',
  frameColor = 'rgba(2, 6, 23, 0.55)',
  cols = 6,
  rows = 18,
  litProbability = 0.62,
  warmMix = 0.0,
} = {}) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = baseColor;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const padX = Math.max(4, Math.floor(14 / Math.max(3, cols / 2)));
  const padY = Math.max(4, Math.floor(42 / Math.max(6, rows / 2)));
  const cellW = canvas.width / cols;
  const cellH = canvas.height / rows;

  for (let r = 0; r < rows; r += 1) {
    // Tầng có đèn sáng theo cụm tự nhiên hơn
    const floorBias = Math.random() < 0.25 ? 0.2 : 0;
    for (let c = 0; c < cols; c += 1) {
      const lit = Math.random() < litProbability + floorBias;
      const useWarm = lit && Math.random() < warmMix;
      ctx.fillStyle = lit ? (useWarm ? '#fde68a' : windowColor) : dimColor;
      ctx.globalAlpha = lit ? 0.58 + Math.random() * 0.42 : 0.48;
      ctx.fillRect(c * cellW + padX / 2, r * cellH + padY / 2, cellW - padX, cellH - padY);

      if (lit) {
        // Phản chiếu nhẹ phía trên ô cửa
        ctx.fillStyle = '#ffffff';
        ctx.globalAlpha = 0.12;
        ctx.fillRect(c * cellW + padX / 2, r * cellH + padY / 2, cellW - padX, (cellH - padY) * 0.35);
      }
    }
    // Dải sàn bê tông mảnh giữa các tầng
    ctx.globalAlpha = 1;
    ctx.fillStyle = frameColor;
    ctx.fillRect(0, r * cellH, canvas.width, 2);
  }
  ctx.globalAlpha = 1;

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/**
 * Tạo texture mặt đường nhựa đô thị nhiều làn xe.
 */
export function createRoadTexture({ lanes = 2, repeatY = 10 } = {}) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  // Nền nhựa đường có hạt mịn
  ctx.fillStyle = '#1b2230';
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 650; i += 1) {
    const shade = 24 + Math.floor(Math.random() * 24);
    ctx.fillStyle = `rgb(${shade}, ${shade + 4}, ${shade + 12})`;
    ctx.fillRect(Math.random() * 256, Math.random() * 256, 2, 2);
  }

  // Vạch biên vàng hai bên
  ctx.fillStyle = 'rgba(251, 191, 36, 0.7)';
  ctx.fillRect(8, 0, 5, 256);
  ctx.fillRect(243, 0, 5, 256);

  if (lanes >= 4) {
    // Dải phân cách giữa đường đôi (2 vạch vàng)
    ctx.fillStyle = 'rgba(251, 191, 36, 0.85)';
    ctx.fillRect(122, 0, 4, 256);
    ctx.fillRect(130, 0, 4, 256);

    // Vạch đứt chia làn
    ctx.fillStyle = 'rgba(226, 232, 240, 0.75)';
    for (let y = 10; y < 256; y += 56) {
      ctx.fillRect(66, y, 4, 30);
      ctx.fillRect(186, y, 4, 30);
    }
  } else {
    ctx.fillStyle = 'rgba(226, 232, 240, 0.75)';
    for (let y = 12; y < 256; y += 64) {
      ctx.fillRect(125, y, 6, 36);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(1, repeatY);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/**
 * Tạo texture gạch lát vỉa hè TP.HCM.
 */
export function createSidewalkTexture({ repeatX = 8, repeatY = 8 } = {}) {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#334155';
  ctx.fillRect(0, 0, 128, 128);

  const step = 32;
  for (let y = 0; y < 128; y += step) {
    for (let x = 0; x < 128; x += step) {
      const shade = ((x + y) / step) % 2 === 0 ? '#3b495e' : '#313f52';
      ctx.fillStyle = shade;
      ctx.fillRect(x + 1, y + 1, step - 2, step - 2);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(repeatX, repeatY);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/**
 * Tạo texture gợn sóng phản chiếu hoàng hôn tím hồng & ánh đèn vàng trên sông Sài Gòn.
 */
export function createWaterTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, '#1e2c52');
  grad.addColorStop(0.35, '#2b2d5c');
  grad.addColorStop(0.65, '#3b2e5a');
  grad.addColorStop(1, '#121d3b');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 256);

  // Vệt phản chiếu ánh đèn vàng ấm, hồng tím & xanh trên mặt nước
  for (let i = 0; i < 240; i += 1) {
    const x = Math.random() * 512;
    const y = Math.random() * 256;
    const w = 16 + Math.random() * 52;
    const h = 1.5 + Math.random() * 3;
    const r = Math.random();
    if (r < 0.35) ctx.fillStyle = 'rgba(253, 224, 71, 0.2)';
    else if (r < 0.65) ctx.fillStyle = 'rgba(244, 114, 182, 0.16)';
    else ctx.fillStyle = 'rgba(125, 211, 252, 0.18)';
    ctx.fillRect(x, y, w, h);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(4, 1);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/**
 * Tạo texture mặt kính có viền LED nhiều màu đặc trưng của Saigon Times Square.
 */
export function createRainbowTowerTexture() {
  const base = createWindowTexture({
    baseColor: '#131c31',
    windowColor: '#e2e8f0',
    dimColor: '#1e293b',
    cols: 6,
    rows: 16,
    litProbability: 0.65,
    warmMix: 0.4,
  });
  const canvas = base.image;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  grad.addColorStop(0.0, '#22d3ee');
  grad.addColorStop(0.3, '#a855f7');
  grad.addColorStop(0.55, '#ec4899');
  grad.addColorStop(0.8, '#22c55e');
  grad.addColorStop(1.0, '#facc15');

  ctx.strokeStyle = grad;
  ctx.lineWidth = 10;
  ctx.strokeRect(5, 5, canvas.width - 10, canvas.height - 10);

  // Vạch neon ngang nhấn nhịp mặt tiền
  ctx.lineWidth = 4;
  for (const y of [140, 290, 410]) {
    ctx.beginPath();
    ctx.moveTo(10, y);
    ctx.lineTo(canvas.width - 10, y);
    ctx.stroke();
  }

  base.needsUpdate = true;
  return base;
}

/**
 * Tạo texture tòa nhà kính xanh dương đậm có các sọc đứng phát sáng (như giữa ảnh Sài Gòn).
 */
export function createVerticalBlueGlassTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#071b40';
  ctx.fillRect(0, 0, 256, 512);

  for (let x = 0; x < 256; x += 24) {
    ctx.fillStyle = '#0ea5e9';
    ctx.globalAlpha = 0.72;
    ctx.fillRect(x + 2, 0, 3, 512);
    ctx.globalAlpha = 0.35;
    ctx.fillStyle = '#1d4ed8';
    ctx.fillRect(x + 6, 0, 14, 512);
  }
  for (let y = 0; y < 512; y += 22) {
    ctx.globalAlpha = 0.32;
    ctx.fillStyle = '#bae6fd';
    for (let x = 8; x < 256; x += 24) {
      if (Math.random() < 0.55) {
        ctx.fillRect(x, y + 4, 10, 10);
      }
    }
  }
  ctx.globalAlpha = 1;

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/**
 * Tạo texture mặt tiền kiến trúc Pháp / khách sạn Majestic ven sông Bến Bạch Đằng.
 */
export function createColonialTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#e7dcc8';
  ctx.fillRect(0, 0, 256, 128);

  // Tầng trệt mái vòm sáng đèn vàng ấm
  for (let x = 8; x < 256; x += 32) {
    ctx.fillStyle = '#f59e0b';
    ctx.globalAlpha = 0.85;
    ctx.fillRect(x, 86, 20, 34);
    ctx.beginPath();
    ctx.arc(x + 10, 86, 10, Math.PI, 0);
    ctx.fill();
  }
  // Cửa sổ các tầng trên
  ctx.globalAlpha = 1;
  for (const y of [16, 42, 64]) {
    for (let x = 10; x < 256; x += 26) {
      ctx.fillStyle = Math.random() < 0.72 ? '#fde68a' : '#334155';
      ctx.fillRect(x, y, 12, 16);
    }
  }
  // Dải phào chỉ vàng kem
  ctx.fillStyle = '#d6c3a3';
  ctx.fillRect(0, 8, 256, 5);
  ctx.fillRect(0, 82, 256, 4);

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/**
 * Tạo biển hiệu phát sáng sắc nét gắn trên đỉnh 3 tòa tháp AI.
 */
export function createSignTexture(
  text,
  { bgColor = 'rgba(4, 10, 26, 0.92)', textColor = '#38bdf8', borderColor = '#38bdf8', badge = '' } = {},
) {
  const canvas = document.createElement('canvas');
  canvas.width = 640;
  canvas.height = 160;
  const ctx = canvas.getContext('2d');

  // Nền bo góc tối giúp chữ nổi bật tuyệt đối trên nền trời hoàng hôn
  ctx.fillStyle = bgColor;
  ctx.beginPath();
  ctx.roundRect(6, 6, 628, 148, 22);
  ctx.fill();

  ctx.strokeStyle = borderColor;
  ctx.lineWidth = 8;
  ctx.shadowColor = borderColor;
  ctx.shadowBlur = 18;
  ctx.stroke();

  // Đường nhấn sáng nhỏ trên và dưới
  ctx.shadowBlur = 0;
  ctx.fillStyle = borderColor;
  ctx.globalAlpha = 0.22;
  ctx.fillRect(28, 20, 584, 4);
  ctx.fillRect(28, 136, 584, 4);
  ctx.globalAlpha = 1;

  const display = badge ? `${badge}  ${text}` : text;
  ctx.fillStyle = '#ffffff';
  ctx.font = '900 84px "Segoe UI", system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.shadowColor = textColor;
  ctx.shadowBlur = 24;
  ctx.fillText(display, 320, 84);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/**
 * Tạo vòm trời hoàng hôn tím hồng – xanh chạng vạng đúng theo ảnh Sài Gòn.
 */
export function createSkyDomeTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0.0, '#102154');   // Đỉnh trời xanh chạng vạng đậm
  grad.addColorStop(0.28, '#263c78');  // Xanh coban hoàng hôn
  grad.addColorStop(0.46, '#5f5291');  // Tím oải hương
  grad.addColorStop(0.56, '#b05d8f');  // Hồng tím rực rỡ giống trong ảnh
  grad.addColorStop(0.63, '#eb7f8b');  // Vệt mây hồng cam ngay trên skyline
  grad.addColorStop(0.69, '#f59e0b');  // Ráng vàng cam sát chân trời
  grad.addColorStop(0.76, '#362e59');  // Ánh phố phản chiếu phía sau cao ốc
  grad.addColorStop(1.0, '#0f172a');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 256);

  // Vệt mây hoàng hôn nhẹ tạo chiều sâu tự nhiên
  for (let i = 0; i < 28; i += 1) {
    const y = 78 + Math.random() * 88;
    const h = 4 + Math.random() * 12;
    ctx.fillStyle = Math.random() < 0.5 ? 'rgba(244, 114, 182, 0.16)' : 'rgba(167, 139, 250, 0.14)';
    ctx.fillRect(0, y, 64, h);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}
