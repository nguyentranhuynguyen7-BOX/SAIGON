import * as THREE from 'three';
import { createSidewalkTexture, createSignTexture, createWindowTexture } from './textures.js';

function addTowerPlot(group, accentColor, width = 13.4, depth = 11.6) {
  const sidewalkTex = createSidewalkTexture({ repeatX: 5, repeatY: 5 });
  const plot = new THREE.Mesh(
    new THREE.BoxGeometry(width, 0.26, depth),
    new THREE.MeshStandardMaterial({ map: sidewalkTex, roughness: 0.72, metalness: 0.16 }),
  );
  plot.position.set(0, 0.13, 0.6);
  group.add(plot);

  // Viền LED quanh khuôn viên tòa tháp giúp nhận diện ngay từ xa
  const borderMat = new THREE.MeshBasicMaterial({ color: accentColor, transparent: true, opacity: 0.85 });
  const frontBar = new THREE.Mesh(new THREE.BoxGeometry(width + 0.1, 0.08, 0.22), borderMat);
  frontBar.position.set(0, 0.28, depth / 2 + 0.65);
  const backBar = new THREE.Mesh(new THREE.BoxGeometry(width + 0.1, 0.08, 0.22), borderMat);
  backBar.position.set(0, 0.28, -depth / 2 + 0.55);
  group.add(frontBar, backBar);

  // Bồn cây xanh & đèn hắt cảnh quan trước sảnh (+Z)
  const planterMat = new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.55, metalness: 0.25 });
  const foliageMat = new THREE.MeshStandardMaterial({ color: '#1d723e', roughness: 0.82 });
  for (const xSide of [-width / 2 + 1.5, width / 2 - 1.5]) {
    const planter = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.4, 1.9), planterMat);
    planter.position.set(xSide, 0.4, depth / 2 - 0.8);
    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.12, 0.9, 6),
      new THREE.MeshStandardMaterial({ color: '#5c3a21', roughness: 0.9 }),
    );
    trunk.position.set(xSide, 1.0, depth / 2 - 0.8);
    const crown = new THREE.Mesh(new THREE.SphereGeometry(0.86, 8, 7), foliageMat);
    crown.position.set(xSide, 1.75, depth / 2 - 0.8);
    crown.scale.set(1, 0.85, 1);
    group.add(planter, trunk, crown);
  }
}

function addEntranceCanopy(group, colorHex, width = 5.4, zPos = 2.8, height = 2.3) {
  const canopyMat = new THREE.MeshStandardMaterial({
    color: '#0f172a',
    emissive: colorHex,
    emissiveIntensity: 0.42,
    metalness: 0.82,
    roughness: 0.18,
  });
  const canopy = new THREE.Mesh(new THREE.BoxGeometry(width, 0.22, 2.3), canopyMat);
  canopy.position.set(0, height, zPos + 0.9);
  group.add(canopy);

  const pillarMat = new THREE.MeshStandardMaterial({ color: '#e2e8f0', metalness: 0.85, roughness: 0.18 });
  for (const x of [-width / 2 + 0.4, width / 2 - 0.4]) {
    const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, height, 8), pillarMat);
    pillar.position.set(x, height / 2, zPos + 1.65);
    group.add(pillar);
  }

  // Sảnh kính phát sáng vàng ấm đón khách
  const lobbyGlass = new THREE.Mesh(
    new THREE.BoxGeometry(width - 0.6, height - 0.25, 0.18),
    new THREE.MeshBasicMaterial({ color: '#fef3c7', transparent: true, opacity: 0.82 }),
  );
  lobbyGlass.position.set(0, (height - 0.25) / 2 + 0.18, zPos - 0.02);
  group.add(lobbyGlass);
}

/**
 * Tạo thân tháp xoắn LIỀN MẠCH (không xếp hộp vuông rời rạc) bằng cách loft mặt cắt bo tròn
 * từ đáy lên đỉnh kèm 4 đường gân LED xoắn ốc liên tục ôm sát các cạnh.
 */
function createSmoothTwistedTower({
  height = 22.5,
  baseY = 2.5,
  bottomRadius = 3.55,
  topRadius = 2.05,
  totalTwist = Math.PI * 0.92,
  heightSegments = 44,
  radialSegments = 40,
  squareness = 0.24,
  bodyMat,
  ribMat,
}) {
  const towerGroup = new THREE.Group();

  // Bán kính theo góc theta để tạo mặt cắt vuông bo tròn thanh thoát (superellipse nhẹ)
  const getRadius = (theta, baseR) => baseR * (1 + squareness * Math.cos(4 * theta) * 0.5);

  const positions = [];
  const uvs = [];
  const indices = [];

  for (let iy = 0; iy <= heightSegments; iy += 1) {
    const v = iy / heightSegments;
    const y = baseY + v * height;
    const baseR = THREE.MathUtils.lerp(bottomRadius, topRadius, Math.pow(v, 0.85));
    const twist = v * totalTwist;

    for (let ir = 0; ir <= radialSegments; ir += 1) {
      const u = ir / radialSegments;
      const theta = u * Math.PI * 2;
      const r = getRadius(theta, baseR);
      const angle = theta + twist;
      const x = Math.cos(angle) * r;
      const z = Math.sin(angle) * r;

      positions.push(x, y, z);
      uvs.push(u * 2, v * 2.5);
    }
  }

  const rowStride = radialSegments + 1;
  for (let iy = 0; iy < heightSegments; iy += 1) {
    for (let ir = 0; ir < radialSegments; ir += 1) {
      const a = iy * rowStride + ir;
      const b = a + 1;
      const c = a + rowStride;
      const d = c + 1;
      indices.push(a, c, b, b, c, d);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();

  const body = new THREE.Mesh(geometry, bodyMat);
  towerGroup.add(body);

  // Nắp mái phẳng trên đỉnh
  const topCap = new THREE.Mesh(
    new THREE.CylinderGeometry(topRadius * 0.96, topRadius * 1.0, 0.35, 24),
    ribMat,
  );
  topCap.position.y = baseY + height + 0.12;
  towerGroup.add(topCap);

  // 4 đường gân LED xoắn ốc nối liền mượt mà từ chân tháp lên đỉnh
  for (let c = 0; c < 4; c += 1) {
    const baseTheta = (c * Math.PI) / 2;
    const pts = [];
    for (let i = 0; i <= 28; i += 1) {
      const v = i / 28;
      const y = baseY + v * height;
      const baseR = THREE.MathUtils.lerp(bottomRadius, topRadius, Math.pow(v, 0.85));
      const r = getRadius(baseTheta, baseR) + 0.08;
      const angle = baseTheta + v * totalTwist;
      pts.push(new THREE.Vector3(Math.cos(angle) * r, y, Math.sin(angle) * r));
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    const rib = new THREE.Mesh(new THREE.TubeGeometry(curve, 36, 0.09, 6, false), ribMat);
    towerGroup.add(rib);
  }

  return towerGroup;
}

/**
 * Gắn biển thương hiệu phát sáng HAI MẶT ở độ cao ~3/4 tòa tháp (dễ nhìn, cân đối kiến trúc).
 */
function addRooftopSign(group, text, { textColor, borderColor, badge = '', y = 17.5, z = 0, width = 7.4, height = 1.85 } = {}) {
  const signTex = createSignTexture(text, { textColor, borderColor, badge });
  const signGroup = new THREE.Group();

  const frameMat = new THREE.MeshStandardMaterial({ color: '#334155', metalness: 0.82, roughness: 0.28 });
  const backing = new THREE.Mesh(new THREE.BoxGeometry(width + 0.24, height + 0.24, 0.24), frameMat);
  signGroup.add(backing);

  const faceMat = new THREE.MeshBasicMaterial({ map: signTex });
  // Mặt trước hướng về trung tâm thành phố (+Z)
  const frontPlane = new THREE.Mesh(new THREE.PlaneGeometry(width, height), faceMat);
  frontPlane.position.z = 0.14;
  // Mặt sau hướng ra ngoài (-Z) để xoay camera 360° vẫn đọc rõ
  const backPlane = new THREE.Mesh(new THREE.PlaneGeometry(width, height), faceMat);
  backPlane.position.z = -0.14;
  backPlane.rotation.y = Math.PI;

  signGroup.add(frontPlane, backPlane);
  signGroup.position.set(0, y, z);
  group.add(signGroup);
  return signGroup;
}

function addBeaconLight(group, x, y, z) {
  const beacon = new THREE.Mesh(
    new THREE.SphereGeometry(0.22, 10, 10),
    new THREE.MeshBasicMaterial({ color: '#ef4444' }),
  );
  beacon.position.set(x, y, z);
  beacon.userData.isBeacon = true;
  group.add(beacon);
  return beacon;
}

function orientTowardCenter(group, x, z) {
  group.position.set(x, 0, z);
  // Đặt trực tiếp rotation.y bằng atan2(-x, -z) để mặt +Z luôn hướng thẳng về (0, 0, 0),
  // tránh lỗi gimbal flip của lookAt khi z > 0 (như góc Đông Nam của Claude / Tây Nam của Gemini).
  const rotY = Math.atan2(-x, -z);
  group.rotation.order = 'YXZ';
  group.rotation.set(0, rotY, 0);
  group.userData.baseX = x;
  group.userData.baseZ = z;
  group.userData.baseRotY = rotY;
  group.userData.frontDir = new THREE.Vector3(-x, 0, -z).normalize();
}

/**
 * Ba tòa tháp AI cao cấp, nổi bật giữa skyline TP.HCM,
 * mỗi tòa có biển thương hiệu lớn hai mặt phát sáng đặt trên đỉnh cho khán giả dễ nhìn.
 */
export function createCompanyBuildings(scene) {
  // 1. GEMINI CORPORATION — Tháp đôi kính xanh dương/cyan có ngôi sao 4 cánh & 2 cầu kính trên cao
  const gemini = new THREE.Group();
  addTowerPlot(gemini, '#22d3ee', 13.8, 11.4);

  const geminiTex = createWindowTexture({
    baseColor: '#0b1e47',
    windowColor: '#7dd3fc',
    dimColor: '#1e3a8a',
    cols: 6,
    rows: 28,
    litProbability: 0.78,
    warmMix: 0.16,
  });
  const geminiMat = new THREE.MeshStandardMaterial({
    color: '#2563eb',
    map: geminiTex,
    emissiveMap: geminiTex,
    emissive: '#0ea5e9',
    emissiveIntensity: 0.58,
    metalness: 0.78,
    roughness: 0.16,
  });
  const geminiTrimMat = new THREE.MeshStandardMaterial({
    color: '#67e8f9',
    emissive: '#22d3ee',
    emissiveIntensity: 0.9,
    metalness: 0.88,
    roughness: 0.16,
  });

  // Khối đế 2 tầng sang trọng + sảnh kính mặt tiền
  const gPodium = new THREE.Mesh(
    new THREE.BoxGeometry(9.6, 2.5, 5.8),
    new THREE.MeshStandardMaterial({ color: '#0d2245', metalness: 0.68, roughness: 0.25 }),
  );
  gPodium.position.y = 1.25;
  const gPodiumTrim = new THREE.Mesh(new THREE.BoxGeometry(9.9, 0.22, 6.1), geminiTrimMat);
  gPodiumTrim.position.y = 2.55;
  addEntranceCanopy(gemini, '#22d3ee', 5.6, 2.95, 2.2);

  // Tháp đôi thuôn nhẹ vươn cao (trái / phải)
  const gLeft = new THREE.Mesh(new THREE.BoxGeometry(3.2, 20.5, 3.2), geminiMat);
  gLeft.position.set(-2.45, 11.5, 0);
  const gRight = new THREE.Mesh(new THREE.BoxGeometry(3.2, 22.8, 3.2), geminiMat);
  gRight.position.set(2.45, 12.65, 0);

  // Dải LED ngang định nhịp tầng & gân LED đứng sắc sảo
  for (const x of [-4.05, -0.85, 0.85, 4.05]) {
    const h = x < 0 ? 20.4 : 22.7;
    const y = x < 0 ? 11.45 : 12.6;
    const finF = new THREE.Mesh(new THREE.BoxGeometry(0.16, h, 0.22), geminiTrimMat);
    finF.position.set(x, y, 1.66);
    const finB = new THREE.Mesh(new THREE.BoxGeometry(0.16, h, 0.22), geminiTrimMat);
    finB.position.set(x, y, -1.66);
    gemini.add(finF, finB);
  }
  for (const yRing of [6.5, 11.5, 16.5, 21.6]) {
    const bandL = new THREE.Mesh(new THREE.BoxGeometry(3.38, 0.2, 3.38), geminiTrimMat);
    bandL.position.set(-2.45, yRing, 0);
    const bandR = new THREE.Mesh(new THREE.BoxGeometry(3.38, 0.2, 3.38), geminiTrimMat);
    bandR.position.set(2.45, yRing + (yRing === 21.6 ? 2.2 : 0), 0);
    gemini.add(bandL, bandR);
  }

  // Hai cầu kính nối đôi hai tòa tháp
  for (const yBridge of [8.8, 15.2]) {
    const bridgeBody = new THREE.Mesh(
      new THREE.BoxGeometry(2.5, 1.15, 1.85),
      new THREE.MeshStandardMaterial({ color: '#bae6fd', emissive: '#38bdf8', emissiveIntensity: 0.72, metalness: 0.85, roughness: 0.15 }),
    );
    bridgeBody.position.set(0, yBridge, 0);
    const bridgeTop = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.16, 1.98), geminiTrimMat);
    bridgeTop.position.set(0, yBridge + 0.62, 0);
    gemini.add(bridgeBody, bridgeTop);
  }

  // Vương miện hình khối 8 cạnh gợi biểu tượng ngôi sao Gemini
  const gCrownStar = new THREE.Mesh(new THREE.OctahedronGeometry(1.15, 0), geminiTrimMat);
  gCrownStar.scale.set(0.75, 1.25, 0.75);
  gCrownStar.position.set(2.45, 25.5, 0);
  const gSpire = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.18, 3.8, 8), geminiTrimMat);
  gSpire.position.set(-2.45, 23.8, 0);
  addBeaconLight(gemini, 2.45, 27.1, 0);
  addBeaconLight(gemini, -2.45, 25.8, 0);

  // Biển thương hiệu GEMINI đặt ở độ cao khoảng 3/4 tòa nhà (cân đối, gắn trên mặt tiền tháp đôi)
  addRooftopSign(gemini, 'GEMINI', {
    textColor: '#67e8f9',
    borderColor: '#22d3ee',
    badge: '✦',
    y: 17.8,
    z: 1.98,
    width: 7.4,
    height: 1.85,
  });

  gemini.add(gPodium, gPodiumTrim, gLeft, gRight, gCrownStar, gSpire);
  orientTowardCenter(gemini, -20, 12);

  // 2. CHATGPT CORPORATION — Tháp xoắn LIỀN MẠCH mượt mà + 4 gân LED xoắn ốc + vòng hào quang kép
  const chatgpt = new THREE.Group();
  addTowerPlot(chatgpt, '#10b981', 13.4, 11.8);

  const chatgptTex = createWindowTexture({
    baseColor: '#052e27',
    windowColor: '#a7f3d0',
    dimColor: '#065f46',
    cols: 8,
    rows: 18,
    litProbability: 0.78,
    warmMix: 0.14,
  });
  const chatgptMat = new THREE.MeshStandardMaterial({
    color: '#10b981',
    map: chatgptTex,
    emissiveMap: chatgptTex,
    emissive: '#14b8a6',
    emissiveIntensity: 0.56,
    metalness: 0.74,
    roughness: 0.16,
  });
  const chatgptRimMat = new THREE.MeshStandardMaterial({
    color: '#d1fae5',
    emissive: '#34d399',
    emissiveIntensity: 0.88,
    metalness: 0.84,
    roughness: 0.16,
  });

  // Khối đế tròn kính hiện đại
  const cgPodium = new THREE.Mesh(
    new THREE.CylinderGeometry(4.8, 5.4, 2.5, 24),
    new THREE.MeshStandardMaterial({ color: '#08332c', metalness: 0.65, roughness: 0.26 }),
  );
  cgPodium.position.y = 1.25;
  const cgPodiumRim = new THREE.Mesh(new THREE.CylinderGeometry(5.0, 5.0, 0.24, 24), chatgptRimMat);
  cgPodiumRim.position.y = 2.55;
  addEntranceCanopy(chatgpt, '#10b981', 5.4, 4.35, 2.2);
  chatgpt.add(cgPodium, cgPodiumRim);

  // Thân tháp xoắn liền cạnh mượt mà từ y = 2.5 → 25.0
  const smoothTwist = createSmoothTwistedTower({
    height: 22.5,
    baseY: 2.5,
    bottomRadius: 3.55,
    topRadius: 2.05,
    totalTwist: Math.PI * 0.92,
    heightSegments: 44,
    radialSegments: 40,
    squareness: 0.24,
    bodyMat: chatgptMat,
    ribMat: chatgptRimMat,
  });
  chatgpt.add(smoothTwist);

  // Hai vòng hào quang đan chéo trên đỉnh + tháp kim
  const cgHalo1 = new THREE.Mesh(new THREE.TorusGeometry(2.05, 0.16, 10, 32), chatgptRimMat);
  cgHalo1.rotation.x = Math.PI / 2;
  cgHalo1.position.y = 25.8;
  const cgHalo2 = new THREE.Mesh(new THREE.TorusGeometry(1.55, 0.12, 10, 32), chatgptRimMat);
  cgHalo2.rotation.x = Math.PI / 3;
  cgHalo2.rotation.z = Math.PI / 6;
  cgHalo2.position.y = 26.8;
  const cgSpire = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.24, 3.8, 12), chatgptRimMat);
  cgSpire.position.y = 27.6;
  addBeaconLight(chatgpt, 0, 29.7, 0);
  chatgpt.add(cgHalo1, cgHalo2, cgSpire);

  // Biển thương hiệu CHATGPT đặt ở độ cao khoảng 3/4 tòa nhà (nhô nhẹ trước mặt tiền xoắn)
  addRooftopSign(chatgpt, 'CHATGPT', {
    textColor: '#6ee7b7',
    borderColor: '#10b981',
    badge: '◎',
    y: 18.8,
    z: 2.85,
    width: 7.8,
    height: 1.85,
  });

  orientTowardCenter(chatgpt, 0, -22);

  // 3. CLAUDE CORPORATION — Tháp khối xếp tầng đồng ấm hoàng gia có cột góc vàng & vườn treo mái
  const claude = new THREE.Group();
  addTowerPlot(claude, '#f59e0b', 13.8, 11.6);

  const claudeTex = createWindowTexture({
    baseColor: '#361407',
    windowColor: '#fde68a',
    dimColor: '#7c2d12',
    cols: 6,
    rows: 16,
    litProbability: 0.75,
    warmMix: 0.42,
  });
  const claudeMat = new THREE.MeshStandardMaterial({
    color: '#ea580c',
    map: claudeTex,
    emissiveMap: claudeTex,
    emissive: '#f59e0b',
    emissiveIntensity: 0.5,
    metalness: 0.62,
    roughness: 0.24,
  });
  const claudeGoldMat = new THREE.MeshStandardMaterial({
    color: '#fde68a',
    emissive: '#f59e0b',
    emissiveIntensity: 0.82,
    metalness: 0.86,
    roughness: 0.16,
  });
  const gardenMat = new THREE.MeshStandardMaterial({ color: '#1f703e', roughness: 0.85 });

  addEntranceCanopy(claude, '#fbbf24', 5.6, 3.65, 2.2);

  const tiers = [
    [7.4, 6.2, 6.6, 3.1],
    [6.1, 5.8, 5.5, 9.1],
    [4.8, 5.4, 4.4, 14.7],
    [3.5, 4.6, 3.3, 19.7],
  ];
  tiers.forEach(([w, h, d, y], idx) => {
    const block = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), claudeMat);
    block.position.y = y;
    const band = new THREE.Mesh(new THREE.BoxGeometry(w + 0.3, 0.3, d + 0.3), claudeGoldMat);
    band.position.y = y + h / 2;
    claude.add(block, band);

    // 4 cột góc vàng đồng tạo chiều sâu kiến trúc
    for (const cx of [-w / 2, w / 2]) {
      for (const cz of [-d / 2, d / 2]) {
        const pil = new THREE.Mesh(new THREE.BoxGeometry(0.26, h, 0.26), claudeGoldMat);
        pil.position.set(cx, y, cz);
        claude.add(pil);
      }
    }

    // Dải vườn cây xanh trên mỗi bậc mái
    if (idx < tiers.length - 1) {
      const strip = new THREE.Mesh(new THREE.BoxGeometry(w - 0.6, 0.26, 0.56), gardenMat);
      strip.position.set(0, y + h / 2 + 0.22, d / 2 - 0.28);
      claude.add(strip);
    }
  });

  // Đèn lồng vương miện nghệ thuật trên đỉnh + kim thu sét
  const cLantern = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.48, 2.0, 8), claudeGoldMat);
  cLantern.position.y = 23.0;
  const cDome = new THREE.Mesh(
    new THREE.SphereGeometry(1.05, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2),
    claudeGoldMat,
  );
  cDome.position.y = 24.0;
  const cSpire = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.16, 3.2, 8), claudeGoldMat);
  cSpire.position.y = 26.2;
  addBeaconLight(claude, 0, 27.9, 0);
  claude.add(cLantern, cDome, cSpire);

  // Biển thương hiệu CLAUDE đặt ở độ cao khoảng 3/4 tòa nhà (mặt tiền tầng 3–4)
  addRooftopSign(claude, 'CLAUDE', {
    textColor: '#fde68a',
    borderColor: '#f59e0b',
    badge: '✳',
    y: 16.5,
    z: 2.58,
    width: 7.4,
    height: 1.85,
  });

  orientTowardCenter(claude, 20, 12);

  scene.add(gemini, chatgpt, claude);
  return { gemini, chatgpt, claude };
}
