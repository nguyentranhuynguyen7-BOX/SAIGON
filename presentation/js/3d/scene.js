import * as THREE from 'three';
import { BUILDING_STATUS } from '@shared/constants.js';
import { createLighting } from './lighting.js';
import { CAMERA_MODES, createCamera, createCameraRig } from './camera.js';
import { createCity } from './city.js';
import { createCompanyBuildings } from './buildings.js';
import {
  pulseBuildingGlow,
  restoreBuilding,
  spawnChampionFireworks,
  triggerBuildingCollapse,
} from './destruction.js';

const STATUS_EMISSIVE = {
  [BUILDING_STATUS.NORMAL]: { color: null, intensity: 0.48 },
  [BUILDING_STATUS.WARNING_1]: { color: '#f59e0b', intensity: 0.56 },
  [BUILDING_STATUS.DANGER]: { color: '#ef4444', intensity: 0.7 },
  [BUILDING_STATUS.CRISIS]: { color: '#dc2626', intensity: 0.95 },
  [BUILDING_STATUS.BANKRUPT]: { color: '#1f2937', intensity: 0.05 },
};

export { CAMERA_MODES };

export function initScene(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#1f2347');
  scene.fog = new THREE.FogExp2('#2e294e', 0.0036);

  const camera = createCamera();
  createLighting(scene);
  const { river, waterTex, outerRing, innerRing, updateTraffic } = createCity(scene);
  const buildings = createCompanyBuildings(scene);
  const cameraRig = createCameraRig(camera, buildings, renderer.domElement);

  // Thu thập đèn hàng không trên đỉnh các tòa tháp để nhấp nháy chân thực
  const beacons = [];
  scene.traverse((obj) => {
    if (obj.userData?.isBeacon) beacons.push(obj);
  });

  // Lưu màu emissive gốc để khôi phục chính xác
  const baseEmissive = {};
  for (const [id, group] of Object.entries(buildings)) {
    const firstMesh = group.children.find((c) => c.isMesh && c.material?.emissiveMap);
    baseEmissive[id] = firstMesh?.material?.emissive?.clone() ?? new THREE.Color('#22d3ee');
  }

  let rafId = null;
  const clock = new THREE.Clock();

  function handleResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  }

  function animate() {
    rafId = requestAnimationFrame(animate);
    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.elapsedTime;

    if (waterTex) {
      waterTex.offset.x = (t * 0.025) % 1;
    }
    if (river?.material) {
      river.material.emissiveIntensity = 0.36 + Math.sin(t * 0.9) * 0.08;
    }
    if (outerRing?.material) {
      outerRing.material.opacity = 0.38 + Math.sin(t * 1.4) * 0.1;
    }
    if (innerRing?.material) {
      innerRing.material.opacity = 0.34 + Math.cos(t * 1.8) * 0.1;
    }
    if (updateTraffic) {
      updateTraffic(dt);
    }
    const blink = Math.sin(t * 4.2) > 0.25;
    for (const b of beacons) {
      b.visible = blink;
    }

    cameraRig.update(t, dt);
    renderer.render(scene, camera);
  }

  const deferredTimeouts = [];

  function clearDeferredTimeouts() {
    while (deferredTimeouts.length > 0) {
      clearTimeout(deferredTimeouts.pop());
    }
  }

  function updateBuildingStatuses(companies, deferredBankruptIds = []) {
    const deferredSet = new Set(deferredBankruptIds);
    for (const [id, group] of Object.entries(buildings)) {
      const company = companies[id];
      if (!company) continue;
      const preset = STATUS_EMISSIVE[company.status] ?? STATUS_EMISSIVE[BUILDING_STATUS.NORMAL];

      if (company.status === BUILDING_STATUS.BANKRUPT) {
        if (!deferredSet.has(id)) {
          triggerBuildingCollapse(scene, group, camera);
        }
      } else if (group.userData.collapsed) {
        clearDeferredTimeouts();
        restoreBuilding(group);
      }

      group.traverse((child) => {
        if (!child.isMesh || !child.material?.emissive) return;
        if (child.material.emissiveMap) {
          child.material.emissive.copy(preset.color ? new THREE.Color(preset.color) : baseEmissive[id]);
          child.material.emissiveIntensity = preset.intensity;
        }
      });
    }
  }

  /**
   * Chuỗi hoạt ảnh phá sản điện ảnh:
   * camera bay tới ngay trước mặt từng công ty phá sản → dừng lại → kích hoạt hiệu ứng sụp đổ 3D.
   */
  function triggerBankruptcySequence(companyIds = [], { onCollapseStart, onComplete } = {}) {
    clearDeferredTimeouts();
    const validIds = companyIds.filter((id) => buildings[id] && !buildings[id].userData.collapsed);
    if (validIds.length === 0) {
      onComplete?.();
      return;
    }

    let idx = 0;
    function playNext() {
      if (idx >= validIds.length) {
        onComplete?.();
        return;
      }
      const id = validIds[idx];
      idx += 1;

      // Bay camera đến ngay trước mặt tiền công ty phá sản
      cameraRig.setMode(CAMERA_MODES.COMPANY, id);

      const arriveTimer = setTimeout(() => {
        onCollapseStart?.(id);
        triggerBuildingCollapse(scene, buildings[id], camera);

        const nextTimer = setTimeout(playNext, 2800);
        deferredTimeouts.push(nextTimer);
      }, 1350);
      deferredTimeouts.push(arriveTimer);
    }

    playNext();
  }

  function setCameraMode(mode, targetCompanyId = null) {
    cameraRig.setMode(mode, targetCompanyId);
  }

  function triggerTradeEffect(companyId, isBuy = true) {
    if (buildings[companyId]) {
      pulseBuildingGlow(buildings[companyId], isBuy ? '#10b981' : '#ef4444');
    }
  }

  function triggerChampionEffect(winnerId) {
    if (winnerId && buildings[winnerId]) {
      spawnChampionFireworks(scene, buildings[winnerId]);
    }
  }

  window.addEventListener('resize', handleResize);
  animate();

  return {
    scene,
    camera,
    renderer,
    buildings,
    updateBuildingStatuses,
    triggerBankruptcySequence,
    setCameraMode,
    triggerTradeEffect,
    triggerChampionEffect,
    dispose() {
      cancelAnimationFrame(rafId);
      clearDeferredTimeouts();
      cameraRig.dispose();
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
    },
  };
}
