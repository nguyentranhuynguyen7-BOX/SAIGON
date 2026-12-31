import * as THREE from 'three';
import {
  createColonialTexture,
  createRainbowTowerTexture,
  createRoadTexture,
  createSidewalkTexture,
  createSkyDomeTexture,
  createVerticalBlueGlassTexture,
  createWaterTexture,
  createWindowTexture,
} from './textures.js';

function addTree(parent, x, z, scale = 1) {
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.1 * scale, 0.14 * scale, 1.15 * scale, 6),
    new THREE.MeshStandardMaterial({ color: '#5b3a24', roughness: 0.92 }),
  );
  trunk.position.set(x, 0.58 * scale, z);
  const foliage = new THREE.Mesh(
    new THREE.SphereGeometry(0.9 * scale, 7, 6),
    new THREE.MeshStandardMaterial({ color: Math.random() > 0.45 ? '#1c6338' : '#247342', roughness: 0.85 }),
  );
  foliage.position.set(x, 1.55 * scale, z);
  foliage.scale.set(1, 0.85, 1);
  parent.add(trunk, foliage);
}

function addLampPost(parent, x, z) {
  const pole = new THREE.Mesh(
    new THREE.CylinderGeometry(0.06, 0.08, 3.0, 6),
    new THREE.MeshStandardMaterial({ color: '#475569', metalness: 0.7, roughness: 0.35 }),
  );
  pole.position.set(x, 1.5, z);
  const arm = new THREE.Mesh(
    new THREE.BoxGeometry(0.8, 0.06, 0.06),
    new THREE.MeshStandardMaterial({ color: '#475569', metalness: 0.7, roughness: 0.35 }),
  );
  arm.position.set(x, 2.95, z);
  const bulb = new THREE.Mesh(
    new THREE.SphereGeometry(0.16, 6, 6),
    new THREE.MeshBasicMaterial({ color: '#fef08a' }),
  );
  bulb.position.set(x, 2.9, z);
  parent.add(pole, arm, bulb);
}

function addLandmarkBitexco(parent, x, z, glassMat) {
  const group = new THREE.Group();
  // Thân tháp thuôn giống búp sen Bitexco Financial Tower (bên trái ảnh Sài Gòn)
  const lower = new THREE.Mesh(new THREE.CylinderGeometry(3.3, 3.8, 18, 16), glassMat);
  lower.position.y = 9;
  lower.scale.set(1.12, 1, 0.78);
  const upper = new THREE.Mesh(new THREE.CylinderGeometry(1.75, 3.3, 18, 16), glassMat);
  upper.position.y = 27;
  upper.scale.set(1.12, 1, 0.78);

  // Sân đáp trực thăng vươn sang TRÁI đặc trưng (tầng 52)
  const heliSupport = new THREE.Mesh(
    new THREE.BoxGeometry(3.8, 0.55, 1.4),
    new THREE.MeshStandardMaterial({ color: '#cbd5e1', metalness: 0.85, roughness: 0.2 }),
  );
  heliSupport.position.set(-3.4, 25.4, 0);
  const heliPad = new THREE.Mesh(
    new THREE.CylinderGeometry(2.35, 2.2, 0.35, 24),
    new THREE.MeshStandardMaterial({ color: '#1e293b', metalness: 0.65, roughness: 0.38 }),
  );
  heliPad.position.set(-4.6, 25.68, 0);
  const heliRing = new THREE.Mesh(
    new THREE.RingGeometry(1.4, 1.7, 24),
    new THREE.MeshBasicMaterial({ color: '#fef08a', side: THREE.DoubleSide }),
  );
  heliRing.rotation.x = -Math.PI / 2;
  heliRing.position.set(-4.6, 25.9, 0);

  const crown = new THREE.Mesh(
    new THREE.TorusGeometry(1.7, 0.14, 8, 24),
    new THREE.MeshBasicMaterial({ color: '#bae6fd' }),
  );
  crown.rotation.x = Math.PI / 2;
  crown.position.y = 35.9;

  group.add(lower, upper, heliSupport, heliPad, heliRing, crown);
  group.position.set(x, 0, z);
  parent.add(group);
}

/**
 * Tháp Vietcombank Tower (bên phải ảnh Sài Gòn): thân kính bạc xanh giật cấp + chóp trắng phát sáng cao vút.
 */
function addLandmarkVietcombank(parent, x, z, silverMat) {
  const group = new THREE.Group();
  const base = new THREE.Mesh(new THREE.BoxGeometry(6.2, 16, 5.2), silverMat);
  base.position.y = 8;
  const mid = new THREE.Mesh(new THREE.BoxGeometry(5.2, 10, 4.4), silverMat);
  mid.position.set(0.3, 21, 0);
  const top = new THREE.Mesh(new THREE.BoxGeometry(3.8, 6, 3.6), silverMat);
  top.position.set(0.6, 29, 0);
  const whiteCapMat = new THREE.MeshBasicMaterial({ color: '#fef9c3' });
  const cap = new THREE.Mesh(new THREE.BoxGeometry(2.6, 3.2, 2.4), whiteCapMat);
  cap.position.set(0.8, 33.4, 0);
  const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.3, 9.5, 8), whiteCapMat);
  spire.position.set(0.9, 39.2, 0);
  const beacon = new THREE.Mesh(
    new THREE.SphereGeometry(0.22, 8, 8),
    new THREE.MeshBasicMaterial({ color: '#ef4444' }),
  );
  beacon.position.set(0.9, 44.1, 0);
  beacon.userData.isBeacon = true;
  group.add(base, mid, top, cap, spire, beacon);
  group.position.set(x, 0, z);
  parent.add(group);
}

/**
 * Saigon Times Square (giữa ảnh Sài Gòn): cao ốc viền LED cầu vồng đặc trưng.
 */
function addLandmarkTimesSquare(parent, x, z) {
  const rainbowTex = createRainbowTowerTexture();
  const mat = new THREE.MeshStandardMaterial({
    map: rainbowTex,
    emissiveMap: rainbowTex,
    emissive: '#ffffff',
    emissiveIntensity: 0.72,
    metalness: 0.65,
    roughness: 0.25,
  });
  const tower = new THREE.Mesh(new THREE.BoxGeometry(6.8, 19.5, 5.2), mat);
  tower.position.set(x, 9.75, z);
  parent.add(tower);
}

/**
 * Tòa tháp kính xanh dương đậm có sọc LED đứng (tòa trung tâm nổi bật trong ảnh Sài Gòn).
 */
function addLandmarkBlueFinTower(parent, x, z) {
  const blueTex = createVerticalBlueGlassTexture();
  const mat = new THREE.MeshStandardMaterial({
    map: blueTex,
    emissiveMap: blueTex,
    emissive: '#38bdf8',
    emissiveIntensity: 0.7,
    metalness: 0.75,
    roughness: 0.2,
  });
  const tower = new THREE.Mesh(new THREE.BoxGeometry(8.6, 26, 6.0), mat);
  tower.position.set(x, 13, z);
  const crown = new THREE.Mesh(
    new THREE.BoxGeometry(8.8, 0.45, 6.2),
    new THREE.MeshBasicMaterial({ color: '#38bdf8' }),
  );
  crown.position.set(x, 26.2, z);
  parent.add(tower, crown);
}

/**
 * Khách sạn Renaissance & dãy nhà cổ Majestic sáng đèn vàng ấm ven Bến Bạch Đằng.
 */
function addRiverfrontHeritage(parent, x, z, w, h, d) {
  const colTex = createColonialTexture();
  const mat = new THREE.MeshStandardMaterial({
    map: colTex,
    emissiveMap: colTex,
    emissive: '#fbbf24',
    emissiveIntensity: 0.52,
    roughness: 0.55,
    metalness: 0.15,
  });
  const block = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  block.position.set(x, h / 2, z);
  const roof = new THREE.Mesh(
    new THREE.BoxGeometry(w + 0.3, 0.45, d + 0.3),
    new THREE.MeshStandardMaterial({ color: '#78350f', roughness: 0.75 }),
  );
  roof.position.set(x, h + 0.22, z);
  parent.add(block, roof);
}

/**
 * Bến tàu Bến Bạch Đằng & tàu nhà hàng sáng đèn vàng neo đậu trên sông Sài Gòn.
 */
function addBachDangPierAndBoat(parent, x, z, boatLength = 8.5) {
  const pier = new THREE.Mesh(
    new THREE.BoxGeometry(2.0, 0.4, 5.2),
    new THREE.MeshStandardMaterial({ color: '#475569', roughness: 0.7 }),
  );
  pier.position.set(x, 0.35, z + 1.8);
  const boatHull = new THREE.Mesh(
    new THREE.BoxGeometry(boatLength, 1.1, 2.8),
    new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.35, metalness: 0.3 }),
  );
  boatHull.position.set(x, 0.65, z - 0.8);
  const cabinGlow = new THREE.Mesh(
    new THREE.BoxGeometry(boatLength - 1.0, 1.25, 2.3),
    new THREE.MeshBasicMaterial({ color: '#fef08a', transparent: true, opacity: 0.88 }),
  );
  cabinGlow.position.set(x, 1.75, z - 0.8);
  const roof = new THREE.Mesh(
    new THREE.BoxGeometry(boatLength - 0.6, 0.25, 2.6),
    new THREE.MeshStandardMaterial({ color: '#fbbf24', emissive: '#f59e0b', emissiveIntensity: 0.5 }),
  );
  roof.position.set(x, 2.48, z - 0.8);
  parent.add(pier, boatHull, cabinGlow, roof);
}

function addLandmark81(parent, x, z, glassMat) {
  const group = new THREE.Group();
  // Cụm 25 khối ống bó cao dần đặc trưng Landmark 81
  const tubes = [
    [0, 0, 1.4, 42],
    [1.3, 0, 1.25, 36], [-1.3, 0, 1.25, 34],
    [0, 1.3, 1.25, 38], [0, -1.3, 1.25, 32],
    [1.25, 1.25, 1.15, 28], [-1.25, 1.25, 1.15, 25],
    [1.25, -1.25, 1.15, 26], [-1.25, -1.25, 1.15, 22],
    [2.45, 0, 1.05, 20], [-2.45, 0, 1.05, 18],
    [0, 2.45, 1.05, 21], [0, -2.45, 1.05, 17],
  ];
  const rimMat = new THREE.MeshBasicMaterial({ color: '#7dd3fc' });
  for (const [tx, tz, size, h] of tubes) {
    const col = new THREE.Mesh(new THREE.BoxGeometry(size, h, size), glassMat);
    col.position.set(tx, h / 2, tz);
    const cap = new THREE.Mesh(new THREE.BoxGeometry(size + 0.08, 0.25, size + 0.08), rimMat);
    cap.position.set(tx, h, tz);
    group.add(col, cap);
  }
  const spire = new THREE.Mesh(
    new THREE.CylinderGeometry(0.06, 0.22, 8.5, 8),
    new THREE.MeshBasicMaterial({ color: '#e0f2fe' }),
  );
  spire.position.set(0, 46.2, 0);
  const beacon = new THREE.Mesh(
    new THREE.SphereGeometry(0.24, 8, 8),
    new THREE.MeshBasicMaterial({ color: '#ef4444' }),
  );
  beacon.position.set(0, 50.6, 0);
  beacon.userData.isBeacon = true;
  group.add(spire, beacon);
  group.position.set(x, 0, z);
  parent.add(group);
}

/**
 * Kiểm tra tọa độ có nằm quá gần vùng cấm (quảng trường trung tâm, 3 tháp AI, đường lớn, sông) không.
 */
function isBlockedForSkyline(x, z) {
  // Vùng sông Sài Gòn
  if (z < -33 && z > -59) return true;
  // Quảng trường trung tâm
  if (Math.hypot(x, z) < 14.5) return true;
  // 3 khu đất của 3 tòa tháp AI (nằm trong thành phố)
  const towerZones = [
    [-20, 12, 10.5],
    [0, -22, 10.5],
    [20, 12, 10.5],
  ];
  for (const [tx, tz, r] of towerZones) {
    if (Math.hypot(x - tx, z - tz) < r) return true;
  }
  // Trục đại lộ chính Bắc-Nam & Đông-Tây
  if (Math.abs(x) < 5.5) return true;
  if (Math.abs(z) < 5.0) return true;
  return false;
}

/**
 * Dựng khu đô thị TP.HCM chân thực: vòm trời blue-hour, mạng lưới đường nhựa + vạch kẻ + vỉa hè,
 * vòng xoay trung tâm (Công trường Mê Linh / Nguyễn Huệ), 3 đại lộ nối thẳng về 3 tòa tháp AI,
 * sông Sài Gòn lấp lánh, cầu Ba Son dây văng, Bitexco, Landmark 81 và dòng xe chuyển động.
 */
export function createCity(scene) {
  const cityGroup = new THREE.Group();

  // Vòm trời chuyển sắc xanh đêm đô thị
  const skyDome = new THREE.Mesh(
    new THREE.SphereGeometry(195, 32, 20),
    new THREE.MeshBasicMaterial({ map: createSkyDomeTexture(), side: THREE.BackSide, fog: false }),
  );
  cityGroup.add(skyDome);

  // Mặt nền đô thị bê tông rộng (trải xa tới chân trời)
  const groundTex = createSidewalkTexture({ repeatX: 28, repeatY: 28 });
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(260, 260),
    new THREE.MeshStandardMaterial({
      color: '#1e293b',
      map: groundTex,
      roughness: 0.92,
      metalness: 0.06,
    }),
  );
  ground.rotation.x = -Math.PI / 2;
  cityGroup.add(ground);

  // Quảng trường / Vòng xoay trung tâm TP.HCM tại (0, 0, 0)
  const plazaBase = new THREE.Mesh(
    new THREE.CylinderGeometry(11.8, 12.4, 0.24, 48),
    new THREE.MeshStandardMaterial({ color: '#1b2434', roughness: 0.72, metalness: 0.2 }),
  );
  plazaBase.position.set(0, 0.12, 0);
  cityGroup.add(plazaBase);

  // Đường nhựa vòng xoay bao quanh trung tâm
  const roundaboutRoad = new THREE.Mesh(
    new THREE.RingGeometry(11.8, 15.2, 64),
    new THREE.MeshStandardMaterial({ color: '#1b2230', roughness: 0.85, metalness: 0.08 }),
  );
  roundaboutRoad.rotation.x = -Math.PI / 2;
  roundaboutRoad.position.set(0, 0.06, 0);
  cityGroup.add(roundaboutRoad);

  const outerRing = new THREE.Mesh(
    new THREE.RingGeometry(10.8, 11.15, 64),
    new THREE.MeshBasicMaterial({ color: '#22d3ee', transparent: true, opacity: 0.48 }),
  );
  outerRing.rotation.x = -Math.PI / 2;
  outerRing.position.set(0, 0.26, 0);
  cityGroup.add(outerRing);

  const innerRing = new THREE.Mesh(
    new THREE.RingGeometry(4.4, 4.7, 64),
    new THREE.MeshBasicMaterial({ color: '#10b981', transparent: true, opacity: 0.45 }),
  );
  innerRing.rotation.x = -Math.PI / 2;
  innerRing.position.set(0, 0.28, 0);
  cityGroup.add(innerRing);

  // Đài phun nước & Tượng đài trung tâm (lấy cảm hứng vòng xoay Mê Linh / Nguyễn Huệ)
  const fountainPool = new THREE.Mesh(
    new THREE.CylinderGeometry(4.4, 4.6, 0.42, 32),
    new THREE.MeshStandardMaterial({
      color: '#0e7490',
      emissive: '#0891b2',
      emissiveIntensity: 0.45,
      roughness: 0.18,
      metalness: 0.75,
    }),
  );
  fountainPool.position.set(0, 0.25, 0);
  const plinth = new THREE.Mesh(
    new THREE.CylinderGeometry(1.15, 1.55, 2.2, 8),
    new THREE.MeshStandardMaterial({ color: '#cbd5e1', metalness: 0.4, roughness: 0.35 }),
  );
  plinth.position.set(0, 1.35, 0);
  const obelisk = new THREE.Mesh(
    new THREE.ConeGeometry(0.65, 5.2, 6),
    new THREE.MeshStandardMaterial({
      color: '#e2e8f0',
      emissive: '#38bdf8',
      emissiveIntensity: 0.32,
      metalness: 0.7,
      roughness: 0.22,
    }),
  );
  obelisk.position.set(0, 5.0, 0);
  cityGroup.add(fountainPool, plinth, obelisk);

  // Công viên cây xanh quanh vòng xoay trung tâm
  for (let i = 0; i < 12; i += 1) {
    const angle = (i / 12) * Math.PI * 2;
    addTree(cityGroup, Math.cos(angle) * 8.2, Math.sin(angle) * 8.2, 0.92);
  }

  // Hệ thống đại lộ nhựa nhiều làn có vạch kẻ rõ nét
  const roadTexNS = createRoadTexture({ lanes: 4, repeatY: 16 });
  const roadTexEW = createRoadTexture({ lanes: 4, repeatY: 16 });
  roadTexEW.rotation = Math.PI / 2;
  roadTexEW.center.set(0.5, 0.5);

  const roadMatNS = new THREE.MeshStandardMaterial({ map: roadTexNS, roughness: 0.82, metalness: 0.1 });
  const roadMatEW = new THREE.MeshStandardMaterial({ map: roadTexEW, roughness: 0.82, metalness: 0.1 });

  // Đại lộ Bắc - Nam đi xuyên từ Quận 1 qua cầu Ba Son sang Thủ Thiêm
  const mainAve = new THREE.Mesh(new THREE.PlaneGeometry(7.2, 220), roadMatNS);
  mainAve.rotation.x = -Math.PI / 2;
  mainAve.position.set(0, 0.04, 0);
  cityGroup.add(mainAve);

  // Đại lộ Đông - Tây (giống trục Lê Lợi / Võ Văn Kiệt)
  const crossAve = new THREE.Mesh(new THREE.PlaneGeometry(220, 6.8), roadMatEW);
  crossAve.rotation.x = -Math.PI / 2;
  crossAve.position.set(0, 0.045, 0);
  cityGroup.add(crossAve);

  // Đường phố phụ tạo các ô bàn cờ đô thị chân thực
  const sideRoadOffsets = [-36, 36];
  for (const offset of sideRoadOffsets) {
    const ns = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 210), roadMatNS);
    ns.rotation.x = -Math.PI / 2;
    ns.position.set(offset, 0.035, 0);
    cityGroup.add(ns);

    const ew = new THREE.Mesh(new THREE.PlaneGeometry(210, 4.2), roadMatEW);
    ew.rotation.x = -Math.PI / 2;
    ew.position.set(0, 0.035, offset === -36 ? -26 : 30);
    cityGroup.add(ew);
  }

  // Hai đại lộ hướng tâm nối thẳng vòng xoay trung tâm với Gemini (-20,12) và Claude (20,12)
  const radialMat = new THREE.MeshStandardMaterial({ color: '#1b2230', roughness: 0.85, metalness: 0.08 });
  for (const [tx, tz] of [[-20, 12], [20, 12]]) {
    const len = Math.hypot(tx, tz);
    const road = new THREE.Mesh(new THREE.PlaneGeometry(4.6, len), radialMat);
    road.rotation.x = -Math.PI / 2;
    road.rotation.z = Math.atan2(tx, tz);
    road.position.set(tx / 2, 0.05, tz / 2);
    cityGroup.add(road);
  }

  // Đèn đường & cây xanh dọc các đại lộ chính
  for (let z = 18; z <= 54; z += 12) {
    for (const x of [-4.6, 4.6]) {
      addLampPost(cityGroup, x, z);
      addTree(cityGroup, x + (x < 0 ? -1.4 : 1.4), z + 4, 1.05);
    }
  }
  for (let x = -48; x <= 48; x += 14) {
    if (Math.abs(x) < 16) continue;
    addLampPost(cityGroup, x, -4.4);
    addLampPost(cityGroup, x, 4.4);
    addTree(cityGroup, x + 4, -6.0, 0.95);
    addTree(cityGroup, x + 4, 6.0, 0.95);
  }

  // Sông Sài Gòn rộng với mặt nước lấp lánh ánh đèn
  const waterTex = createWaterTexture();
  const river = new THREE.Mesh(
    new THREE.PlaneGeometry(260, 24),
    new THREE.MeshStandardMaterial({
      color: '#0a3a5c',
      map: waterTex,
      emissive: '#0c4a6e',
      emissiveMap: waterTex,
      emissiveIntensity: 0.42,
      roughness: 0.14,
      metalness: 0.85,
    }),
  );
  river.rotation.x = -Math.PI / 2;
  river.position.set(0, 0.08, -46);
  cityGroup.add(river);

  // Hai bờ kè & công viên bờ sông (giống Bến Bạch Đằng)
  const embankmentMat = new THREE.MeshStandardMaterial({
    color: '#334155',
    roughness: 0.65,
    metalness: 0.25,
  });
  for (const z of [-34, -58]) {
    const bank = new THREE.Mesh(new THREE.BoxGeometry(260, 0.75, 1.6), embankmentMat);
    bank.position.set(0, 0.37, z);
    cityGroup.add(bank);
    for (let x = -60; x <= 60; x += 15) {
      if (Math.abs(x) < 6) continue;
      addLampPost(cityGroup, x, z + (z === -34 ? 1.5 : -1.5));
      addTree(cityGroup, x + 5, z + (z === -34 ? 2.4 : -2.4), 1.0);
    }
  }

  // Cầu Ba Son dây văng bắc qua sông Sài Gòn
  const bridgeGroup = new THREE.Group();
  const deck = new THREE.Mesh(
    new THREE.BoxGeometry(7.2, 0.7, 30),
    new THREE.MeshStandardMaterial({ color: '#1e293b', metalness: 0.65, roughness: 0.35 }),
  );
  deck.position.set(0, 1.8, -46);
  bridgeGroup.add(deck);

  // Lan can sáng đèn hai bên mặt cầu
  const railMat = new THREE.MeshBasicMaterial({ color: '#fde68a' });
  for (const x of [-3.4, 3.4]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.35, 30), railMat);
    rail.position.set(x, 2.25, -46);
    bridgeGroup.add(rail);
  }

  // Trụ cầu nghiêng đặc trưng giống Cầu Ba Son
  const pylonMat = new THREE.MeshStandardMaterial({
    color: '#f1f5f9',
    emissive: '#38bdf8',
    emissiveIntensity: 0.28,
    metalness: 0.65,
    roughness: 0.22,
  });
  const pylonLeft = new THREE.Mesh(new THREE.BoxGeometry(1.1, 18, 1.1), pylonMat);
  pylonLeft.position.set(-2.9, 9.6, -46);
  pylonLeft.rotation.z = -0.14;
  const pylonRight = new THREE.Mesh(new THREE.BoxGeometry(1.1, 18, 1.1), pylonMat);
  pylonRight.position.set(2.9, 9.6, -46);
  pylonRight.rotation.z = 0.14;
  const crossBeam = new THREE.Mesh(new THREE.BoxGeometry(5.8, 0.8, 0.9), pylonMat);
  crossBeam.position.set(0, 13.5, -46);
  bridgeGroup.add(pylonLeft, pylonRight, crossBeam);

  // Dây văng phát sáng
  const cableMat = new THREE.LineBasicMaterial({ color: '#bae6fd', transparent: true, opacity: 0.7 });
  for (let i = -4; i <= 4; i += 1) {
    if (i === 0) continue;
    const zTarget = -46 + i * 3.1;
    for (const xSide of [-2.0, 2.0]) {
      const points = [new THREE.Vector3(xSide, 17.5, -46), new THREE.Vector3(xSide, 2.2, zTarget)];
      bridgeGroup.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(points), cableMat));
    }
  }
  cityGroup.add(bridgeGroup);

  // Texture đa dạng cho các tòa nhà xung quanh TP.HCM
  const texCool = createWindowTexture({
    baseColor: '#0f1b33',
    windowColor: '#93c5fd',
    dimColor: '#1e2f4f',
    cols: 5,
    rows: 16,
    litProbability: 0.56,
    warmMix: 0.22,
  });
  const texWarm = createWindowTexture({
    baseColor: '#1a202c',
    windowColor: '#fde68a',
    dimColor: '#2d3748',
    cols: 5,
    rows: 14,
    litProbability: 0.52,
    warmMix: 0.5,
  });
  const texModern = createWindowTexture({
    baseColor: '#0c2333',
    windowColor: '#67e8f9',
    dimColor: '#163547',
    cols: 6,
    rows: 20,
    litProbability: 0.6,
    warmMix: 0.15,
  });

  const coolMat = new THREE.MeshStandardMaterial({
    map: texCool,
    emissiveMap: texCool,
    emissive: new THREE.Color('#60a5fa'),
    emissiveIntensity: 0.44,
    roughness: 0.42,
    metalness: 0.58,
  });
  const warmMat = new THREE.MeshStandardMaterial({
    map: texWarm,
    emissiveMap: texWarm,
    emissive: new THREE.Color('#f59e0b'),
    emissiveIntensity: 0.38,
    roughness: 0.52,
    metalness: 0.42,
  });
  const modernMat = new THREE.MeshStandardMaterial({
    map: texModern,
    emissiveMap: texModern,
    emissive: new THREE.Color('#22d3ee'),
    emissiveIntensity: 0.42,
    roughness: 0.32,
    metalness: 0.68,
  });
  const roofMat = new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.8 });

  // Các tòa nhà đặc trưng TP.HCM đúng bố cục trong ảnh chụp từ Bến Bạch Đằng (tách thoáng khỏi 3 tháp AI)
  addLandmarkBitexco(cityGroup, -44, -18, modernMat);          // Trái: Bitexco Financial Tower + sân bay trực thăng
  addLandmarkTimesSquare(cityGroup, -24, -22);                 // Giữa-trái: Saigon Times Square viền LED cầu vồng
  addLandmarkBlueFinTower(cityGroup, 16, -24);                 // Giữa-phải: Tháp kính xanh dương sọc LED đứng
  addLandmarkVietcombank(cityGroup, 36, -20, coolMat);         // Phải: Vietcombank Tower chóp trắng cao vút
  addLandmark81(cityGroup, 56, -72, modernMat);                // Xa bên kia sông: Landmark 81

  // Dãy khách sạn Majestic & kiến trúc Pháp sáng đèn vàng ấm ven Bến Bạch Đằng
  addRiverfrontHeritage(cityGroup, -34, -30, 11, 5.5, 4.8);
  addRiverfrontHeritage(cityGroup, -14, -30, 10, 4.8, 4.5);
  addRiverfrontHeritage(cityGroup, 26, -30, 9.5, 11.2, 5.0);   // Kiểu khách sạn Renaissance vàng ấm
  addRiverfrontHeritage(cityGroup, 38, -30, 9.0, 6.2, 4.8);

  // Bến tàu Bến Bạch Đằng & du thuyền nhà hàng sáng đèn vàng trên sông Sài Gòn
  addBachDangPierAndBoat(cityGroup, -26, -36, 9.0);
  addBachDangPierAndBoat(cityGroup, -12, -36, 7.6);
  addBachDangPierAndBoat(cityGroup, 18, -36, 10.2);

  // Quần thể cao ốc & nhà phố dày đặc 360° bao quanh cả 3 tòa tháp AI
  let seed = 42;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let gx = -76; gx <= 76; gx += 12) {
    for (let gz = -78; gz <= 64; gz += 12) {
      const x = gx + (rand() - 0.5) * 2.4;
      const z = gz + (rand() - 0.5) * 2.4;
      if (isBlockedForSkyline(x, z)) continue;
      // Tránh trùng vị trí các biểu tượng đặc trưng Sài Gòn
      const landmarkZones = [
        [-44, -18, 10], [-24, -22, 9], [16, -24, 9.5], [36, -20, 9.5],
        [56, -72, 10.5], [-34, -30, 8], [-14, -30, 7.5], [26, -30, 8], [38, -30, 7.5],
      ];
      if (landmarkZones.some(([lx, lz, r]) => Math.hypot(x - lx, z - lz) < r)) continue;

      const dist = Math.hypot(x, z);
      const w = 5.4 + rand() * 3.8;
      const d = 5.4 + rand() * 3.8;
      // Bên trong gần trung tâm là nhà phố/văn phòng vừa phải để 3 tòa tháp AI nổi bật nhất
      const h = dist < 34 ? 5.5 + rand() * 8.5 : 7.5 + rand() * 17.5;

      const pick = rand();
      const mat = pick < 0.38 ? coolMat : pick < 0.72 ? warmMat : modernMat;
      const building = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      building.position.set(x, h / 2, z);
      cityGroup.add(building);

      // Chi tiết mái bê tông / tum kỹ thuật để giống tòa nhà thật
      const parapet = new THREE.Mesh(new THREE.BoxGeometry(w + 0.25, 0.35, d + 0.25), roofMat);
      parapet.position.set(x, h + 0.17, z);
      cityGroup.add(parapet);

      if (h > 13 && rand() < 0.5) {
        const mech = new THREE.Mesh(new THREE.BoxGeometry(w * 0.45, 1.3, d * 0.45), roofMat);
        mech.position.set(x, h + 0.85, z);
        cityGroup.add(mech);
      }
    }
  }

  // Các dòng xe chuyển động nhẹ nhàng trên đại lộ tạo sức sống đô thị
  const traffic = [];
  const carHeadMat = new THREE.MeshBasicMaterial({ color: '#fef9c3' });
  const carTailMat = new THREE.MeshBasicMaterial({ color: '#ef4444' });
  const carBodyColors = ['#e2e8f0', '#38bdf8', '#f59e0b', '#94a3b8', '#ef4444'];

  function spawnCar(axis, laneOffset, startPos, speed, dir) {
    const car = new THREE.Group();
    const bodyColor = carBodyColors[Math.floor(Math.random() * carBodyColors.length)];
    const body = new THREE.Mesh(
      new THREE.BoxGeometry(0.9, 0.42, 1.85),
      new THREE.MeshStandardMaterial({ color: bodyColor, metalness: 0.65, roughness: 0.28 }),
    );
    body.position.y = 0.3;
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.12, 0.08), carHeadMat);
    head.position.set(0, 0.3, 0.94);
    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.12, 0.08), carTailMat);
    tail.position.set(0, 0.3, -0.94);
    car.add(body, head, tail);

    if (axis === 'z') {
      car.position.set(laneOffset, 0.06, startPos);
      car.rotation.y = dir > 0 ? 0 : Math.PI;
    } else {
      car.position.set(startPos, 0.06, laneOffset);
      car.rotation.y = dir > 0 ? Math.PI / 2 : -Math.PI / 2;
    }
    cityGroup.add(car);
    traffic.push({ mesh: car, axis, laneOffset, speed, dir, range: 68 });
  }

  for (let i = 0; i < 6; i += 1) {
    spawnCar('z', 1.8, -50 + i * 20, 7 + Math.random() * 3, 1);
    spawnCar('z', -1.8, -45 + i * 20, 7 + Math.random() * 3, -1);
    spawnCar('x', 1.6, -55 + i * 22, 6.5 + Math.random() * 3, 1);
    spawnCar('x', -1.6, -50 + i * 22, 6.5 + Math.random() * 3, -1);
  }

  function updateTraffic(dt) {
    for (const car of traffic) {
      if (car.axis === 'z') {
        car.mesh.position.z += car.dir * car.speed * dt;
        if (car.mesh.position.z > car.range) car.mesh.position.z = -car.range;
        if (car.mesh.position.z < -car.range) car.mesh.position.z = car.range;
      } else {
        car.mesh.position.x += car.dir * car.speed * dt;
        if (car.mesh.position.x > car.range) car.mesh.position.x = -car.range;
        if (car.mesh.position.x < -car.range) car.mesh.position.x = car.range;
      }
    }
  }

  scene.add(cityGroup);
  return { cityGroup, river, waterTex, outerRing, innerRing, updateTraffic };
}
