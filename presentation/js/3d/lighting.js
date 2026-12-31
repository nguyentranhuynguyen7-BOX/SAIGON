import * as THREE from 'three';

export function createLighting(scene) {
  // Ánh sáng bầu trời hoàng hôn tím xanh / phản chiếu ấm mặt đất
  const hemi = new THREE.HemisphereLight('#c4b5fd', '#2e294e', 0.92);
  scene.add(hemi);

  const ambient = new THREE.AmbientLight('#d8b4fe', 0.45);
  scene.add(ambient);

  // Ánh sáng chính chiếu xiên tạo khối sắc nét trên skyline
  const keyLight = new THREE.DirectionalLight('#fef3c7', 1.45);
  keyLight.position.set(42, 62, 48);
  scene.add(keyLight);

  // Rim light tím hồng từ chân trời hoàng hôn phía sau thành phố
  const rimCyan = new THREE.DirectionalLight('#f472b6', 0.85);
  rimCyan.position.set(-45, 24, -65);
  scene.add(rimCyan);

  // Rim light vàng ấm phản xạ từ sông & đèn Bến Bạch Đằng
  const rimWarm = new THREE.DirectionalLight('#fbbf24', 0.65);
  rimWarm.position.set(42, 18, -28);
  scene.add(rimWarm);

  // Ánh sáng trung tâm vòng xoay tài chính
  const plazaGlow = new THREE.PointLight('#38bdf8', 24, 62, 1.5);
  plazaGlow.position.set(0, 8, 0);
  scene.add(plazaGlow);

  // Ánh sáng vàng ấm dọc Bến Bạch Đằng & tàu du lịch ven sông
  const riverGlow = new THREE.PointLight('#fbbf24', 24, 90, 1.4);
  riverGlow.position.set(0, 6, -37);
  scene.add(riverGlow);

  return { hemi, ambient, keyLight, rimCyan, rimWarm, plazaGlow, riverGlow };
}
