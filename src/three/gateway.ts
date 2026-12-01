// 3D 장비를 화면에 올립니다. 마우스를 따라 기울고, 올려두면 안테나와 LED, 화면이 반응합니다.
import * as THREE from 'three';
import { builders, type DeviceId } from './devices';

const ORANGE = 0xff8a33;

export function mountGateway(host: HTMLElement, id: DeviceId = 'gateway', link: HTMLElement | null = null) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
  const { device, antennas, leds, screen, wave: waveAt } = builders[id]();
  scene.add(device);

  scene.add(new THREE.HemisphereLight(0xfff1e4, 0x1a120d, 1.5));
  const key = new THREE.DirectionalLight(0xffffff, 2.6);
  key.position.set(3, 6, 5);
  const rim = new THREE.DirectionalLight(ORANGE, 4);
  rim.position.set(-6, 2, -3);
  const fill = new THREE.PointLight(ORANGE, 14, 20);
  fill.position.set(4, -2, 3);
  scene.add(key, rim, fill);

  // 전파 고리
  const waves = [0, 1, 2].map(() => {
    const wave = new THREE.Mesh(new THREE.TorusGeometry(1, 0.012, 8, 80), new THREE.MeshBasicMaterial({ color: ORANGE, transparent: true, opacity: 0 }));
    wave.rotation.x = Math.PI / 2;
    wave.position.set(...waveAt);
    device.add(wave);
    return wave;
  });

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = host;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // 좁은 화면에서도 기기 전체가 보이도록 거리를 늘립니다
    const distance = 9.6 * Math.max(1, 1.3 / camera.aspect);
    camera.position.set(0, distance * 0.42, distance);
    camera.lookAt(0, 0.9, 0);
    camera.updateProjectionMatrix();
  };
  const observer = new ResizeObserver(resize);
  observer.observe(host);
  resize();

  const pointer = new THREE.Vector2(0, 0);
  const raycaster = new THREE.Raycaster();
  let inside = false;
  let hover = false;
  const onMove = (e: PointerEvent) => {
    const rect = host.getBoundingClientRect();
    pointer.set(((e.clientX - rect.left) / rect.width) * 2 - 1, -((e.clientY - rect.top) / rect.height) * 2 + 1);
    inside = true;
    raycaster.setFromCamera(pointer, camera);
    hover = raycaster.intersectObject(device, true).some((hit) => !waves.includes(hit.object as (typeof waves)[number]));
    host.dataset.hover = String(hover);
  };
  const onLeave = () => {
    inside = false;
    hover = false;
    host.dataset.hover = 'false';
  };
  host.addEventListener('pointermove', onMove);
  host.addEventListener('pointerdown', onMove);
  host.addEventListener('pointerleave', onLeave);

  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let energy = 0;
  let lastDraw = -1;

  // 연결선의 왼쪽 끝이 장비 오른쪽 옆면을 따라가게 합니다 (PC 가로 배치에서만).
  const port = new THREE.Vector3();
  let shift = 0;
  const attach = () => {
    if (!link) return;
    if (window.innerWidth <= 900) {
      link.style.marginLeft = '';
      link.style.translate = '';
      shift = 0;
      return;
    }
    device.updateWorldMatrix(true, false);
    port.set(2.15, -0.1, 0.4).applyMatrix4(device.matrixWorld).project(camera);
    const area = host.getBoundingClientRect();
    const line = link.getBoundingClientRect();
    const column = link.parentElement!.querySelector('.source')!.getBoundingClientRect();
    const px = area.left + ((port.x + 1) / 2) * area.width;
    const py = area.top + ((1 - port.y) / 2) * area.height;
    shift += py - (line.top + line.height / 2);
    link.style.marginLeft = `${Math.min(0, px - column.right)}px`;
    link.style.translate = `0 ${shift}px`;
  };

  const frame = (ms: number) => {
    const t = calm ? 0 : ms / 1000;
    energy += ((hover ? 1 : 0) - energy) * 0.08;

    const targetY = -0.45 + (inside ? pointer.x * 0.65 : Math.sin(t * 0.5) * 0.18);
    const targetX = inside ? -pointer.y * 0.22 : 0;
    device.rotation.y += (targetY - device.rotation.y) * 0.07;
    device.rotation.x += (targetX - device.rotation.x) * 0.07;
    device.position.y = Math.sin(t * 1.3) * 0.09 + energy * 0.12;
    device.scale.setScalar(1 + energy * 0.06);

    antennas.forEach((a, i) => {
      a.rotation.z = calm ? 0 : Math.sin(t * 7 + i * 0.9) * 0.14 * energy;
      a.rotation.x = -0.04 - energy * 0.08;
    });
    leds.forEach((m, i) => {
      m.emissiveIntensity = Math.sin(t * (2 + energy * 10) + i * 1.7) > 0 ? 2 : 0.15;
    });
    waves.forEach((w, i) => {
      const p = (t * 0.7 + i / 3) % 1;
      w.scale.setScalar(0.3 + p * 2);
      (w.material as THREE.MeshBasicMaterial).opacity = (1 - p) * energy * 0.8;
    });

    const step = Math.floor(ms / 120);
    if (step !== lastDraw) {
      lastDraw = step;
      screen.draw(hover, t * 3);
    }
    renderer.render(scene, camera);
    attach();
  };

  // 화면에 보일 때만 그립니다
  const visibility = new IntersectionObserver(([entry]) => renderer.setAnimationLoop(entry.isIntersecting ? frame : null));
  visibility.observe(host);
  frame(0);

  return () => {
    renderer.setAnimationLoop(null);
    observer.disconnect();
    visibility.disconnect();
    host.removeEventListener('pointermove', onMove);
    host.removeEventListener('pointerdown', onMove);
    host.removeEventListener('pointerleave', onLeave);
    scene.traverse((o) => {
      if (o instanceof THREE.Mesh) {
        o.geometry.dispose();
        (o.material as THREE.Material).dispose();
      }
    });
    screen.texture.dispose();
    renderer.dispose();
    renderer.domElement.remove();
  };
}
