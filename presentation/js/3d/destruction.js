import * as THREE from 'three';
import gsap from 'gsap';

const activeEffects = new Set();

function spawnParticleBurst(scene, origin, { count = 90, color = '#94a3b8', spread = 6, upward = 6, size = 0.45, duration = 2.1 } = {}) {
  const positions = new Float32Array(count * 3);
  const velocities = [];

  for (let i = 0; i < count; i += 1) {
    positions[i * 3] = origin.x + (Math.random() - 0.5) * 2.5;
    positions[i * 3 + 1] = origin.y + Math.random() * 5.5;
    positions[i * 3 + 2] = origin.z + (Math.random() - 0.5) * 2.5;

    velocities.push({
      vx: (Math.random() - 0.5) * spread,
      vy: (Math.random() * 0.6 + 0.4) * upward,
      vz: (Math.random() - 0.5) * spread,
    });
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const material = new THREE.PointsMaterial({
    color,
    size,
    transparent: true,
    opacity: 0.95,
    depthWrite: false,
  });

  const points = new THREE.Points(geometry, material);
  scene.add(points);
  activeEffects.add(points);

  const proxy = { progress: 0 };
  gsap.to(proxy, {
    progress: 1,
    duration,
    ease: 'power2.out',
    onUpdate: () => {
      const attr = geometry.getAttribute('position');
      for (let i = 0; i < count; i += 1) {
        const v = velocities[i];
        attr.array[i * 3] += v.vx * 0.03;
        attr.array[i * 3 + 1] += v.vy * 0.03 - proxy.progress * 0.08;
        attr.array[i * 3 + 2] += v.vz * 0.03;
      }
      attr.needsUpdate = true;
      material.opacity = Math.max(0, 1 - proxy.progress);
    },
    onComplete: () => {
      scene.remove(points);
      geometry.dispose();
      material.dispose();
      activeEffects.delete(points);
    },
  });
}

function spawnDebrisChunks(scene, origin, { count = 26, spread = 10, upward = 11, duration = 2.4 } = {}) {
  const colors = ['#64748b', '#94a3b8', '#334155', '#475569', '#fca5a5'];
  for (let i = 0; i < count; i += 1) {
    const sx = 0.35 + Math.random() * 0.7;
    const sy = 0.25 + Math.random() * 0.55;
    const sz = 0.35 + Math.random() * 0.7;
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(sx, sy, sz),
      new THREE.MeshStandardMaterial({
        color: colors[i % colors.length],
        roughness: 0.72,
        metalness: 0.25,
      }),
    );
    mesh.position.set(
      origin.x + (Math.random() - 0.5) * 4.2,
      2.5 + Math.random() * 14,
      origin.z + (Math.random() - 0.5) * 4.2,
    );
    scene.add(mesh);
    activeEffects.add(mesh);

    const vx = (Math.random() - 0.5) * spread;
    const vz = (Math.random() - 0.5) * spread;
    const peakY = mesh.position.y + Math.random() * upward * 0.55;
    const fallDuration = duration * (0.75 + Math.random() * 0.35);

    gsap.to(mesh.rotation, {
      x: Math.random() * Math.PI * 5,
      y: Math.random() * Math.PI * 5,
      z: Math.random() * Math.PI * 5,
      duration: fallDuration,
      ease: 'none',
    });

    const tl = gsap.timeline({
      onComplete: () => {
        scene.remove(mesh);
        mesh.geometry.dispose();
        mesh.material.dispose();
        activeEffects.delete(mesh);
      },
    });
    tl.to(mesh.position, {
      x: mesh.position.x + vx,
      z: mesh.position.z + vz,
      duration: fallDuration,
      ease: 'power1.out',
    }, 0)
      .to(mesh.position, { y: peakY, duration: fallDuration * 0.28, ease: 'power2.out' }, 0)
      .to(mesh.position, { y: sy / 2 + 0.1, duration: fallDuration * 0.58, ease: 'bounce.out' }, fallDuration * 0.28)
      .to(mesh.scale, { x: 0.01, y: 0.01, z: 0.01, duration: 0.45, ease: 'power2.in' }, fallDuration - 0.45);
  }
}

function shakeCamera(camera, intensity = 0.65, duration = 0.7) {
  if (!camera) return;
  const origX = camera.position.x;
  const origY = camera.position.y;
  const state = { amp: intensity };
  gsap.to(state, {
    amp: 0,
    duration,
    ease: 'power2.out',
    onUpdate: () => {
      camera.position.x = origX + (Math.random() - 0.5) * 2 * state.amp;
      camera.position.y = origY + (Math.random() - 0.5) * 1.6 * state.amp;
    },
    onComplete: () => {
      camera.position.x = origX;
      camera.position.y = origY;
    },
  });
}

/**
 * Hiệu ứng sụp đổ tòa nhà điện ảnh khi công ty phá sản:
 * nhấp nháy cảnh báo đỏ → rung lắc dữ dội → nổ tia lửa + mảnh vỡ 3D + mây bụi → sụp đổ nẩy xuống.
 */
export function triggerBuildingCollapse(scene, buildingGroup, camera = null) {
  if (!buildingGroup || buildingGroup.userData.collapsed) return false;
  buildingGroup.userData.collapsed = true;

  const baseX = typeof buildingGroup.userData.baseX === 'number'
    ? buildingGroup.userData.baseX
    : buildingGroup.position.x;
  const baseZ = typeof buildingGroup.userData.baseZ === 'number'
    ? buildingGroup.userData.baseZ
    : buildingGroup.position.z;

  // Nháy đèn đỏ cảnh báo trước khi sập
  pulseBuildingGlow(buildingGroup, '#ef4444');

  const tl = gsap.timeline();
  // Giai đoạn 1: rung lắc mạnh
  tl.to(buildingGroup.position, {
    x: baseX + 0.55,
    z: baseZ + 0.3,
    duration: 0.055,
    repeat: 9,
    yoyo: true,
    ease: 'none',
  })
    .to(buildingGroup.position, { x: baseX, z: baseZ, duration: 0.05 })
    // Giai đoạn 2: phát nổ tia lửa, khói bụi lớn & mảnh vỡ 3D văng tung tóe
    .add(() => {
      shakeCamera(camera, 0.85, 0.9);
      spawnParticleBurst(scene, { x: baseX, y: 8, z: baseZ }, {
        count: 140,
        color: '#f97316',
        spread: 13,
        upward: 9,
        size: 0.68,
        duration: 1.5,
      });
      spawnParticleBurst(scene, { x: baseX, y: 3, z: baseZ }, {
        count: 180,
        color: '#cbd5e1',
        spread: 14,
        upward: 8,
        size: 0.92,
        duration: 2.8,
      });
      spawnDebrisChunks(scene, { x: baseX, y: 0, z: baseZ }, {
        count: 26,
        spread: 12,
        upward: 10,
        duration: 2.4,
      });
    }, '-=0.05')
    // Giai đoạn 3: tòa tháp nghiêng gãy & sụp xuống thành đống đổ nát
    .to(
      buildingGroup.rotation,
      { z: 0.22, x: 0.08, duration: 1.25, ease: 'power2.in' },
      '-=0.05',
    )
    .to(
      buildingGroup.scale,
      { y: 0.16, duration: 1.5, ease: 'bounce.out' },
      '<',
    )
    .add(() => {
      shakeCamera(camera, 0.5, 0.45);
      spawnParticleBurst(scene, { x: baseX, y: 1.5, z: baseZ }, {
        count: 130,
        color: '#94a3b8',
        spread: 16,
        upward: 4.5,
        size: 1.05,
        duration: 2.5,
      });
    }, '-=0.45');

  return true;
}

/**
 * Khôi phục tòa nhà về trạng thái ban đầu khi chơi lại / reset phòng.
 */
export function restoreBuilding(buildingGroup) {
  if (!buildingGroup) return;
  gsap.killTweensOf(buildingGroup.position);
  gsap.killTweensOf(buildingGroup.rotation);
  gsap.killTweensOf(buildingGroup.scale);

  buildingGroup.userData.collapsed = false;
  if (typeof buildingGroup.userData.baseX === 'number') {
    buildingGroup.position.x = buildingGroup.userData.baseX;
  }
  if (typeof buildingGroup.userData.baseZ === 'number') {
    buildingGroup.position.z = buildingGroup.userData.baseZ;
  }
  const baseRotY = typeof buildingGroup.userData.baseRotY === 'number' ? buildingGroup.userData.baseRotY : 0;
  buildingGroup.rotation.set(0, baseRotY, 0);
  buildingGroup.scale.set(1, 1, 1);
}

/**
 * Hiệu ứng phát sáng ngắn trên tòa tháp khi công ty đặt lệnh giao dịch.
 */
export function pulseBuildingGlow(buildingGroup, colorHex = '#22d3ee') {
  if (!buildingGroup) return;
  const flashColor = new THREE.Color(colorHex);

  buildingGroup.traverse((child) => {
    if (!child.isMesh || !child.material?.emissive) return;
    const origIntensity = child.material.emissiveIntensity;
    const origColor = child.material.emissive.clone();
    child.material.emissive.copy(flashColor);

    gsap.fromTo(
      child.material,
      { emissiveIntensity: Math.max(1.2, origIntensity + 0.7) },
      {
        emissiveIntensity: origIntensity,
        duration: 0.9,
        ease: 'power2.out',
        onComplete: () => {
          child.material.emissive.copy(origColor);
        },
      },
    );
  });
}

/**
 * Pháo hoa ánh sáng chúc mừng nhà vô địch tại tòa tháp chiến thắng.
 */
export function spawnChampionFireworks(scene, buildingGroup) {
  if (!buildingGroup) return;
  const base = buildingGroup.position;
  const colors = ['#fbbf24', '#22d3ee', '#34d399', '#f472b6'];

  colors.forEach((color, idx) => {
    const offset = new THREE.Vector3(
      base.x + (Math.random() - 0.5) * 6,
      14 + idx * 1.6,
      base.z + (Math.random() - 0.5) * 4,
    );
    gsap.delayedCall(idx * 0.45, () => {
      spawnParticleBurst(scene, offset, {
        count: 85,
        color,
        spread: 11,
        upward: 9,
        size: 0.48,
        duration: 2.3,
      });
    });
  });
}
