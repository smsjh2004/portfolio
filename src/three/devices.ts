// 직접 모델링한 IoT 장비 4종. 모두 같은 형태(Built)를 돌려주므로 바꿔 끼울 수 있습니다.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const ORANGE = 0xff8a33;

export type DeviceId = 'gateway' | 'din' | 'board' | 'sensor';

export type Built = {
  device: THREE.Group;
  antennas: THREE.Group[];
  leds: THREE.MeshStandardMaterial[];
  screen: ReturnType<typeof createScreen>;
  /** 전파 고리가 퍼지는 위치 */
  wave: [number, number, number];
};

const mat = (color: number, roughness = 0.6, metalness = 0.25) =>
  new THREE.MeshStandardMaterial({ color, roughness, metalness });

function box(w: number, h: number, d: number, material: THREE.Material, x: number, y: number, z: number, radius = 0.03) {
  const mesh = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 3, Math.min(radius, w / 2, h / 2, d / 2)), material);
  mesh.position.set(x, y, z);
  return mesh;
}

function cylinder(r: number, h: number, material: THREE.Material, x: number, y: number, z: number, segments = 40) {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, segments), material);
  mesh.position.set(x, y, z);
  return mesh;
}

function createScreen() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;

  const draw = (active: boolean, tick: number) => {
    ctx.fillStyle = '#0d0b0a';
    ctx.fillRect(0, 0, 512, 256);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffa75c';
    ctx.font = '700 62px Consolas, monospace';
    ctx.fillText(active ? 'HELLO :)' : '192.168.0.10', 256, 92);
    ctx.font = '700 32px Consolas, monospace';
    ctx.fillStyle = '#fbf3ea';
    ctx.fillText(active ? 'TypeScript  +  CAN' : 'CAN  ●  LINK  ●  CLOUD', 256, 152);
    for (let i = 0; i < 24; i++) {
      const h = 10 + Math.abs(Math.sin(i * 0.7 + tick)) * (active ? 46 : 20);
      ctx.fillStyle = '#ff8a33';
      ctx.fillRect(40 + i * 18, 232 - h, 10, h);
    }
    texture.needsUpdate = true;
  };
  return { texture, draw };
}

/** 화면 면. flat 이면 윗면, 아니면 앞면을 봅니다. */
function display(screen: ReturnType<typeof createScreen>, w: number, x: number, y: number, z: number, flat: boolean) {
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, w / 2), new THREE.MeshBasicMaterial({ map: screen.texture, toneMapped: false }));
  if (flat) mesh.rotation.x = -Math.PI / 2;
  mesh.position.set(x, y, z);
  return mesh;
}

function led(group: THREE.Group, x: number, y: number, z: number, color = ORANGE, size = 0.065) {
  const material = new THREE.MeshStandardMaterial({ color: 0x3a3a3f, emissive: color, emissiveIntensity: 1 });
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(size, 20, 20), material);
  mesh.position.set(x, y, z);
  group.add(mesh);
  return material;
}

function antenna(group: THREE.Group, x: number, y: number, z: number, length: number) {
  const pivot = new THREE.Group();
  pivot.position.set(x, y, z);
  const base = cylinder(0.13, 0.36, mat(0xb9bcc2, 0.3, 0.9), 0, 0, 0);
  const rod = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, length, 8, 20), mat(0x121214, 0.55, 0.3));
  rod.position.y = 0.28 + length / 2;
  pivot.add(base, rod, cylinder(0.118, 0.07, mat(ORANGE, 0.4, 0.3), 0, 0.38, 0));
  group.add(pivot);
  return pivot;
}

/** 초록색 단자대. 앞면(+z)을 향합니다. */
function terminals(group: THREE.Group, count: number, cx: number, y: number, z: number) {
  const pitch = 0.232;
  const width = count * pitch + 0.03;
  group.add(box(width, 0.3, 0.14, mat(0x1f9d63, 0.5, 0.1), cx, y, z));
  for (let i = 0; i < count; i++) {
    const x = cx - width / 2 + 0.13 + i * pitch;
    group.add(box(0.14, 0.17, 0.02, mat(0x0b0b0d), x, y, z + 0.08, 0.01));
    group.add(box(0.05, 0.05, 0.02, mat(0xb9bcc2, 0.3, 0.9), x, y, z + 0.095, 0.01));
  }
}

function ethernet(group: THREE.Group, x: number, y: number, z: number) {
  group.add(box(0.7, 0.64, 0.06, mat(0x17171a), x, y, z));
  group.add(box(0.52, 0.42, 0.06, mat(0x0b0b0d, 0.8, 0.1), x, y - 0.03, z + 0.02));
  for (let i = 0; i < 6; i++) group.add(box(0.03, 0.09, 0.02, mat(ORANGE, 0.4, 0.3), x - 0.15 + i * 0.06, y + 0.13, z + 0.06, 0.005));
}

/** A. 안테나 4개 데스크형 게이트웨이 */
function gateway(): Built {
  const device = new THREE.Group();
  const dark = mat(0x0b0b0d, 0.8, 0.1);
  const steel = mat(0xb9bcc2, 0.3, 0.9);

  device.add(box(4.4, 1.5, 2.8, mat(0x45454e, 0.45, 0.45), 0, 0, 0, 0.18));
  device.add(box(4.42, 0.07, 2.82, mat(ORANGE, 0.4, 0.3), 0, -0.5, 0));
  device.add(box(0.62, 0.52, 0.06, dark, -1.65, 0, 1.4));
  for (const y of [0.08, -0.13]) device.add(box(0.46, 0.14, 0.05, steel, -1.65, y, 1.42));
  for (const x of [-0.82, 0.02]) ethernet(device, x, 0, 1.4);
  for (const y of [0.17, -0.17]) terminals(device, 6, 1.27, y, 1.43);

  const screen = createScreen();
  device.add(box(2.1, 0.05, 1.16, dark, 0.75, 0.76, 0.35, 0.02));
  device.add(display(screen, 1.94, 0.75, 0.792, 0.35, true));

  const leds = [0, 1, 2, 3].map((i) => led(device, -1.75 + i * 0.27, 0.75, 0.9, i === 3 ? 0x3ddc84 : ORANGE));
  for (let i = 0; i < 7; i++) device.add(box(1.3, 0.025, 0.06, dark, -1.2, 0.752, -0.55 + i * 0.16, 0.01));
  for (const x of [-2.2, 2.2]) for (let i = 0; i < 8; i++) device.add(box(0.03, 0.8, 0.07, dark, x, 0.02, -0.9 + i * 0.25, 0.01));

  const antennas = [-1.65, -0.55, 0.55, 1.65].map((x) => antenna(device, x, 0.45, -1.52, 1.75));
  return { device, antennas, leds, screen, wave: [0, 2.5, -1.52] };
}

/** B. 제어반 레일에 거는 산업용 컨트롤러 */
function din(): Built {
  const device = new THREE.Group();
  const model = new THREE.Group();
  const shell = mat(0xd9d6d1, 0.55, 0.1);
  const dark = mat(0x1d1b1a, 0.7, 0.2);
  const steel = mat(0xb9bcc2, 0.35, 0.9);

  // 레일
  model.add(box(4.8, 0.7, 0.12, steel, 0, 0, -0.78));
  for (const x of [-2.1, -1.6, 1.6, 2.1]) model.add(box(0.28, 0.14, 0.04, dark, x, 0, -0.7));
  // 본체: 위아래 단자 단과 앞으로 튀어나온 중앙부
  model.add(box(2.6, 3.2, 1.0, shell, 0, 0, -0.2, 0.08));
  model.add(box(2.6, 2.0, 0.5, shell, 0, 0, 0.5, 0.08));
  model.add(box(2.62, 0.09, 0.52, mat(ORANGE, 0.4, 0.3), 0, 0.86, 0.5));
  for (const y of [1.35, -1.35]) terminals(model, 10, 0, y, 0.33);

  const screen = createScreen();
  model.add(box(1.9, 1.0, 0.05, dark, -0.15, 0.2, 0.76, 0.02));
  model.add(display(screen, 1.76, -0.15, 0.2, 0.79, false));
  const leds = [0, 1, 2, 3].map((i) => led(model, 1.05, 0.55 - i * 0.24, 0.76, i === 0 ? 0x3ddc84 : ORANGE));
  ethernet(model, -0.72, -0.64, 0.74);
  ethernet(model, 0.05, -0.64, 0.74);

  const antennas = [antenna(model, 0.95, 1.6, -0.35, 0.75)];
  model.scale.setScalar(0.88);
  model.position.y = 0.35;
  device.add(model);
  return { device, antennas, leds, screen, wave: [0.84, 2.6, -0.3] };
}

/** C. 케이스 없는 임베디드 개발 보드 */
function board(): Built {
  const device = new THREE.Group();
  const model = new THREE.Group();
  const pcb = mat(0x14503a, 0.55, 0.2);
  const gold = mat(0xd9ad55, 0.35, 0.85);
  const dark = mat(0x121214, 0.5, 0.35);
  const steel = mat(0xc4c7cc, 0.3, 0.9);

  model.add(box(4.6, 0.14, 3.0, pcb, 0, 0, 0, 0.06));
  for (const x of [-2.1, 2.1]) for (const z of [-1.3, 1.3]) {
    model.add(cylinder(0.14, 0.16, gold, x, 0, z));
    model.add(cylinder(0.07, 0.18, dark, x, 0, z));
  }
  // 중앙 칩과 다리
  model.add(box(1.0, 0.18, 1.0, dark, -0.15, 0.16, 0.1));
  for (let i = 0; i < 9; i++) {
    const o = -0.4 + i * 0.1;
    for (const side of [-0.57, 0.57]) {
      model.add(box(0.14, 0.03, 0.045, steel, -0.15 + side, 0.1, 0.1 + o, 0.005));
      model.add(box(0.045, 0.03, 0.14, steel, -0.15 + o, 0.1, 0.1 + side, 0.005));
    }
  }
  // 핀 헤더 두 줄
  for (const z of [-1.28, -1.08]) {
    model.add(box(3.0, 0.18, 0.17, dark, -0.3, 0.16, z));
    for (let i = 0; i < 18; i++) model.add(box(0.05, 0.34, 0.05, gold, -1.72 + i * 0.167, 0.38, z, 0.005));
  }
  // 이더넷과 USB 금속 케이스
  model.add(box(0.8, 0.55, 0.75, steel, 1.95, 0.34, -0.35));
  model.add(box(0.7, 0.3, 0.6, steel, 1.98, 0.22, 0.55));
  // 무선 모듈
  model.add(box(0.9, 0.12, 0.8, steel, -1.55, 0.13, -0.35));
  // 배선 트레이스와 작은 부품
  for (let i = 0; i < 6; i++) {
    model.add(box(1.1, 0.012, 0.025, gold, 0.95, 0.075, -0.45 + i * 0.13, 0.005));
    model.add(box(0.2, 0.09, 0.11, i % 2 ? dark : mat(0xb5793c), -1.75 + i * 0.25, 0.11, 0.55, 0.01));
  }
  terminals(model, 6, 0.55, 0.22, 1.32);

  const screen = createScreen();
  model.add(box(1.35, 0.1, 0.75, dark, -1.2, 0.13, 1.02));
  model.add(display(screen, 1.24, -1.2, 0.185, 1.02, true));
  const leds = [0, 1, 2, 3].map((i) => led(model, 0.9 + i * 0.22, 0.13, 0.95, i === 3 ? 0x3ddc84 : ORANGE, 0.06));

  const antennas = [antenna(model, -2.05, 0.2, -0.75, 0.9)];
  model.rotation.x = 0.55;
  model.position.y = 0.5;
  device.add(model);
  return { device, antennas, leds, screen, wave: [-2.05, 2.1, -0.6] };
}

/** D. 둥근 무선 센서 노드 */
function sensor(): Built {
  const device = new THREE.Group();
  const model = new THREE.Group();
  const shell = mat(0xece7e0, 0.4, 0.1);
  const dark = mat(0x151312, 0.35, 0.4);

  model.add(cylinder(1.9, 0.8, shell, 0, -0.15, 0, 72));
  model.add(cylinder(1.93, 0.12, mat(ORANGE, 0.4, 0.3), 0, -0.2, 0, 72));
  model.add(cylinder(1.72, 0.22, shell, 0, 0.34, 0, 72));
  model.add(cylinder(1.25, 0.08, dark, 0, 0.47, 0, 72));
  const screen = createScreen();
  model.add(display(screen, 1.85, 0, 0.52, 0.05, true));

  // 둘레 상태등
  const leds = Array.from({ length: 16 }, (_, i) => {
    const a = (i / 16) * Math.PI * 2;
    return led(model, Math.cos(a) * 1.49, 0.46, Math.sin(a) * 1.49, ORANGE, 0.055);
  });
  // 앞쪽 감지 구멍
  for (let i = -4; i <= 4; i++) {
    const a = Math.PI / 2 + i * 0.09;
    const slot = box(0.07, 0.34, 0.05, dark, Math.cos(a) * 1.9, -0.45 + 0.02, Math.sin(a) * 1.9, 0.02);
    slot.rotation.y = -a + Math.PI / 2;
    model.add(slot);
  }
  const antennas = [-1.15, 1.15].map((x) => antenna(model, x, 0.1, -1.55, 1.2));
  model.rotation.x = 0.3;
  model.position.y = 0.35;
  device.add(model);
  return { device, antennas, leds, screen, wave: [0, 2.2, -1.2] };
}

export const builders: Record<DeviceId, () => Built> = { gateway, din, board, sensor };

export const deviceList: { id: DeviceId; name: string }[] = [
  { id: 'gateway', name: 'A 게이트웨이' },
  { id: 'din', name: 'B 산업용 컨트롤러' },
  { id: 'board', name: 'C 개발 보드' },
  { id: 'sensor', name: 'D 센서 노드' },
];
