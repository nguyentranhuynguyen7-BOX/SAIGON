import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import gsap from 'gsap';

export const CAMERA_MODES = Object.freeze({
  CINEMATIC: 'CINEMATIC',
  CITY: 'CITY',
  COMPANY: 'COMPANY',
  CHAMPION: 'CHAMPION',
});

export function createCamera() {
  const camera = new THREE.PerspectiveCamera(46, window.innerWidth / window.innerHeight, 0.1, 340);
  camera.position.set(0, 29, 58);
  camera.lookAt(0, 6, -12);
  return camera;
}

/**
 * Bộ điều khiển camera điện ảnh + điều khiển tay mượt mà (OrbitControls + phím mũi tên).
 * - Chuột trái kéo: xoay góc nhìn 360°
 * - Cuộn chuột: phóng to / thu nhỏ
 * - Chuột phải kéo: di chuyển ngang/dọc (pan)
 * - Phím mũi tên ↑ ↓ ← → : di chuyển camera tự do (không trùng phím A/B/C/D trả lời)
 * - Phím Q / E : hạ thấp / nâng cao camera
 */
export function createCameraRig(camera, buildings, domElement = null) {
  let mode = CAMERA_MODES.CINEMATIC;
  let focusCompanyId = null;
  let userOverride = false;
  const lookTarget = new THREE.Vector3(0, 6, -12);
  let activeTween = null;

  let controls = null;
  if (domElement) {
    controls = new OrbitControls(camera, domElement);
    controls.target.copy(lookTarget);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.rotateSpeed = 0.65;
    controls.panSpeed = 0.85;
    controls.zoomSpeed = 0.9;
    controls.minDistance = 12;
    controls.maxDistance = 145;
    controls.maxPolarAngle = Math.PI / 2 - 0.04; // Không chui xuống dưới mặt đất
    controls.update();

    controls.addEventListener('start', () => {
      userOverride = true;
      killTween();
    });
  }

  // Hỗ trợ di chuyển camera bằng phím mũi tên & Q/E
  const pressedKeys = new Set();
  const isEditable = (target) =>
    target instanceof HTMLInputElement ||
    target instanceof HTMLTextAreaElement ||
    target instanceof HTMLSelectElement ||
    target?.isContentEditable;

  const onKeyDown = (event) => {
    if (event.ctrlKey || event.altKey || event.metaKey) return;
    if (isEditable(event.target)) return;
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'KeyQ', 'KeyE'].includes(event.code)) {
      pressedKeys.add(event.code);
      userOverride = true;
      killTween();
    }
  };
  const onKeyUp = (event) => {
    pressedKeys.delete(event.code);
  };
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);

  function killTween() {
    if (activeTween) {
      activeTween.kill();
      activeTween = null;
    }
  }

  function transitionTo(pos, look, duration = 1.4) {
    killTween();
    userOverride = false;
    const proxy = {
      px: camera.position.x,
      py: camera.position.y,
      pz: camera.position.z,
      lx: lookTarget.x,
      ly: lookTarget.y,
      lz: lookTarget.z,
    };

    activeTween = gsap.to(proxy, {
      px: pos.x,
      py: pos.y,
      pz: pos.z,
      lx: look.x,
      ly: look.y,
      lz: look.z,
      duration,
      ease: 'power2.inOut',
      onUpdate: () => {
        camera.position.set(proxy.px, proxy.py, proxy.pz);
        lookTarget.set(proxy.lx, proxy.ly, proxy.lz);
        if (controls) {
          controls.target.copy(lookTarget);
          controls.update();
        } else {
          camera.lookAt(lookTarget);
        }
      },
      onComplete: () => {
        activeTween = null;
      },
    });
  }

  function setMode(nextMode, targetCompanyId = null) {
    if (nextMode === mode && targetCompanyId === focusCompanyId) return;
    mode = nextMode;
    focusCompanyId = targetCompanyId;

    if (mode === CAMERA_MODES.CITY) {
      transitionTo({ x: 0, y: 29, z: 58 }, { x: 0, y: 5.5, z: -10 }, 1.25);
      return;
    }

    if ((mode === CAMERA_MODES.COMPANY || mode === CAMERA_MODES.CHAMPION) && targetCompanyId && buildings[targetCompanyId]) {
      const targetGroup = buildings[targetCompanyId];
      const targetPos = targetGroup.position;
      const frontDir = targetGroup.userData.frontDir
        ? targetGroup.userData.frontDir.clone().normalize()
        : new THREE.Vector3(-targetPos.x, 0, -targetPos.z).normalize();

      const dist = mode === CAMERA_MODES.CHAMPION ? 20 : 23;
      const camY = mode === CAMERA_MODES.CHAMPION ? 15 : 13;
      const camPos = {
        x: targetPos.x + frontDir.x * dist,
        y: camY,
        z: targetPos.z + frontDir.z * dist,
      };
      transitionTo(camPos, { x: targetPos.x, y: 10.5, z: targetPos.z }, 1.35);
      return;
    }

    transitionTo({ x: 0, y: 31, z: 62 }, { x: 0, y: 6, z: -10 }, 1.6);
  }

  const forwardVec = new THREE.Vector3();
  const rightVec = new THREE.Vector3();
  const upVec = new THREE.Vector3(0, 1, 0);

  function applyKeyboardMove(dt) {
    if (pressedKeys.size === 0) return;
    const speed = 28 * dt;
    camera.getWorldDirection(forwardVec);
    forwardVec.y = 0;
    if (forwardVec.lengthSq() > 0) forwardVec.normalize();
    rightVec.crossVectors(forwardVec, upVec).normalize();

    const delta = new THREE.Vector3();
    if (pressedKeys.has('ArrowUp')) delta.addScaledVector(forwardVec, speed);
    if (pressedKeys.has('ArrowDown')) delta.addScaledVector(forwardVec, -speed);
    if (pressedKeys.has('ArrowRight')) delta.addScaledVector(rightVec, speed);
    if (pressedKeys.has('ArrowLeft')) delta.addScaledVector(rightVec, -speed);
    if (pressedKeys.has('KeyE')) delta.y += speed * 0.7;
    if (pressedKeys.has('KeyQ')) delta.y -= speed * 0.7;

    camera.position.add(delta);
    lookTarget.add(delta);
    if (camera.position.y < 3) camera.position.y = 3;
    if (lookTarget.y < 0) lookTarget.y = 0;
    if (controls) {
      controls.target.copy(lookTarget);
    }
  }

  function update(elapsed, dt = 0.016) {
    applyKeyboardMove(dt);

    if (activeTween) return;

    if (userOverride) {
      if (controls) {
        controls.update();
        lookTarget.copy(controls.target);
      }
      return;
    }

    if (mode === CAMERA_MODES.CINEMATIC) {
      const radius = 58;
      const angle = elapsed * 0.07;
      camera.position.x = Math.sin(angle) * radius;
      camera.position.y = 26 + Math.sin(elapsed * 0.16) * 4;
      camera.position.z = Math.cos(angle) * radius;
      lookTarget.set(0, 6.5, -10);
      if (controls) {
        controls.target.copy(lookTarget);
        controls.update();
      } else {
        camera.lookAt(lookTarget);
      }
      return;
    }

    if (mode === CAMERA_MODES.CITY) {
      camera.position.x = Math.sin(elapsed * 0.05) * 2.2;
      if (controls) {
        controls.target.copy(lookTarget);
        controls.update();
      } else {
        camera.lookAt(lookTarget);
      }
      return;
    }

    if (mode === CAMERA_MODES.CHAMPION && focusCompanyId && buildings[focusCompanyId]) {
      const targetGroup = buildings[focusCompanyId];
      const p = targetGroup.position;
      const frontDir = targetGroup.userData.frontDir
        ? targetGroup.userData.frontDir.clone().normalize()
        : new THREE.Vector3(-p.x, 0, -p.z).normalize();
      const baseAngle = Math.atan2(frontDir.x, frontDir.z);
      const orbitAngle = baseAngle + Math.sin(elapsed * 0.35) * 0.48;
      camera.position.x = p.x + Math.sin(orbitAngle) * 20;
      camera.position.z = p.z + Math.cos(orbitAngle) * 20;
      camera.position.y = 14.5 + Math.sin(elapsed * 0.25) * 1.4;
      lookTarget.set(p.x, 10.5, p.z);
      if (controls) {
        controls.target.copy(lookTarget);
        controls.update();
      } else {
        camera.lookAt(lookTarget);
      }
    }
  }

  return {
    setMode,
    update,
    dispose() {
      killTween();
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      controls?.dispose();
    },
  };
}
